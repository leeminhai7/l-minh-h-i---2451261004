Phàn A:
Câu A1:
Giải thích từng class
Class	            Ý nghĩa CSS
flex	            display: flex
items-center	    align-items: center
justify-between	    justify-content: space-between
p-4	                padding: 1rem
bg-white	        nền màu trắng
shadow-md	        đổ bóng vừa
rounded-lg	        bo góc lớn
hover:shadow-xl	    hover → bóng lớn hơn
transition-shadow	hiệu ứng chuyển đổi shadow
duration-300	    animation 300ms

Câu A2:
1. Prefix responsive
Prefix	Kích thước
sm:	≥ 640px
md:	≥ 768px
lg:	≥ 1024px
xl:	≥ 1280px

Ví dụ:
md:grid-cols-2 lg:grid-cols-4

Nghĩa là:
Kích thước	Số cột
Mobile	1 cột
md trở lên	2 cột
lg trở lên	4 cột

2. State modifiers
Modifier	Ý nghĩa
hover:	khi rê chuột
focus:	khi click/input
active:	khi đang bấm
group-hover:	hover phần cha ảnh hưởng phần con

Ví dụ:
hover:bg-red-500
=> Hover đổi nền đỏ.

3. Class Tailwind tương đương d-none d-md-flex
Bootstrap:
d-none d-md-flex
Tailwind:
hidden md:flex

Ý nghĩa:
Class	Ý nghĩa
hidden	mobile ẩn
md:flex	tablet trở lên hiện flex