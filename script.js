// Get elements
const ahBtn = document.getElementById('ahBtn');
const laBtn = document.getElementById('laBtn');
const message = document.querySelector('.message');
const teddyBear = document.querySelector('.teddy-bear');
const teddyWrapper = document.querySelector('.teddy-wrapper');

let isGrowing = false;
let growthInterval = null;
let currentScale = 1;

// AH Button - Show message and create hearts
ahBtn.addEventListener('click', () => {
    // Stop growing
    if (growthInterval) {
        clearInterval(growthInterval);
        isGrowing = false;
        growthInterval = null;
    }
    
    // Reset to normal size
    currentScale = 1;
    ahBtn.style.transform = 'scale(1)';
    
    // Show message
    message.classList.add('show');
    
    // Bounce teddy bear
    teddyBear.style.animation = 'none';
    setTimeout(() => {
        teddyBear.style.animation = '';
    }, 10);
    
    // Create heart particles
    for (let i = 0; i < 8; i++) {
        createHeartParticle();
    }
    
    // Hide message after 3 seconds
    setTimeout(() => {
        message.classList.remove('show');
    }, 3000);
});

// Create heart particle
function createHeartParticle() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.textContent = '💕';
    
    const rect = ahBtn.getBoundingClientRect();
    heart.style.left = rect.left + rect.width / 2 + 'px';
    heart.style.top = rect.top + 'px';
    
    const angle = (Math.random() * Math.PI * 2);
    const distance = 80 + Math.random() * 40;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    heart.style.setProperty('--x', x + 'px');
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 2000);
}

// LA Button - Escape on hover
let isEscaping = false;

laBtn.addEventListener('mouseenter', escapeButton);
laBtn.addEventListener('touchstart', escapeButton);

function escapeButton(e) {
    if (isEscaping) return;
    isEscaping = true;
    
    // Start growing AH button
    startAhGrowth();
    
    // Random position on screen
    const randomX = Math.random() * (window.innerWidth - laBtn.offsetWidth);
    const randomY = Math.random() * (window.innerHeight - laBtn.offsetHeight);
    
    laBtn.style.position = 'fixed';
    laBtn.style.left = randomX + 'px';
    laBtn.style.top = randomY + 'px';
    laBtn.style.transition = 'all 0.3s ease';
    laBtn.style.zIndex = '1000';
    
    // Reset after button moves away
    setTimeout(() => {
        isEscaping = false;
    }, 400);
    
    // Return to original position after 2 seconds
    setTimeout(() => {
        laBtn.style.position = 'relative';
        laBtn.style.left = 'auto';
        laBtn.style.top = 'auto';
        laBtn.style.zIndex = 'auto';
    }, 2000);
}

// Start AH button growth
function startAhGrowth() {
    if (isGrowing) return;
    isGrowing = true;
    currentScale = 1;
    
    growthInterval = setInterval(() => {
        currentScale += 0.08;
        ahBtn.style.transform = `scale(${currentScale})`;
        ahBtn.style.boxShadow = `0 8px 30px rgba(255, 105, 180, ${0.4 + currentScale * 0.2})`;
    }, 100);
}

// Mouse move effect for teddy bear
document.addEventListener('mousemove', (e) => {
    const rect = teddyWrapper.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const tilt = (angle * 5);
    
    teddyBear.style.transform = `rotate(${tilt}deg)`;
});

// Reset teddy bear rotation on mouse leave
document.addEventListener('mouseleave', () => {
    teddyBear.style.transform = 'rotate(0deg)';
});

// Touch support for mobile
document.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    const rect = teddyWrapper.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const angle = Math.atan2(touch.clientY - centerY, touch.clientX - centerX);
    const tilt = (angle * 5);
    
    teddyBear.style.transform = `rotate(${tilt}deg)`;
});
