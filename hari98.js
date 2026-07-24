'use strict';

// ========== Dark Mode Toggle ==========
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Initialize theme from localStorage
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeToggleIcon(savedTheme);
};

const updateThemeToggleIcon = (theme) => {
    themeToggle.innerHTML = theme === 'dark' ? '<span>☀️</span>' : '<span>🌙</span>';
};

themeToggle?.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggleIcon(newTheme);
});

// ========== Smooth Scroll Navigation ==========
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link?.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href?.startsWith('#')) {
            e.preventDefault();
            const section = document.querySelector(href);
            section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== Active Navigation Link ==========
const setActiveNavLink = () => {
    const sections = document.querySelectorAll('section[id]');
    
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
};

window.addEventListener('scroll', setActiveNavLink);

// ========== Form Validation ==========
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validateForm = () => {
    let isValid = true;
    const formElements = contactForm.querySelectorAll('[name]');
    
    formElements.forEach(element => {
        const value = element.value.trim();
        const formGroup = element.closest('.form-group');
        const errorMessage = formGroup?.querySelector('.error-message');
        
        // Clear previous error
        formGroup?.classList.remove('error');
        if (errorMessage) errorMessage.textContent = '';
        
        // Validate
        if (!value) {
            isValid = false;
            if (formGroup) {
                formGroup.classList.add('error');
                if (errorMessage) {
                    const fieldName = element.getAttribute('id')?.replace('_', ' ') || 'This field';
                    errorMessage.textContent = `${fieldName} is required`;
                }
            }
        } else if (element.name === 'email' && !validateEmail(value)) {
            isValid = false;
            if (formGroup) {
                formGroup.classList.add('error');
                if (errorMessage) {
                    errorMessage.textContent = 'Please enter a valid email address';
                }
            }
        } else if (element.name === 'message' && value.length < 10) {
            isValid = false;
            if (formGroup) {
                formGroup.classList.add('error');
                if (errorMessage) {
                    errorMessage.textContent = 'Message must be at least 10 characters';
                }
            }
        }
    });
    
    return isValid;
};

contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        showFormMessage('Please fix the errors above', 'error');
        return;
    }
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Show loading state
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn?.textContent;
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
    }
    
    try {
        // Simulate API call (replace with actual API endpoint)
        await simulateFormSubmission(data);
        
        // Success message
        showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Clear form group errors
        document.querySelectorAll('.form-group.error').forEach(group => {
            group.classList.remove('error');
        });
        
    } catch (error) {
        showFormMessage(`Error: ${error.message}. Please try again later.`, 'error');
    } finally {
        // Restore button
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    }
});

const simulateFormSubmission = (data) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Form submitted:', data);
            resolve();
        }, 1500);
    });
};

const showFormMessage = (message, type) => {
    if (!formMessage) return;
    
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }, 5000);
};

// ========== Scroll Animation (Fade In) ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards, project cards, and other elements
const observableElements = document.querySelectorAll(
    '.skill-card, .project-card, .stat, .info-item'
);
observableElements.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ========== Progress Bar Animation ==========
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.progress');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            progressObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    progressObserver.observe(skillsSection);
}

// ========== Smooth Scroll Utility ==========
const smoothScroll = (target) => {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

// ========== Real-time Form Validation ==========
const formInputs = document.querySelectorAll('#contactForm [name]');

formInputs.forEach(input => {
    input?.addEventListener('blur', () => {
        const formGroup = input.closest('.form-group');
        const errorMessage = formGroup?.querySelector('.error-message');
        const value = input.value.trim();
        
        // Clear previous error
        formGroup?.classList.remove('error');
        if (errorMessage) errorMessage.textContent = '';
        
        // Validate on blur
        if (!value) {
            formGroup?.classList.add('error');
            if (errorMessage) {
                const fieldName = input.getAttribute('id')?.replace('_', ' ') || 'This field';
                errorMessage.textContent = `${fieldName} is required`;
            }
        } else if (input.name === 'email' && !validateEmail(value)) {
            formGroup?.classList.add('error');
            if (errorMessage) {
                errorMessage.textContent = 'Please enter a valid email address';
            }
        }
    });
    
    // Clear error on focus
    input?.addEventListener('focus', () => {
        const formGroup = input.closest('.form-group');
        formGroup?.classList.remove('error');
    });
});

// ========== Scroll to Top Button (Optional) ==========
const createScrollToTopButton = () => {
    const button = document.createElement('button');
    button.textContent = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 24px;
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.display = 'flex';
            button.style.alignItems = 'center';
            button.style.justifyContent = 'center';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px)';
        button.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    });
};

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    createScrollToTopButton();
    setActiveNavLink();
});

// Update active link on scroll
window.addEventListener('scroll', setActiveNavLink);

// ========== Performance: Debounce Function ==========
const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// Debounced scroll event for performance
window.addEventListener('scroll', debounce(setActiveNavLink, 100));

// ========== Keyboard Navigation ==========
document.addEventListener('keydown', (e) => {
    // Close form message on Escape
    if (e.key === 'Escape') {
        if (formMessage?.classList.contains('success') || 
            formMessage?.classList.contains('error')) {
            formMessage.className = 'form-message';
            formMessage.textContent = '';
        }
    }
    
    // Navigate to sections with keyboard
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                smoothScroll('#home');
                break;
            case '2':
                smoothScroll('#about');
                break;
            case '3':
                smoothScroll('#skills');
                break;
            case '4':
                smoothScroll('#projects');
                break;
            case '5':
                smoothScroll('#contact');
                break;
        }
    }
});

console.log('Portfolio initialized successfully! ✨');
