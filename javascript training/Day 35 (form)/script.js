
const emailBox = document.getElementById('username');
const passwordBox = document.getElementById('password');
const signUpBtn = document.getElementById('signUpBtn');

const emailErrorField = document.getElementsByClassName('idError')[0];
const passwordErrorField = document.getElementsByClassName('pwError')[0];

signUpBtn.addEventListener('click', function () {
    const emailValue = emailBox.value.trim();
    const passwordValue = passwordBox.value.trim();

    let hasError = false;

    // Email validation
    if (!emailValue) {
        emailErrorField.innerText = 'Email cannot be empty';
        emailErrorField.style.display = 'block';
        hasError = true;
    } else if (!validateEmail(emailValue)) {
        emailErrorField.innerText = 'Please enter a valid email';
        emailErrorField.style.display = 'block';
        hasError = true;
    } else {
        emailErrorField.style.display = 'none';
    }

    // Password validation
    if (!passwordValue) {
        passwordErrorField.innerText = 'Password cannot be empty';
        passwordErrorField.style.display = 'block';
        hasError = true;
    } else if (passwordValue.length < 6) {
        passwordErrorField.innerText = 'Password must be greater than 6 characters';
        passwordErrorField.style.display = 'block';
        hasError = true;
    } else {
        passwordErrorField.style.display = 'none';
    }

    if (!hasError) {
        alert("Form submitted successfully!");
    }
});

function validateEmail(email) {
    // Basic email format validation
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
}
