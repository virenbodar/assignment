// Form validation functions
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(String(phone).replace(/\D/g, ''));
}

function validatePassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
    return re.test(String(password));
}

function showError(input, message) {
    const formGroup = input.closest('.form-group') || input.closest('.mb-3');
    const error = formGroup.querySelector('.error-message') || document.createElement('div');
    
    error.className = 'error-message text-danger mt-1 small';
    error.textContent = message;
    
    if (!formGroup.querySelector('.error-message')) {
        formGroup.appendChild(error);
    }
    
    input.classList.add('is-invalid');
}

function clearError(input) {
    const formGroup = input.closest('.form-group') || input.closest('.mb-3');
    const error = formGroup.querySelector('.error-message');
    
    if (error) {
        error.remove();
    }
    
    input.classList.remove('is-invalid');
}

// Contact form validation
function validateContactForm() {
    let isValid = true;
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    // Validate name
    if (name.value.trim() === '') {
        showError(name, 'Name is required');
        isValid = false;
    } else {
        clearError(name);
    }
    
    // Validate email
    if (email.value.trim() === '') {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(email);
    }
    
    // Validate subject
    if (subject.value.trim() === '') {
        showError(subject, 'Subject is required');
        isValid = false;
    } else {
        clearError(subject);
    }
    
    // Validate message
    if (message.value.trim() === '') {
        showError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters long');
        isValid = false;
    } else {
        clearError(message);
    }
    
    return isValid;
}

// Registration form validation
function validateRegistrationForm() {
    let isValid = true;
    
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const phone = document.getElementById('phone');
    
    // Validate full name
    if (fullName.value.trim() === '') {
        showError(fullName, 'Full name is required');
        isValid = false;
    } else {
        clearError(fullName);
    }
    
    // Validate email
    if (email.value.trim() === '') {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(email);
    }
    
    // Validate password
    if (password.value === '') {
        showError(password, 'Password is required');
        isValid = false;
    } else if (!validatePassword(password.value)) {
        showError(password, 'Password must be at least 8 characters with uppercase, lowercase and number');
        isValid = false;
    } else {
        clearError(password);
    }
    
    // Validate confirm password
    if (confirmPassword.value === '') {
        showError(confirmPassword, 'Please confirm your password');
        isValid = false;
    } else if (confirmPassword.value !== password.value) {
        showError(confirmPassword, 'Passwords do not match');
        isValid = false;
    } else {
        clearError(confirmPassword);
    }
    
    // Validate phone (optional)
    if (phone.value.trim() !== '' && !validatePhone(phone.value)) {
        showError(phone, 'Please enter a valid phone number');
        isValid = false;
    } else {
        clearError(phone);
    }
    
    return isValid;
}

// Login form validation
function validateLoginForm() {
    let isValid = true;
    
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    
    // Validate email
    if (email.value.trim() === '') {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(email);
    }
    
    // Validate password
    if (password.value === '') {
        showError(password, 'Password is required');
        isValid = false;
    } else {
        clearError(password);
    }
    
    return isValid;
}

// Admin login form validation
function validateAdminLoginForm() {
    let isValid = true;
    
    const username = document.getElementById('username');
    const password = document.getElementById('password');
    
    // Validate username
    if (username.value.trim() === '') {
        showError(username, 'Username is required');
        isValid = false;
    } else {
        clearError(username);
    }
    
    // Validate password
    if (password.value === '') {
        showError(password, 'Password is required');
        isValid = false;
    } else {
        clearError(password);
    }
    
    return isValid;
}

// Initialize form validation
document.addEventListener('DOMContentLoaded', function() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            if (!validateContactForm()) {
                e.preventDefault();
            }
        });
    }
    
    // Registration form
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            if (!validateRegistrationForm()) {
                e.preventDefault();
            }
        });
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            if (!validateLoginForm()) {
                e.preventDefault();
            }
        });
    }
    
    // Admin login form
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            if (!validateAdminLoginForm()) {
                e.preventDefault();
            }
        });
    }
    
    // Real-time validation
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('blur', function() {
            // Trigger validation based on form
            const form = this.closest('form');
            if (form) {
                if (form.id === 'contactForm') {
                    validateContactForm();
                } else if (form.id === 'registrationForm') {
                    validateRegistrationForm();
                } else if (form.id === 'loginForm') {
                    validateLoginForm();
                } else if (form.id === 'adminLoginForm') {
                    validateAdminLoginForm();
                }
            }
        });
    });
});