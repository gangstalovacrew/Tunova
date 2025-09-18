# 🛍️ Merch Store & Retro Gaming Console

## Overview
The Merch & Console section combines physical merchandise sales with an authentic retro gaming experience, featuring pixel-art merchandise and 5 music-themed minigames in a cartridge-based console interface.

## 🛍️ Merch Zone

### Store Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ 🛍️ TUNOVA MERCH STORE                          Cart: 3 items    │
├─────────────────────────────────────────────────────────────────┤
│ CATEGORIES: [All] [Apparel] [Posters] [Vinyl] [Accessories]     │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│ │ [T-SHIRT]   │ │ [HOODIE]    │ │ [POSTER]    │ │ [VINYL]     │ │
│ │ Neon Grid   │ │ Synthwave   │ │ Retro Wave  │ │ Best of     │ │
│ │ Tee         │ │ Dreams      │ │ Art Print   │ │ Tunova      │ │
│ │ $25.99      │ │ $45.99      │ │ $15.99      │ │ $29.99      │ │
│ │ [ADD CART]  │ │ [ADD CART]  │ │ [ADD CART]  │ │ [ADD CART]  │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
│                                                                 │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│ │ [STICKER]   │ │ [MUG]       │ │ [KEYCHAIN]  │ │ [PATCH]     │ │
│ │ Pack        │ │ Pixel Art   │ │ Cassette    │ │ Embroidered │ │
│ │ (10 pcs)    │ │ Logo        │ │ Tape        │ │ Logo        │ │
│ │ $12.99      │ │ $18.99      │ │ $8.99       │ │ $6.99       │ │
│ │ [ADD CART]  │ │ [ADD CART]  │ │ [ADD CART]  │ │ [ADD CART]  │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│ [CHECKOUT WIZARD] [WISHLIST] [SIZE GUIDE] [SHIPPING INFO]       │
└─────────────────────────────────────────────────────────────────┘
```

### Product Categories

#### Apparel
- **Pixel Art T-Shirts**: Retro gaming-inspired designs
- **Neon Grid Hoodies**: Glow-in-the-dark grid patterns
- **Synthwave Tank Tops**: 80s aesthetic with neon colors
- **Retro Caps**: Snapback and trucker styles
- **Cyberpunk Jackets**: Limited edition bomber jackets

#### Posters & Art
- **Album Art Prints**: High-quality reproductions of NFT artwork
- **Neon Grid Posters**: Geometric patterns and cityscapes
- **Artist Collaborations**: Limited edition prints
- **Holographic Stickers**: Iridescent logo and character stickers
- **Pixel Art Prints**: 8-bit style artwork

#### Vinyl & Music
- **Compilation Albums**: Best of Tunova collections
- **Artist Pressings**: Limited edition colored vinyl
- **Cassette Tapes**: Authentic retro format releases
- **Digital Downloads**: High-quality FLAC bundles
- **Exclusive Tracks**: Merch-only bonus content

### Shopify Lite Integration
```javascript
// Shopify Buy SDK Integration
const ShopifyMerchStore = {
  client: null,
  
  init() {
    this.client = ShopifyBuy.buildClient({
      domain: 'tunova-merch.myshopify.com',
      storefrontAccessToken: process.env.SHOPIFY_STOREFRONT_TOKEN
    });
  },
  
  async getProducts() {
    return await this.client.product.fetchAll();
  },
  
  async addToCart(variantId, quantity = 1) {
    const checkout = await this.client.checkout.create();
    const lineItemsToAdd = [{
      variantId: variantId,
      quantity: quantity
    }];
    
    return await this.client.checkout.addLineItems(checkout.id, lineItemsToAdd);
  },
  
  async updateCart(checkoutId, lineItems) {
    return await this.client.checkout.updateLineItems(checkoutId, lineItems);
  },
  
  getCheckoutUrl(checkout) {
    return checkout.webUrl;
  }
};
```

### Gumroad Alternative Integration
```javascript
// Gumroad API Integration
const GumroadMerchStore = {
  baseUrl: 'https://api.gumroad.com/v2',
  accessToken: process.env.GUMROAD_ACCESS_TOKEN,
  
  async getProducts() {
    const response = await fetch(`${this.baseUrl}/products`, {
      headers: {
        'Authorization': `Bearer ${this.accessToken}`
      }
    });
    return await response.json();
  },
  
  async createProduct(productData) {
    const response = await fetch(`${this.baseUrl}/products`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(productData)
    });
    return await response.json();
  },
  
  generatePurchaseUrl(productId, customFields = {}) {
    const params = new URLSearchParams({
      product_id: productId,
      ...customFields
    });
    return `https://gum.co/${productId}?${params.toString()}`;
  }
};
```

## 🎮 Retro Gaming Console

### Console Interface
```
┌─────────────────────────────────────────────────────────────────┐
│ 🎮 TUNOVA RETRO CONSOLE                        High Score: 9,999 │
├─────────────────────────────────────────────────────────────────┤
│                    INSERT CARTRIDGE                             │
│                                                                 │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│ │   MUSIC     │ │   RHYTHM    │ │    BEAT     │ │    TUNE     │ │
│ │   TETRIS    │ │   RUNNER    │ │   TOWER     │ │    RPG      │ │
│ │             │ │             │ │             │ │             │ │
│ │ [PLAY NOW]  │ │ [PLAY NOW]  │ │ [PLAY NOW]  │ │ [PLAY NOW]  │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
│                                                                 │
│ ┌─────────────┐                                                 │
│ │   SOUND     │     CONTROLS:                                   │
│ │   RACER     │     ←→↑↓ Arrow Keys                            │
│ │             │     SPACE: Action                               │
│ │ [PLAY NOW]  │     ESC: Pause/Menu                            │
│ └─────────────┘     ENTER: Start                               │
├─────────────────────────────────────────────────────────────────┤
│ [LEADERBOARD] [ACHIEVEMENTS] [SETTINGS] [SOUND: ON] [FULLSCREEN]│
└─────────────────────────────────────────────────────────────────┘
```

### Game Descriptions

#### 1. Music Tetris
- **Concept**: Classic Tetris with music-themed blocks
- **Mechanics**: Blocks shaped like musical notes and instruments
- **Audio**: Background music changes tempo based on level
- **Scoring**: Bonus points for completing lines to the beat
- **Special**: NFT rewards for high scores

#### 2. Rhythm Runner
- **Concept**: Endless runner synchronized to music
- **Mechanics**: Jump and slide to avoid obstacles on beat
- **Audio**: Player's music collection as soundtrack
- **Scoring**: Combo multipliers for perfect timing
- **Special**: Unlock new tracks by reaching milestones

#### 3. Beat Tower
- **Concept**: Tower defense with rhythm-based attacks
- **Mechanics**: Place musical instrument towers that attack on beat
- **Audio**: Each tower adds to the musical composition
- **Scoring**: Efficiency bonuses for rhythmic precision
- **Special**: Custom tower designs as NFT rewards

#### 4. Tune RPG
- **Concept**: Turn-based RPG with music-based combat
- **Mechanics**: Attack timing affects damage output
- **Audio**: Battle music adapts to player actions
- **Scoring**: Experience points for musical accuracy
- **Special**: Rare equipment NFTs for completing quests

#### 5. Sound Racer
- **Concept**: Racing game where music affects vehicle performance
- **Mechanics**: Car speed and handling change with music tempo
- **Audio**: Dynamic soundtrack mixing based on race position
- **Scoring**: Lap times improved by staying in rhythm
- **Special**: Custom car skins as NFT prizes

### Buildbox Implementation
```javascript
// Buildbox Game Configuration
const BuildboxGames = {
  musicTetris: {
    template: 'puzzle',
    assets: {
      blocks: 'musical-note-blocks.png',
      background: 'neon-grid-bg.png',
      sounds: 'tetris-music-pack.wav'
    },
    mechanics: {
      gravity: 'standard',
      rotation: 'musical-note-rotation',
      scoring: 'rhythm-bonus-system'
    }
  },
  
  rhythmRunner: {
    template: 'endless-runner',
    assets: {
      character: 'neon-runner-sprite.png',
      obstacles: 'synth-obstacles.png',
      background: 'cyberpunk-city.png'
    },
    mechanics: {
      movement: 'rhythm-based-jumping',
      obstacles: 'beat-synchronized',
      powerups: 'music-themed'
    }
  },
  
  beatTower: {
    template: 'tower-defense',
    assets: {
      towers: 'instrument-towers.png',
      enemies: 'sound-wave-enemies.png',
      effects: 'musical-attack-fx.png'
    },
    mechanics: {
      placement: 'grid-based',
      attacks: 'rhythm-synchronized',
      upgrades: 'instrument-evolution'
    }
  }
};
```

### Adalo Games Alternative
```json
{
  "adalo_games_config": {
    "app_name": "Tunova Arcade",
    "theme": "retro_gaming",
    "games": [
      {
        "name": "Music Tetris",
        "type": "puzzle",
        "screens": [
          "game_screen",
          "high_scores",
          "settings"
        ],
        "components": [
          "game_canvas",
          "score_display",
          "next_piece_preview",
          "pause_button"
        ]
      },
      {
        "name": "Rhythm Runner",
        "type": "arcade",
        "screens": [
          "game_screen",
          "character_select",
          "track_select"
        ],
        "components": [
          "game_canvas",
          "distance_counter",
          "combo_display",
          "power_up_indicator"
        ]
      }
    ]
  }
}
```

### Game Engine Integration
```javascript
// Phaser.js Game Engine Setup
class TunovaGameEngine {
  constructor() {
    this.config = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      backgroundColor: '#000000',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 300 },
          debug: false
        }
      },
      audio: {
        disableWebAudio: false
      }
    };
  }
  
  initMusicTetris() {
    const game = new Phaser.Game({
      ...this.config,
      scene: [MusicTetrisScene]
    });
    return game;
  }
  
  initRhythmRunner() {
    const game = new Phaser.Game({
      ...this.config,
      scene: [RhythmRunnerScene]
    });
    return game;
  }
}

