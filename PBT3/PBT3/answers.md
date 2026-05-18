Phần A: 
Câu A1:
1. Inline CSS
<p style="color:red;">Hello</p>

Ưu điểm:
Nhanh
Test nhanh từng element

Nhược điểm:
Khó bảo trì
Code lặp
Không tái sử dụng

Khi dùng:
Test nhanh
Style tạm thời

2. Internal CSS
<head>
    <style>
        p {
            color: blue;
        }
    </style>
</head>

Ưu điểm:
Gọn hơn inline
Dễ quản lý hơn

Nhược điểm:
Chỉ dùng cho 1 trang
File HTML dài

Khi dùng:
Website nhỏ
Demo nhanh

3. External CSS
<head>
    <link rel="stylesheet" href="style.css">
</head>
p {
    color: green;
}

Ưu điểm:
Tái sử dụng
Dễ bảo trì
Chuyên nghiệp

Nhược điểm:
Cần thêm file CSS

Khi dùng:
Hầu hết project thật

Cách nào “thắng”?
Thứ tự ưu tiên:
Inline > Internal/External
Vì inline có specificity cao hơn

Câu A2:
1. h1 → Chọn: "ShopTLU"

2. .price → Chọn:
   - "25.990.000đ"
   - "45.990.000đ"

3. #app header → Chọn: <header class="top-bar dark">...</header>

4. nav a:first-child → Chọn: "Home"

5. .product.featured h2 → Chọn: "MacBook Pro"

6. article > p → Chọn:
   - "25.990.000đ"
   - "Mô tả sản phẩm..."
   - "45.990.000đ"
   - "Mô tả sản phẩm..."

7. a[href="/"] → Chọn: "Home"

8. .top-bar.dark h1 → Chọn: "ShopTLU"

Câu A3:
TH1:
→ Chiều rộng hiển thị = 400 + 20*2 + 5*2 = 450px
→ Không gian chiếm trên trang = 450 + 10*2 = 470px
TH2:
→ Chiều rộng hiển thị = 400px
→ Kích thước content thực tế = 400 - 20*2 - 5*2 = 350px
→ Không gian chiếm trên trang = 400 + 10*2 = 420px
TH3:
→ Khoảng cách giữa .box-a và .box-b = 40px
→ Giải thích: Margin dọc bị collapse nên browser chỉ lấy margin lớn hơn, không cộng lại.
Nâng Cao:
→ Khoảng cách = 40 + (-10) = 30px
Câu A4:
1. Tính specificity score
Rule A: p
→ Specificity: (0,0,1)

Rule B: .price
→ Specificity: (0,1,0)

Rule C: #main-price
→ Specificity: (1,0,0)

Rule D: p.price
→ Specificity: (0,1,1)

2. Element sẽ có màu gì?
→ Element có màu: red

→ Vì rule:
#main-price
có specificity cao nhất (1,0,0) nên thắng các rule còn lại.

3. Nếu thêm inline style
<p class="price" id="main-price" style="color: orange;">

→ Element có màu: orange
→ Vì inline CSS có ưu tiên cao hơn external/internal CSS thông thường.

4. Nếu Rule A thêm !important
p {
    color: black !important;
}

→ Element có màu: black
→ Vì !important ưu tiên cao hơn specificity bình thường nên ghi đè các rule khác.

Phần C:
Câu C1:
1. Tính chiều rộng thực tế
Sidebar:
300 + 20*2 + 1*2
= 342px

Content:
660 + 30*2 + 1*2
= 722px

Tổng chiều rộng:
342 + 722
= 1064px
Trong khi container chỉ rộng:
960px

2. Giải thích tại sao layout bị vỡ
Vì tổng chiều rộng thực tế của .sidebar và .content là 1064px, lớn hơn .container (960px).
Do đó browser không đủ chỗ để đặt 2 phần tử cạnh nhau nên .content bị đẩy xuống dòng mới.

3. Hai cách sửa
Cách 1 — Dùng border-box
* {
    box-sizing: border-box;
}

Khi dùng border-box, width sẽ bao gồm:
content
padding
border
-> nên tổng chiều rộng không bị tăng thêm.

Cách 2 — Không dùng border-box
Giảm width thủ công để cộng thêm padding + border vẫn bằng 960px.
Ví dụ:
.sidebar {
    width: 258px;
    padding: 20px;
    border: 1px solid #ccc;
}

.content {
    width: 598px;
    padding: 30px;
    border: 1px solid #ccc;
}

Kiểm tra:
Sidebar:
258 + 40 + 2 = 300px

Content:
598 + 60 + 2 = 660px

Tổng:
300 + 660 = 960px

Câu C2: