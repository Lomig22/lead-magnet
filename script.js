// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.problem-card, .benefit-card, .bloc-card, .comment-card, .scenario-card');
    
    revealElements.forEach(el => {
        el.classList.add('scroll-reveal');
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// FORM VALIDATION & SUBMISSION
// ===================================
function initFormHandling() {
    const form = document.getElementById('consultation-form');
    
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                business: document.getElementById('business').value,
                revenue: document.getElementById('revenue').value
            };
            
            // Basic validation
            if (!formData.name || !formData.email || !formData.phone || !formData.business || !formData.revenue) {
                showNotification('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                showNotification('Veuillez entrer une adresse email valide', 'error');
                return;
            }
            
            // Disable submit button
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Envoi en cours...</span>';
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                showNotification('Merci ! Nous vous contactons très bientôt.', 'success');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Optional: redirect or track conversion
                console.log('Form submitted:', formData);
                
                // Track with analytics if available
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'form_submission', {
                        'event_category': 'Lead',
                        'event_label': 'Consultation Request'
                    });
                }
            }, 1500);
        });
    }
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @media (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: calc(100% - 20px);
        }
    }
`;
document.head.appendChild(style);

// ===================================
// TRUST BADGES ANIMATION
// ===================================
function animateTrustNumbers() {
    const trustNumbers = document.querySelectorAll('.trust-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateNumber(entry.target);
            }
        });
    }, observerOptions);
    
    trustNumbers.forEach(el => {
        observer.observe(el);
    });
}

function animateNumber(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const hasPercent = text.includes('%');
    const number = parseInt(text.replace(/[^0-9]/g, ''));
    
    if (isNaN(number)) return;
    
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = number / steps;
    
    let current = 0;
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(current).toString();
        if (text.includes('-')) {
            displayValue = text.split('-')[0] + '-' + displayValue;
        }
        if (hasPercent) displayValue += '%';
        if (hasPlus) displayValue += '+';
        
        element.textContent = displayValue;
    }, stepDuration);
}

// ===================================
// VIDEO LAZY LOADING
// ===================================
function initVideoLazyLoad() {
    const videoWrapper = document.querySelector('.video-wrapper');
    
    if (videoWrapper) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const iframe = entry.target.querySelector('iframe');
                    if (iframe && !iframe.src.includes('autoplay')) {
                        // Video already has src, just observe for analytics
                        console.log('Video in viewport');
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        observer.observe(videoWrapper);
    }
}

// ===================================
// PARALLAX EFFECT (SUBTLE)
// ===================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-content');
        
        parallaxElements.forEach(el => {
            const speed = 0.5;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ===================================
// ANIMATED SCENARIO FLOW
// ===================================
function initScenarioAnimation() {
    const scenarioSteps = document.querySelectorAll('.scenario-step');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate steps sequentially
                scenarioSteps.forEach((step, index) => {
                    setTimeout(() => {
                        step.classList.add('active');
                        step.style.animation = `scaleIn 0.5s ease-out ${index * 0.2}s forwards`;
                    }, index * 300);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const scenarioSection = document.querySelector('.scenario-card');
    if (scenarioSection) {
        observer.observe(scenarioSection);
    }
}

// ===================================
// FLOATING CTA BUTTON
// ===================================
function initFloatingCTA() {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    
    ctaButtons.forEach((btn, index) => {
        // Add floating animation with delay
        setTimeout(() => {
            btn.style.animation = `float 3s ease-in-out infinite`;
            btn.style.animationDelay = `${index * 0.5}s`;
        }, 1000);
        
        // Add glow on hover
        btn.addEventListener('mouseenter', () => {
            btn.classList.add('glow-animation');
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.classList.remove('glow-animation');
        });
    });
}

// ===================================
// PROGRESSIVE COUNTER ANIMATION
// ===================================
function initProgressiveCounters() {
    const counters = [
        { element: '.trust-number', values: ['5-8', '90', '100%'] }
    ];
    
    const trustNumbers = document.querySelectorAll('.trust-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const finalText = entry.target.textContent;
                entry.target.style.animation = 'pulse 0.5s ease';
                
                // Add a visual pop effect
                setTimeout(() => {
                    entry.target.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        entry.target.style.transform = 'scale(1)';
                    }, 200);
                }, 100);
            }
        });
    }, { threshold: 0.5 });
    
    trustNumbers.forEach(num => observer.observe(num));
}

// ===================================
// INTERACTIVE PROBLEM CARDS
// ===================================
function initProblemCardsAnimation() {
    const problemCards = document.querySelectorAll('.problem-card');
    
    problemCards.forEach((card, index) => {
        // Staggered reveal
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Add interactive bounce on click
        card.addEventListener('click', () => {
            card.style.animation = 'bounce 0.6s ease';
            setTimeout(() => {
                card.style.animation = '';
            }, 600);
        });
        
        // Hover effect with icon rotation
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.problem-icon svg');
            if (icon) {
                icon.style.transition = 'transform 0.3s ease';
                icon.style.transform = 'rotate(360deg) scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.problem-icon svg');
            if (icon) {
                icon.style.transform = 'rotate(0deg) scale(1)';
            }
        });
    });
}

// ===================================
// BENEFIT CARDS WAVE ANIMATION
// ===================================
function initBenefitCardsWave() {
    const benefitCards = document.querySelectorAll('.benefit-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                benefitCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animation = `slideInLeft 0.6s ease-out forwards`;
                        card.style.opacity = '1';
                    }, index * 100);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });
    
    if (benefitCards.length > 0) {
        observer.observe(benefitCards[0]);
    }
}

// ===================================
// BLOC CARDS SEQUENTIAL REVEAL
// ===================================
function initBlocCardsAnimation() {
    const blocCards = document.querySelectorAll('.bloc-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                blocCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animation = `slideInRight 0.7s ease-out forwards`;
                        card.style.opacity = '1';
                        
                        // Add number bounce
                        const number = card.querySelector('.bloc-number');
                        if (number) {
                            setTimeout(() => {
                                number.style.animation = 'bounce 0.8s ease';
                            }, 300);
                        }
                    }, index * 150);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.1 });
    
    if (blocCards.length > 0) {
        observer.observe(blocCards[0]);
    }
}

// ===================================
// GUARANTEE BOX PULSE
// ===================================
function initGuaranteeAnimation() {
    const guaranteeBox = document.querySelector('.guarantee-box');
    
    if (guaranteeBox) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    guaranteeBox.style.animation = 'scaleIn 0.8s ease-out';
                    
                    // Add periodic pulse
                    setInterval(() => {
                        guaranteeBox.style.animation = 'pulse 1.5s ease-in-out';
                        setTimeout(() => {
                            guaranteeBox.style.animation = '';
                        }, 1500);
                    }, 5000);
                    
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(guaranteeBox);
    }
}

// ===================================
// FORM FIELD ANIMATIONS
// ===================================
function initFormFieldAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach((group, index) => {
        const input = group.querySelector('input, select');
        
        if (input) {
            // Add focus animation
            input.addEventListener('focus', () => {
                group.style.transform = 'scale(1.02)';
                group.style.transition = 'transform 0.3s ease';
            });
            
            input.addEventListener('blur', () => {
                group.style.transform = 'scale(1)';
            });
            
            // Add fill animation
            input.addEventListener('input', () => {
                if (input.value) {
                    group.style.animation = 'pulse 0.3s ease';
                    setTimeout(() => {
                        group.style.animation = '';
                    }, 300);
                }
            });
        }
    });
}

// ===================================
// URGENCE SECTION ANIMATION
// ===================================
function initUrgenceAnimation() {
    const urgenceItems = document.querySelectorAll('.urgence-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                urgenceItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.animation = `fadeIn 0.8s ease-out forwards`;
                        item.style.opacity = '1';
                        
                        // Icon shake effect
                        const icon = item.querySelector('.urgence-icon');
                        if (icon) {
                            setTimeout(() => {
                                icon.style.animation = 'bounce 0.6s ease';
                            }, 200);
                        }
                    }, index * 200);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });
    
    if (urgenceItems.length > 0) {
        observer.observe(urgenceItems[0]);
    }
}

// ===================================
// TIMELINE ANIMATION
// ===================================
function initTimelineAnimation() {
    const timeline = document.querySelector('.process-timeline');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineProgress = document.querySelector('.timeline-progress');
    
    if (!timeline) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate progress line
                if (timelineProgress) {
                    timelineProgress.classList.add('active');
                }
                
                // Animate items sequentially
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('revealed');
                        
                        // Add ripple effect on dot
                        const dot = item.querySelector('.timeline-dot');
                        if (dot) {
                            dot.style.animation = 'scaleIn 0.5s ease-out';
                        }
                    }, index * 300);
                });
                
                observer.disconnect();
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(timeline);
}

// ===================================
// ANIMATED STATS COUNTER
// ===================================
function initAnimatedStats() {
    const statItems = document.querySelectorAll('.stat-item');
    
    if (statItems.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('revealed');
                        
                        const number = item.querySelector('.stat-number');
                        const target = parseInt(number.getAttribute('data-target'));
                        
                        if (target) {
                            animateCounter(number, target, 2000);
                        }
                    }, index * 200);
                });
                
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });
    
    if (statItems.length > 0) {
        observer.observe(statItems[0]);
    }
}

function animateCounter(element, target, duration) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
            element.style.animation = 'pulse 0.5s ease';
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// ===================================
// SCROLL PROGRESS INDICATOR
// ===================================
function initScrollProgress() {
    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-red), var(--primary-red-light));
        z-index: 10000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ===================================
// DYNAMIC TEXT HIGHLIGHT
// ===================================
function initDynamicTextHighlight() {
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroTitle) {
        const accentSpan = heroTitle.querySelector('.text-accent');
        
        if (accentSpan) {
            // Add class to trigger CSS animation
            setTimeout(() => {
                accentSpan.classList.add('animated-underline');
            }, 500);
        }
    }
}

// ===================================
// INTERACTIVE HOVER EFFECTS
// ===================================
function initInteractiveHoverEffects() {
    // Add tilt effect to cards on mouse move
    const cards = document.querySelectorAll('.problem-card, .benefit-card, .bloc-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ===================================
// CTA ATTENTION GRABBER
// ===================================
function initCTAAttentionGrabber() {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    
    // Add periodic attention animation
    setInterval(() => {
        ctaButtons.forEach((btn, index) => {
            setTimeout(() => {
                btn.style.animation = 'pulse 0.8s ease-in-out';
                setTimeout(() => {
                    btn.style.animation = 'float 3s ease-in-out infinite';
                }, 800);
            }, index * 200);
        });
    }, 10000); // Every 10 seconds
}

// ===================================
// SCROLL TRIGGERED ANIMATIONS
// ===================================
function initScrollTriggeredAnimations() {
    const sections = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.8s ease-out';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => observer.observe(section));
}

// ===================================
// MOUSE TRAIL EFFECT (Subtle)
// ===================================
function initMouseTrail() {
    const coords = { x: 0, y: 0 };
    const circles = [];
    const colors = ['rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.05)'];
    
    // Create circles
    for (let i = 0; i < 10; i++) {
        const circle = document.createElement('div');
        circle.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.3s ease;
        `;
        circles.push(circle);
        document.body.appendChild(circle);
    }
    
    window.addEventListener('mousemove', (e) => {
        coords.x = e.clientX;
        coords.y = e.clientY;
    });
    
    function animateCircles() {
        let x = coords.x;
        let y = coords.y;
        
        circles.forEach((circle, index) => {
            circle.style.left = x - 10 + 'px';
            circle.style.top = y - 10 + 'px';
            circle.style.transform = `scale(${(circles.length - index) / circles.length})`;
            circle.style.background = colors[index % colors.length];
            
            const nextCircle = circles[index + 1] || circles[0];
            x += (nextCircle.offsetLeft - x) * 0.3;
            y += (nextCircle.offsetTop - y) * 0.3;
        });
        
        requestAnimationFrame(animateCircles);
    }
    
    animateCircles();
}

