/**
 * 🎵 TUNOVA - Cloudflare Workers API
 * Serverless backend for the retro-futuristic music NFT platform
 */

// CORS headers for cross-origin requests
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};

// Main request handler
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      // Route handling
      switch (path) {
        case '/api/health':
          return handleHealth();
        
        case '/api/prices':
          return handlePrices(env);
        
        case '/api/register':
          return handleRegistration(request, env);
        
        case '/api/validate-captcha':
          return handleCaptchaValidation(request);
        
        case '/api/wallet-verify':
          return handleWalletVerification(request);
        
        case '/api/user-count':
          return handleUserCount(env);
        
        case '/api/websocket':
          return handleWebSocket(request, env);
        
        default:
          return new Response('Not Found', { 
            status: 404, 
            headers: corsHeaders 
          });
      }
    } catch (error) {
      console.error('API Error:', error);
      return new Response(JSON.stringify({ 
        error: 'Internal Server Error',
        message: error.message 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  },

  // Scheduled event handler for price updates
  async scheduled(event, env, ctx) {
    ctx.waitUntil(updatePrices(env));
  }
};

/**
 * Health check endpoint
 */
async function handleHealth() {
  return new Response(JSON.stringify({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    message: '░▒▓█ TUNOVA API ONLINE █▓▒░'
  }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
}

/**
 * Get current TUNE/NOVA prices
 */
async function handlePrices(env) {
  try {
    // Get cached prices from KV storage
    const cachedPrices = await env.TUNOVA_KV.get('current_prices');
    
    if (cachedPrices) {
      const prices = JSON.parse(cachedPrices);
      return new Response(JSON.stringify(prices), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Fallback mock prices if cache is empty
    const mockPrices = {
      tune: '0.0042',
      nova: '0.0069',
      lastUpdated: new Date().toISOString(),
      change24h: {
        tune: '+12.5%',
        nova: '+8.3%'
      }
    };

    // Cache the mock prices
    await env.TUNOVA_KV.put('current_prices', JSON.stringify(mockPrices), {
      expirationTtl: 60 // 1 minute cache
    });

    return new Response(JSON.stringify(mockPrices), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Price fetch error:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch prices' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

/**
 * Handle user pre-registration
 */
async function handleRegistration(request, env) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { 
      status: 405, 
      headers: corsHeaders 
    });
  }

  try {
    const data = await request.json();
    const { email, password, role, walletAddress, captchaAnswer, referralCode } = data;

    // Validate required fields
    if (!email || !role) {
      return new Response(JSON.stringify({ 
        error: 'Missing required fields' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Validate CAPTCHA (5 + 3 = 8)
    if (captchaAnswer !== '8') {
      return new Response(JSON.stringify({ 
        error: 'Invalid CAPTCHA answer' 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Generate unique user ID
    const userId = crypto.randomUUID();
    const registrationData = {
      id: userId,
      email,
      role,
      walletAddress: walletAddress || null,
      hasPassword: !!password,
      referralCode: referralCode || null,
      registeredAt: new Date().toISOString(),
      confirmed: false
    };

    // Store in KV
    await env.TUNOVA_KV.put(`user:${userId}`, JSON.stringify(registrationData));
    await env.TUNOVA_KV.put(`email:${email}`, userId);

    // Update user counter
    const currentCount = await env.TUNOVA_KV.get('user_count') || '0';
    const newCount = parseInt(currentCount) + 1;
    await env.TUNOVA_KV.put('user_count', newCount.toString());

    // Send confirmation email (integrate with SendGrid)
    await sendConfirmationEmail(email, userId, env);

    return new Response(JSON.stringify({
      success: true,
      userId,
      message: 'Registration successful! Check your email for confirmation.',
      userCount: newCount
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Registration error:', error);
    return new Response(JSON.stringify({ 
      error: 'Registration failed',
      message: error.message 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

/**
 * Validate CAPTCHA challenge
 */
async function handleCaptchaValidation(request) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { 
      status: 405, 
      headers: corsHeaders 
    });
  }

  try {
    const { answer } = await request.json();
    const isValid = answer === '8'; // 5 + 3 = 8

    return new Response(JSON.stringify({
      valid: isValid,
      message: isValid ? 'CAPTCHA valid' : 'Incorrect answer. Try again!'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ 
      error: 'CAPTCHA validation failed' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

/**
 * Verify Web3 wallet signature
 */
async function handleWalletVerification(request) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { 
      status: 405, 
      headers: corsHeaders 
    });
  }

  try {
    const { address, signature, message } = await request.json();

    // Basic wallet address validation
    const isValidAddress = /^0x[a-fA-F0-9]{40}$/.test(address);

    if (!isValidAddress) {
      return new Response(JSON.stringify({
        valid: false,
        error: 'Invalid wallet address format'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // In a real implementation, you would verify the signature
    // For now, we'll accept any valid-looking address
    return new Response(JSON.stringify({
      valid: true,
      address,
      message: 'Wallet verified successfully'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ 
      error: 'Wallet verification failed' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

/**
 * Get current user count
 */
async function handleUserCount(env) {
  try {
    const count = await env.TUNOVA_KV.get('user_count') || '0';
    return new Response(JSON.stringify({
      count: parseInt(count),
      formatted: formatUserCount(parseInt(count))
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ 
      error: 'Failed to get user count' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

/**
 * Handle WebSocket connections for real-time updates
 */
async function handleWebSocket(request, env) {
  const upgradeHeader = request.headers.get('Upgrade');
  if (upgradeHeader !== 'websocket') {
    return new Response('Expected Upgrade: websocket', { status: 426 });
  }

  const webSocketPair = new WebSocketPair();
  const [client, server] = Object.values(webSocketPair);

  server.accept();

  // Send initial price data
  const prices = await env.TUNOVA_KV.get('current_prices');
  if (prices) {
    server.send(JSON.stringify({
      type: 'price_update',
      data: JSON.parse(prices)
    }));
  }

  // Handle incoming messages
  server.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    
    switch (message.type) {
      case 'subscribe_prices':
        // Client subscribed to price updates
        server.send(JSON.stringify({
          type: 'subscription_confirmed',
          channel: 'prices'
        }));
        break;
      
      case 'ping':
        server.send(JSON.stringify({ type: 'pong' }));
        break;
    }
  });

  return new Response(null, {
    status: 101,
    webSocket: client,
  });
}

/**
 * Update cryptocurrency prices (scheduled function)
 */
async function updatePrices(env) {
  try {
    // In a real implementation, fetch from actual crypto APIs
    // For demo purposes, generate mock fluctuating prices
    const basePrice = {
      tune: 0.0042,
      nova: 0.0069
    };

    const fluctuation = () => (Math.random() - 0.5) * 0.1; // ±10% fluctuation
    
    const newPrices = {
      tune: (basePrice.tune * (1 + fluctuation())).toFixed(6),
      nova: (basePrice.nova * (1 + fluctuation())).toFixed(6),
      lastUpdated: new Date().toISOString(),
      change24h: {
        tune: `${(Math.random() * 20 - 10).toFixed(1)}%`,
        nova: `${(Math.random() * 20 - 10).toFixed(1)}%`
      }
    };

    // Store updated prices
    await env.TUNOVA_KV.put('current_prices', JSON.stringify(newPrices), {
      expirationTtl: 300 // 5 minutes cache
    });

    console.log('Prices updated:', newPrices);
  } catch (error) {
    console.error('Price update failed:', error);
  }
}

/**
 * Send confirmation email via SendGrid
 */
async function sendConfirmationEmail(email, userId, env) {
  try {
    const confirmationLink = `https://tunova.app/confirm?token=${userId}`;
    
    const emailData = {
      personalizations: [{
        to: [{ email }],
        subject: '🎵 Welcome to TUNOVA - Confirm Your Registration'
      }],
      from: { email: 'noreply@tunova.app', name: 'TUNOVA Platform' },
      content: [{
        type: 'text/html',
        value: `
          <div style="background: #000; color: #00ff00; font-family: 'Courier New', monospace; padding: 20px;">
            <pre style="color: #00ff00;">
░▒▓█ WELCOME TO TUNOVA █▓▒░

INSERT COIN TO CONTINUE...

Thank you for joining the retro-futuristic music revolution!

Click the link below to confirm your registration:
<a href="${confirmationLink}" style="color: #00ffff;">${confirmationLink}</a>

Your journey into the grid begins now.

░▒▓█ 𝔫𝓞 𝓐𝔡𝓢... 🆃🆄🅽🅾🆅🅰 █▓▒░
            </pre>
          </div>
        `
      }]
    };

    // In a real implementation, send via SendGrid API
    console.log('Email would be sent to:', email);
    console.log('Email data:', emailData);
    
  } catch (error) {
    console.error('Email sending failed:', error);
  }
}

/**
 * Format user count for display
 */
function formatUserCount(count) {
  if (count < 1000) return count.toString();
  if (count < 1000000) return `${(count / 1000).toFixed(1)}K`;
  return `${(count / 1000000).toFixed(1)}M`;
}

// Durable Object classes for stateful operations
export class PriceTicker {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    // Handle price ticker WebSocket connections
    return new Response('Price Ticker Durable Object', { status: 200 });
  }
}

export class UserCounter {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    // Handle user counting operations
    return new Response('User Counter Durable Object', { status: 200 });
  }
}