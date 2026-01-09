# Shadow-Duel-A-vanilla-Javascript-and-HTML-2D-Fighting-Game

# 🥋 Samurai Fighting Game

A browser-based 2D fighting game built with vanilla JavaScript and HTML5 Canvas, featuring pixel-art samurai characters with smooth animations and combat mechanics.

![Game Preview](./img/game-preview.png)


## 🎮 Features

- **Two-Player Combat**: Local multiplayer with Player 1 (Samurai Mack) vs Player 2 (Kenji)
- **Dynamic Animations**: Idle, run, jump, fall, attack, hit reaction, and death animations
- **Health System**: Visual health bars with smooth animations powered by GSAP
- **Timer-Based Rounds**: 10-second countdown timer for each round
- **Collision Detection**: Precise hitbox-based combat system
- **Pixel Art Graphics**: Retro-style character sprites and background

## 🎯 How to Play

### Player 1 Controls (Samurai Mack - Left Side)
- **A** - Move Left
- **D** - Move Right  
- **W** - Jump
- **SPACE** - Attack

### Player 2 Controls (Kenji - Right Side)
- **← Arrow Left** - Move Left
- **→ Arrow Right** - Move Right
- **↑ Arrow Up** - Jump
- **↓ Arrow Down** - Attack

### Win Conditions
- Reduce opponent's health to 0
- Have more health when the timer runs out
- Game ends in a tie if both players have equal health

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required!

### Running the Game

1. Clone this repository:
```bash
git clone https://github.com/YOUR_USERNAME/samurai-fighting-game.git
```

2. Navigate to the project directory:
```bash
cd samurai-fighting-game
```

3. Open `index.html` in your browser:
   - Double-click the file, OR
   - Right-click → Open with → Your Browser, OR
   - Use a local server (recommended):
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js (if you have http-server installed)
   npx http-server
   ```

4. Visit `http://localhost:8000` in your browser

## 📁 Project Structure

```
samurai-fighting-game/
│
├── index.html              # Main HTML file with UI structure
├── index.js                # Game logic and animation loop
│
├── js/
│   ├── classes.js          # Sprite and Fighter class definitions
│   └── utils.js            # Helper functions (collision detection, timer)
│
├── img/
│   ├── background.png      # Game background
│   ├── shop.png            # Shop sprite
│   │
│   ├── samuraiMack/        # Player 1 sprite sheets
│   │   ├── Idle.png
│   │   ├── Run.png
│   │   ├── Jump.png
│   │   ├── Fall.png
│   │   ├── Attack1.png
│   │   ├── Take Hit - white silhouette.png
│   │   └── Death.png
│   │
│   └── kenji/              # Player 2 sprite sheets
│       ├── Idle.png
│       ├── Run.png
│       ├── Jump.png
│       ├── Fall.png
│       ├── Attack1.png
│       ├── Take hit.png
│       └── Death.png
│
└── README.md               # Project documentation
```

## 🛠️ Technologies Used

- **HTML5 Canvas** - Graphics rendering
- **JavaScript (ES6)** - Game logic and mechanics
- **GSAP (GreenSock)** - Smooth health bar animations
- **CSS3** - UI styling
- **Google Fonts** - Press Start 2P (retro gaming font)

## 🎨 Game Mechanics

### Physics
- Gravity: 0.7 pixels per frame
- Jump velocity: -20 pixels
- Movement speed: 5 pixels per frame

### Combat System
- Attack hitboxes with offset positioning
- Frame-specific damage application
- Hit reaction animations
- Death states prevent further input

### Animation System
- Sprite sheet-based animations
- Frame cycling with customizable frame counts
- Smooth transitions between states

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests



## 📧 Contact

Your Name - Prasitha Muthukumaran

email: prasitha006@gmail.com

**Enjoy the game! May the best samurai win! ⚔️**
