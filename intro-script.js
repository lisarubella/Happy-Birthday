// Intro video and transition logic
const introContainer = document.getElementById('introContainer');
const introVideo = document.getElementById('introVideo');
const mainWebsite = document.getElementById('mainWebsite');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

// Function to start background music
function startBackgroundMusic() {
    if (backgroundMusic) {
        backgroundMusic.volume = 0.3;
        const playPromise = backgroundMusic.play();
        if (playPromise !== undefined) {
            playPromise.catch(err => {
                console.log('Autoplay prevented. Music will start on user interaction.');
            });
        }
    }
}

// Start music immediately when page loads
window.addEventListener('load', () => {
    startBackgroundMusic();
    console.log('Background music started');
});

// Also try to start music on first user interaction
document.addEventListener('click', () => {
    if (backgroundMusic.paused) {
        startBackgroundMusic();
    }
}, { once: true });

// Handle video end - transition to main website
introVideo.addEventListener('ended', () => {
    console.log('Intro video ended - revealing website');

    // Add the reveal animation class
    introContainer.classList.add('reveal');

    // After animation completes, show the main website
    setTimeout(() => {
        introContainer.style.display = 'none';
        mainWebsite.classList.remove('hidden');
        console.log('Website revealed - music continues playing');
    }, 1200); // Duration of reveal animation
});

// Fallback: if video doesn't play or is skipped, show website after 15 seconds
const videoTimeout = setTimeout(() => {
    if (!introVideo.ended && introContainer.style.display !== 'none') {
        console.log('Video timeout - showing website');
        introContainer.classList.add('reveal');
        setTimeout(() => {
            introContainer.style.display = 'none';
            mainWebsite.classList.remove('hidden');
        }, 1200);
    }
}, 15000);

// Clear timeout once video ends naturally
introVideo.addEventListener('ended', () => {
    clearTimeout(videoTimeout);
});

// Music control button (for main website)
if (musicToggle && backgroundMusic) {
    musicToggle.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(err => console.log('Play error:', err));
            musicToggle.textContent = '🎵';
            musicToggle.classList.add('playing');
        } else {
            backgroundMusic.pause();
            musicToggle.textContent = '🔇';
            musicToggle.classList.remove('playing');
        }
    });
}

// Update music button state based on playback
backgroundMusic.addEventListener('play', () => {
    if (musicToggle) {
        musicToggle.textContent = '🎵';
        musicToggle.classList.add('playing');
    }
});

backgroundMusic.addEventListener('pause', () => {
    if (musicToggle) {
        musicToggle.textContent = '🔇';
        musicToggle.classList.remove('playing');
    }
});

// Smooth scroll navigation (from original script.js)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.message-content, .gallery-item, .timeline-item, .wish-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Theme toggle (light/dark mode)
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        themeToggle.textContent = document.body.classList.contains('light-mode') ? '🌙' : '☀️';
    });
}

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar && window.scrollY > 50) {
        navbar.style.borderBottomColor = 'rgba(212, 175, 55, 0.3)';
    } else if (navbar) {
        navbar.style.borderBottomColor = '#3d3d3d';
    }
});

// Parallax effect on hero
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${window.scrollY * 0.5}px)`;
    }
});

console.log('Website loaded successfully');
