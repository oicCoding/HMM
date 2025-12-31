// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeFloatingHearts();
    setCurrentDate();
    initializeHeartButton();
    initializePhotoPlaceholders();
    initializeSocialLinks();
    initializeMusicPlayer();
    addTypingEffect();
});

// Create floating hearts
function initializeFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💘', '💓', '💞', '💟'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        container.appendChild(heart);
    }
}

// Set current date
function setCurrentDate() {
    const dateElement = document.querySelector('.date');
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString('id-ID', options);
}

// Initialize heart button
function initializeHeartButton() {
    const heartBtn = document.getElementById('heartBtn');
    const responseText = document.getElementById('responseText');
    const responseSection = document.getElementById('responseSection');
    
    const loveMessages = [
        "Aku sayang kamu lebih dari kata-kata bisa ungkapkan 💕",
        "Kamu adalah alasan senyumku setiap hari 🌹",
        "Bersamamu, setiap saat menjadi istimewa 💝",
        "Kamu adalah cinta terindah dalam hidupku 💖",
        "Aku bersyukur memiliki kamu di sisiku 💗",
        "Cintaku padamu tak akan pernah pudar 💓",
        "Kamu membuat hidupku lebih berwarna 🌈",
        "Aku cinta kamu sampai ke bintang-bintang ⭐",
        "Bersamamu adalah tempat favoritku 💕",
        "Kamu adalah takdir terindahku 🌺"
    ];
    
    let clickCount = 0;
    
    heartBtn.addEventListener('click', function() {
        clickCount++;
        
        // Create floating heart effect
        createFloatingHeart(this);
        
        // Show random love message
        const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
        responseText.textContent = randomMessage;
        responseText.classList.add('show');
        
        // Add special effects for multiple clicks
        if (clickCount % 5 === 0) {
            createHeartExplosion();
            responseText.textContent = "Wihh kamu sudah klik " + clickCount + " kali! Aku makin sayang! 💕💕💕";
        }
        
        // Button animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
}

// Create floating heart from button
function createFloatingHeart(element) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = 'floatUp 2s ease-out forwards';
    
    const rect = element.getBoundingClientRect();
    heart.style.left = rect.left + rect.width / 2 + 'px';
    heart.style.top = rect.top + 'px';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// Create heart explosion effect
function createHeartExplosion() {
    const colors = ['#ff6b6b', '#ee5a6f', '#ff8787', '#ffa5a5'];
    const container = document.body;
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = Math.random() * 200 + 100;
        const lifetime = Math.random() * 1000 + 1000;
        
        heart.style.animation = `explode ${lifetime}ms ease-out forwards`;
        heart.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, lifetime);
    }
}

// Initialize photo placeholders
function initializePhotoPlaceholders() {
    const photoPlaceholders = document.querySelectorAll('.photo-placeholder');
    
    photoPlaceholders.forEach((placeholder, index) => {
        placeholder.addEventListener('click', function() {
            createPhotoClickEffect(this);
            showPhotoMessage(index);
        });
        
        // Add hover effect
        placeholder.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(45deg, #ffeaa7, #fdcb6e)';
        });
        
        placeholder.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.9)';
        });
    });
}

// Create photo click effect
function createPhotoClickEffect(element) {
    const rect = element.getBoundingClientRect();
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.fontSize = '30px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1000';
    sparkle.style.left = rect.left + rect.width / 2 + 'px';
    sparkle.style.top = rect.top + rect.height / 2 + 'px';
    sparkle.style.animation = 'sparkle 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Show photo message
function showPhotoMessage(index) {
    const messages = [
        "Kenangan pertama kita 💕",
        "Momen bahagia bersama 🌹",
        "Waktu-waktu indah kita 💝",
        "Cinta kita abadi selamanya 💖"
    ];
    
    const responseText = document.getElementById('responseText');
    responseText.textContent = messages[index];
    responseText.classList.add('show');
}

// Initialize social links
function initializeSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function() {
            createSocialClickEffect(this);
            
            const messages = [
                "Terima kasih sudah melihat website cinta kita 💕",
                "Aku sayang kamu! 🌹",
                "Kamu adalah segalanya untukku 💝",
                "Bersamamu adalah surga dunia 💖"
            ];
            
            const responseText = document.getElementById('responseText');
            responseText.textContent = messages[Math.floor(Math.random() * messages.length)];
            responseText.classList.add('show');
        });
    });
}

