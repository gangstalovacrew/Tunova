# 🚀 Deployment Guide - Tunova Platform

## Overview
This guide covers the complete deployment process for the Tunova platform, including all no-code services, integrations, and optimization strategies to achieve production-ready performance.

## 📋 Pre-Deployment Checklist

### Environment Setup
- [ ] All API keys configured in `.env` files
- [ ] Domain names registered and DNS configured
- [ ] SSL certificates obtained
- [ ] CDN configured (Cloudflare)
- [ ] Database backups scheduled
- [ ] Monitoring tools configured

### Service Accounts
- [ ] Webflow/Framer account with custom domain
- [ ] Bubble/Retool workspace configured
- [ ] Cloudflare Workers account with KV storage
- [ ] Supabase project with production database
- [ ] Moralis account with Web3 APIs
- [ ] SendGrid account with verified domain
- [ ] Voiceflow project published
- [ ] Shopify/Gumroad store configured
- [ ] Netlify/Vercel deployment ready

## 🌐 Domain & DNS Configuration

### Domain Structure
```
Primary Domain: tunova.app
├── www.tunova.app (Landing PWA)
├── app.tunova.app (Desktop SPA)
├── api.tunova.app (Cloudflare Workers)
├── cdn.tunova.app (Static Assets)
├── merch.tunova.app (E-commerce)
└── games.tunova.app (Gaming Console)
```

### Cloudflare DNS Setup
```bash
# A Records
tunova.app → 192.0.2.1 (Netlify/Vercel IP)
www.tunova.app → 192.0.2.1
app.tunova.app → 192.0.2.2 (Bubble/Retool)

# CNAME Records
api.tunova.app → tunova-api.workers.dev
cdn.tunova.app → tunova.netlify.app
merch.tunova.app → tunova-merch.myshopify.com
games.tunova.app → tunova-games.adalo.com

# MX Records (for SendGrid)
tunova.app → mx.sendgrid.net (Priority: 10)
```

## 📱 Landing PWA Deployment

### Webflow Deployment
1. **Publish to Webflow Hosting**
   ```bash
   # In Webflow Designer
   1. Click "Publish" button
   2. Select custom domain: www.tunova.app
   3. Configure SSL certificate
   4. Set up 301 redirects from apex domain
   ```

2. **Custom Code Integration**
   ```html
   <!-- Add to <head> -->
   <link rel="manifest" href="/manifest.json">
   <meta name="theme-color" content="#00ff00">
   <script src="https://unpkg.com/tone@latest/build/Tone.js"></script>
   
   <!-- Add before </body> -->
   <script src="/js/pwa-installer.js"></script>
   <script src="/js/web3-integration.js"></script>
   ```

3. **PWA Manifest Configuration**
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
         "type": "image/png",
         "purpose": "any maskable"
       },
       {
         "src": "/icons/icon-512.png",
         "sizes": "512x512",
         "type": "image/png",
         "purpose": "any maskable"
       }
     ]
   }
   ```

### Alternative: Netlify Deployment
```bash
# Build and deploy
npm run build:landing
netlify deploy --prod --dir=dist

# Configure redirects
echo "/* /index.html 200" > dist/_redirects

# Environment variables
netlify env:set WEBFLOW_API_TOKEN your_token_here
netlify env:set CLOUDFLARE_API_TOKEN your_token_here
```

## 🖥️ Desktop SPA Deployment

### Bubble Deployment
1. **App Configuration**
   ```json
   {
     "app_name": "tunova-desktop",
     "domain": "app.tunova.app",
     "plan": "professional",
     "features": {
       "custom_domain": true,
       "ssl": true,
       "api_workflows": true,
       "plugins": true
     }
   }
   ```

2. **Database Setup**
   ```sql
   -- Production database optimization
   CREATE INDEX idx_users_wallet ON users(wallet_address);
   CREATE INDEX idx_nfts_owner ON nfts(owner_id);
   CREATE INDEX idx_tracks_artist ON tracks(artist_id);
   CREATE INDEX idx_transactions_date ON transactions(created_date);
   ```

3. **Plugin Configuration**
   ```javascript
   // Web3 Connector Plugin
   const web3Config = {
     networks: {
       mainnet: {
         rpcUrl: process.env.MAINNET_RPC_URL,
         chainId: 1
       },
       polygon: {
         rpcUrl: process.env.POLYGON_RPC_URL,
         chainId: 137
       }
     },
     walletConnect: {
       projectId: process.env.WALLETCONNECT_PROJECT_ID
     }
   };
   ```

### Retool Alternative
```javascript
// Retool App Configuration
const retoolConfig = {
  appName: "Tunova Desktop",
  domain: "app.tunova.app",
  resources: [
    {
      name: "Supabase",
      type: "postgresql",
      host: process.env.SUPABASE_HOST,
      database: process.env.SUPABASE_DB,
      username: process.env.SUPABASE_USER,
      password: process.env.SUPABASE_PASSWORD
    },
    {
      name: "Moralis API",
      type: "rest_api",
      baseUrl: "https://deep-index.moralis.io/api/v2",
      headers: {
        "X-API-Key": process.env.MORALIS_API_KEY
      }
    }
  ]
};
```

## ☁️ Cloudflare Workers Deployment

### Wrangler Configuration
```toml
# wrangler.toml
name = "tunova-api"
main = "src/index.js"
compatibility_date = "2023-10-01"