// Music Tetris Game Scene
class MusicTetrisScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MusicTetris' });
    this.grid = [];
    this.currentPiece = null;
    this.score = 0;
    this.level = 1;
    this.beatTimer = 0;
  }
  
  preload() {
    this.load.image('note-block', 'assets/note-block.png');
    this.load.image('treble-block', 'assets/treble-block.png');
    this.load.audio('background-music', 'assets/tetris-theme.mp3');
    this.load.audio('line-clear', 'assets/line-clear.wav');
  }
  
  create() {
    this.initGrid();
    this.spawnPiece();
    this.setupControls();
    this.startBackgroundMusic();
  }
  
  update(time, delta) {
    this.updateBeatTimer(delta);
    this.updatePieceFall();
    this.checkLineClear();
  }
  
  updateBeatTimer(delta) {
    this.beatTimer += delta;
    const beatInterval = 60000 / (120 + this.level * 10); // BPM increases with level
    
    if (this.beatTimer >= beatInterval) {
      this.beatTimer = 0;
      this.onBeat();
    }
  }
  
  onBeat() {
    // Visual beat indicator
    this.cameras.main.flash(100, 0, 255, 0, false);
    
    // Bonus scoring for actions on beat
    if (this.actionOnBeat) {
      this.score += 50;
      this.actionOnBeat = false;
    }
  }
}
```

## 🏆 Achievement System

### Gaming Achievements
```javascript
const gameAchievements = {
  musicTetris: [
    {
      id: 'tetris_master',
      name: 'Tetris Master',
      description: 'Clear 4 lines simultaneously',
      reward: 'Rare NFT Block',
      points: 1000
    },
    {
      id: 'rhythm_perfect',
      name: 'Perfect Rhythm',
      description: 'Complete 10 moves exactly on beat',
      reward: 'Rhythm Master Badge',
      points: 500
    }
  ],
  rhythmRunner: [
    {
      id: 'marathon_runner',
      name: 'Marathon Runner',
      description: 'Run 10,000 meters without missing a beat',
      reward: 'Golden Sneakers NFT',
      points: 2000
    }
  ],
  beatTower: [
    {
      id: 'symphony_conductor',
      name: 'Symphony Conductor',
      description: 'Complete a level using only orchestral towers',
      reward: 'Conductor\'s Baton NFT',
      points: 1500
    }
  ]
};
```

### Leaderboard System
```javascript
const LeaderboardManager = {
  async submitScore(gameId, playerId, score, metadata = {}) {
    const scoreData = {
      game_id: gameId,
      player_id: playerId,
      score: score,
      metadata: metadata,
      timestamp: new Date().toISOString()
    };
    
    // Submit to Supabase
    const { data, error } = await supabase
      .from('game_scores')
      .insert([scoreData]);
    
    if (!error) {
      this.checkForNewRecord(gameId, score);
      this.updatePlayerStats(playerId, gameId, score);
    }
    
    return { data, error };
  },
  
  async getLeaderboard(gameId, limit = 10) {
    const { data, error } = await supabase
      .from('game_scores')
      .select(`
        score,
        player_id,
        players(username, avatar),
        timestamp
      `)
      .eq('game_id', gameId)
      .order('score', { ascending: false })
      .limit(limit);
    
    return { data, error };
  },
  
  async checkForNewRecord(gameId, score) {
    const { data } = await supabase
      .from('game_records')
      .select('high_score')
      .eq('game_id', gameId)
      .single();
    
    if (!data || score > data.high_score) {
      await this.setNewRecord(gameId, score);
      this.celebrateNewRecord();
    }
  }
};
```

## 🔧 No-Code Integration

### Bubble E-commerce Setup
```json
{
  "bubble_ecommerce": {
    "data_types": [
      {
        "name": "Product",
        "fields": [
          {"name": "title", "type": "text"},
          {"name": "description", "type": "text"},
          {"name": "price", "type": "number"},
          {"name": "images", "type": "image", "list": true},
          {"name": "category", "type": "text"},
          {"name": "inventory", "type": "number"},
          {"name": "sku", "type": "text"}
        ]
      },
      {
        "name": "Order",
        "fields": [
          {"name": "customer", "type": "User"},
          {"name": "products", "type": "Product", "list": true},
          {"name": "total", "type": "number"},
          {"name": "status", "type": "text"},
          {"name": "shipping_address", "type": "text"}
        ]
      }
    ],
    "workflows": [
      {
        "name": "Add to Cart",
        "trigger": "Button Click",
        "actions": ["Create Cart Item", "Update Cart Total"]
      },
      {
        "name": "Process Payment",
        "trigger": "Button Click",
        "actions": ["Stripe Payment", "Create Order", "Send Confirmation"]
      }
    ]
  }
}
```

### Webflow E-commerce Integration
```javascript
// Webflow E-commerce API
const WebflowEcommerce = {
  siteId: process.env.WEBFLOW_SITE_ID,
  apiToken: process.env.WEBFLOW_API_TOKEN,
  
  async getProducts() {
    const response = await fetch(
      `https://api.webflow.com/sites/${this.siteId}/products`,
      {
        headers: {
          'Authorization': `Bearer ${this.apiToken}`,
          'Accept-Version': '1.0.0'
        }
      }
    );
    return await response.json();
  },
  
  async createOrder(orderData) {
    const response = await fetch(
      `https://api.webflow.com/sites/${this.siteId}/orders`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiToken}`,
          'Accept-Version': '1.0.0',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      }
    );
    return await response.json();
  }
};
```

## 📦 Fulfillment & Shipping

### Print-on-Demand Integration
```javascript
// Printful API Integration
const PrintfulFulfillment = {
  apiKey: process.env.PRINTFUL_API_KEY,
  baseUrl: 'https://api.printful.com',
  
  async createOrder(orderData) {
    const response = await fetch(`${this.baseUrl}/orders`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        recipient: orderData.shipping,
        items: orderData.items.map(item => ({
          variant_id: item.variant_id,
          quantity: item.quantity,
          files: item.design_files
        }))
      })
    });
    
    return await response.json();
  },
  
  async getShippingRates(orderData) {
    const response = await fetch(`${this.baseUrl}/shipping/rates`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });
    
    return await response.json();
  }
};
```

## 🎯 Success Metrics

### Merch Store KPIs
- **Conversion Rate**: >3% of platform users make purchases
- **Average Order Value**: >$35 per transaction
- **Customer Satisfaction**: >4.5/5 rating
- **Return Rate**: <5% of orders

### Gaming Console KPIs
- **Daily Active Gamers**: >40% of platform users
- **Session Duration**: >15 minutes average
- **High Score Submissions**: >60% of players submit scores
- **Achievement Completion**: >25% earn at least one achievement

### Cross-Platform Integration
- **NFT Rewards**: >20% of gaming achievements result in NFT claims
- **Merch-to-Game**: >15% of merch buyers also play games
- **Community Engagement**: >50% participate in leaderboards