// Create social click effect
function createSocialClickEffect(element) {
    const rect = element.getBoundingClientRect();
    const hearts = ['❤️', '💕', '💖', '💗'];
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.fontSize = '15px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.left = rect.left + rect.width / 2 + (Math.random() - 0.5) * 40 + 'px';
        heart.style.top = rect.top + rect.height / 2 + 'px';
        heart.style.animation = 'floatUp 1.5s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
}

// Add typing effect to the message
function addTypingEffect() {
    const message = document.querySelector('.message');
    const originalText = message.textContent;
    message.textContent = '';
    
    let charIndex = 0;
    const typingSpeed = 20;
    
    function typeChar() {
        if (charIndex < originalText.length) {
            message.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeChar, typingSpeed);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeChar, 1000);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(1.5);
            opacity: 0;
        }
    }
    
    @keyframes explode {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes sparkle {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add parallax effect on mouse move
document.addEventListener('mousemove', function(e) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        const speed = (index + 1) * 0.5;
        const xOffset = (x - 0.5) * speed * 20;
        const yOffset = (y - 0.5) * speed * 20;
        
        heart.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const heartBtn = document.getElementById('heartBtn');
        heartBtn.click();
    }
    
    // Spacebar to control music (prevent page scroll)
    if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        const playBtn = document.getElementById('playBtn');
        playBtn.click();
    }
    
    // Number keys for photo placeholders
    if (e.key >= '1' && e.key <= '4') {
        const photoPlaceholders = document.querySelectorAll('.photo-placeholder');
        const index = parseInt(e.key) - 1;
        if (photoPlaceholders[index]) {
            photoPlaceholders[index].click();
        }
    }
    
    // 'M' key to toggle music
    if (e.key === 'm' || e.key === 'M') {
        const playBtn = document.getElementById('playBtn');
        playBtn.click();
    }
    
    // Volume controls with arrow keys
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        const volumeSlider = document.getElementById('volumeSlider');
        volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 10);
        volumeSlider.dispatchEvent(new Event('input'));
    }
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        const volumeSlider = document.getElementById('volumeSlider');
        volumeSlider.value = Math.max(0, parseInt(volumeSlider.value) - 10);
        volumeSlider.dispatchEvent(new Event('input'));
    }
});

// Add page visibility change effect
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        const responseText = document.getElementById('responseText');
        responseText.textContent = "Selamat datang kembali sayang! 💕";
        responseText.classList.add('show');
        
        createHeartExplosion();
    }
});

// Add confetti effect on page load
window.addEventListener('load', function() {
    setTimeout(() => {
        createConfetti();
    }, 2000);
});

