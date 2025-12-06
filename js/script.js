// Get DOM elements
const card = document.getElementById('card');
const cardImage = document.getElementById('cardImage');
const cardScene = document.querySelector('.card-scene');
const galleryGrid = document.getElementById('galleryGrid');

// List of available cards (add your own images here)
const cards = [
    { name: 'Card 1', image: 'assets/images/cards/card-image.jpg' },
    { name: 'Card 2', image: 'assets/images/cards/card2.jpg' },
    { name: 'Card 3', image: 'assets/images/cards/card3.jpg' },
    { name: 'Card 4', image: 'assets/images/cards/card4.jpg' },
    { name: 'Card 5', image: 'assets/images/cards/card5.jpg' },
    { name: 'Card 6', image: 'assets/images/cards/card6.jpg' },
];

let currentCardIndex = 0;

// Variables for card movement
let isMouseOver = false;

// Function to calculate card rotation based on mouse position
function handleMouseMove(e) {
    if (!isMouseOver) return;

    // Get scene dimensions and position
    const rect = cardScene.getBoundingClientRect();

    // Mouse position relative to the card (between -1 and 1)
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Center the values (0,0 at center)
    const centerX = x - 0.5;
    const centerY = y - 0.5;

    // Calculate rotation angles (max 40 degrees)
    const rotateY = centerX * 40; // Horizontal rotation
    const rotateX = -centerY * 40; // Vertical rotation (inverted)

    // Apply transformation
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    // Calculate angle for light effect (inverted with offset)
    const angle = Math.atan2(-centerY, -centerX) * (180 / Math.PI) + 180;

    // Apply light effect that follows the mouse in opposite direction
    const cardFace = card.querySelector('.card-face');
    cardFace.style.setProperty('--shine-angle', `${angle}deg`);
}

// Handle mouse entering the card
cardScene.addEventListener('mouseenter', () => {
    isMouseOver = true;
});

// Handle mouse movement
cardScene.addEventListener('mousemove', handleMouseMove);

// Handle mouse leaving the card
cardScene.addEventListener('mouseleave', () => {
    isMouseOver = false;
    // Gradually return to initial position
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
});

// Function to change card
function changeCard(index) {
    currentCardIndex = index;
    cardImage.src = cards[index].image;

    // Regenerate gallery to exclude selected card
    generateGallery();

    // Reset card position
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
}

// Generate thumbnail gallery
function generateGallery() {
    galleryGrid.innerHTML = '';

    cards.forEach((cardData, index) => {
        // Don't display currently selected card
        if (index === currentCardIndex) {
            return;
        }

        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';

        const img = document.createElement('img');
        img.src = cardData.image;
        img.alt = cardData.name;
        img.loading = 'lazy';

        galleryItem.appendChild(img);
        galleryItem.addEventListener('click', () => changeCard(index));

        galleryGrid.appendChild(galleryItem);
    });
}

// Initialize gallery on load
generateGallery();

console.log('One Piece TCG Card Viewer loaded!');
