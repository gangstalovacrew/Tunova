# 🖥️ Desktop SPA - Tunova Win95 Interface

## Overview
The desktop SPA recreates an authentic Windows 95 experience using **Bubble** or **Retool** with custom CSS and JavaScript to deliver a nostalgic yet functional interface for the Tunova platform.

## 🎨 Design System

### Win95 Aesthetic Elements
- **Window Chrome**: Classic 3D beveled borders with title bars
- **Desktop**: Tiled wallpaper with neon grid overlay
- **Taskbar**: Bottom-aligned with Start button, running apps, and system tray
- **Icons**: 32x32px pixel art with neon glow effects
- **Cursors**: Classic Windows 95 pointer styles
- **Fonts**: MS Sans Serif, Fixedsys, and Terminal fonts

### Color Palette
```css
:root {
  /* Classic Win95 Colors */
  --win95-gray: #c0c0c0;
  --win95-dark-gray: #808080;
  --win95-light-gray: #dfdfdf;
  --win95-blue: #000080;
  --win95-white: #ffffff;
  --win95-black: #000000;
  
  /* Neon Accents */
  --neon-green: #00ff00;
  --neon-cyan: #00ffff;
  --neon-pink: #ff00ff;
  --neon-yellow: #ffff00;
  
  /* Background Effects */
  --grid-color: rgba(0, 255, 0, 0.1);
  --scanline-color: rgba(0, 255, 0, 0.05);
  --glow-shadow: 0 0 10px currentColor;
}
```

## 🚀 Boot Sequence

### ASCII Boot Screen
```
████████╗██╗   ██╗███╗   ██╗ ██████╗ ██╗   ██╗ █████╗ 
╚══██╔══╝██║   ██║████╗  ██║██╔═══██╗██║   ██║██╔══██╗
   ██║   ██║   ██║██╔██╗ ██║██║   ██║██║   ██║███████║
   ██║   ██║   ██║██║╚██╗██║██║   ██║╚██╗ ██╔╝██╔══██║
   ██║   ╚██████╔╝██║ ╚████║╚██████╔╝ ╚████╔╝ ██║  ██║
   ╚═╝    ╚═════╝ ╚═╝  ╚═══╝ ╚═════╝   ╚═══╝  ╚═╝  ╚═╝

Loading retro-futuristic music platform...
[████████████████████████████████████████] 100%

Initializing Web3 protocols...
Connecting to the grid...
Loading BeatBunny assistant...

░▒▓█ WELCOME TO THE FUTURE OF MUSIC █▓▒░
```

### Boot Sequence Steps
1. **BIOS Screen**: Fake memory check and hardware detection
2. **Loading Screen**: Progress bar with retro sound effects
3. **Desktop Fade-in**: Smooth transition to main interface
4. **Welcome Dialog**: First-time user tutorial

## 🖥️ Desktop Interface

### Wallpaper System
- **Base Layer**: Tiled retro pattern
- **Grid Overlay**: Animated neon grid with pulse effect
- **Scanlines**: Subtle CRT monitor simulation
- **Particles**: Floating pixel particles for ambience

### Taskbar Components
```
[Start] [🎵 Music] [🖼️ Gallery] [🎮 Games] [⚙️ Settings] ... [🔊] [📶] [🕐 12:34]
```

### Desktop Icons
- **🎵 Music Studio**: Audio creation and editing tools
- **🖼️ NFT Gallery**: Browse and manage NFT collection
- **🎮 Retro Console**: Gaming and entertainment hub
- **💰 Wallet**: Web3 wallet and transaction management
- **📊 Analytics**: User dashboard and statistics
- **⚙️ Settings**: Platform configuration
- **🤖 BeatBunny**: AI assistant launcher
- **🛍️ Merch Store**: Physical goods marketplace

## 🔧 Bubble Implementation

