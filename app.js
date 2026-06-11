document.addEventListener('DOMContentLoaded', () => {
    // --- 1. GSAP Plugin Registration ---
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // --- 2. Premium Preloader with enhanced animation ---
    const preloader = document.querySelector('.preloader');
    const counter = document.querySelector('.preloader-counter');
    const bar = document.querySelector('.preloader-bar');

    let progress = { value: 0 };

    if (preloader && typeof gsap !== 'undefined') {
        document.body.style.overflow = 'hidden';

        gsap.to(progress, {
            value: 100,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
                counter.innerText = Math.round(progress.value) + '%';
                bar.style.width = progress.value + '%';
            },
            onComplete: () => {
                gsap.to(preloader, {
                    yPercent: -100,
                    duration: 0.6,
                    ease: "power3.inOut",
                    onComplete: () => {
                        document.body.style.overflow = 'auto';
                        preloader.style.display = 'none';
                        initScrollAnimations();
                    }
                });
            }
        });
    } else {
        initScrollAnimations();
    }

    // --- 3. Optimized Magnetic Custom Cursor ---
    const cursorGlow = document.querySelector('.cursor-glow');
    const cursorDot = document.querySelector('.cursor-dot');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let glowX = 0, glowY = 0;

    // Smooth cursor follow using requestAnimationFrame
    function animateCursor() {
        // Smooth interpolation for cursor dot
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;
        
        // Slower interpolation for glow (creates trailing effect)
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;

        if (cursorDot) {
            cursorDot.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
        }
        if (cursorGlow) {
            cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
        }

        requestAnimationFrame(animateCursor);
    }

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    animateCursor();

    // Magnetic effect on interactive elements
    const magneticElements = document.querySelectorAll('.btn, .nav-link, .project-card, .logo');

    magneticElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorDot) cursorDot.classList.add('magnetic-active');
            if (cursorGlow) cursorGlow.classList.add('magnetic-active');
        });

        el.addEventListener('mouseleave', () => {
            if (cursorDot) cursorDot.classList.remove('magnetic-active');
            if (cursorGlow) cursorGlow.classList.remove('magnetic-active');
        });
    });

    // --- 3. Theme Toggle Logic ---
    const themeToggle = document.getElementById('theme-toggle');
    const rootElement = document.documentElement;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    // Default to dark, if saved is light, set light
    if (savedTheme === 'light') {
        rootElement.setAttribute('data-theme', 'light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = rootElement.getAttribute('data-theme');
            if (currentTheme === 'light') {
                rootElement.removeAttribute('data-theme');
                localStorage.setItem('portfolio-theme', 'dark');
            } else {
                rootElement.setAttribute('data-theme', 'light');
                localStorage.setItem('portfolio-theme', 'light');
            }
        });
    }

    // --- 4. Header Scroll Effect & Mobile Menu ---
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');

            // Toggle body scroll
            if (nav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- 5. Enhanced Scroll Animations with Stagger ---
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll('.fade-up, .fade-right, .fade-left');
        animatedElements.forEach(el => observer.observe(el));

        // GSAP Advanced Animations
        if (typeof gsap !== 'undefined') {
            // Hero parallax
            gsap.to('.hero-bg', {
                yPercent: 30,
                ease: "none",
                scrollTrigger: {
                    trigger: ".hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });

            // Stagger animation for stat cards
            gsap.from('.stat-card', {
                scrollTrigger: {
                    trigger: '.stats',
                    start: 'top 80%',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out"
            });

            // Project cards with hover depth effect
            const projectCards = gsap.utils.toArray('.project-card');
            projectCards.forEach(card => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                    },
                    y: 60,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out"
                });
            });
        }
    }

    // --- 6. Bar Chart Animation ---
    const mockupObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.bar');
                const heights = ['40%', '60%', '50%', '90%', '100%'];

                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.height = heights[index];
                    }, index * 200 + 400); // Slight delay to let card fade in
                });

                // Stop observing after animating
                mockupObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const mockup = document.querySelector('.dashboard-mockup');
    if (mockup) mockupObserver.observe(mockup);

    // --- 7. Enhanced Project Cards with 3D tilt effect ---
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.cursor = 'pointer';
        
        // Click to navigate
        card.addEventListener('click', (e) => {
            if (e.target.tagName !== 'A' && !e.target.closest('a')) {
                const link = card.querySelector('a');
                if (link) link.click();
            }
        });

        // 3D tilt effect on hover
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // Smooth scrolling with easing
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 8. Performance: Lazy load images ---
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // --- 9. Reduce motion for accessibility ---
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        document.body.style.setProperty('--transition-slow', '0.01s');
        document.body.style.setProperty('--transition-fast', '0.01s');
    }
});
