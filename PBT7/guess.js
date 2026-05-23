// ======================================
// MINI GAME ĐOÁN SỐ
// File: guess.js
// ======================================

// Random số từ 1 -> 100
const randomNumber = Math.floor(Math.random() * 100) + 1;

// Số lần đoán
let attempts = 0;

// Giới hạn lượt chơi
const maxAttempts = 7;

// Mảng lưu các số đã đoán
let guessedNumbers = [];


// ======================================
// GAME LOOP
// ======================================

while (attempts < maxAttempts) {

    // Nhập số
    let guess = prompt("Nhập số từ 1 đến 100:");

    // Chuyển sang number
    guess = Number(guess);

    // Validate input
    if (
        isNaN(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        alert("Vui lòng nhập số hợp lệ từ 1 đến 100!");
        continue;
    }

    // Kiểm tra nhập trùng
    if (guessedNumbers.includes(guess)) {
        alert("Bạn đã đoán số này rồi!");
        continue;
    }

    // Lưu số đã đoán
    guessedNumbers.push(guess);

    // Tăng lượt đoán
    attempts++;

    // Kiểm tra đúng sai
    if (guess === randomNumber) {

        alert(`Đúng rồi! Bạn đoán đúng sau ${attempts} lần!`);

        break;
    }
    else if (guess < randomNumber) {

        alert("Số cần tìm lớn hơn!");
    }
    else {

        alert("Số cần tìm nhỏ hơn!");
    }

    // Hết lượt
    if (attempts === maxAttempts) {

        alert(
            `Bạn đã hết lượt!\nĐáp án đúng là: ${randomNumber}`
        );
    }
}