### App Structure
```
Tunova Desktop App/
├── 📄 Pages
│   ├── Boot Screen
│   ├── Desktop
│   ├── Music Studio
│   ├── NFT Gallery
│   ├── Gaming Console
│   ├── User Dashboard
│   └── Settings
├── 🗃️ Data Types
│   ├── User
│   ├── Track
│   ├── NFT
│   ├── Game Score
│   └── Transaction
├── 🔌 Plugins
│   ├── Web3 Connector
│   ├── Audio Player
│   ├── File Uploader
│   └── Chart.js
└── 🎨 Styles
    ├── Win95 Theme
    ├── Neon Effects
    └── Animations
```

### Database Schema
```
User {
  id: text (unique)
  email: text
  wallet_address: text
  role: text (Fan/Artist/Producer/Investor)
  created_date: date
  last_login: date
  preferences: text (JSON)
}

Track {
  id: text (unique)
  title: text
  artist: User
  file_url: text (IPFS)
  metadata: text (JSON)
  nft_contract: text
  token_id: number
  created_date: date
}

NFT {
  id: text (unique)
  contract_address: text
  token_id: number
  owner: User
  metadata: text (JSON)
  price: number
  currency: text (TUNE/NOVA/ETH)
  listed: yes/no
}
```

### Workflows
1. **User Authentication**: Web3 wallet connection or email/password
2. **Desktop Initialization**: Load user preferences and data
3. **Window Management**: Open, close, minimize, maximize windows
4. **File Operations**: Upload, download, organize media files
5. **NFT Operations**: Mint, list, buy, sell NFTs
6. **Real-time Updates**: WebSocket connections for live data

### Custom CSS (Bubble HTML Element)
```css
/* Win95 Window Styling */
.win95-window {
  border: 2px outset #c0c0c0;
  background: #c0c0c0;
  box-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.win95-titlebar {
  background: linear-gradient(90deg, #000080, #0000ff);
  color: white;
  padding: 2px 4px;
  font-size: 11px;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.win95-button {
  border: 1px outset #c0c0c0;
  background: #c0c0c0;
  padding: 2px 8px;
  font-size: 11px;
  cursor: pointer;
}

.win95-button:active {
  border: 1px inset #c0c0c0;
}

/* Neon Effects */
.neon-glow {
  filter: drop-shadow(0 0 5px currentColor);
  animation: pulse 2s ease-in-out infinite alternate;
}

@keyframes pulse {
  from { filter: drop-shadow(0 0 5px currentColor); }
  to { filter: drop-shadow(0 0 15px currentColor); }
}

/* Desktop Grid */
.desktop-grid {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0,255,0,0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,0,0.1) 1px, transparent 1px);
  background-size: 20px 20px;
  pointer-events: none;
  z-index: -1;
}

/* Scanlines Effect */
.scanlines::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    transparent 50%,
    rgba(0,255,0,0.03) 50%
  );
  background-size: 100% 4px;
  pointer-events: none;
  z-index: 1000;
}

/* Draggable Windows */
.draggable {
  position: absolute;
  cursor: move;
  z-index: 100;
}

.draggable.active {
  z-index: 200;
}

/* Taskbar */
.taskbar {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 30px;
  background: #c0c0c0;
  border-top: 1px solid #dfdfdf;
  display: flex;
  align-items: center;
  padding: 0 4px;
  z-index: 1000;
}

.start-button {
  background: #c0c0c0;
  border: 1px outset #c0c0c0;
  padding: 2px 8px;
  font-weight: bold;
  margin-right: 4px;
}

.taskbar-item {
  background: #c0c0c0;
  border: 1px inset #c0c0c0;
  padding: 2px 8px;
  margin-right: 2px;
  font-size: 11px;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.system-tray {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
}
```

