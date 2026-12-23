document.addEventListener('DOMContentLoaded', () => {
    // Extract user ID from session storage
    const userId = sessionStorage.getItem('u_uid');
console.log('Retrieved User ID from sessionStorage:', userId); // Ensure you're using the correct key here

    // Debugging: Log the retrieved user ID
    console.log('Retrieved User ID from sessionStorage:', userId);

    if (!userId) {
        console.error('User ID not found in session storage.');
        alert('User ID not found. Please log in again.');
        return;
    }

    // Fetch existing user data and populate the form
    fetch(`/api/getUser/${userId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch user data');
            }
            return response.json();
        })
        .then(user => {
            // Populate form fields with user data
            document.getElementById('fullName').value = user.u_name;
            document.getElementById('age').value = user.u_age;
            document.getElementById('phone').value = user.u_mobno;
            document.getElementById('address').value = user.u_address;
            document.getElementById('email').value = user.u_mailid;
            document.getElementById('dob').value = user.u_dob;

            if (user.u_gender === 'male') {
                document.getElementById('male').checked = true;
            } else if (user.u_gender === 'female') {
                document.getElementById('female').checked = true;
            }
        })
        .catch(error => {
            console.error('Error loading user data:', error);
            alert('Error loading user data.');
        });
});