function createConfetti() {
    const colors = ['#ff6b6b', '#ee5a6f', '#ff8787', '#ffa5a5', '#ffd93d', '#6bcf7f'];
    const container = document.body;
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Add confetti fall animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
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
`;
document.head.appendChild(confettiStyle);

// Music Player Functions
function initializeMusicPlayer() {
    const audio = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const progressFill = document.getElementById('progressFill');
    const playerContainer = document.querySelector('.player-container');
    
    // Check if music should be playing from intro page
    const musicPlaying = sessionStorage.getItem('musicPlaying') === 'true';
    const savedTime = parseFloat(sessionStorage.getItem('musicCurrentTime')) || 0;
    const savedVolume = parseFloat(sessionStorage.getItem('musicVolume')) || 0.4;
    
    // Set volume and time
    audio.volume = savedVolume;
    audio.currentTime = savedTime;
    
    // Try to continue playing if coming from intro
    if (musicPlaying) {
        const attemptResume = async () => {
            try {
                await audio.play();
                playBtn.classList.add('playing');
                playerContainer.classList.add('playing');
                console.log('Music resumed from intro page');
                
                // Create initial music note effect
                setTimeout(() => {
                    createMusicNoteEffect();
                }, 1000);
                
                // Clear sessionStorage
                sessionStorage.removeItem('musicPlaying');
                sessionStorage.removeItem('musicCurrentTime');
                sessionStorage.removeItem('musicVolume');
                
            } catch (error) {
                console.log('Resume failed, waiting for user interaction');
                setupManualPlay();
            }
        };
        
        // Attempt to resume
        attemptResume();
        
        // Also try when page is fully loaded
        window.addEventListener('load', () => {
            setTimeout(attemptResume, 500);
        });
    } else {
        // Setup manual play if not coming from intro
        setupManualPlay();
    }
    
    // Play/Pause functionality
    playBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play().then(() => {
                playBtn.classList.add('playing');
                playerContainer.classList.add('playing');
                createMusicNoteEffect();
            }).catch(error => {
                console.log('Audio play failed:', error);
            });
        } else {
            audio.pause();
            playBtn.classList.remove('playing');
            playerContainer.classList.remove('playing');
        }
    });
    
    // Volume control
    volumeSlider.addEventListener('input', function() {
        audio.volume = this.value / 100;
        updateVolumeIcon(this.value);
    });
    
    // Update progress bar
    audio.addEventListener('timeupdate', function() {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = progress + '%';
        }
    });
    
    // Reset progress bar when audio ends
    audio.addEventListener('ended', function() {
        progressFill.style.width = '0%';
        playBtn.classList.remove('playing');
        playerContainer.classList.remove('playing');
        // Auto-replay
        setTimeout(() => {
            audio.play().then(() => {
                playBtn.classList.add('playing');
                playerContainer.classList.add('playing');
            }).catch(error => {
                console.log('Auto-replay failed:', error);
            });
        }, 1000);
    });
    
    // Handle audio loading
    audio.addEventListener('loadedmetadata', function() {
        console.log('Audio loaded successfully');
    });
    
    audio.addEventListener('error', function() {
        console.log('Audio loading error');
        const responseText = document.getElementById('responseText');
        responseText.textContent = "File lagu tidak ditemukan. Pastikan file 'Cry - Cigarettes After Sex.mp3' ada di folder yang sama 🎵";
        responseText.classList.add('show');
    });
}

// Fallback for manual play
function setupManualPlay() {
    const audio = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playBtn');
    const playerContainer = document.querySelector('.player-container');
    
    // Add click listener to whole document for first interaction
    const enableAudio = () => {
        audio.play().then(() => {
            playBtn.classList.add('playing');
            playerContainer.classList.add('playing');
            createMusicNoteEffect();
            console.log('Audio started via user interaction');
            
            // Remove the listener after successful playback
            document.removeEventListener('click', enableAudio);
            document.removeEventListener('keydown', enableAudio);
            document.removeEventListener('touchstart', enableAudio);
        }).catch(error => {
            console.log('Still failed to play:', error);
        });
    };
    
    // Add multiple event listeners to catch first interaction
    document.addEventListener('click', enableAudio, { once: true });
    document.addEventListener('keydown', enableAudio, { once: true });
    document.addEventListener('touchstart', enableAudio, { once: true });
    
    // Show message to user
    const responseText = document.getElementById('responseText');
    responseText.textContent = "Klik di mana saja untuk memulai musik romantis 🎵";
    responseText.classList.add('show');
}

// Update volume icon based on volume level
function updateVolumeIcon(volume) {
    const volumeIcon = document.querySelector('.volume-icon');
    if (volume == 0) {
        volumeIcon.textContent = '🔇';
    } else if (volume < 30) {
        volumeIcon.textContent = '🔈';
    } else if (volume < 70) {
        volumeIcon.textContent = '🔉';
    } else {
        volumeIcon.textContent = '🔊';
    }
}

// Create music note effect when playing
function createMusicNoteEffect() {
    const musicNotes = ['🎵', '🎶', '🎼', '🎤', '🎧'];
    const container = document.querySelector('.player-container');
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const note = document.createElement('div');
            note.innerHTML = musicNotes[Math.floor(Math.random() * musicNotes.length)];
            note.style.position = 'absolute';
            note.style.fontSize = '20px';
            note.style.pointerEvents = 'none';
            note.style.zIndex = '1000';
            note.style.animation = 'musicNoteFloat 2s ease-out forwards';
            
            const rect = container.getBoundingClientRect();
            note.style.left = rect.left + Math.random() * rect.width + 'px';
            note.style.top = rect.top + rect.height / 2 + 'px';
            
            document.body.appendChild(note);
            
            setTimeout(() => {
                note.remove();
            }, 2000);
        }, i * 200);
    }
}

// Add music note animation
const musicStyle = document.createElement('style');
musicStyle.textContent = `
    @keyframes musicNoteFloat {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-80px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(musicStyle);