### JavaScript Functions (Bubble HTML Element)
```javascript
// Window Management System
class WindowManager {
  constructor() {
    this.windows = new Map();
    this.zIndex = 100;
    this.activeWindow = null;
  }

  createWindow(id, title, content, options = {}) {
    const window = document.createElement('div');
    window.className = 'win95-window draggable';
    window.id = id;
    window.style.cssText = `
      position: absolute;
      top: ${options.top || 100}px;
      left: ${options.left || 100}px;
      width: ${options.width || 400}px;
      height: ${options.height || 300}px;
      z-index: ${++this.zIndex};
    `;

    window.innerHTML = `
      <div class="win95-titlebar">
        <span>${title}</span>
        <div>
          <button onclick="windowManager.minimizeWindow('${id}')">_</button>
          <button onclick="windowManager.maximizeWindow('${id}')">□</button>
          <button onclick="windowManager.closeWindow('${id}')">×</button>
        </div>
      </div>
      <div class="win95-content" style="padding: 8px; height: calc(100% - 20px); overflow: auto;">
        ${content}
      </div>
    `;

    document.body.appendChild(window);
    this.windows.set(id, window);
    this.makeDraggable(window);
    this.setActiveWindow(id);
    
    return window;
  }

  makeDraggable(element) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    const titlebar = element.querySelector('.win95-titlebar');
    
    titlebar.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
      e = e || window.event;
      e.preventDefault();
      pos3 = e.clientX;
      pos4 = e.clientY;
      document.onmouseup = closeDragElement;
      document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
      e = e || window.event;
      e.preventDefault();
      pos1 = pos3 - e.clientX;
      pos2 = pos4 - e.clientY;
      pos3 = e.clientX;
      pos4 = e.clientY;
      element.style.top = (element.offsetTop - pos2) + "px";
      element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
      document.onmouseup = null;
      document.onmousemove = null;
    }
  }

  setActiveWindow(id) {
    // Remove active class from all windows
    this.windows.forEach(window => {
      window.classList.remove('active');
    });
    
    // Set active window
    const window = this.windows.get(id);
    if (window) {
      window.classList.add('active');
      window.style.zIndex = ++this.zIndex;
      this.activeWindow = id;
    }
  }

  closeWindow(id) {
    const window = this.windows.get(id);
    if (window) {
      window.remove();
      this.windows.delete(id);
      this.updateTaskbar();
    }
  }

  minimizeWindow(id) {
    const window = this.windows.get(id);
    if (window) {
      window.style.display = 'none';
      this.updateTaskbar();
    }
  }

  maximizeWindow(id) {
    const window = this.windows.get(id);
    if (window) {
      if (window.dataset.maximized === 'true') {
        // Restore
        window.style.cssText = window.dataset.originalStyle;
        window.dataset.maximized = 'false';
      } else {
        // Maximize
        window.dataset.originalStyle = window.style.cssText;
        window.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: calc(100% - 30px);
          z-index: ${window.style.zIndex};
        `;
        window.dataset.maximized = 'true';
      }
    }
  }

  updateTaskbar() {
    // Update taskbar items based on open windows
    const taskbarItems = document.querySelector('.taskbar-items');
    taskbarItems.innerHTML = '';
    
    this.windows.forEach((window, id) => {
      const item = document.createElement('div');
      item.className = 'taskbar-item';
      item.textContent = window.querySelector('.win95-titlebar span').textContent;
      item.onclick = () => {
        if (window.style.display === 'none') {
          window.style.display = 'block';
        }
        this.setActiveWindow(id);
      };
      taskbarItems.appendChild(item);
    });
  }
}

// Initialize window manager
const windowManager = new WindowManager();

// Desktop Icon System
class DesktopIcon {
  constructor(id, title, icon, action, position) {
    this.id = id;
    this.title = title;
    this.icon = icon;
    this.action = action;
    this.position = position;
    this.createElement();
  }

  createElement() {
    const icon = document.createElement('div');
    icon.className = 'desktop-icon';
    icon.style.cssText = `
      position: absolute;
      top: ${this.position.y}px;
      left: ${this.position.x}px;
      width: 64px;
      height: 64px;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      user-select: none;
    `;

    icon.innerHTML = `
      <div class="icon-image neon-glow" style="font-size: 32px; margin-bottom: 4px;">
        ${this.icon}
      </div>
      <div class="icon-label" style="font-size: 10px; text-align: center; color: white; text-shadow: 1px 1px 1px black;">
        ${this.title}
      </div>
    `;

    icon.ondblclick = this.action;
    document.querySelector('.desktop').appendChild(icon);
  }
}

