/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                            NEUROSMART INC.                                    ║
║                      INTERACTIVE EFFECTS (script.js)                          ║
║                    Optimal Performance Through Optimal Physiology             ║
║                                                                               ║
║  © 2025 NeuroSmart Inc. All Rights Reserved.                                 ║
║                                                                               ║
║  CONFIDENTIAL AND PROPRIETARY                                                ║
║  This code is the property of NeuroSmart Inc.                                ║
║  Unauthorized copying, distribution, or use is strictly prohibited.          ║
║                                                                               ║
║  Website: https://www.neurosmartinc.com                                      ║
║  Contact: info@neurosmartinc.com                                             ║
║                                                                               ║
║  Built with precision and care for high-performance individuals.             ║
║  Born at Stanford. Built for those who serve.                                ║
╚══════════════════════════════════════════════════════════════════════════════╝
*/

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// SCROLL-TRIGGERED ANIMATIONS (ANIMATE.CSS)
// ===================================

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

// Intersection Observer for Animate.css scroll triggers
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add aos-animate for custom animations
            entry.target.classList.add('aos-animate');

            // Trigger Animate.css animations by adding animate__animated
            if (entry.target.hasAttribute('data-animate')) {
                entry.target.classList.add('animate__animated');
                // Only trigger once
                animateOnScroll.unobserve(entry.target);
            }
        }
    });
}, observerOptions);

// Setup scroll-triggered animations on page load
document.addEventListener('DOMContentLoaded', () => {
    // Handle Animate.css elements - remove animate__animated initially, add data-animate marker
    // Exclude elements inside .hero section as they should animate immediately on page load
    const animatedElements = document.querySelectorAll('.animate__animated:not(.animate__infinite):not(.hero .animate__animated)');
    animatedElements.forEach(el => {
        // Store that this element should animate
        el.setAttribute('data-animate', 'true');
        // Remove the class so animation doesn't play immediately
        el.classList.remove('animate__animated');
        // Observe for scroll trigger
        animateOnScroll.observe(el);
    });

    // Also observe other elements
    const elementsToAnimate = document.querySelectorAll(`
        .problem-card-wrapper,
        .impact-stat,
        .visual-card
    `);

    elementsToAnimate.forEach(el => {
        el.classList.add('aos-element');
        animateOnScroll.observe(el);
    });
});

// ===================================
// PARALLAX EFFECTS
// ===================================

let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;

    // Hero section parallax
    const heroOrbs = document.querySelectorAll('.gradient-orb');
    heroOrbs.forEach((orb, index) => {
        const speed = 0.3 + (index * 0.1);
        const yPos = -(scrolled * speed);
        orb.style.transform = `translate3d(0, ${yPos}px, 0)`;
    });

    // Neural network parallax
    const neuralSvg = document.querySelector('.neural-svg');
    if (neuralSvg) {
        const neuralRect = neuralSvg.getBoundingClientRect();
        if (neuralRect.top < window.innerHeight && neuralRect.bottom > 0) {
            const yPos = (scrolled - neuralSvg.offsetTop) * 0.2;
            neuralSvg.style.transform = `translate3d(0, ${yPos}px, 0)`;
        }
    }

    // Problem section stress waves
    const stressWaves = document.querySelectorAll('.stress-wave');
    stressWaves.forEach((wave, index) => {
        const speed = 0.15 + (index * 0.05);
        const yPos = scrolled * speed;
        wave.style.transform = `translateX(${yPos * 0.1}%) translateY(${yPos * 0.05}px)`;
    });

    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick, { passive: true });

// ===================================
// 3D CARD TRANSFORMS
// ===================================

