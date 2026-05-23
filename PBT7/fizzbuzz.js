// ======================================
// BÀI B4 — FIZZBUZZ NÂNG CAO
// File: fizzbuzz.js
// ======================================

// ==========================
// VERSION 1: CLASSIC FIZZBUZZ
// ==========================
console.log("=== CLASSIC FIZZBUZZ ===");

for (let i = 1; i <= 100; i++) {

    // Chia hết cho cả 3 và 5
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i + " = FizzBuzz");
    }

    // Chia hết cho 3
    else if (i % 3 === 0) {
        console.log(i + " = Fizz");
    }

    // Chia hết cho 5
    else if (i % 5 === 0) {
        console.log(i + " = Buzz");
    }

    // Không chia hết
    else {
        console.log(i);
    }
}


// ==========================
// VERSION 2: CUSTOM FIZZBUZZ
// ==========================
console.log("\n=== CUSTOM FIZZBUZZ ===");

function customFizzBuzz(n, rules) {

    for (let i = 1; i <= n; i++) {

        let result = "";

        // Duyệt từng rule
        for (let j = 0; j < rules.length; j++) {

            // Nếu chia hết
            if (i % rules[j].divisor === 0) {
                result += rules[j].word;
            }
        }

        // Nếu không có từ nào
        if (result === "") {
            console.log(i);
        } else {
            console.log(i + " = " + result);
        }
    }
}


// ==========================
// TEST CUSTOM FIZZBUZZ
// ==========================
customFizzBuzz(30, [
    { divisor: 3, word: "Fizz" },
    { divisor: 5, word: "Buzz" },
    { divisor: 7, word: "Jazz" }
]);