[env.production]
vars = { ENVIRONMENT = "production" }
kv_namespaces = [
  { binding = "TUNOVA_KV", id = "your_production_kv_id" }
]

[env.staging]
vars = { ENVIRONMENT = "staging" }
kv_namespaces = [
  { binding = "TUNOVA_KV", id = "your_staging_kv_id" }
]

[[routes]]
pattern = "api.tunova.app/*"
zone_name = "tunova.app"
```

### Deployment Commands
```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Create KV namespace
wrangler kv:namespace create "TUNOVA_KV"

# Deploy to staging
wrangler publish --env staging

# Deploy to production
wrangler publish --env production

# Set secrets
wrangler secret put MORALIS_API_KEY --env production
wrangler secret put SENDGRID_API_KEY --env production
wrangler secret put SUPABASE_SERVICE_KEY --env production
```

### Worker Performance Optimization
```javascript
// Edge caching configuration
const cacheConfig = {
  browser: {
    maxAge: 300, // 5 minutes
    staleWhileRevalidate: 600 // 10 minutes
  },
  edge: {
    maxAge: 86400, // 24 hours
    staleWhileRevalidate: 172800 // 48 hours
  }
};

// Response caching
const cacheResponse = (response, cacheTime = 300) => {
  const newResponse = new Response(response.body, response);
  newResponse.headers.set('Cache-Control', `public, max-age=${cacheTime}`);
  newResponse.headers.set('CDN-Cache-Control', `public, max-age=${cacheTime * 4}`);
  return newResponse;
};
```

## 🗄️ Database Deployment (Supabase)

### Production Database Setup
```sql
-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE nfts ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Create indexes for performance
CREATE INDEX CONCURRENTLY idx_tracks_created_date ON tracks(created_date DESC);
CREATE INDEX CONCURRENTLY idx_nfts_price ON nfts(price) WHERE listed = true;
CREATE INDEX CONCURRENTLY idx_users_role ON users(role);

-- Set up real-time subscriptions
ALTER PUBLICATION supabase_realtime ADD TABLE tracks;
ALTER PUBLICATION supabase_realtime ADD TABLE nfts;
ALTER PUBLICATION supabase_realtime ADD TABLE game_scores;
```

### Database Migration
```javascript
// Supabase migration script
const migrationScript = `
-- Migration: Add gaming tables
CREATE TABLE game_scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  game_id TEXT NOT NULL,
  player_id UUID REFERENCES users(id),
  score INTEGER NOT NULL,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Migration: Add merch tables
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category TEXT,
  images TEXT[],
  inventory INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Migration: Add challenge system
CREATE TABLE user_challenges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  challenge_id TEXT NOT NULL,
  progress INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
`;
```

## 🤖 AI Assistant Deployment (Voiceflow)

### Voiceflow Project Setup
```bash
# Export Voiceflow project
curl -X GET "https://api.voiceflow.com/v2/projects/{project_id}/export" \
  -H "Authorization: {api_key}" \
  -o beatbunny-assistant.json

# Deploy to production
curl -X POST "https://api.voiceflow.com/v2/projects/{project_id}/versions" \
  -H "Authorization: {api_key}" \
  -H "Content-Type: application/json" \
  -d '{"name": "production", "variables": {...}}'
```

### Widget Integration
```html
<!-- BeatBunny Widget Integration -->
<script>
  window.voiceflow.chat.load({
    verify: { projectID: 'your_production_project_id' },
    url: 'https://general-runtime.voiceflow.com',
    versionID: 'production',
    assistant: {
      title: "BeatBunny Assistant",
      description: "Your retro-futuristic music guide",
      image: "https://cdn.tunova.app/beatbunny-avatar.png",
      color: "#00FFFF",
      launcher: "🐰"
    },
    session: {
      userID: window.userID || 'anonymous'
    }
  });
</script>
```

## 🛍️ E-commerce Deployment

### Shopify Store Setup
```bash
# Shopify CLI setup
npm install -g @shopify/cli @shopify/theme

# Create development store
shopify app create

# Configure webhook endpoints
shopify app generate webhook --type=orders/create
shopify app generate webhook --type=orders/paid
```

### Gumroad Integration
```javascript
// Gumroad webhook handler
const handleGumroadWebhook = async (request) => {
  const signature = request.headers.get('X-Gumroad-Signature');
  const payload = await request.text();
  
  // Verify webhook signature
  const expectedSignature = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(payload + process.env.GUMROAD_WEBHOOK_SECRET)
  );
  
  if (signature === expectedSignature) {
    const order = JSON.parse(payload);
    await processOrder(order);
  }
};
```

## 📊 Monitoring & Analytics

### Performance Monitoring
```javascript
// Sentry error tracking
import * as Sentry from "@sentry/browser";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  integrations: [
    new Sentry.BrowserTracing(),
  ],
  tracesSampleRate: 1.0,
});

