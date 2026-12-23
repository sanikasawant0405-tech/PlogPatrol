document.getElementById('loginForm').addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent form's default submission behavior

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('/UserLogin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Store the userUid in localStorage
            localStorage.setItem('userUid', data.userUid);
            console.log('User UID saved in localStorage:', data.userUid);

            // Redirect to the appropriate page
            window.location.assign(data.redirectUrl);
        } else {
            alert(data.message); // Show error message if login fails
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Error logging in. Please try again.');
    }
});
