// ====================================
// NAVIGATION
// ====================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

// Mobile menu toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ====================================
// PACKAGE BUILDER
// ====================================
let currentStep = 1;
const totalSteps = 3;

// Show/hide "Other" service input
const otherCheckbox = document.getElementById('otherCheckbox');
const otherServiceInput = document.getElementById('otherServiceInput');

if (otherCheckbox) {
    otherCheckbox.addEventListener('change', function() {
        if (this.checked) {
            otherServiceInput.classList.remove('hidden');
        } else {
            otherServiceInput.classList.add('hidden');
            document.getElementById('otherService').value = '';
        }
    });
}

// Show/hide "Other" currency input
const currencySelect = document.getElementById('currency');
const otherCurrencyInput = document.getElementById('otherCurrencyInput');

if (currencySelect) {
    currencySelect.addEventListener('change', function() {
        if (this.value === 'other') {
            otherCurrencyInput.classList.remove('hidden');
        } else {
            otherCurrencyInput.classList.add('hidden');
            document.getElementById('otherCurrency').value = '';
        }
    });
}

// Step navigation
function nextStep() {
    if (validateStep(currentStep)) {
        // Hide current step
        document.querySelector(`[data-step="${currentStep}"]`).classList.remove('active');
        
        // Mark current step as completed
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('completed');
        
        // Move to next step
        currentStep++;
        
        // Show next step
        document.querySelector(`[data-step="${currentStep}"]`).classList.add('active');
        
        // Update progress indicator
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');
        
        // Scroll to top of form
        document.querySelector('.builder-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function prevStep() {
    // Hide current step
    document.querySelector(`[data-step="${currentStep}"]`).classList.remove('active');
    
    // Remove active from progress
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
    
    // Move to previous step
    currentStep--;
    
    // Show previous step
    document.querySelector(`[data-step="${currentStep}"]`).classList.add('active');
    
    // Remove completed from previous step
    document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('completed');
    
    // Scroll to top of form
    document.querySelector('.builder-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Step validation
function validateStep(step) {
    if (step === 1) {
        // Check if at least one service is selected
        const checkedServices = document.querySelectorAll('input[name="services"]:checked');
        if (checkedServices.length === 0) {
            alert('Please select at least one service');
            return false;
        }
        
        // If "other" is checked, make sure they filled in the text
        if (otherCheckbox.checked) {
            const otherServiceText = document.getElementById('otherService').value.trim();
            if (!otherServiceText) {
                alert('Please describe the service you need');
                return false;
            }
        }
    }
    
    if (step === 2) {
        // Validate currency and budget
        const currency = document.getElementById('currency').value;
        const budget = document.getElementById('budget').value;
        const goals = document.getElementById('projectGoals').value.trim();
        
        if (!currency) {
            alert('Please select your preferred currency');
            return false;
        }
        
        if (currency === 'other') {
            const otherCurrency = document.getElementById('otherCurrency').value.trim();
            if (!otherCurrency) {
                alert('Please specify your currency');
                return false;
            }
        }
        
        if (!budget) {
            alert('Please select your budget range');
            return false;
        }
        
        if (!goals) {
            alert('Please tell us about your goals');
            return false;
        }
    }
    
    return true;
}

// Form submission
const packageForm = document.getElementById('packageForm');

if (packageForm) {
    packageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(this);
        
        // Get selected services
        const services = [];
        document.querySelectorAll('input[name="services"]:checked').forEach(input => {
            services.push(input.value);
        });
        
        // Build email body
        let emailBody = `NEW PACKAGE REQUEST FROM ICONIQ SOCIALS WEBSITE
        
==========================================
SELECTED SERVICES:
==========================================
${services.map(s => `• ${s.replace(/-/g, ' ').toUpperCase()}`).join('\n')}
`;

        // Add "other" service if specified
        if (services.includes('other')) {
            const otherService = formData.get('otherService');
            emailBody += `\nOther Service Details: ${otherService}`;
        }

        // Add budget and project details
        const currency = formData.get('currency') === 'other' ? formData.get('otherCurrency') : formData.get('currency');
        
        emailBody += `

==========================================
BUDGET & PROJECT DETAILS:
==========================================
Currency: ${currency}
Budget Range: ${formData.get('budget')}
Project Goals: ${formData.get('projectGoals')}

==========================================
CLIENT INFORMATION:
==========================================
Name: ${formData.get('firstName')} ${formData.get('lastName')}
Email: ${formData.get('email')}
Phone: ${formData.get('phone') || 'Not provided'}
Business/Brand: ${formData.get('businessName')}
Website: ${formData.get('website') || 'Not provided'}
Instagram: ${formData.get('instagram') || 'Not provided'}
Heard From: ${formData.get('heardFrom') || 'Not specified'}

==========================================
This request was submitted on ${new Date().toLocaleString()}
`;

        // Create mailto link with proper encoding
        const mailtoLink = `mailto:Hello@iconiqsocials.com?subject=${encodeURIComponent('New Package Request - ' + formData.get('businessName'))}&body=${encodeURIComponent(emailBody)}`;
        
        // Try to open email client
        window.location.href = mailtoLink;
        
        // Show success message after a short delay
        setTimeout(() => {
            showSuccessMessage();
        }, 500);
    });
}

// Show success message
function showSuccessMessage() {
    document.querySelector('.package-form').style.display = 'none';
    document.getElementById('successMessage').classList.remove('hidden');
    
    // Scroll to success message
    document.querySelector('.builder-container').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Reset form
function resetForm() {
    // Reset form
    document.getElementById('packageForm').reset();
    
    // Hide success message
    document.getElementById('successMessage').classList.add('hidden');
    
    // Show form
    document.querySelector('.package-form').style.display = 'block';
    
    // Reset to step 1
    document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
    document.querySelector('[data-step="1"]').classList.add('active');
    
    // Reset progress indicator
    document.querySelectorAll('.progress-step').forEach(step => {
        step.classList.remove('active', 'completed');
    });
    document.querySelector('.progress-step[data-step="1"]').classList.add('active');
    
    // Reset current step
    currentStep = 1;
    
    // Hide conditional inputs
    otherServiceInput.classList.add('hidden');
    otherCurrencyInput.classList.add('hidden');
    
    // Scroll to top
    document.querySelector('.builder-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ====================================
// SMOOTH SCROLLING
// ====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Account for fixed navbar
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ====================================
// ANIMATIONS ON SCROLL
// ====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .stat, .contact-method');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
