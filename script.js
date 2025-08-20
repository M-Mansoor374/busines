// Energy Solutions Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initDarkMode();
    initScrollEffects();
    initAnimations();
    initMobileMenu();
    initValuesPageAnimations();
    initScrollNavigation(); // Add scroll navigation functionality
});

// Dark Mode Toggle
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            // Toggle dark mode
            if (html.classList.contains('dark')) {
                html.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                html.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
            
            // Add visual feedback
            this.classList.add('scale-95');
            setTimeout(() => {
                this.classList.remove('scale-95');
            }, 150);
            
            // Add rotation animation
            this.style.transform = 'rotate(180deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
        
        // Add hover effects
        darkModeToggle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        darkModeToggle.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    }
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                html.classList.add('dark');
            } else {
                html.classList.remove('dark');
            }
        }
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileSolutionsBtn = document.getElementById('mobileSolutionsBtn');
    const mobileSolutionsMenu = document.getElementById('mobileSolutionsMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const isOpen = mobileMenu.classList.contains('hidden');
            
            if (isOpen) {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('animate-slideDown');
            } else {
                mobileMenu.classList.add('animate-slideUp');
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('animate-slideUp');
                }, 300);
            }
        });
    }

    if (mobileSolutionsBtn && mobileSolutionsMenu) {
        mobileSolutionsBtn.addEventListener('click', function() {
            const isOpen = mobileSolutionsMenu.classList.contains('hidden');
            const icon = mobileSolutionsBtn.querySelector('i');
            
            if (isOpen) {
                mobileSolutionsMenu.classList.remove('hidden');
                icon.style.transform = 'rotate(180deg)';
            } else {
                mobileSolutionsMenu.classList.add('hidden');
                icon.style.transform = 'rotate(0deg)';
            }
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (mobileMenu && !mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('animate-slideUp');
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('animate-slideUp');
                }, 300);
            }
        }
    });
}

// Scroll Effects
function initScrollEffects() {
    const header = document.querySelector('header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove glass effect based on scroll position
        if (scrollTop > 50) {
            header.classList.add('glass-effect');
        } else {
            header.classList.remove('glass-effect');
        }
        
        // Hide/show header on scroll (optional)
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down - hide header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up - show header
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Smooth Animations
function initAnimations() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('a[href="#"], button');
    buttons.forEach(button => {
        if (button.classList.contains('bg-green-600')) {
            button.classList.add('btn-hover-effect');
        }
    });
    
    // Add logo animation
    const logo = document.querySelector('.text-2xl');
    if (logo) {
        logo.classList.add('logo-animation');
    }
    
    // Add navigation link effects
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.classList.add('nav-link');
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('h1, p, .container > div');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Accessibility Features
function initAccessibility() {
    // Keyboard navigation for dropdown
    const dropdownButton = document.querySelector('.group button');
    const dropdownMenu = document.querySelector('.group-hover\\:opacity-100');
    
    if (dropdownButton && dropdownMenu) {
        dropdownButton.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                dropdownMenu.classList.toggle('opacity-100');
                dropdownMenu.classList.toggle('invisible');
            }
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!dropdownButton?.contains(e.target) && !dropdownMenu?.contains(e.target)) {
            dropdownMenu?.classList.remove('opacity-100');
            dropdownMenu?.classList.add('invisible');
        }
    });
    
    // Skip to main content link (for screen readers)
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-green-600 text-white px-4 py-2 rounded z-50';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id
    const main = document.querySelector('main');
    if (main) {
        main.id = 'main-content';
    }
}

// Utility Functions
function debounce(func, wait) {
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

// Smooth scroll for anchor links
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

// Add loading state to buttons
document.querySelectorAll('a[href="#"], button').forEach(button => {
    button.addEventListener('click', function() {
        if (this.classList.contains('bg-green-600')) {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        }
    });
});

// Performance optimization: Throttle scroll events
const throttledScroll = debounce(function() {
    // Scroll event handling
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);

// Add touch support for mobile dropdowns
if ('ontouchstart' in window) {
    document.querySelectorAll('.group').forEach(group => {
        const button = group.querySelector('button');
        const menu = group.querySelector('.group-hover\\:opacity-100');
        
        if (button && menu) {
            button.addEventListener('touchstart', function(e) {
                e.preventDefault();
                menu.classList.toggle('opacity-100');
                menu.classList.toggle('invisible');
            });
        }
    });
}

// Console log for debugging
console.log('Energy Solutions Website loaded successfully! 🚀');

// Values page specific animations
function initValuesPageAnimations() {
    // Check if we're on the values page
    if (window.location.pathname.includes('values.html')) {
        // Add staggered animations to value sections
        const valueSections = document.querySelectorAll('.mb-20');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                    }, index * 200); // Stagger animation by 200ms
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        valueSections.forEach(section => {
            section.classList.add('value-section');
            observer.observe(section);
        });

        // Add floating animation to gradient cards
        const gradientCards = document.querySelectorAll('.bg-gradient-to-br');
        gradientCards.forEach((card, index) => {
            card.classList.add('floating');
            card.style.animationDelay = `${index * 0.5}s`;
        });

        // Add pulse animation to icons
        const icons = document.querySelectorAll('.fas.fa-rocket, .fas.fa-star, .fas.fa-heart');
        icons.forEach(icon => {
            icon.classList.add('icon-pulse');
        });
    }
}

// Initialize values page animations
document.addEventListener('DOMContentLoaded', function() {
    initValuesPageAnimations();
});

// Scroll Navigation Functionality
function initScrollNavigation() {
    const scrollDots = document.querySelectorAll('.scroll-dot');
    const sections = document.querySelectorAll('section[id]');
    
    if (scrollDots.length === 0) return; // Only run on pages with scroll dots
    
    // Smooth scroll to section when clicking on dots
    scrollDots.forEach(dot => {
        dot.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            const targetElement = document.getElementById(targetSection);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active dot based on scroll position
    function updateActiveDot() {
        const scrollPosition = window.scrollY + 100; // Offset for header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all dots
                scrollDots.forEach(dot => {
                    dot.classList.remove('bg-green-500', 'scale-125');
                    dot.classList.add('bg-gray-400');
                });
                
                // Add active class to current section's dot
                const activeDot = document.querySelector(`[data-section="${sectionId}"]`);
                if (activeDot) {
                    activeDot.classList.remove('bg-gray-400');
                    activeDot.classList.add('bg-green-500', 'scale-125');
                }
            }
        });
    }
    
    // Throttle scroll events for better performance
    let ticking = false;
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateActiveDot);
            ticking = true;
        }
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', function() {
        ticking = false;
        requestTick();
    });
    
    // Initialize active dot on page load
    updateActiveDot();
    
    // Add hover effects to dots
    scrollDots.forEach(dot => {
        dot.addEventListener('mouseenter', function() {
            if (!this.classList.contains('bg-green-500')) {
                this.classList.add('bg-green-500');
            }
        });
        
        dot.addEventListener('mouseleave', function() {
            if (!this.classList.contains('scale-125')) {
                this.classList.remove('bg-green-500');
                this.classList.add('bg-gray-400');
            }
        });
    });
}