function add3DEffect() {
    const cards = document.querySelectorAll(`
        .problem-card.modern,
        .feature-card.advanced,
        .stat-card,
        .impact-stat
    `);

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-12px)
                scale3d(1.02, 1.02, 1.02)
            `;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// Initialize 3D effects after DOM loads
document.addEventListener('DOMContentLoaded', add3DEffect);

// ===================================
// DYNAMIC NUMBER COUNTING
// ===================================

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current) + (element.dataset.suffix || '');
    }, 16);
}

const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const element = entry.target;
            const endValue = parseInt(element.dataset.value);
            element.dataset.animated = 'true';
            animateValue(element, 0, endValue, 2000);
        }
    });
}, { threshold: 0.5 });

// Observe stat numbers
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number, .impact-number, .footer-number');
    statNumbers.forEach(num => {
        if (num.textContent.match(/\d+/)) {
            const value = num.textContent.match(/\d+/)[0];
            num.dataset.value = value;
            num.dataset.suffix = num.textContent.replace(value, '');
            num.textContent = '0' + num.dataset.suffix;
            numberObserver.observe(num);
        }
    });
});

// ===================================
// ENHANCED WAVEFORM ANIMATION
// ===================================

function enhanceWaveforms() {
    const waves = document.querySelectorAll('.wave.dysregulated, .wave.regulated');

    waves.forEach(wave => {
        // Add random variation to wave animation
        const randomDelay = Math.random() * 2;
        wave.style.animationDelay = `-${randomDelay}s`;
    });
}

document.addEventListener('DOMContentLoaded', enhanceWaveforms);

// ===================================
// INTERACTIVE SLIDERS
// ===================================

function makeControlSlidersInteractive() {
    const sliders = document.querySelectorAll('.control-slider');

    sliders.forEach(slider => {
        const fill = slider.querySelector('.slider-fill');
        if (!fill) return;

        let isDragging = false;

        const updateSlider = (e) => {
            const rect = slider.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));

            fill.style.setProperty('--value', `${percentage}%`);

            const valueDisplay = slider.parentElement.querySelector('.control-value');
            if (valueDisplay) {
                valueDisplay.textContent = Math.round(percentage);
            }
        };

        slider.addEventListener('mousedown', (e) => {
            isDragging = true;
            updateSlider(e);
            slider.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                updateSlider(e);
            }
        });

        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                slider.style.cursor = '';
            }
        });

        slider.addEventListener('click', updateSlider);
    });
}

document.addEventListener('DOMContentLoaded', makeControlSlidersInteractive);

// ===================================
// PERFORMANCE GRAPH INTERACTION
// ===================================

function enhancePerformanceGraph() {
    const graph = document.querySelector('.performance-graph');
    if (!graph) return;

    const svg = graph.querySelector('.graph-svg');
    if (!svg) return;

    // Add tooltip on hover
    const tooltip = document.createElement('div');
    tooltip.className = 'graph-tooltip';
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s ease;
        z-index: 100;
    `;
    graph.appendChild(tooltip);

    svg.addEventListener('mousemove', (e) => {
        const rect = svg.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = (x / rect.width) * 100;

        tooltip.textContent = `Performance: ${Math.round(percentage)}%`;
        tooltip.style.opacity = '1';
        tooltip.style.left = `${e.clientX - rect.left + 10}px`;
        tooltip.style.top = `${e.clientY - rect.top - 30}px`;
    });

    svg.addEventListener('mouseleave', () => {
        tooltip.style.opacity = '0';
    });
}

document.addEventListener('DOMContentLoaded', enhancePerformanceGraph);

// ===================================
// MAGNETIC BUTTON EFFECT
// ===================================

function addMagneticEffect() {
    const buttons = document.querySelectorAll('.cta-button, .btn-primary, .btn-secondary');

    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = '';
        });
    });
}

document.addEventListener('DOMContentLoaded', addMagneticEffect);

// ===================================
// STRESS PARTICLES ANIMATION
// ===================================

