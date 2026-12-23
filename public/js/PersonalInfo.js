function validateForm() {
    let isValid = true;

    // Example validation for first name
    const firstName = document.getElementById('firstName').value;
    const firstNameError = document.getElementById('firstNameError');
    if (firstName === '') {
        firstNameError.textContent = 'First name is required.';
        firstNameError.classList.add('active');
        isValid = false;
    } else {
        firstNameError.classList.remove('active');
    }

    // Add similar validation for other fields...

    return isValid;
}