// Create desktop icons
const desktopIcons = [
  new DesktopIcon('music-studio', 'Music Studio', '🎵', () => {
    windowManager.createWindow('music-studio', 'Music Studio', '<div>Music creation tools coming soon...</div>');
  }, { x: 20, y: 20 }),
  
  new DesktopIcon('nft-gallery', 'NFT Gallery', '🖼️', () => {
    windowManager.createWindow('nft-gallery', 'NFT Gallery', '<div>Your NFT collection...</div>');
  }, { x: 20, y: 100 }),
  
  new DesktopIcon('retro-console', 'Retro Console', '🎮', () => {
    windowManager.createWindow('retro-console', 'Retro Console', '<div>Gaming hub...</div>');
  }, { x: 20, y: 180 }),
  
  new DesktopIcon('wallet', 'Wallet', '💰', () => {
    windowManager.createWindow('wallet', 'Web3 Wallet', '<div>Wallet management...</div>');
  }, { x: 100, y: 20 })
];

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  // Alt + Tab - Window switching
  if (e.altKey && e.key === 'Tab') {
    e.preventDefault();
    // Implement window switching logic
  }
  
  // Escape - Close active window
  if (e.key === 'Escape' && windowManager.activeWindow) {
    windowManager.closeWindow(windowManager.activeWindow);
  }
  
  // F11 - Toggle fullscreen
  if (e.key === 'F11') {
    e.preventDefault();
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  }
});

// Context Menu System
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  
  const contextMenu = document.createElement('div');
  contextMenu.className = 'context-menu win95-window';
  contextMenu.style.cssText = `
    position: absolute;
    top: ${e.clientY}px;
    left: ${e.clientX}px;
    background: #c0c0c0;
    border: 1px outset #c0c0c0;
    padding: 2px;
    z-index: 10000;
  `;
  
  contextMenu.innerHTML = `
    <div class="menu-item" onclick="refreshDesktop()">Refresh</div>
    <div class="menu-item" onclick="openProperties()">Properties</div>
    <hr style="margin: 2px 0;">
    <div class="menu-item" onclick="openSettings()">Settings</div>
  `;
  
  document.body.appendChild(contextMenu);
  
  // Remove context menu on click elsewhere
  setTimeout(() => {
    document.addEventListener('click', () => {
      contextMenu.remove();
    }, { once: true });
  }, 100);
});

