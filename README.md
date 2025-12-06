# One Piece TCG - Card Viewer

An interactive 3D viewer for One Piece Trading Card Game (TCG) cards.

## Features

- **Interactive 3D Visualization**: Move your mouse over the card to rotate it and observe it from different angles
- **Holographic Effect**: Dynamic light effect that follows mouse movement
- **Card Gallery**: Select different cards from an interactive gallery
- **Modern Design**: Elegant interface with smooth visual effects and animations
- **Custom Font**: Uses a One Piece font for full immersion

## Project Structure

```
optcg_display/
├── index.html              # Main page
├── assets/
│   ├── fonts/              # Custom fonts
│   │   └── one_piece_font.ttf
│   └── images/
│       └── cards/          # Card images
│           ├── card-image.jpg
│           ├── card2.jpg
│           └── ...
├── css/
│   └── style.css          # CSS styles
├── js/
│   └── script.js          # JavaScript logic
└── README.md              # This file
```

## Installation

1. Clone or download this repository
2. Add your One Piece TCG card images to the `assets/images/cards/` folder
3. Open `index.html` in your browser

## Usage

### Adding New Cards

1. Place your card images in `assets/images/cards/`
2. Edit the `js/script.js` file and update the `cards` array:

```javascript
const cards = [
    { name: 'Card Name 1', image: 'assets/images/cards/your-image-1.jpg' },
    { name: 'Card Name 2', image: 'assets/images/cards/your-image-2.jpg' },
    // Add your cards here
];
```

### Customization

- **Colors**: Modify gradients in `css/style.css`
- **Animations**: Adjust transition durations in `css/style.css`
- **Rotation**: Modify rotation values in `js/script.js` (lines 38-39)

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, 3D Transformations, Gradients)
- JavaScript (ES6+)
- Custom One Piece font

## Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## License

This project is for personal and educational use. One Piece images and font belong to their respective owners.