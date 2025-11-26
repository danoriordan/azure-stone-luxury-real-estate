/* ===================================
   Azure & Stone - JavaScript
   Interactive Features
   =================================== */

// ===================================
// Mobile Navigation Toggle
// ===================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Skip if it's just "#"
        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();

            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Property Favorite Toggle
// ===================================
document.querySelectorAll('.property-favorite').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const icon = this.querySelector('i');

        if (icon.classList.contains('far')) {
            // Add to favorites
            icon.classList.remove('far');
            icon.classList.add('fas');
            this.style.color = '#8B4049'; // Error color

            // Optional: Show notification
            showNotification('Added to favorites');
        } else {
            // Remove from favorites
            icon.classList.remove('fas');
            icon.classList.add('far');
            this.style.color = '';

            // Optional: Show notification
            showNotification('Removed from favorites');
        }
    });
});

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        interest: document.getElementById('interest').value,
        message: document.getElementById('message').value
    };

    // Validate form
    if (!validateForm(formData)) {
        return;
    }

    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Success
        submitButton.innerHTML = '<i class="fas fa-check"></i> Sent Successfully';
        submitButton.style.backgroundColor = '#2D6A4F';

        // Show success notification
        showNotification('Thank you! We\'ll be in touch shortly.', 'success');

        // Reset form
        contactForm.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            submitButton.style.backgroundColor = '';
        }, 3000);
    }, 1500);
});

// Form validation
function validateForm(data) {
    if (!data.name.trim()) {
        showNotification('Please enter your name', 'error');
        return false;
    }

    if (!data.email.trim() || !isValidEmail(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }

    if (!data.interest) {
        showNotification('Please select your area of interest', 'error');
        return false;
    }

    if (!data.message.trim()) {
        showNotification('Please enter a message', 'error');
        return false;
    }

    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'info') {
    // Remove existing notification if present
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    // Add notification styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 1rem;
                z-index: 10000;
                animation: slideIn 0.3s ease;
                max-width: 400px;
            }

            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }

            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }

            .notification-content i {
                font-size: 1.25rem;
            }

            .notification-success {
                border-left: 4px solid #2D6A4F;
            }

            .notification-success i {
                color: #2D6A4F;
            }

            .notification-error {
                border-left: 4px solid #8B4049;
            }

            .notification-error i {
                color: #8B4049;
            }

            .notification-info {
                border-left: 4px solid #0A4B78;
            }

            .notification-info i {
                color: #0A4B78;
            }

            .notification-close {
                background: none;
                border: none;
                cursor: pointer;
                color: #6B6960;
                font-size: 1rem;
                padding: 0.25rem;
                transition: color 0.2s;
            }

            .notification-close:hover {
                color: #2E2C27;
            }

            @media (max-width: 768px) {
                .notification {
                    left: 20px;
                    right: 20px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add to page
    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle'
    };
    return icons[type] || icons.info;
}

// ===================================
// Scroll Animations (Fade In)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements that should fade in
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.property-card, .service-card, .testimonial-card');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===================================
// Click-to-Call Tracking (Optional)
// ===================================
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        // Track phone click (integrate with analytics)
        console.log('Phone click tracked:', this.getAttribute('href'));

        // Optional: Show confirmation on mobile
        if (window.innerWidth <= 768) {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            showNotification(`Calling ${phoneNumber}...`, 'info');
        }
    });
});

// ===================================
// Virtual Tour Buttons (Placeholder)
// ===================================
document.querySelectorAll('.btn-text').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Private Viewing')) {
            e.preventDefault();

            // Get property title from parent card
            const propertyCard = this.closest('.property-card');
            const propertyTitle = propertyCard ? propertyCard.querySelector('.property-title').textContent : 'this property';

            // Scroll to contact form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });

                // Pre-fill message
                setTimeout(() => {
                    const messageField = document.getElementById('message');
                    if (messageField) {
                        messageField.value = `I am interested in scheduling a private viewing for ${propertyTitle}.`;
                        messageField.focus();
                    }

                    // Pre-select interest
                    const interestField = document.getElementById('interest');
                    if (interestField) {
                        interestField.value = 'buying';
                    }
                }, 500);
            }

            showNotification('Please complete the form to request a private viewing', 'info');
        }
    });
});

// ===================================
// Stats Counter Animation
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60 FPS
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatStatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatStatNumber(Math.floor(current));
        }
    }, 16);
}

function formatStatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'B';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');

            const statNumber = entry.target.querySelector('.stat-number');
            const aboutStatNumber = entry.target.querySelector('.about-stat-number');

            if (statNumber) {
                const text = statNumber.textContent;
                const value = parseFloat(text.replace(/[^0-9.]/g, ''));
                animateCounter(statNumber, value);
            }

            if (aboutStatNumber && aboutStatNumber.textContent.includes('B')) {
                const value = parseFloat(aboutStatNumber.textContent) * 1000000000;
                animateCounter(aboutStatNumber, value);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat, .about-stat').forEach(stat => {
    statsObserver.observe(stat);
});

// ===================================
// Initialize on Load
// ===================================
console.log('%c🏛️ Azure & Stone', 'font-size: 20px; font-weight: bold; color: #0A4B78;');
console.log('%cLuxury Real Estate - French Riviera', 'font-size: 14px; color: #C9B896;');
console.log('%c© 2024 All Rights Reserved', 'font-size: 12px; color: #6B6960;');
