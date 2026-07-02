// ====================================
// CUSTOM CURSOR
// ====================================

const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Smooth cursor following with easing
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;

    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';

    // Update dynamic light
    updateDynamicLight(mouseX, mouseY);
});

// Cursor active state on buttons
document.addEventListener('mouseenter', (e) => {
    if (e.target.classList.contains('social-btn')) {
        document.body.classList.add('cursor-active');
    }
}, true);

document.addEventListener('mouseleave', (e) => {
    if (e.target.classList.contains('social-btn')) {
        document.body.classList.remove('cursor-active');
    }
}, true);

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorDot.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';
});

// ====================================
// DYNAMIC LIGHT FOLLOWING CURSOR
// ====================================

const dynamicLight = document.getElementById('dynamicLight');

function updateDynamicLight(x, y) {
    dynamicLight.style.left = (x - 100) + 'px';
    dynamicLight.style.top = (y - 100) + 'px';
    dynamicLight.style.opacity = '0.6';
}

// ====================================
// SNOW EFFECT
// ====================================

function createSnow() {
    const snowContainer = document.getElementById('snowContainer');
    const snowflakeCount = 100;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';

        // Random size
        const sizeClass = Math.random();
        if (sizeClass > 0.7) {
            snowflake.classList.add('size-4');
        } else if (sizeClass > 0.4) {
            snowflake.classList.add('size-3');
        } else if (sizeClass > 0.1) {
            snowflake.classList.add('size-2');
        }

        // Random starting position
        const startX = Math.random() * 100;
        const startY = Math.random() * -100;

        // Random duration and delay
        const duration = 8 + Math.random() * 12;
        const delay = Math.random() * 5;
        const txOffset = (Math.random() - 0.5) * 100;

        snowflake.style.left = startX + 'vw';
        snowflake.style.top = startY + 'px';
        snowflake.style.setProperty('--tx', txOffset + 'px');
        snowflake.style.animation = `snowFall ${duration}s linear ${delay}s infinite`;
        snowflake.style.animationPlayState = 'running';

        snowContainer.appendChild(snowflake);
    }
}

// Recreate snow continuously for infinite effect
setInterval(() => {
    const snowContainer = document.getElementById('snowContainer');
    if (snowContainer.children.length < 100) {
        createSnow();
    }
}, 2000);

createSnow();

// ====================================
// FLOATING PARTICLES
// ====================================

function createParticles() {
    const particlesContainer = document.getElementById('particlesContainer');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const duration = 15 + Math.random() * 25;
        const delay = Math.random() * 5;

        particle.style.left = startX + 'vw';
        particle.style.top = startY + 'vh';
        particle.style.animation = `float ${duration}s linear ${delay}s infinite`;

        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ====================================
// CARD PARALLAX EFFECT
// ====================================

const card = document.getElementById('card');
const maxTilt = 5;

document.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    const angleX = (e.clientY - cardCenterY) / rect.height * maxTilt;
    const angleY = -(e.clientX - cardCenterX) / rect.width * maxTilt;

    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
});

document.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
});

// ====================================
// BUTTON INTERACTIONS
// ====================================

const socialButtons = document.querySelectorAll('.social-btn');

socialButtons.forEach((btn) => {
    btn.addEventListener('mouseenter', function() {
        // Magnetic attraction to cursor
        const rect = this.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;

        const distX = (mouseX - btnCenterX) * 0.2;
        const distY = (mouseY - btnCenterY) * 0.2;

        this.style.transform = `translate(${distX}px, ${distY}px) translateY(-8px) scale(1.15)`;
    });

    btn.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;

        const distX = (mouseX - btnCenterX) * 0.1;
        const distY = (mouseY - btnCenterY) * 0.1;

        this.style.transform = `translate(${distX}px, ${distY}px) translateY(-8px) scale(1.15)`;
    });

    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translate(0, 0) translateY(0) scale(1)';
    });

    btn.addEventListener('click', function(e) {
        // Ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '30px';
        ripple.style.height = '30px';
        ripple.style.background = 'radial-gradient(circle, rgba(109, 40, 217, 0.6), transparent)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';

        const rect = this.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left - 15) + 'px';
        ripple.style.top = (e.clientY - rect.top - 15) + 'px';

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ====================================
// PRELOADER
// ====================================

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.animation = 'preloaderOut 0.8s ease-out forwards';
    }, 1500);
});

// ====================================
// AVATAR ENHANCE
// ====================================

const avatar = document.getElementById('avatar');

avatar.addEventListener('mouseenter', function() {
    this.style.animationPlayState = 'paused';
});

avatar.addEventListener('mouseleave', function() {
    this.style.animationPlayState = 'running';
});

// ====================================
// SMOOTH SCROLL
// ====================================

document.documentElement.style.scrollBehavior = 'smooth';

// ====================================
// PERFORMANCE OPTIMIZATION
// ====================================

// Throttle function for mouse move events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Request animation frame for smooth animations
let ticking = false;

function update() {
    // Update happens naturally with CSS animations
    ticking = false;
}

document.addEventListener('mousemove', () => {
    if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
    }
});

// ====================================
// ENTRANCE ANIMATIONS
// ====================================

// Add stagger animation to buttons
socialButtons.forEach((btn, index) => {
    btn.style.animation = `buttonsAppear 0.8s ease-out ${0.6 + index * 0.1}s backwards`;
});

// ====================================
// INTERACTIVE ENHANCEMENTS
// ====================================

// Parallax background on scroll
window.addEventListener('scroll', throttle(() => {
    const scrollY = window.scrollY;
    const gradient = document.querySelector('.gradient-bg');
    if (gradient) {
        gradient.style.backgroundPosition = `${scrollY * 0.5}px ${scrollY * 0.5}px`;
    }
}, 16));

// ====================================
// ACCESSIBILITY & KEYBOARD SUPPORT
// ====================================

// Tab navigation
socialButtons.forEach((btn) => {
    btn.addEventListener('focus', function() {
        this.classList.add('focus-visible');
    });

    btn.addEventListener('blur', function() {
        this.classList.remove('focus-visible');
    });

    btn.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            window.open(this.href, '_blank');
        }
    });
});

// ====================================
// DEVICE ORIENTATION CHECK
// ====================================

function handleOrientationChange() {
    if (window.innerWidth < 768) {
        // Mobile optimizations
        card.style.pointerEvents = 'auto';
    }
}

window.addEventListener('orientationchange', handleOrientationChange);
window.addEventListener('resize', handleOrientationChange);

handleOrientationChange();

// ====================================
// PERFORMANCE METRICS
// ====================================

// Monitor performance
if (performance && performance.now) {
    const loadTime = performance.now();
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
}

// ====================================
// AMBIENT ANIMATIONS CONTROL
// ====================================

// Pause animations on visibility change to save battery
document.addEventListener('visibilitychange', () => {
    const snowflakes = document.querySelectorAll('.snowflake');
    const particles = document.querySelectorAll('.particle');

    if (document.hidden) {
        snowflakes.forEach(sf => sf.style.animationPlayState = 'paused');
        particles.forEach(p => p.style.animationPlayState = 'paused');
    } else {
        snowflakes.forEach(sf => sf.style.animationPlayState = 'running');
        particles.forEach(p => p.style.animationPlayState = 'running');
    }
});

// ====================================
// FINAL INITIALIZATION
// ====================================

console.log('✨ Premium Bio Link Page Loaded');
console.log('🎨 Theme: Dark • Cyber • Premium');
console.log('⚡ Performance: 60 FPS optimized');
