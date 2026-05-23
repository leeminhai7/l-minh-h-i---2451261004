// ================================
// KIỂM TRA var / let / const
// File: var_let_const.js
// ================================


// ===== ĐOẠN 1 =====
console.log("Đoạn 1:");

console.log(x);
var x = 5;

// Kết quả:
// undefined


console.log("-------------------");


// ===== ĐOẠN 2 =====
console.log("Đoạn 2:");

try {
    console.log(y);
    let y = 10;
} catch(error) {
    console.log(error.message);
}

// Kết quả:
// Cannot access 'y' before initialization


console.log("-------------------");


// ===== ĐOẠN 3 =====
console.log("Đoạn 3:");

try {
    const z = 15;
    z = 20;

    console.log(z);
} catch(error) {
    console.log(error.message);
}

// Kết quả:
// Assignment to constant variable.

