# 🎵 Multimedia Players - Retro Audio & Video

## Overview
The multimedia players bring authentic retro aesthetics to modern audio and video playback, featuring a pixel-perfect cassette tape player and VHS video player with NFT minting capabilities.

## 📼 Cassette Audio Player

### Design Specifications
- **Dimensions**: 400x200px authentic cassette deck replica
- **Materials**: Brushed metal texture with neon accents
- **Colors**: Gunmetal gray (#2a2a2a) with electric green highlights
- **Typography**: Digital LCD font for displays

### Visual Components
```
┌─────────────────────────────────────────────────────────┐
│  ◄◄  ■  ►  ►►  ⏸  🔴                    [VU] [VU]      │
│                                                         │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │  ●    TUNOVA    │  │    ●    SIDE    │   ♪ ♫ ♪     │
│  │     RECORDS     │  │      B          │              │
│  │                 │  │                 │   [████▌   ] │
│  └─────────────────┘  └─────────────────┘   VOLUME     │
│                                                         │
│  00:00 / 03:42        STEREO        [MINT NFT]         │
└─────────────────────────────────────────────────────────┘
```

### Features
- **Authentic Controls**: Rewind, Stop, Play, Fast Forward, Pause, Record
- **VU Meters**: Real-time audio level visualization
- **Tape Animation**: Rotating reels during playback
- **LCD Display**: Track time, title, and status
- **Volume Slider**: Retro-styled volume control
- **Mint Button**: One-click NFT creation from current track

### Implementation (No-Code Plugin)

#### HTML Structure
```html
<div class="cassette-player" id="cassettePlayer">
  <!-- Control Panel -->
  <div class="control-panel">
    <button class="control-btn rewind" onclick="rewind()">◄◄</button>
    <button class="control-btn stop" onclick="stop()">■</button>
    <button class="control-btn play" onclick="togglePlay()">►</button>
    <button class="control-btn ff" onclick="fastForward()">►►</button>
    <button class="control-btn pause" onclick="pause()">⏸</button>
    <button class="control-btn record" onclick="record()">🔴</button>
    
    <!-- VU Meters -->
    <div class="vu-meters">
      <div class="vu-meter left">
        <div class="vu-bar" id="vuLeft"></div>
      </div>
      <div class="vu-meter right">
        <div class="vu-bar" id="vuRight"></div>
      </div>
    </div>
  </div>
  
  <!-- Tape Deck -->
  <div class="tape-deck">
    <div class="tape-reel left" id="leftReel">
      <div class="reel-center">●</div>
    </div>
    <div class="tape-label">
      <div class="label-text">TUNOVA RECORDS</div>
      <div class="track-title" id="trackTitle">Loading...</div>
    </div>
    <div class="tape-reel right" id="rightReel">
      <div class="reel-center">●</div>
    </div>
  </div>
  
  <!-- Display Panel -->
  <div class="display-panel">
    <div class="time-display">
      <span id="currentTime">00:00</span> / <span id="totalTime">00:00</span>
    </div>
    <div class="status-display">STEREO</div>
    <button class="mint-btn neon-glow" onclick="mintTrackNFT()">MINT NFT</button>
  </div>
  
  <!-- Volume Control -->
  <div class="volume-control">
    <input type="range" id="volumeSlider" min="0" max="100" value="50" 
           oninput="setVolume(this.value)">
    <div class="volume-label">VOLUME</div>
  </div>
  
  <!-- Hidden Audio Element -->
  <audio id="audioPlayer" preload="metadata"></audio>
</div>
```

#### CSS Styling
```css
.cassette-player {
  width: 400px;
  height: 200px;
  background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
  border: 2px solid #444;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 
    inset 0 1px 0 rgba(255,255,255,0.1),
    0 4px 8px rgba(0,0,0,0.3);
  font-family: 'Orbitron', monospace;
  position: relative;
}

.control-panel {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 15px;
}

.control-btn {
  width: 30px;
  height: 30px;
  background: #333;
  border: 1px solid #555;
  border-radius: 4px;
  color: #00ff00;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.control-btn:hover {
  background: #444;
  box-shadow: 0 0 8px rgba(0,255,0,0.3);
}

.control-btn:active {
  transform: translateY(1px);
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.3);
}

.control-btn.active {
  background: #00ff00;
  color: #000;
  box-shadow: 0 0 12px rgba(0,255,0,0.6);
}

.vu-meters {
  display: flex;
  gap: 4px;
  margin-left: auto;
}

.vu-meter {
  width: 20px;
  height: 60px;
  background: #111;
  border: 1px solid #333;
  border-radius: 2px;
  position: relative;
  overflow: hidden;
}

.vu-bar {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: linear-gradient(
    to top,
    #00ff00 0%,
    #ffff00 70%,
    #ff0000 100%
  );
  transition: height 0.1s ease;
}

.tape-deck {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.tape-reel {
  width: 40px;
  height: 40px;
  background: radial-gradient(circle, #333 30%, #222 70%);
  border: 2px solid #444;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.tape-reel.spinning {
  animation: spin 2s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.reel-center {
  color: #666;
  font-size: 12px;
}

.tape-label {
  flex: 1;
  background: #f0f0f0;
  color: #000;
  padding: 8px;
  border-radius: 4px;
  text-align: center;
  font-size: 10px;
  font-weight: bold;
}

.track-title {
  margin-top: 4px;
  font-size: 8px;
  color: #666;
}

.display-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #000;
  color: #00ff00;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-family: 'Courier New', monospace;
}

.mint-btn {
  background: linear-gradient(45deg, #ff00ff, #00ffff);
  border: none;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.mint-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 15px rgba(255,0,255,0.5);
}

.volume-control {
  position: absolute;
  right: 15px;
  bottom: 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

#volumeSlider {
  width: 80px;
  height: 4px;
  background: #333;
  outline: none;
  border-radius: 2px;
}

#volumeSlider::-webkit-slider-thumb {
  appearance: none;
  width: 12px;
  height: 12px;
  background: #00ff00;
  border-radius: 50%;
  cursor: pointer;
}

.volume-label {
  font-size: 8px;
  color: #666;
  margin-top: 4px;
}
```

#### JavaScript Functionality
```javascript
class CassettePlayer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.audio = this.container.querySelector('#audioPlayer');
    this.isPlaying = false;
    this.currentTrack = null;
    this.playlist = [];
    this.currentIndex = 0;
    
    this.initializePlayer();
    this.setupEventListeners();
  }
  
  initializePlayer() {
    // Initialize VU meters
    this.vuLeft = this.container.querySelector('#vuLeft');
    this.vuRight = this.container.querySelector('#vuRight');
    
    // Initialize reels
    this.leftReel = this.container.querySelector('#leftReel');
    this.rightReel = this.container.querySelector('#rightReel');
    
    // Initialize displays
    this.currentTimeDisplay = this.container.querySelector('#currentTime');
    this.totalTimeDisplay = this.container.querySelector('#totalTime');
    this.trackTitleDisplay = this.container.querySelector('#trackTitle');
    
    // Load demo tracks
    this.loadDemoTracks();
  }
  
  setupEventListeners() {
    this.audio.addEventListener('loadedmetadata', () => {
      this.totalTimeDisplay.textContent = this.formatTime(this.audio.duration);
    });
    
    this.audio.addEventListener('timeupdate', () => {
      this.currentTimeDisplay.textContent = this.formatTime(this.audio.currentTime);
      this.updateVUMeters();
    });
    
    this.audio.addEventListener('ended', () => {
      this.nextTrack();
    });
  }
  
  loadDemoTracks() {
    this.playlist = [
      {
        title: "Neon Dreams",
        artist: "Synth Rider",
        url: "/demo-tracks/neon-dreams.mp3",
        metadata: {
          genre: "Synthwave",
          year: "2024",
          bpm: 128
        }
      },
      {
        title: "Digital Sunset",
        artist: "Retro Wave",
        url: "/demo-tracks/digital-sunset.mp3",
        metadata: {
          genre: "Retrowave",
          year: "2024",
          bpm: 120
        }
      },
      {
        title: "Cyber City",
        artist: "Future Bass",
        url: "/demo-tracks/cyber-city.mp3",
        metadata: {
          genre: "Electronic",
          year: "2024",
          bpm: 140
        }
      }
    ];
    
    if (this.playlist.length > 0) {
      this.loadTrack(0);
    }
  }
  
  loadTrack(index) {
    if (index >= 0 && index < this.playlist.length) {
      this.currentIndex = index;
      this.currentTrack = this.playlist[index];
      this.audio.src = this.currentTrack.url;
      this.trackTitleDisplay.textContent = this.currentTrack.title;
    }
  }
  
  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }
  
  play() {
    this.audio.play();
    this.isPlaying = true;
    this.startReelAnimation();
    this.container.querySelector('.play').classList.add('active');
  }
  
  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.stopReelAnimation();
    this.container.querySelector('.play').classList.remove('active');
  }
  
  stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.isPlaying = false;
    this.stopReelAnimation();
    this.container.querySelector('.play').classList.remove('active');
  }
  
  rewind() {
    this.audio.currentTime = Math.max(0, this.audio.currentTime - 10);
  }
  
  fastForward() {
    this.audio.currentTime = Math.min(this.audio.duration, this.audio.currentTime + 10);
  }
  
  nextTrack() {
    const nextIndex = (this.currentIndex + 1) % this.playlist.length;
    this.loadTrack(nextIndex);
    if (this.isPlaying) {
      this.play();
    }
  }
  
  previousTrack() {
    const prevIndex = this.currentIndex === 0 ? this.playlist.length - 1 : this.currentIndex - 1;
    this.loadTrack(prevIndex);
    if (this.isPlaying) {
      this.play();
    }
  }
  
  setVolume(value) {
    this.audio.volume = value / 100;
  }
  
  startReelAnimation() {
    this.leftReel.classList.add('spinning');
    this.rightReel.classList.add('spinning');
  }
  
  stopReelAnimation() {
    this.leftReel.classList.remove('spinning');
    this.rightReel.classList.remove('spinning');
  }
  
  updateVUMeters() {
    // Simulate VU meter animation based on audio
    const randomLevel = Math.random() * 100;
    this.vuLeft.style.height = randomLevel + '%';
    this.vuRight.style.height = (randomLevel * 0.8) + '%';
  }
  
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  async mintTrackNFT() {
    if (!this.currentTrack) {
      alert('No track loaded');
      return;
    }
    
    try {
      // Show loading state
      const mintBtn = this.container.querySelector('.mint-btn');
      const originalText = mintBtn.textContent;
      mintBtn.textContent = 'MINTING...';
      mintBtn.disabled = true;
      
      // Prepare NFT metadata
      const metadata = {
        name: this.currentTrack.title,
        description: `Retro music NFT: ${this.currentTrack.title} by ${this.currentTrack.artist}`,
        image: await this.generateTrackArtwork(),
        audio: this.currentTrack.url,
        attributes: [
          { trait_type: "Artist", value: this.currentTrack.artist },
          { trait_type: "Genre", value: this.currentTrack.metadata.genre },
          { trait_type: "Year", value: this.currentTrack.metadata.year },
          { trait_type: "BPM", value: this.currentTrack.metadata.bpm },
          { trait_type: "Player", value: "Cassette" }
        ]
      };
      
      // Call Moralis/Magic.link NFT minting API
      const response = await fetch('/api/mint-nft', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          metadata,
          walletAddress: window.userWalletAddress
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        alert(`NFT minted successfully! Token ID: ${result.tokenId}`);
        // Show success animation
        mintBtn.style.background = 'linear-gradient(45deg, #00ff00, #00ffff)';
        setTimeout(() => {
          mintBtn.style.background = 'linear-gradient(45deg, #ff00ff, #00ffff)';
        }, 2000);
      } else {
        throw new Error(result.error);
      }
      
    } catch (error) {
      console.error('NFT minting failed:', error);
      alert('NFT minting failed: ' + error.message);
    } finally {
      // Reset button state
      const mintBtn = this.container.querySelector('.mint-btn');
      mintBtn.textContent = originalText;
      mintBtn.disabled = false;
    }
  }
  
  async generateTrackArtwork() {
    // Generate pixel art artwork for the track
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    // Create retro-style artwork
    const gradient = ctx.createLinearGradient(0, 0, 512, 512);
    gradient.addColorStop(0, '#ff00ff');
    gradient.addColorStop(0.5, '#00ffff');
    gradient.addColorStop(1, '#ffff00');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    
    // Add grid pattern
    ctx.strokeStyle = 'rgba(0, 255, 0, 0.3)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
    
    // Add track title
    ctx.fillStyle = 'white';
    ctx.font = 'bold 32px Orbitron';
    ctx.textAlign = 'center';
    ctx.fillText(this.currentTrack.title, 256, 256);
    
    return canvas.toDataURL();
  }
}

// Initialize cassette player
const cassettePlayer = new CassettePlayer('cassettePlayer');
```

## 📺 VHS Video Player

### Design Specifications
- **Dimensions**: 600x400px authentic VCR interface
- **Aesthetic**: 1980s VHS player with wood grain and chrome
- **Display**: CRT-style video with scanlines and static
- **Controls**: Physical VCR buttons with authentic labels

### Visual Components
```
┌─────────────────────────────────────────────────────────────────┐
│  VHS                                              [POWER] [EJECT] │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                                                             │ │
│  │                    VIDEO DISPLAY                            │ │
│  │                   [SCANLINES OVERLAY]                       │ │
│  │                                                             │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  [◄◄] [■] [►] [►►] [⏸] [🔴]     SP LP EP     [MINT FRAME]       │
│                                                                   │
│  00:42:15 / 02:30:00           TRACKING: ████████▌              │
└─────────────────────────────────────────────────────────────────┘
```

### Features
- **Authentic VCR Controls**: REW, STOP, PLAY, FF, PAUSE, REC
- **Speed Selection**: SP (Standard Play), LP (Long Play), EP (Extended Play)
- **Tracking Adjustment**: Simulated tracking control for authentic feel
- **Scanlines Effect**: CRT monitor simulation with rolling scanlines
- **Frame Capture**: Mint individual video frames as NFTs
- **Tape Counter**: Digital time display with VHS-style formatting

### Implementation Details
- **Video Format Support**: MP4, WebM, OGV
- **Overlay Effects**: CSS-based scanlines and static
- **Frame Extraction**: Canvas-based screenshot capture
- **NFT Integration**: Moralis/Magic.link for frame minting
- **Responsive Design**: Scales appropriately on different devices

## 🔧 Integration with No-Code Platforms

### Webflow Integration
1. **Custom Code Embed**: Insert HTML/CSS/JS as custom code blocks
2. **CMS Integration**: Connect to Webflow CMS for track/video management
3. **Form Integration**: Use Webflow forms for user interactions
4. **Responsive Settings**: Configure breakpoints for mobile optimization

### Bubble Integration
1. **HTML Element**: Use Bubble's HTML element for player interface
2. **Database Integration**: Connect to Bubble database for media storage
3. **Workflow Triggers**: Set up workflows for play, pause, mint actions
4. **Plugin Development**: Create reusable plugin for other Bubble apps

### API Integrations
- **IPFS/Pinata**: Decentralized media storage
- **Moralis**: NFT minting and blockchain interactions
- **Supabase**: Metadata and user preference storage
- **Cloudflare**: CDN for fast media delivery

## 📊 Analytics & Tracking

### Player Metrics
- Play count and duration
- Skip rate and engagement
- Popular tracks and artists
- NFT minting conversion rate

### User Behavior
- Preferred player type (cassette vs VHS)
- Volume and playback settings
- Social sharing patterns
- Collection and playlist creation

## 🎯 Success Metrics
- **Engagement**: Average session duration >5 minutes
- **Conversion**: NFT minting rate >10% of plays
- **Retention**: Return user rate >40%
- **Performance**: Load time <2 seconds, smooth playback