// Custom performance metrics
const trackPerformance = (metricName, value) => {
  // Send to analytics
  gtag('event', 'timing_complete', {
    name: metricName,
    value: Math.round(value)
  });
  
  // Send to Mixpanel
  mixpanel.track('Performance Metric', {
    metric: metricName,
    value: value,
    timestamp: Date.now()
  });
};
```

### Lighthouse Optimization
```javascript
// Service Worker for PWA
const CACHE_NAME = 'tunova-v1';
const urlsToCache = [
  '/',
  '/css/main.css',
  '/js/main.js',
  '/images/logo.png',
  '/sounds/startup.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});
```

## 🔒 Security Configuration

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://unpkg.com https://cdn.jsdelivr.net;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' data: https: blob:;
  font-src 'self' https://fonts.gstatic.com;
  connect-src 'self' https://api.tunova.app wss://api.tunova.app;
  media-src 'self' blob: https://ipfs.io;
">
```

### Environment Variables Security
```bash
# Production environment variables
export NODE_ENV=production
export CORS_ORIGIN=https://tunova.app
export SESSION_SECRET=$(openssl rand -base64 32)
export JWT_SECRET=$(openssl rand -base64 32)
export ENCRYPTION_KEY=$(openssl rand -base64 32)

# Database connection with SSL
export DATABASE_URL="postgresql://user:pass@host:5432/db?sslmode=require"

# API keys (use secrets management)
export MORALIS_API_KEY="$(vault kv get -field=api_key secret/moralis)"
export SENDGRID_API_KEY="$(vault kv get -field=api_key secret/sendgrid)"
```

## 🚀 CI/CD Pipeline

### GitHub Actions Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy Tunova Platform

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npm run lint

  deploy-landing:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - run: npm run build:landing
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=dist
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}

  deploy-workers:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: cloudflare/wrangler-action@2.0.0
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          command: publish --env production
```

## 📈 Performance Targets

### Lighthouse Scores
- **Performance**: ≥90
- **Accessibility**: ≥90
- **Best Practices**: ≥90
- **SEO**: ≥90
- **PWA**: ≥90

### Core Web Vitals
- **First Contentful Paint (FCP)**: <1.8s
- **Largest Contentful Paint (LCP)**: <2.5s
- **First Input Delay (FID)**: <100ms
- **Cumulative Layout Shift (CLS)**: <0.1

### API Performance
- **Response Time**: <200ms (95th percentile)
- **Uptime**: >99.9%
- **Error Rate**: <0.1%
- **Throughput**: >1000 requests/second

## 🔄 Backup & Recovery

### Database Backups
```bash
# Automated daily backups
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump $DATABASE_URL | gzip > "backup_${DATE}.sql.gz"
aws s3 cp "backup_${DATE}.sql.gz" s3://tunova-backups/database/
```

### Asset Backups
```bash
# IPFS pinning backup
#!/bin/bash
for hash in $(cat ipfs_hashes.txt); do
  ipfs pin add $hash
done

# Sync to backup IPFS node
ipfs-cluster-ctl pin add --replication-factor-min 3 $hash
```

## 🎯 Go-Live Checklist

### Final Verification
- [ ] All domains resolving correctly
- [ ] SSL certificates valid and auto-renewing
- [ ] Database migrations completed
- [ ] API endpoints responding correctly
- [ ] Web3 integrations working
- [ ] Email notifications sending
- [ ] Payment processing functional
- [ ] Gaming console operational
- [ ] Mobile responsiveness verified
- [ ] Cross-browser compatibility tested
- [ ] Performance targets met
- [ ] Security headers configured
- [ ] Monitoring alerts configured
- [ ] Backup systems operational
- [ ] Documentation updated
- [ ] Team training completed

### Launch Sequence
1. **T-24h**: Final staging environment testing
2. **T-12h**: Database migration to production
3. **T-6h**: DNS propagation verification
4. **T-2h**: Final smoke tests
5. **T-1h**: Team standby
6. **T-0**: Launch announcement
7. **T+1h**: Monitor metrics and user feedback
8. **T+24h**: Post-launch review and optimization

## 📞 Support & Maintenance

### Monitoring Dashboard
- **Uptime**: StatusPage.io integration
- **Performance**: New Relic/DataDog
- **Errors**: Sentry error tracking
- **Analytics**: Google Analytics + Mixpanel
- **User Feedback**: Intercom/Zendesk

### Maintenance Schedule
- **Daily**: Automated backups and health checks
- **Weekly**: Performance review and optimization
- **Monthly**: Security updates and dependency upgrades
- **Quarterly**: Feature releases and major updates

🎵 **Congratulations! Tunova is now live and ready to revolutionize the retro-futuristic music NFT space!** 🎵