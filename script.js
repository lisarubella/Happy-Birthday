// Background music control
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

// Try to autoplay, but handle browser restrictions gracefully
if (backgroundMusic) {
    backgroundMusic.volume = 0.3; // Set reasonable default volume

    // Attempt to play on page load
    const playPromise = backgroundMusic.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // Autoplay prevented - user must interact first
            console.log('Autoplay prevented. Waiting for user interaction.');
        });
    }
}

// Music toggle button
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

// Smooth scroll navigation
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
    if (window.scrollY > 50) {
        navbar.style.borderBottomColor = 'rgba(212, 175, 55, 0.3)';
    } else {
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
