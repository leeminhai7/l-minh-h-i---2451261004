// 1. Khởi tạo mảng dữ liệu từ LocalStorage
let dsViec = JSON.parse(localStorage.getItem("duLieuViec")) || [];

// 2. Lấy các phần tử DOM
const vungHienThi = document.getElementById("danhSachViec");
const khungPopup = document.getElementById("khungPopup");
const formViec = document.getElementById("formViec");

// --- MỞ/ĐÓNG POPUP ---
document.getElementById("btnMoForm").onclick = function() {
    formViec.reset();
    document.getElementById("viTriSua").value = "";
    document.getElementById("tieuDeForm").innerText = "Thêm Công Việc";
    khungPopup.style.display = "block";
};

document.getElementById("btnHuy").onclick = function() {
    khungPopup.style.display = "none";
};

// --- HÀM VẼ GIAO DIỆN (RENDER) ---
function renderTasks() {
    vungHienThi.innerHTML = ""; // Xóa trắng

    if (dsViec.length === 0) {
        vungHienThi.innerHTML = "<p align='center'>Hiện chưa có công việc nào!</p>";
    } else {
        dsViec.forEach((viec, index) => {
            let card = document.createElement("div");
            
            // Xử lý Class ưu tiên (Trung bình -> Trung-binh)
            let lopUuTien = "uu-tien-" + viec.uuTien.replace(" ", "-");
            card.className = "the-cong-viec " + lopUuTien;
            
            if (viec.hoanThanh) card.classList.add("da-xong");

            card.innerHTML = `
                <h3>${viec.tieuDe}</h3>
                <p>${viec.moTa}</p>
                <small>Hạn: ${viec.han} | Mức độ: ${viec.uuTien}</small>
                <div style="margin-top:10px;">
                    <button onclick="doiTrangThai(${index})">${viec.hoanThanh ? 'Chưa xong' : 'Xong'}</button>
                    <button onclick="suaViec(${index})">Sửa</button>
                    <button onclick="xoaViec(${index})">Xóa</button>
                </div>
            `;
            vungHienThi.appendChild(card);
        });
    }
    updateStats();
}

// --- THÊM & CẬP NHẬT ---
formViec.onsubmit = function(e) {
    e.preventDefault();

    let tieuDe = document.getElementById("inpTen").value;
    let han = document.getElementById("inpHan").value;

    if (tieuDe === "" || han === "") {
        alert("Vui lòng nhập tên việc và hạn hoàn thành!");
        return;
    }

    let objViec = {
        tieuDe: tieuDe,
        moTa: document.getElementById("inpMoTa").value,
        han: han,
        uuTien: document.getElementById("inpUuTien").value,
        hoanThanh: false
    };

    let viTri = document.getElementById("viTriSua").value;
    if (viTri === "") {
        dsViec.push(objViec);
        hienThongBao("Đã thêm công việc!");
    } else {
        objViec.hoanThanh = dsViec[viTri].hoanThanh;
        dsViec[viTri] = objViec;
        hienThongBao("Đã cập nhật công việc!");
    }

    localStorage.setItem("duLieuViec", JSON.stringify(dsViec));
    renderTasks();
    khungPopup.style.display = "none";
};

// --- CÁC HÀM THAO TÁC ---
window.xoaViec = function(i) {
    if (confirm("Bạn có chắc muốn xóa việc này?")) {
        dsViec.splice(i, 1);
        localStorage.setItem("duLieuViec", JSON.stringify(dsViec));
        renderTasks();
        hienThongBao("Đã xóa!");
    }
};

window.doiTrangThai = function(i) {
    dsViec[i].hoanThanh = !dsViec[i].hoanThanh;
    localStorage.setItem("duLieuViec", JSON.stringify(dsViec));
    renderTasks();
};

window.suaViec = function(i) {
    let v = dsViec[i];
    document.getElementById("inpTen").value = v.tieuDe;
    document.getElementById("inpMoTa").value = v.moTa;
    document.getElementById("inpHan").value = v.han;
    document.getElementById("inpUuTien").value = v.uuTien;
    document.getElementById("viTriSua").value = i;
    document.getElementById("tieuDeForm").innerText = "Sửa Công Việc";
    khungPopup.style.display = "block";
};

// --- HỖ TRỢ ---
function updateStats() {
    document.getElementById("txtTong").innerText = dsViec.length;
    let xong = dsViec.filter(v => v.hoanThanh).length;
    document.getElementById("txtXong").innerText = xong;
    document.getElementById("txtChuaXong").innerText = dsViec.length - xong;
}

function hienThongBao(txt) {
    let tb = document.getElementById("thongBao");
    tb.innerText = txt;
    tb.style.display = "block";
    setTimeout(() => { tb.style.display = "none"; }, 2000);
}

// Chạy khởi động
renderTasks();