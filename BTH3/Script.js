// Quản lý dữ liệu từ Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Lấy các phần tử DOM
const studentTableBody = document.getElementById("studentTableBody");
const studentForm = document.getElementById("studentForm");
const studentModal = document.getElementById("studentModal");
const modalTitle = document.getElementById("modalTitle");
const editIndexField = document.getElementById("editIndex");

// Nút bấm
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

// Thống kê & Thông báo
const totalStudentsEl = document.getElementById("totalStudents");
const avgGpaEl = document.getElementById("avgGpa");
const messageEl = document.getElementById("message");

// --- MỞ/ĐÓNG MODAL ---
openModalBtn.onclick = () => {
    resetForm();
    modalTitle.innerText = "Thêm sinh viên mới";
    studentModal.style.display = "block";
};

closeModalBtn.onclick = () => studentModal.style.display = "none";
window.onclick = (e) => { if (e.target == studentModal) studentModal.style.display = "none"; };

// --- VALIDATION ---
function validateForm() {
    let isValid = true;
    const errors = {
        studentId: { val: document.getElementById("studentId").value.trim(), reg: /^SV\d{6}$/, msg: "Định dạng SVxxxxxx (6 số)" },
        fullName: { val: document.getElementById("fullName").value.trim(), reg: /^[a-zA-ZÀ-ỹ\s]{3,50}$/, msg: "Tên từ 3-50 chữ cái" },
        email: { val: document.getElementById("email").value.trim(), reg: /^[a-zA-Z0-9._%+-]+@student\.edu\.vn$/, msg: "Đuôi @student.edu.vn" },
        password: { val: document.getElementById("password").value, reg: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, msg: "Cần 8 ký tự, đủ Hoa, thường, số, ký tự ĐB" }
    };

    // Reset lỗi
    document.querySelectorAll(".error").forEach(el => el.innerText = "");

    // Check theo Regex
    for (let key in errors) {
        if (!errors[key].reg.test(errors[key].val)) {
            document.getElementById(`${key}Error`).innerText = errors[key].msg;
            isValid = false;
        }
    }

    // Check trống/logic khác
    if (!document.getElementById("dob").value) { document.getElementById("dobError").innerText = "Chọn ngày sinh"; isValid = false; }
    if (!document.getElementById("className").value) { document.getElementById("classNameError").innerText = "Chọn lớp học"; isValid = false; }
    
    const gpa = document.getElementById("gpa").value;
    if (gpa === "" || gpa < 0 || gpa > 10) { document.getElementById("gpaError").innerText = "Điểm từ 0 - 10"; isValid = false; }

    if (document.getElementById("confirmPassword").value !== document.getElementById("password").value) {
        document.getElementById("confirmPasswordError").innerText = "Mật khẩu không khớp";
        isValid = false;
    }

    return isValid;
}

// --- RENDER BẢNG ---
function renderStudents() {
    studentTableBody.innerHTML = "";
    if (students.length === 0) {
        studentTableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 30px;">Chưa có dữ liệu sinh viên</td></tr>`;
    } else {
        students.forEach((s, index) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${index + 1}</td>
                <td><strong>${s.id}</strong></td>
                <td>${s.name}</td>
                <td>${s.dob}</td>
                <td>Lớp ${s.className}</td>
                <td>${parseFloat(s.gpa).toFixed(2)}</td>
                <td>${s.email}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${index})">Sửa</button>
                    <button class="delete-btn" onclick="deleteStudent(${index})">Xóa</button>
                </td>
            `;
            studentTableBody.appendChild(tr);
        });
    }
    updateStatistics();
}

// --- THÊM / SỬA ---
studentForm.onsubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const studentData = {
        id: document.getElementById("studentId").value.toUpperCase(),
        name: document.getElementById("fullName").value,
        dob: document.getElementById("dob").value,
        className: document.getElementById("className").value,
        gpa: document.getElementById("gpa").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const editIndex = editIndexField.value;
    if (editIndex === "") {
        students.push(studentData);
        showToast("Thêm mới thành công!");
    } else {
        students[editIndex] = studentData;
        showToast("Cập nhật thành công!");
    }

    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
    studentModal.style.display = "none";
};

// --- SỬA / XÓA ---
window.editStudent = (index) => {
    const s = students[index];
    modalTitle.innerText = "Chỉnh sửa sinh viên";
    document.getElementById("studentId").value = s.id;
    document.getElementById("fullName").value = s.name;
    document.getElementById("dob").value = s.dob;
    document.getElementById("className").value = s.className;
    document.getElementById("gpa").value = s.gpa;
    document.getElementById("email").value = s.email;
    document.getElementById("password").value = s.password;
    document.getElementById("confirmPassword").value = s.password;
    editIndexField.value = index;
    studentModal.style.display = "block";
};

window.deleteStudent = (index) => {
    if (confirm(`Xóa sinh viên ${students[index].name}?`)) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        renderStudents();
        showToast("Đã xóa sinh viên.");
    }
};

// --- HỖ TRỢ ---
function updateStatistics() {
    totalStudentsEl.innerText = students.length;
    let total = students.reduce((acc, s) => acc + parseFloat(s.gpa), 0);
    avgGpaEl.innerText = students.length > 0 ? (total / students.length).toFixed(2) : "0.00";
}

function showToast(text) {
    messageEl.innerText = text;
    messageEl.style.display = "block";
    setTimeout(() => messageEl.style.display = "none", 3000);
}

function resetForm() {
    studentForm.reset();
    editIndexField.value = "";
    document.querySelectorAll(".error").forEach(el => el.innerText = "");
}

// Khởi chạy
renderStudents();