// ===================================
// INITIALIZE ALL
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initNavbarScroll();
    initSmoothScroll();
    initFormHandling();
    animateTrustNumbers();
    initVideoLazyLoad();
    
    // New advanced animations
    initScenarioAnimation();
    initFloatingCTA();
    initProgressiveCounters();
    initProblemCardsAnimation();
    initBenefitCardsWave();
    initBlocCardsAnimation();
    initGuaranteeAnimation();
    initFormFieldAnimations();
    initUrgenceAnimation();
    initScrollProgress();
    initTimelineAnimation();
    initAnimatedStats();
    initDynamicTextHighlight();
    initInteractiveHoverEffects();
    initCTAAttentionGrabber();
    initScrollTriggeredAnimations();
    // initMouseTrail(); // Uncomment for subtle mouse trail effect
    
    console.log('Leadmagnet.io - Landing page initialized with advanced animations 🚀✨');
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Defer non-critical animations
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Additional animations or analytics can be loaded here
        console.log('Idle callback executed');
    });
}

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================
// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Add any custom keyboard shortcuts if needed
    if (e.key === 'Escape') {
        // Close any open modals or notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(n => n.remove());
    }
});

// Focus management for form
const formInputs = document.querySelectorAll('input, select, textarea');
formInputs.forEach((input, index) => {
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && input.type !== 'textarea') {
            e.preventDefault();
            const nextInput = formInputs[index + 1];
            if (nextInput) {
                nextInput.focus();
            } else {
                // Submit form if it's the last input
                const form = input.closest('form');
                if (form) {
                    form.dispatchEvent(new Event('submit'));
                }
            }
        }
    });
});
