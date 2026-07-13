/**
 * Skyline Weather - Login logic
 * Handles authentication validation using local users.json file and sessionStorage management.
 */

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('current-password');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const eyeOpenIcon = document.getElementById('eye-open');
    const eyeClosedIcon = document.getElementById('eye-closed');
    const errorMessageContainer = document.getElementById('error-message');
    const errorText = errorMessageContainer.querySelector('.error-text');

    // Check if user is already logged in, and redirect if so
    if (sessionStorage.getItem('username')) {
        window.location.replace('dashboard.html');
        return;
    }

    // Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        
        // Update eye icons
        eyeOpenIcon.classList.toggle('hidden', isPassword);
        eyeClosedIcon.classList.toggle('hidden', !isPassword);
        
        // Update button accessibility labels
        togglePasswordBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });

    // Helper to display error message
    const showError = (message) => {
        errorText.textContent = message;
        errorMessageContainer.classList.remove('hidden');
        
        // Trigger a CSS shake animation
        errorMessageContainer.classList.remove('shake-anim');
        void errorMessageContainer.offsetWidth; // Force reflow to restart animation
        errorMessageContainer.classList.add('shake-anim');
    };

    // Helper to hide error message
    const hideError = () => {
        errorMessageContainer.classList.add('hidden');
        errorText.textContent = '';
    };

    // Handle authentication on submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideError();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // 1. Basic HTML validation checks
        if (!username || !password) {
            showError('Please enter both username and password.');
            return;
        }

        try {
            // Disable inputs during network request
            const submitBtn = document.getElementById('submit-btn');
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');

            // 2. Fetch users database
            const response = await fetch('data/users.json');
            if (!response.ok) {
                throw new Error('Database server connection error.');
            }

            const users = await response.json();

            // 3. Match username (case insensitive) and password
            const matchedUser = users.find(
                (user) => user.username.toLowerCase() === username.toLowerCase() && user.password === password
            );

            if (matchedUser) {
                // 4. Success path: store username in sessionStorage and redirect
                sessionStorage.setItem('username', matchedUser.username);
                window.location.href = 'dashboard.html';
            } else {
                // 5. Fail path: show feedback
                showError('Invalid username or password.');
            }
        } catch (error) {
            console.error('Authentication Error:', error);
            showError('Unable to connect to login database. Please try again later.');
        } finally {
            const submitBtn = document.getElementById('submit-btn');
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    });
});
