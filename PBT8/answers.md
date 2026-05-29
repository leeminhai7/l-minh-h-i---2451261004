Phần A:
Câu A1:
1. Function Declaration
function tinhThueBaoHiem(luong) {
    let thue = luong > 11000000 ? luong * 0.1 : 0;

    return {
        thue: thue,
        thuc_nhan: luong - thue
    };
}

2. Function Expression
const tinhThueBaoHiem2 = function(luong) {
    let thue = luong > 11000000 ? luong * 0.1 : 0;

    return {
        thue: thue,
        thuc_nhan: luong - thue
    };
};

3. Arrow Function
const tinhThueBaoHiem3 = (luong) => {
    let thue = luong > 11000000 ? luong * 0.1 : 0;

    return {
        thue: thue,
        thuc_nhan: luong - thue
    };
};

Khác nhau về Hoisting
Function Declaration
Được hoisting hoàn toàn → gọi trước vẫn chạy.
hello();

function hello() {
    console.log("Xin chào");
}

->Chạy được.

Function Expression
Biến được hoisting nhưng chưa có giá trị.

hello();

const hello = function() {
    console.log("Xin chào");
};

Lỗi:

ReferenceError
Arrow Function
Tương tự Function Expression.

hello();

const hello = () => {
    console.log("Xin chào");
};

Lỗi vì chưa khởi tạo

Câu A2:
Đoạn 1:
function counter() {
    let count = 0;
    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count
    };
}
Giải thích
Closure giúp các hàm con (increment, decrement, getCount) nhớ biến count dù counter() đã chạy xong.

Đoạn 2
Output sau ~200ms
var: 3
var: 3
var: 3

let: 0
let: 1
let: 2
Giải thích var vs let
var
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100);
}
var có function scope
Chỉ có 1 biến i
Sau vòng lặp: i = 3
Callback của setTimeout chạy sau nên đều đọc cùng giá trị 3
let
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log(j), 100);
}
let có block scope
Mỗi vòng lặp tạo 1 biến j mới
Callback nhớ giá trị riêng từng vòng
Nên in:
0
1
2

Câu A3:
const nums = [1,2,3,4,5,6,7,8,9,10];
1. Lấy số chẵn
nums.filter(n => n % 2 === 0);
2. Nhân mỗi số với 3
nums.map(n => n * 3);
3. Tính tổng
nums.reduce((sum, n) => sum + n, 0);
4. Tìm số đầu tiên > 7
nums.find(n => n > 7);
5. Có số > 10 không
nums.some(n => n > 10);
6. Tất cả đều > 0
nums.every(n => n > 0);
7. Tạo mảng chuỗi chẵn/lẻ
nums.map(n => `Số ${n} là ${n % 2 === 0 ? "chẵn" : "lẻ"}`);
8. Đảo ngược không mutate
[...nums].reverse();

Câu A4:
Output
console.log(name, price, ram, color);

Kết quả:
iPhone 16 25990000 8 Titan
console.log(specs);

Kết quả:
ReferenceError: specs is not defined
Vì destructuring chỉ lấy:
ram, color
không tạo biến specs.

console.log(updated.price);
23990000
console.log(updated.sale);
true
console.log(product.price);
25990000

Object gốc KHÔNG đổi.
Spread gotcha
const copy = { ...product };
copy.specs.ram = 16;
console.log(product.specs.ram);

Kết quả:
16
Vì
Spread chỉ copy nông (shallow copy).
specs vẫn trỏ cùng object trong memory.
Muốn deep copy:
const copy = structuredClone(product);

Phần C:
Câu C1:
const processOrders = (orders) =>
    orders
        .filter(({ status, total }) =>
            status === "completed" && total > 100000
        )
        .map(({ id, customer, total }) => {
            const discount = total * 0.1;

            return {
                id,
                customer,
                total,
                discount,
                finalTotal: total - discount
            };
        })
        .sort((a, b) => b.finalTotal - a.finalTotal);

Câu C2:
const miniArray = {
    map(arr, fn) {
        const result = [];

        for (let i = 0; i < arr.length; i++) {
            result.push(fn(arr[i], i, arr));
        }

        return result;
    },

    filter(arr, fn) {
        const result = [];

        for (let i = 0; i < arr.length; i++) {
            if (fn(arr[i], i, arr)) {
                result.push(arr[i]);
            }
        }

        return result;
    },

    reduce(arr, fn, initialValue) {
        let accumulator = initialValue;
        let startIndex = 0;

        if (accumulator === undefined) {
            accumulator = arr[0];
            startIndex = 1;
        }

        for (let i = startIndex; i < arr.length; i++) {
            accumulator = fn(accumulator, arr[i], i, arr);
        }

        return accumulator;
    }
};

// TEST
console.log(miniArray.map([1,2,3], x => x * 2));
console.log(miniArray.filter([1,2,3,4], x => x > 2));
console.log(miniArray.reduce([1,2,3,4], (a,b) => a+b, 0));
