# 📱 Landing PWA - Tunova

## Overview
The landing PWA is built using **Webflow** or **Framer** to create a stunning Win95 retro-futuristic experience with neon grid aesthetics and seamless pre-registration functionality.

## 🎨 Design Specifications

### Visual Theme
- **Aesthetic**: Windows 95 retro-futuristic with neon accents
- **Color Palette**: 
  - Primary: Electric Green (#00FF00)
  - Secondary: Neon Blue (#00FFFF) 
  - Accent: Hot Pink (#FF00FF)
  - Background: Deep Black (#000000)
  - Text: Matrix Green (#00FF41)

### Layout Variants
1. **Day Mode - Classic**: Traditional Win95 gray with neon highlights
2. **Day Mode - Vibrant**: Bright neon grid with high contrast
3. **Night Mode - Dark**: Deep space black with glowing elements
4. **Night Mode - Matrix**: Green matrix rain effect with grid

### Key Components
- **Hero Section**: Animated "INSERT COIN" text with CSS keyframes
- **Neon Grid Background**: Animated grid pattern with glow effects
- **Pre-registration Modal**: Clean form with Web3 wallet integration
- **Ticker Display**: Real-time TUNE/NOVA price updates

## 🔧 Webflow Implementation

### Project Setup
1. Create new Webflow project: "Tunova Landing"
2. Set up custom domain: `landing.tunova.app`
3. Configure responsive breakpoints
4. Install required plugins:
   - Webflow Forms
   - Custom Code embed
   - Lottie animations

### Page Structure
```
├── Header
│   ├── Logo (Pixel art TUNOVA)
│   ├── Navigation (minimal)
│   └── Theme Switcher (4 variants)
├── Hero Section
│   ├── Animated "INSERT COIN" text
│   ├── Tagline: "The Future of Music is Retro"
│   └── CTA Button: "ENTER THE GRID"
├── Features Grid
│   ├── Music NFTs
│   ├── Retro Gaming
│   ├── Web3 Integration
│   └── Multi-role Platform
├── Pre-registration Section
│   ├── Form Modal
│   ├── Web3 Wallet Connect
│   └── User Counter
└── Footer
    ├── Social Links
    ├── Legal Pages
    └── ASCII Art Signature
```

### Custom CSS (Embed in Webflow)
```css
/* Win95 Retro Styling */
.win95-window {
  border: 2px outset #c0c0c0;
  background: #c0c0c0;
  font-family: 'MS Sans Serif', sans-serif;
}

.neon-grid {
  background-image: 
    linear-gradient(rgba(0,255,0,0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,0,0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridPulse 2s ease-in-out infinite alternate;
}

@keyframes gridPulse {
  0% { opacity: 0.3; }
  100% { opacity: 0.8; }
}

.insert-coin {
  font-family: 'Courier New', monospace;
  font-size: 2rem;
  color: #00ff00;
  text-shadow: 0 0 10px #00ff00;
  animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.neon-glow {
  box-shadow: 
    0 0 5px currentColor,
    0 0 10px currentColor,
    0 0 15px currentColor,
    0 0 20px currentColor;
}

/* Theme Variants */
.theme-day-classic {
  --bg-color: #008080;
  --text-color: #000000;
  --accent-color: #00ff00;
}

.theme-day-vibrant {
  --bg-color: #000040;
  --text-color: #00ffff;
  --accent-color: #ff00ff;
}

.theme-night-dark {
  --bg-color: #000000;
  --text-color: #00ff00;
  --accent-color: #00ffff;
}

.theme-night-matrix {
  --bg-color: #001100;
  --text-color: #00ff41;
  --accent-color: #ffffff;
}
```

### JavaScript Functionality (Custom Code)
```javascript
// Theme Switcher
const themes = ['day-classic', 'day-vibrant', 'night-dark', 'night-matrix'];
let currentTheme = 0;

function switchTheme() {
  document.body.className = `theme-${themes[currentTheme]}`;
  currentTheme = (currentTheme + 1) % themes.length;
}

// Auto theme rotation every 10 seconds
setInterval(switchTheme, 10000);

// Pre-registration Modal
function openPreRegModal() {
  document.getElementById('preRegModal').style.display = 'block';
}

function closePreRegModal() {
  document.getElementById('preRegModal').style.display = 'none';
}

// CAPTCHA Math Challenge
function generateCaptcha() {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  document.getElementById('captchaQuestion').textContent = `${num1} + ${num2} = ?`;
  document.getElementById('captchaAnswer').value = num1 + num2;
}

// Web3 Wallet Connection
async function connectWallet() {
  if (typeof window.ethereum !== 'undefined') {
    try {
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });
      document.getElementById('walletAddress').value = accounts[0];
      document.getElementById('passwordField').style.display = 'none';
      return accounts[0];
    } catch (error) {
      console.error('Wallet connection failed:', error);
    }
  } else {
    alert('Please install MetaMask to use Web3 features');
  }
}

// Real-time Price Ticker
async function updatePriceTicker() {
  try {
    // This would connect to your Cloudflare Worker
    const response = await fetch('/api/prices');
    const data = await response.json();
    
    document.getElementById('tunePrice').textContent = `TUNE: $${data.tune}`;
    document.getElementById('novaPrice').textContent = `NOVA: $${data.nova}`;
  } catch (error) {
    console.error('Price update failed:', error);
  }
}

// Update prices every 30 seconds
setInterval(updatePriceTicker, 30000);

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  generateCaptcha();
  updatePriceTicker();
  switchTheme();
});
```

## 🔗 Integrations

### Cloudflare Workers Integration
- **Endpoint**: `/api/validate-registration`
- **Purpose**: Validate CAPTCHA and wallet, store user data
- **Response**: Success/error with user count

### SendGrid Email Integration
- **Template**: Welcome email with retro ASCII art
- **Trigger**: Successful registration
- **Content**: Confirmation link and platform preview

### Supabase Database Schema
```sql
CREATE TABLE pre_registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  wallet_address VARCHAR(42),
  role VARCHAR(20) CHECK (role IN ('Fan', 'Artist', 'Producer', 'Investor')),
  created_at TIMESTAMP DEFAULT NOW(),
  confirmed BOOLEAN DEFAULT FALSE,
  referral_code VARCHAR(10)
);
```

## 🚀 Deployment

### Webflow Hosting
1. Publish to Webflow hosting
2. Configure custom domain
3. Enable SSL certificate
4. Set up redirects

### Alternative: Export and Deploy
1. Export Webflow code
2. Deploy to Netlify/Vercel
3. Configure environment variables
4. Set up CI/CD pipeline

## 📱 PWA Configuration

### Manifest.json
```json
{
  "name": "Tunova - Retro Music NFT Platform",
  "short_name": "Tunova",
  "description": "Enter the retro-futuristic world of music NFTs",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#000000",
  "theme_color": "#00ff00",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Service Worker
```javascript
const CACHE_NAME = 'tunova-landing-v1';
const urlsToCache = [
  '/',
  '/css/style.css',
  '/js/main.js',
  '/images/logo.png',
  '/sounds/coin-insert.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
```

## 🎵 Audio Integration

### Coin Insert Sound Effect
- **Format**: MP3, 44.1kHz, 16-bit
- **Duration**: 2 seconds
- **Trigger**: Modal open, form submission
- **Implementation**: Tone.js or Web Audio API

### Background Ambience
- **Track**: Retro synthwave loop
- **Volume**: 20% max, user controllable
- **Autoplay**: Disabled by default (user consent)

## 📊 Analytics & Tracking

### Events to Track
- Page views by theme variant
- Pre-registration conversions
- Wallet connection attempts
- Form abandonment points
- Theme preference patterns

### Implementation
- Google Analytics 4
- Mixpanel for detailed user behavior
- Custom events via Cloudflare Workers

## 🔧 Testing Checklist

- [ ] Responsive design on all devices
- [ ] Theme switching functionality
- [ ] Pre-registration form validation
- [ ] Web3 wallet integration
- [ ] CAPTCHA math challenge
- [ ] Email confirmation flow
- [ ] Price ticker updates
- [ ] PWA installation
- [ ] Offline functionality
- [ ] Performance optimization (Lighthouse >90)
- [ ] Accessibility compliance (WCAG 2.1)
- [ ] Cross-browser compatibility

## 🎯 Success Metrics

- **Performance**: Lighthouse score >90
- **Conversion**: Pre-registration rate >15%
- **Engagement**: Average session duration >2 minutes
- **Technical**: PWA installation rate >5%
- **Accessibility**: WCAG 2.1 AA compliance