// ========================================
// Animated Particles System
// ========================================
class ParticleSystem {
    constructor(container) {
        this.container = container;
        this.particles = [];
        this.particleCount = window.innerWidth > 1024 ? 50 : 30;
        this.init();
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.createParticle();
        }
        this.animate();
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 3 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 5;

        particle.style.cssText = `
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            box-shadow: 0 0 ${size * 2}px rgba(240, 147, 251, ${Math.random() * 0.5});
        `;

        this.container.appendChild(particle);

        const startX = x;
        const startY = y;
        const vx = (Math.random() - 0.5) * 0.5;
        const vy = (Math.random() - 0.5) * 0.5;

        const particleObj = {
            element: particle,
            x: startX,
            y: startY,
            vx: vx,
            vy: vy,
            life: 1,
            duration: duration,
            delay: delay
        };

        this.particles.push(particleObj);
    }

    animate() {
        this.particles.forEach((particle) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Add gentle drift
            particle.vy -= 0.0005; // Slight upward drift

            // Wrap around edges
            if (particle.x < 0) particle.x = window.innerWidth;
            if (particle.x > window.innerWidth) particle.x = 0;
            if (particle.y < 0) particle.y = window.innerHeight;
            if (particle.y > window.innerHeight) particle.y = 0;

            // Update DOM
            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';

            // Opacity pulse
            const pulse = Math.sin(Date.now() * 0.001 + particle.delay) * 0.5 + 0.5;
            const opacity = Math.random() * 0.3 + 0.2 + pulse * 0.3;
            particle.element.style.opacity = opacity;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// Parallax Effect
// ========================================
class ParallaxEffect {
    constructor(bgElement) {
        this.bgElement = bgElement;
        this.offsetMultiplier = 0.5;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.update());
    }

    update() {
        const scrollY = window.pageYOffset;
        const offset = scrollY * this.offsetMultiplier;
        this.bgElement.style.transform = `translateY(${offset}px)`;
    }
}

// ========================================
// Mouse Tracking for Interactive Effects
// ========================================
class MouseTracker {
    constructor() {
        this.mouse = { x: 0, y: 0 };
        this.targetMouse = { x: 0, y: 0 };
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.targetMouse.x = e.clientX;
            this.targetMouse.y = e.clientY;
        });

        this.smoothMouse();
    }

    smoothMouse() {
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.1;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.1;

        requestAnimationFrame(() => this.smoothMouse());
    }

    getMouse() {
        return this.mouse;
    }
}

// ========================================
// Scroll-Triggered Animations
// ========================================
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.feature-card, .content-section h2, .content-section p');
        this.init();
    }

    init() {
        // Use Intersection Observer for better performance
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        this.elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.animationDelay = `${index * 0.1}s`;
            observer.observe(element);
        });
    }
}

// ========================================
// Button Ripple Effect
// ========================================
class RippleEffect {
    constructor() {
        this.buttons = document.querySelectorAll('.cta-button');
        this.init();
    }

    init() {
        this.buttons.forEach((button) => {
            button.addEventListener('click', (e) => {
                this.createRipple(e, button);
                // Trigger button click animation
                console.log('CTA Button clicked!');
            });
        });
    }

    createRipple(event, button) {
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple-animation 0.6s ease-out;
        `;

        // Add CSS animation if not already in stylesheet
        if (!document.getElementById('ripple-style')) {
            const style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = `
                @keyframes ripple-animation {
                    0% {
                        transform: scale(0);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(1);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        button.addEventListener('click', function removeRipple() {
            setTimeout(() => ripple.remove(), 600);
            button.removeEventListener('click', removeRipple);
        });
    }
}

// ========================================
// Text Animation - Character Reveal
// ========================================
class TextAnimator {
    constructor() {
        this.titleWords = document.querySelectorAll('.title-word');
        this.init();
    }

    init() {
        // Add hover effect to title
        this.titleWords.forEach((word, index) => {
            word.addEventListener('mouseenter', () => this.wordHover(word));
        });
    }

    wordHover(word) {
        // Create a shimmer effect
        word.style.animation = 'none';
        setTimeout(() => {
            word.style.animation = 'titleReveal 0.8s ease-out forwards';
        }, 10);
    }
}

// ========================================
// Smooth Scroll for CTA Button
// ========================================
class CtaHandler {
    constructor() {
        this.buttons = document.querySelectorAll('.cta-button');
        this.init();
    }

    init() {
        this.buttons.forEach((button) => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                // Scroll to next section
                const contentSection = document.querySelector('.content-section');
                if (contentSection) {
                    contentSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
}

// ========================================
// Responsive Particle Count
// ========================================
function adjustParticleCount() {
    const width = window.innerWidth;
    if (width < 768) {
        return 20;
    } else if (width < 1024) {
        return 30;
    }
    return 50;
}

// ========================================
// Initialize Everything on Page Load
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all systems
    const particlesContainer = document.getElementById('particles-container');
    const heroBg = document.getElementById('heroBg');

    // Create particle system
    const particleSystem = new ParticleSystem(particlesContainer);

    // Initialize parallax effect
    const parallax = new ParallaxEffect(heroBg);

    // Initialize mouse tracking
    const mouseTracker = new MouseTracker();

    // Initialize scroll animations
    const scrollAnimations = new ScrollAnimations();

    // Initialize button ripple effect
    const rippleEffect = new RippleEffect();

    // Initialize text animations
    const textAnimator = new TextAnimator();

    // Initialize CTA handler
    const ctaHandler = new CtaHandler();

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            const contentSection = document.querySelector('.content-section');
            if (contentSection) {
                contentSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });

    console.log('Hero Section Initialized ✨');
});

// ========================================
// Handle Window Resize
// ========================================
window.addEventListener('resize', () => {
    // Adjust particle count on resize if needed
    adjustParticleCount();
});

// ========================================
// Performance Optimization - Reduce animations on slow devices
// ========================================
if (navigator.deviceMemory && navigator.deviceMemory <= 4) {
    document.documentElement.style.setProperty('--animation-duration', '0.3s');
}

// Check for prefers-reduced-motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Animations will be reduced via CSS media query
    console.log('Reduced motion preference detected');
}
