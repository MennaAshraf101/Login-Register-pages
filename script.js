// DOM Elements
const loginContainer = document.getElementById('loginContainer');
const registerContainer = document.getElementById('registerContainer');
const profileContainer = document.getElementById('profileContainer');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegisterLink = document.getElementById('showRegisterLink');
const showLoginLink = document.getElementById('showLoginLink');
const logoutBtn = document.getElementById('logoutBtn');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');

// State Management
let currentUser = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showProfilePage();
    }
});

// Event Listeners
showRegisterLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.style.display = 'none';
    registerContainer.style.display = 'flex';
    clearFormMessages();
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    registerContainer.style.display = 'none';
    loginContainer.style.display = 'flex';
    clearFormMessages();
});

// Handle Registration
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage("Passwords don't match!", 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }
    
    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(user => user.email === email)) {
        showMessage('Email already registered!', 'error');
        return;
    }
    
    // Create new user
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Store current user and show profile
    currentUser = newUser;
    sessionStorage.setItem('currentUser', JSON.stringify(newUser));
    showMessage('Registration successful! Welcome ' + name, 'success');
    
    // Clear form and show profile
    registerForm.reset();
    setTimeout(() => {
        registerContainer.style.display = 'none';
        showProfilePage();
    }, 1500);
});

// Handle Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Check user credentials
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        showMessage('Login successful! Welcome back ' + user.name, 'success');
        
        // Clear form and show profile
        loginForm.reset();
        setTimeout(() => {
            loginContainer.style.display = 'none';
            showProfilePage();
        }, 1500);
    } else {
        showMessage('Invalid email or password!', 'error');
    }
});

// Handle Logout
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    showMessage('Logged out successfully', 'success');
    setTimeout(() => {
        profileContainer.style.display = 'none';
        loginContainer.style.display = 'flex';
        clearFormMessages();
    }, 1000);
});

// Helper Functions
function showProfilePage() {
    if (currentUser) {
        profileName.textContent = currentUser.name;
        profileEmail.textContent = currentUser.email;
        profileContainer.style.display = 'flex';
    }
}

function showMessage(message, type) {
    // Remove any existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    // Add message to the currently visible container
    let targetContainer;
    if (loginContainer.style.display === 'flex' || loginContainer.style.display === '') {
        targetContainer = loginContainer.querySelector('.form-wrapper');
    } else if (registerContainer.style.display === 'flex') {
        targetContainer = registerContainer.querySelector('.form-wrapper');
    } else if (profileContainer.style.display === 'flex') {
        targetContainer = profileContainer.querySelector('.form-wrapper');
    }
    
    if (targetContainer) {
        targetContainer.insertBefore(messageDiv, targetContainer.firstChild);
        
        // Auto-remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
}

function clearFormMessages() {
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => msg.remove());
}