// Boot sequence
function startBootSequence() {
  const bootScreen = document.createElement('div');
  bootScreen.id = 'boot-screen';
  bootScreen.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: black;
    color: #00ff00;
    font-family: 'Courier New', monospace;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 10000;
  `;
  
  bootScreen.innerHTML = `
    <pre id="boot-text" style="text-align: center; line-height: 1.2;"></pre>
    <div id="progress-bar" style="width: 400px; height: 20px; border: 1px solid #00ff00; margin-top: 20px;">
      <div id="progress-fill" style="width: 0%; height: 100%; background: #00ff00; transition: width 0.5s;"></div>
    </div>
  `;
  
  document.body.appendChild(bootScreen);
  
  // Animate boot sequence
  const bootText = document.getElementById('boot-text');
  const progressFill = document.getElementById('progress-fill');
  
  const bootMessages = [
    'TUNOVA BIOS v1.0\n',
    'Memory Test: 640K OK\n',
    'Detecting Web3 Hardware...\n',
    'Loading Retro Protocols...\n',
    'Initializing BeatBunny AI...\n',
    'Connecting to the Grid...\n',
    '\n░▒▓█ WELCOME TO TUNOVA █▓▒░'
  ];
  
  let messageIndex = 0;
  let progress = 0;
  
  const bootInterval = setInterval(() => {
    if (messageIndex < bootMessages.length) {
      bootText.textContent += bootMessages[messageIndex];
      messageIndex++;
    }
    
    progress += 15;
    progressFill.style.width = Math.min(progress, 100) + '%';
    
    if (progress >= 100) {
      clearInterval(bootInterval);
      setTimeout(() => {
        bootScreen.style.opacity = '0';
        bootScreen.style.transition = 'opacity 1s';
        setTimeout(() => {
          bootScreen.remove();
          initializeDesktop();
        }, 1000);
      }, 1000);
    }
  }, 800);
}

// Initialize desktop after boot
function initializeDesktop() {
  document.body.style.background = 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'20\' height=\'20\'><rect width=\'20\' height=\'20\' fill=\'%23001100\'/><rect width=\'1\' height=\'20\' fill=\'%2300ff0020\'/><rect width=\'20\' height=\'1\' fill=\'%2300ff0020\'/></svg>")';
  
  // Add scanlines effect
  document.body.classList.add('scanlines');
  
  // Create taskbar
  const taskbar = document.createElement('div');
  taskbar.className = 'taskbar';
  taskbar.innerHTML = `
    <button class="start-button" onclick="openStartMenu()">Start</button>
    <div class="taskbar-items" style="flex: 1; display: flex;"></div>
    <div class="system-tray">
      <span style="font-size: 10px;">🔊</span>
      <span style="font-size: 10px;">📶</span>
      <span id="clock" style="font-size: 10px;"></span>
    </div>
  `;
  document.body.appendChild(taskbar);
  
  // Update clock
  setInterval(() => {
    document.getElementById('clock').textContent = new Date().toLocaleTimeString();
  }, 1000);
  
  // Play startup sound
  playStartupSound();
}

// Audio integration with Tone.js
function playStartupSound() {
  if (typeof Tone !== 'undefined') {
    const synth = new Tone.Synth().toDestination();
    synth.triggerAttackRelease('C4', '8n');
    synth.triggerAttackRelease('E4', '8n', '+0.1');
    synth.triggerAttackRelease('G4', '8n', '+0.2');
    synth.triggerAttackRelease('C5', '4n', '+0.3');
  }
}

// Start the boot sequence when page loads
document.addEventListener('DOMContentLoaded', startBootSequence);
```

## 🎵 Audio Integration

### Tone.js Implementation
- **Startup Sounds**: Classic Windows 95 chimes
- **UI Feedback**: Click, hover, and error sounds
- **Ambient Audio**: Retro synthwave background music
- **Notification Sounds**: Custom 8-bit style alerts

### Sound Effects Library
```javascript
const SoundEffects = {
  startup: () => {
    const synth = new Tone.Synth().toDestination();
    synth.triggerAttackRelease('C4', '8n');
    synth.triggerAttackRelease('E4', '8n', '+0.1');
    synth.triggerAttackRelease('G4', '8n', '+0.2');
    synth.triggerAttackRelease('C5', '4n', '+0.3');
  },
  
  click: () => {
    const synth = new Tone.Synth().toDestination();
    synth.triggerAttackRelease('C5', '32n');
  },
  
  error: () => {
    const synth = new Tone.Synth().toDestination();
    synth.triggerAttackRelease('F3', '16n');
    synth.triggerAttackRelease('D3', '16n', '+0.1');
  },
  
  notification: () => {
    const synth = new Tone.Synth().toDestination();
    synth.triggerAttackRelease('G4', '8n');
    synth.triggerAttackRelease('C5', '8n', '+0.1');
  }
};
```

## 📱 Responsive Design

### Breakpoints
- **Desktop**: 1024px+ (Full Win95 experience)
- **Tablet**: 768px-1023px (Simplified interface)
- **Mobile**: <768px (Touch-optimized mobile view)

### Mobile Adaptations
- Touch-friendly button sizes
- Swipe gestures for window management
- Collapsible taskbar
- Simplified context menus

## 🔧 Testing & Quality Assurance

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Performance Targets
- First Contentful Paint: <2s
- Largest Contentful Paint: <3s
- Cumulative Layout Shift: <0.1
- First Input Delay: <100ms

### Accessibility Features
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode
- Focus indicators
- ARIA labels and roles