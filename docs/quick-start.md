# 🚀 Quick Start Guide - Tunova Platform

## Welcome to the Retro-Future of Music! 🎵

This guide will help you get the Tunova platform up and running using no-code tools and free services. Follow these steps to deploy your own retro-futuristic music NFT platform.

## 📋 Prerequisites

### Required Accounts (All Free Tiers Available)
- [ ] **GitHub** - Code repository and CI/CD
- [ ] **Webflow** or **Framer** - Landing page design
- [ ] **Bubble** or **Retool** - Main application
- [ ] **Cloudflare** - Workers and CDN
- [ ] **Supabase** - Database and backend
- [ ] **Moralis** - Web3 and NFT functionality
- [ ] **SendGrid** - Email notifications
- [ ] **Voiceflow** - AI assistant
- [ ] **Shopify Lite** or **Gumroad** - E-commerce
- [ ] **Netlify** or **Vercel** - Static hosting

### Domain Setup
1. Register domain: `tunova.app` (or your preferred domain)
2. Configure DNS with Cloudflare
3. Set up subdomains:
   - `www.tunova.app` - Landing page
   - `app.tunova.app` - Main application
   - `api.tunova.app` - API endpoints
   - `merch.tunova.app` - Merchandise store

## 🏗️ Step-by-Step Setup

### Step 1: Clone and Configure Repository

```bash
# Clone the repository
git clone https://github.com/gangstalovacrew/Tunova.git
cd Tunova

# Copy environment template
cp .env.example .env

# Install dependencies
npm install
```

### Step 2: Configure Environment Variables

Edit `.env` file with your API keys:

```env
# Web3 & Blockchain
MORALIS_API_KEY=your_moralis_api_key
ALCHEMY_API_KEY=your_alchemy_api_key
WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id

# Communication
SENDGRID_API_KEY=your_sendgrid_api_key
VOICEFLOW_API_KEY=your_voiceflow_api_key

# Database & Storage
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
PINATA_API_KEY=your_pinata_api_key

# E-commerce
SHOPIFY_ACCESS_TOKEN=your_shopify_token
STRIPE_PUBLISHABLE_KEY=your_stripe_key

# Infrastructure
CLOUDFLARE_API_TOKEN=your_cloudflare_token
NETLIFY_ACCESS_TOKEN=your_netlify_token
```

### Step 3: Set Up Landing Page (Webflow)

