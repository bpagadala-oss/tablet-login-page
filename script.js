// ========================================
// Login Page - Interactive Functionality
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const loginButton = loginForm.querySelector('.login-button');
    
    // Password visibility toggle
    togglePasswordBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordBtn.classList.toggle('active');
    });

    // Form validation
    emailInput.addEventListener('blur', validateEmail);
    passwordInput.addEventListener('blur', validatePassword);

    // Form submission
    loginForm.addEventListener('submit', handleLogin);

    // Real-time validation feedback
    emailInput.addEventListener('input', function() {
        const emailError = document.getElementById('emailError');
        if (emailError.classList.contains('show')) {
            validateEmail();
        }
    });

    passwordInput.addEventListener('input', function() {
        const passwordError = document.getElementById('passwordError');
        if (passwordError.classList.contains('show')) {
            validatePassword();
        }
    });

    // Social login buttons
    const socialButtons = document.querySelectorAll('.social-button');
    socialButtons.forEach(button => {
        button.addEventListener('click', handleSocialLogin);
    });

    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    forgotPasswordLink.addEventListener('click', handleForgotPassword);

    // Sign up link
    const signupLink = document.querySelector('.signup-link a');
    signupLink.addEventListener('click', handleSignup);
});

// ========================================
// Validation Functions
// ========================================

function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        showError(emailError, 'Email address is required');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailError, 'Please enter a valid email address');
        return false;
    } else {
        hideError(emailError);
        return true;
    }
}

function validatePassword() {
    const passwordInput = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    const password = passwordInput.value;

    if (!password) {
        showError(passwordError, 'Password is required');
        return false;
    } else if (password.length < 6) {
        showError(passwordError, 'Password must be at least 6 characters');
        return false;
    } else {
        hideError(passwordError);
        return true;
    }
}

function showError(element, message) {
    element.textContent = message;
    element.classList.add('show');
}

function hideError(element) {
    element.textContent = '';
    element.classList.remove('show');
}

// ========================================
// Form Submission Handler
// ========================================

async function handleLogin(e) {
    e.preventDefault();

    // Validate all fields
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (!isEmailValid || !isPasswordValid) {
        return;
    }

    const loginButton = document.querySelector('.login-button');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Show loading state
    showLoadingState(loginButton);

    try {
        // Simulate API call (replace with actual API endpoint)
        await simulateLogin(email, password);

        // Save to localStorage if remember me is checked
        if (rememberMe) {
            localStorage.setItem('rememberedEmail', email);
        } else {
            localStorage.removeItem('rememberedEmail');
        }

        // Show success message
        showSuccessMessage('Login successful! Redirecting...');

        // Simulate redirect after 1.5 seconds
        setTimeout(() => {
            window.location.href = '/dashboard'; // Replace with actual dashboard URL
        }, 1500);

    } catch (error) {
        hideLoadingState(loginButton);
        showErrorAlert(error.message);
    }
}

function simulateLogin(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulated validation
            if (email && password) {
                resolve({ success: true });
            } else {
                reject(new Error('Invalid credentials'));
            }
        }, 1500);
    });
}

function showLoadingState(button) {
    button.disabled = true;
    button.classList.add('loading');
    
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    button.appendChild(spinner);
}

function hideLoadingState(button) {
    button.disabled = false;
    button.classList.remove('loading');
    
    const spinner = button.querySelector('.spinner');
    if (spinner) {
        spinner.remove();
    }
}

function showSuccessMessage(message) {
    const form = document.getElementById('loginForm');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message show';
    successDiv.textContent = message;
    
    form.parentElement.insertBefore(successDiv, form);

    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 300);
    }, 3000);
}

function showErrorAlert(message) {
    alert(message); // In a real app, use a toast notification
}

// ========================================
// Social Login Handlers
// ========================================

function handleSocialLogin(e) {
    e.preventDefault();
    
    const button = e.currentTarget;
    const provider = button.classList.contains('google') ? 'Google' : 'Apple';

    console.log(`Initiating ${provider} login...`);
    
    // Show loading state
    const originalContent = button.innerHTML;
    button.innerHTML = '<div class="spinner" style="border-color: rgba(99, 102, 241, 0.3); border-top-color: #6366f1; width: 16px; height: 16px;"></div>';
    button.disabled = true;

    // Simulate social login flow
    setTimeout(() => {
        console.log(`${provider} login completed`);
        button.innerHTML = originalContent;
        button.disabled = false;
        showSuccessMessage(`Connected with ${provider}!`);
    }, 2000);
}

// ========================================
// Forgot Password Handler
// ========================================

function handleForgotPassword(e) {
    e.preventDefault();
    
    const email = prompt('Enter your email address:', '');
    
    if (email) {
        console.log(`Password reset email sent to: ${email}`);
        showSuccessMessage('Password reset link sent to your email!');
    }
}

// ========================================
// Sign Up Handler
// ========================================

function handleSignup(e) {
    e.preventDefault();
    
    console.log('Redirecting to sign up page...');
    window.location.href = '/signup'; // Replace with actual signup page URL
}

// ========================================
// Remember Me Functionality
// ========================================

window.addEventListener('load', function() {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
});

// ========================================
// Keyboard Shortcuts
// ========================================

document.addEventListener('keydown', function(e) {
    // Enter key to submit form
    if (e.key === 'Enter' && document.activeElement !== document.querySelector('textarea')) {
        const form = document.getElementById('loginForm');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }

    // Escape key to clear form (optional)
    if (e.key === 'Escape') {
        document.getElementById('loginForm').reset();
        clearAllErrors();
    }
});

function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
}

// ========================================
// Accessibility Enhancements
// ========================================

// Add focus trap for better keyboard navigation on tablets
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
            'input, button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;

        if (e.shiftKey) {
            if (activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            }
        } else {
            if (activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    }
});

// ========================================
// Tablet-specific optimizations
// ========================================

// Detect touch device
function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

// Add touch optimization classes
if (isTouchDevice()) {
    document.body.classList.add('touch-device');
    
    // Increase touch targets on mobile
    const buttons = document.querySelectorAll('button, a');
    buttons.forEach(button => {
        button.style.minHeight = '44px'; // iOS recommended minimum
        button.style.minWidth = '44px';
    });
}

console.log('Login page initialized');
