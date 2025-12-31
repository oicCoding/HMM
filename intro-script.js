// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeFloatingHearts();
    initializeStartButton();
    initializeAudio();
});

// Create floating hearts
function initializeFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💘', '💓', '💞', '💟', '🌹'];
    
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 10 + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);
    }
}

// Initialize start button
function initializeStartButton() {
    const startBtn = document.getElementById('startBtn');
    
    startBtn.addEventListener('click', function() {
        startRomanticExperience();
    });
}

// Initialize audio
function initializeAudio() {
    const audio = document.getElementById('bgMusic');
    
    // Set volume
    audio.volume = 0.4;
    
    // Handle audio loading
    audio.addEventListener('loadedmetadata', function() {
        console.log('Audio loaded successfully');
    });
    
    audio.addEventListener('error', function() {
        console.log('Audio loading error');
        showError("File lagu tidak ditemukan. Pastikan file 'Cry - Cigarettes After Sex.mp3' ada di folder yang sama 🎵");
    });
}

// Start romantic experience
async function startRomanticExperience() {
    const startBtn = document.getElementById('startBtn');
    const audio = document.getElementById('bgMusic');
    
    // Add loading state
    startBtn.classList.add('loading');
    startBtn.querySelector('.button-text').textContent = 'Memulai Musik...';
    
    try {
        // Try to play audio
        await audio.play();
        
        // Success state
        startBtn.classList.remove('loading');
        startBtn.classList.add('success');
        startBtn.querySelector('.button-text').textContent = 'Musik Dimulai! 💕';
        startBtn.querySelector('.button-icon').textContent = '✨';
        
        // Create celebration effect
        createCelebrationEffect();
        
        // Redirect to main page after delay
        setTimeout(() => {
            redirectToMain();
        }, 2000);
        
    } catch (error) {
        console.log('Audio play failed:', error);
        
        // Remove loading state
        startBtn.classList.remove('loading');
        startBtn.querySelector('.button-text').textContent = 'Coba Lagi';
        
        // Show error message
        showError("Tidak dapat memutar musik. Pastikan file lagu ada di folder yang sama.");
    }
}

// Create celebration effect
function createCelebrationEffect() {
    const colors = ['#ff6b6b', '#ee5a6f', '#ff8787', '#ffa5a5', '#ffd93d', '#6bcf7f'];
    const container = document.body;
    
    // Create confetti
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `confettiFall ${Math.random() * 2 + 1}s linear forwards`;
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
    
    // Create floating hearts
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '50%';
        heart.style.animation = `heartFloat ${Math.random() * 2 + 2}s ease-out forwards`;
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}

// Show error message
function showError(message) {
    const instruction = document.querySelector('.instruction');
    instruction.innerHTML = `<p style="color: #ff6b6b; font-weight: 400;">${message}</p>`;
    instruction.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
        instruction.style.animation = '';
    }, 500);
}

// Redirect to main page
function redirectToMain() {
    // Store audio state in sessionStorage
    const audio = document.getElementById('bgMusic');
    sessionStorage.setItem('musicPlaying', 'true');
    sessionStorage.setItem('musicCurrentTime', audio.currentTime);
    sessionStorage.setItem('musicVolume', audio.volume);
    
    // Redirect to main page
    window.location.href = 'index.html';
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes heartFloat {
        0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-200px) rotate(360deg) scale(1.5);
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Add keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const startBtn = document.getElementById('startBtn');
        if (!startBtn.classList.contains('loading')) {
            startBtn.click();
        }
    }
});

// Add touch support for mobile
document.addEventListener('touchstart', function(e) {
    const startBtn = document.getElementById('startBtn');
    if (e.target === startBtn && !startBtn.classList.contains('loading')) {
        startBtn.click();
    }
});