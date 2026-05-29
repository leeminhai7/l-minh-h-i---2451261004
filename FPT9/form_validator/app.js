const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirmPassword");
const phoneInput = document.querySelector("#phone");

const submitBtn = document.querySelector("#submitBtn");

const strengthBar = document.querySelector("#strengthBar");

function validateForm() {

    let valid = true;

    // Name
    if (nameInput.value.length < 2) {
        valid = false;
    }

    // Email
    const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!emailRegex.test(emailInput.value)) {
        valid = false;
    }

    // Password
    if (passwordInput.value.length < 8) {
        valid = false;
    }

    // Confirm
    if (passwordInput.value !== confirmInput.value) {
        valid = false;
    }

    // Phone
    if (phoneInput.value.replace(/\D/g, "").length !== 10) {
        valid = false;
    }

    submitBtn.disabled = !valid;
}

// Name validation
nameInput.addEventListener("input", () => {

    const error = document.querySelector("#nameError");

    if (nameInput.value.length < 2) {
        error.textContent = "Tên phải từ 2 ký tự";
    } else {
        error.textContent = "✅";
    }

    validateForm();
});

// Email validation
emailInput.addEventListener("input", () => {

    const error = document.querySelector("#emailError");

    const regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!regex.test(emailInput.value)) {
        error.textContent = "Email không hợp lệ";
    } else {
        error.textContent = "✅";
    }

    validateForm();
});

// Password strength
passwordInput.addEventListener("input", () => {

    const password = passwordInput.value;

    let strength = 0;

    if (password.length >= 8) strength++;

    if (/[A-Z]/.test(password)) strength++;

    if (/[0-9]/.test(password)) strength++;

    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 1) {
        strengthBar.style.width = "33%";
        strengthBar.style.background = "red";
    }
    else if (strength <= 3) {
        strengthBar.style.width = "66%";
        strengthBar.style.background = "orange";
    }
    else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
    }

    validateForm();
});

// Confirm password
confirmInput.addEventListener("input", () => {

    const error = document.querySelector("#confirmError");

    if (confirmInput.value !== passwordInput.value) {
        error.textContent = "Mật khẩu không khớp";
    } else {
        error.textContent = "✅";
    }

    validateForm();
});

// Phone formatting
phoneInput.addEventListener("input", () => {

    let numbers = phoneInput.value.replace(/\D/g, "");

    numbers = numbers.substring(0, 10);

    if (numbers.length > 4 && numbers.length <= 7) {
        numbers = numbers.replace(
            /(\d{4})(\d+)/,
            "$1-$2"
        );
    }

    if (numbers.length > 7) {
        numbers = numbers.replace(
            /(\d{4})(\d{3})(\d+)/,
            "$1-$2-$3"
        );
    }

    phoneInput.value = numbers;

    validateForm();
});

// Submit
document.querySelector("#registerForm")
.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Đăng ký thành công!");
});