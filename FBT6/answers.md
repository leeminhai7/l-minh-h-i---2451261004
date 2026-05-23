Phần A:
Câu A1:
Kích thước	  < 768px	      768px - 991px	    ≥ 992px
Số cột	      1 cột	          2 cột	            4 cột
Box layout	  Mỗi box 1 hàng  2 box / hàng	    4 box / hàng

col-md-6 nghĩa là:
Từ kích thước md (≥768px)
phần tử chiếm 6/12 cột

Không cần viết col-sm-12 vì Bootstrap dùng:
mobile-first

Câu A2:
1. Giải thích d-none d-md-block
class="d-none d-md-block"

Ý nghĩa:
Class	     Chức năng
d-none	     Ẩn phần tử
d-md-block	 Từ md trở lên hiển thị block

Kết quả:
Kích thước màn hình	       Hiển thị
Mobile (<768px)	           Ẩn
Tablet/Desktop (≥768px)	   Hiện

2. 5 spacing utilities
Class	  Ý nghĩa
mt-3	  margin-top
mb-4	  margin-bottom
ms-2	  margin-left
p-3       padding tất cả
px-4	  padding trái phải

3. Khác nhau giữa .container, .container-fluid, .container-md
Class	            Ý nghĩa
.container	        Có max-width và căn giữa
.container-fluid	Full chiều rộng màn hình
.container-md	    Mobile full width, md trở lên mới fixed width

Phần C:
Câu C1:
1. Đổi màu $primary sang #E63946
Bootstrap dùng SASS variables để quản lý màu sắc.
Màu mặc định:
$primary: #0d6efd;

Muốn đổi sang đỏ:
$primary: #E63946;

Quy trình thực hiện
Bước 1: Cài Node.js
Bootstrap custom cần:
Node.js
npm
SASS

Bước 2: Cài Bootstrap bằng npm
npm install bootstrap

Bước 3: Tạo file SCSS
Ví dụ:
// custom.scss
$primary: #E63946;
@import "bootstrap/scss/bootstrap";

Bước 4: Compile SCSS → CSS
sass custom.scss custom.css

Bước 5: Link file CSS mới
<link rel="stylesheet" href="custom.css">

2. Vì sao KHÔNG nên override trực tiếp?
Không nên:
.btn-primary{
    background:red;
}
Vì:
1. Chỉ đổi được 1 component

Câu C2:
1. Số dòng CSS cần viết
CSS thuần
Phải tự viết:
flexbox
media query
spacing
responsive
hover
card
button
=> khoảng 200–300 dòng CSS.

Bootstrap
Chỉ dùng class có sẵn:
class="row col-lg-3 card btn btn-primary"
=> gần như không cần viết CSS

2. Thời gian phát triển
CSS thuần	Bootstrap
Chậm hơn	Nhanh hơn
Tự code mọi thứ	Có component sẵn
Bootstrap giúp làm giao diện nhanh.

3. Khả năng tùy biến
CSS thuần	Bootstrap
Tùy biến rất cao	Bị giới hạn theo framework
CSS thuần linh hoạt hơn.

4. Khi nào NÊN dùng Bootstrap?
Nên dùng khi:
Làm website nhanh
Làm admin dashboard
Prototype/demo
Người mới học responsive
Team nhỏ

5. Khi nào KHÔNG nên dùng Bootstrap?
Không nên dùng khi:
Website cần thiết kế độc quyền
UI quá đặc biệt
Cần tối ưu hiệu năng cao
Dự án lớn cần design system riêng