function animateStressParticles() {
    const particles = document.querySelectorAll('.particle');

    particles.forEach((particle, index) => {
        const randomX = Math.random() * 100 - 50;
        const randomY = Math.random() * 100 - 50;
        const randomDuration = 15 + Math.random() * 10;
        const randomDelay = Math.random() * 5;

        particle.style.cssText = `
            animation: particleFloat ${randomDuration}s ease-in-out ${randomDelay}s infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
    });
}

document.addEventListener('DOMContentLoaded', animateStressParticles);

// ===================================
// NEURAL NETWORK INTERACTIVE NODES
// ===================================

function makeNeuralNetworkInteractive() {
    const nodes = document.querySelectorAll('.neural-svg circle');

    nodes.forEach(node => {
        node.style.cursor = 'pointer';

        node.addEventListener('mouseenter', function() {
            this.setAttribute('r', '8');
            this.style.opacity = '1';
            this.style.filter = 'drop-shadow(0 0 8px rgba(102, 126, 234, 0.8))';
        });

        node.addEventListener('mouseleave', function() {
            this.setAttribute('r', '4');
            this.style.opacity = '';
            this.style.filter = '';
        });
    });
}

document.addEventListener('DOMContentLoaded', makeNeuralNetworkInteractive);

// ===================================
// METRIC BADGE PULSE ON HOVER
// ===================================

function addMetricBadgePulse() {
    const badges = document.querySelectorAll('.stat-badge, .recovery-badge, .metric-badge');

    badges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.animation = 'pulse 0.6s ease-in-out';
            }
        });

        badge.addEventListener('animationend', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.animation = '';
            }
        });
    });
}

// Add pulse keyframe dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3); }
    }

    .aos-element {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 0.8s ease-out, transform 0.8s ease-out;
    }

    .aos-element.aos-animate {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', addMetricBadgePulse);

// ===================================
// TIMELINE PATH PROGRESS ON SCROLL
// ===================================

function updateTimelineProgress() {
    const timeline = document.querySelector('.science-timeline');
    const pathProgress = document.querySelector('.path-progress');

    if (!timeline || !pathProgress) return;

    const handleScroll = () => {
        const rect = timeline.getBoundingClientRect();
        const scrolled = window.innerHeight - rect.top;
        const total = rect.height + window.innerHeight;
        const percentage = Math.max(0, Math.min(100, (scrolled / total) * 100));

        pathProgress.style.height = `${percentage}%`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
}

document.addEventListener('DOMContentLoaded', updateTimelineProgress);

// ===================================
// HERO STATS COUNTER
// ===================================

function animateHeroStats() {
    const statCards = document.querySelectorAll('.stat-card');

    statCards.forEach((card, index) => {
        card.style.animationDelay = `${0.8 + (index * 0.2)}s`;
    });
}

document.addEventListener('DOMContentLoaded', animateHeroStats);

// ===================================
// FORM VALIDATION & ENHANCEMENT
// ===================================

function enhanceCtaForm() {
    const form = document.querySelector('.cta-form');
    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        // Add floating label effect
        input.addEventListener('focus', function() {
            this.parentElement?.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement?.classList.remove('focused');
            }
        });

        // Add input validation
        input.addEventListener('input', function() {
            if (this.validity.valid) {
                this.style.borderColor = '#10B981';
            } else if (this.value) {
                this.style.borderColor = '#EF4444';
            } else {
                this.style.borderColor = '';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', enhanceCtaForm);

// ===================================
// RECOVERY BAR INTERACTION
// ===================================

function addRecoveryBarHover() {
    const recoveryBars = document.querySelectorAll('.recovery-bar');

    recoveryBars.forEach(bar => {
        const fill = bar.querySelector('.bar-fill');

        bar.addEventListener('mouseenter', () => {
            if (fill) {
                fill.style.filter = 'brightness(1.2)';
                fill.style.transform = 'scaleY(1.05)';
            }
        });

        bar.addEventListener('mouseleave', () => {
            if (fill) {
                fill.style.filter = '';
                fill.style.transform = '';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', addRecoveryBarHover);

// ===================================
// CONSOLE BRANDING
// ===================================

console.log(
    '%c⚡ NeuroSmart Inc %c- High-Performance Stress Management',
    'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; color: transparent;',
    'font-size: 14px; color: #667eea;'
);

console.log('%cBuilt with precision and care 🧠', 'color: #667eea; font-style: italic;');