1. **Create Webflow Account**
   - Go to [webflow.com](https://webflow.com)
   - Create free account
   - Start with blank template

2. **Import Design System**
   ```bash
   # Use the provided Webflow configuration
   # File: landing-pwa/webflow-config.json
   ```

3. **Configure Custom Domain**
   - In Webflow: Settings → Hosting → Custom Domain
   - Add: `www.tunova.app`
   - Configure SSL certificate

4. **Add Custom Code**
   ```html
   <!-- In Webflow: Settings → Custom Code → Head -->
   <script src="https://unpkg.com/tone@latest/build/Tone.js"></script>
   <link rel="manifest" href="/manifest.json">
   <meta name="theme-color" content="#00ff00">
   ```

### Step 4: Set Up Main Application (Bubble)

1. **Create Bubble Account**
   - Go to [bubble.io](https://bubble.io)
   - Create free account
   - Choose "Start from scratch"

2. **Import App Structure**
   ```bash
   # Use the provided Bubble configuration
   # File: desktop-spa/bubble-config.json
   ```

3. **Configure Database**
   - Create data types: User, Track, NFT, etc.
   - Set up privacy rules
   - Configure API connections

4. **Deploy to Custom Domain**
   - Upgrade to paid plan for custom domain
   - Configure: `app.tunova.app`

### Step 5: Deploy Cloudflare Workers

1. **Install Wrangler CLI**
   ```bash
   npm install -g wrangler
   wrangler login
   ```

2. **Configure Worker**
   ```bash
   cd integrations/cloudflare-workers
   
   # Create KV namespace
   wrangler kv:namespace create "TUNOVA_KV"
   
   # Update wrangler.toml with your KV ID
   # Deploy to production
   wrangler publish --env production
   ```

3. **Set Secrets**
   ```bash
   wrangler secret put MORALIS_API_KEY --env production
   wrangler secret put SENDGRID_API_KEY --env production
   wrangler secret put SUPABASE_SERVICE_KEY --env production
   ```

### Step 6: Configure Database (Supabase)

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Note your project URL and API keys

2. **Run Database Migrations**
   ```sql
   -- Create tables (run in Supabase SQL editor)
   CREATE TABLE users (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     email VARCHAR(255) UNIQUE NOT NULL,
     wallet_address VARCHAR(42),
     role VARCHAR(20),
     created_at TIMESTAMP DEFAULT NOW()
   );
   
   CREATE TABLE tracks (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     title TEXT NOT NULL,
     artist_id UUID REFERENCES users(id),
     file_url TEXT,
     metadata JSONB,
     created_at TIMESTAMP DEFAULT NOW()
   );
   
   CREATE TABLE nfts (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     contract_address TEXT,
     token_id INTEGER,
     owner_id UUID REFERENCES users(id),
     metadata JSONB,
     price DECIMAL(18,8),
     listed BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

### Step 7: Set Up BeatBunny Assistant (Voiceflow)

1. **Create Voiceflow Account**
   - Go to [voiceflow.com](https://voiceflow.com)
   - Create free account
   - Import assistant configuration

2. **Configure Intents and Responses**
   ```bash
   # Use the provided configuration
   # File: beatbunny-assistant/README.md
   ```

3. **Deploy and Integrate**
   ```html
   <!-- Add to your website -->
   <script src="https://cdn.voiceflow.com/widget/bundle.mjs"></script>
   <script>
     window.voiceflow.chat.load({
       verify: { projectID: 'your_project_id' },
       url: 'https://general-runtime.voiceflow.com',
       versionID: 'production'
     });
   </script>
   ```

### Step 8: Configure E-commerce (Shopify Lite)

1. **Create Shopify Account**
   - Go to [shopify.com](https://shopify.com)
   - Start free trial
   - Choose Shopify Lite plan

2. **Set Up Products**
   - Add merchandise products
   - Configure payment methods
   - Set up shipping rates

3. **Integrate Buy Button**
   ```javascript
   // Add to your website
   ShopifyBuy.buildClient({
     domain: 'your-shop.myshopify.com',
     storefrontAccessToken: 'your_storefront_token'
   });
   ```

### Step 9: Deploy and Go Live

1. **Deploy Landing Page**
   ```bash
   # Build and deploy to Netlify
   npm run build:landing
   netlify deploy --prod --dir=dist
   ```

2. **Configure DNS**
   ```bash
   # In Cloudflare DNS
   A    tunova.app         → 192.0.2.1 (Netlify IP)
   CNAME www.tunova.app    → tunova.netlify.app
   CNAME app.tunova.app    → your-app.bubbleapps.io
   CNAME api.tunova.app    → tunova-api.workers.dev
   ```

3. **Test Everything**
   - [ ] Landing page loads correctly
   - [ ] Pre-registration form works
   - [ ] Desktop app accessible
   - [ ] API endpoints responding
   - [ ] Web3 wallet connection
   - [ ] BeatBunny assistant active
   - [ ] E-commerce functional

## 🎯 Quick Verification Checklist

### Landing Page (www.tunova.app)
- [ ] Page loads with retro Win95 theme
- [ ] Neon grid animation working
- [ ] "INSERT COIN" text blinking
- [ ] Pre-registration modal opens
- [ ] Web3 wallet connection works
- [ ] CAPTCHA math challenge (5+3=8)
- [ ] Email confirmation sent
- [ ] Price ticker updating

### Desktop App (app.tunova.app)
- [ ] Boot sequence plays
- [ ] Desktop interface loads
- [ ] Icons are draggable
- [ ] Windows can be opened/closed
- [ ] Taskbar functional
- [ ] Audio players work
- [ ] NFT gallery displays
- [ ] Gaming console accessible

### API (api.tunova.app)
- [ ] Health check: `/api/health`
- [ ] Price data: `/api/prices`
- [ ] User registration: `/api/register`
- [ ] WebSocket connection working
- [ ] Real-time updates functional

### BeatBunny Assistant
- [ ] Widget appears on pages
- [ ] Chat interface opens
- [ ] Responds to greetings
- [ ] Language detection works
- [ ] Voice input/output functional
- [ ] Provides helpful guidance

## 🔧 Troubleshooting

### Common Issues

**Landing page not loading**
- Check DNS propagation (24-48 hours)
- Verify SSL certificate
- Check Netlify deployment logs

**API endpoints not responding**
- Verify Cloudflare Worker deployment
- Check environment variables
- Review Worker logs in dashboard

**Database connection issues**
- Confirm Supabase project URL
- Check API key permissions
- Verify RLS policies

**Web3 features not working**
- Validate Moralis API key
- Check network configuration
- Verify smart contract addresses

**BeatBunny not responding**
- Confirm Voiceflow project published
- Check API key and project ID
- Verify widget integration code

### Getting Help

1. **Documentation**: Check `/docs` folder for detailed guides
2. **GitHub Issues**: Report bugs and request features
3. **Discord Community**: Join our developer community
4. **Email Support**: Contact team@tunova.app

## 🎉 Congratulations!

You've successfully deployed the Tunova platform! Your retro-futuristic music NFT platform is now live and ready for users.

### Next Steps

1. **Customize Design**: Modify colors, fonts, and layouts
2. **Add Content**: Upload demo tracks and artwork
3. **Configure Analytics**: Set up tracking and monitoring
4. **Launch Marketing**: Announce your platform
5. **Gather Feedback**: Iterate based on user input

### Success Metrics to Monitor

- **User Registration**: Track pre-registration conversions
- **Engagement**: Monitor session duration and interactions
- **Performance**: Lighthouse scores >90
- **Uptime**: Maintain >99.9% availability
- **User Satisfaction**: Collect feedback and ratings

## 🎵 Welcome to the Future of Music!

```
░▒▓█ TUNOVA PLATFORM DEPLOYED SUCCESSFULLY █▓▒░

Ready to revolutionize the music industry with retro-futuristic style!

INSERT COIN TO CONTINUE...
```

---

**Need help?** Check our [full documentation](./README.md) or join our [Discord community](https://discord.gg/tunova).