Phần A:
Câu A1:
<meta name="viewport" content="width=device-width, initial-scale=1.0">
width=device-width
→ Chiều rộng trang web bằng đúng chiều rộng thiết bị.
initial-scale=1.0
→ Mức zoom ban đầu là 100%

2. Nếu thiếu thẻ viewport
iPhone sẽ hiển thị website như phiên bản desktop thu nhỏ.
Chữ rất nhỏ, layout bị zoom out và người dùng phải phóng to để đọc.

3. Mobile-First vs Desktop-First
Mobile-First
Viết CSS cho mobile trước, sau đó dùng min-width.
.box{
    width: 100%;
}

@media (min-width: 768px){
    .box{
        width: 50%;
    }
}
Desktop-First

Viết CSS desktop trước, sau đó dùng max-width.

.box{
    width: 50%;
}

@media (max-width: 768px){
    .box{
        width: 100%;
    }
}

Tại sao Mobile-First tốt hơn?
Tối ưu cho điện thoại trước
Performance tốt hơn
Dễ mở rộng layout
Phù hợp xu hướng mobile hiện nay

Câu A2:
Breakpoint	Thiết bị	Ví dụ số cột
<576px	    Mobile nhỏ	1 cột
576px	    Mobile lớn	1-2 cột
768px	    Tablet	    2 cột
992px	    Laptop	    3 cột
1200px	    Desktop	    4 cột

Câu A3:
Chiều rộng màn hình	       .container width
375px	                   100%
600px	                   540px
800px	                   720px
1000px	                   960px
1400px	                   1140px

Câu A4:
1. Variables
Cho phép lưu giá trị để tái sử dụng.
$primary-color: blue;
h1{
    color: $primary-color;
}

2. Nesting
Cho phép viết CSS lồng nhau.
.nav{  
    a{
        color: white;
    }
    &:hover{
        background: black;
    }
}

3. Mixins
Tái sử dụng nhiều đoạn CSS.
@mixin flex-center{
    display: flex;
    justify-content: center;
    align-items: center;
}
.box{
    @include flex-center;
}

4. Extend / Inheritance
Kế thừa style từ class khác.
.btn{
    padding: 10px;
}
.primary-btn{
    @extend .btn;
    background: blue;
}

Tại sao trình duyệt không đọc được .scss?
Vì SCSS không phải CSS thuần.
Trình duyệt chỉ đọc được file .css.
Cần compile:
sass style.scss style.css
để chuyển SCSS → CSS.