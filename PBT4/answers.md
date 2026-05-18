Phần A:
Câu A1:

Position	Vẫn chiếm chỗ trong flow?	Tham chiếu vị trí	          Cuộn theo trang?	    Use case
static	    Có	                        Vị trí mặc định	              Có	                Layout bình thường
relative	Có	                        Chính vị trí ban đầu của nó	  Có	                Dịch chuyển nhẹ phần tử
absolute	Không	                    Parent gần nhất có position	  Có	                Badge, popup
fixed	    Không	                    Cửa sổ trình duyệt	          Không	                Header, nút scroll top
sticky	    Có	                        Parent/container khi scroll	  Vừa cuộn vừa dính	    Sidebar sticky

absolute tham chiếu body
Khi không có parent nào có:
position: relative;
position: absolute;
position: fixed;
position: sticky;
thì nó sẽ tham chiếu tới body

tham chiếu parent
Khi phần tử cha gần nhất có position khác static.
Ví dụ:
.parent{
   position: relative;
}
.child{
   position: absolute;
   top:0;
   right:0;
}
→ .child sẽ bám theo .parent.

Câu A2:
Trường hợp 1
.container { display: flex; }
.item { flex: 1; }
4 item chia đều ngang:
| item | item | item | item |

Trường hợp 2
.container { display:flex; flex-wrap:wrap; }
.item { width:45%; margin:2.5%; }
→ 2 cột mỗi hàng.
6 item:
| item | item |
| item | item |
| item | item |
→ 3 hàng, 2 cột.

Trường hợp 3
justify-content: space-between;
align-items:center;
→ 3 item nằm ngang, cách đều nhau.
item1          item2          item3

Trường hợp 4
grid-template-columns: 200px 1fr 200px;
→ 3 cột:
| 200px | linh hoạt | 200px |

Trường hợp 5
grid-template-columns: repeat(3,1fr);
7 item:
| 1 | 2 | 3 |
| 4 | 5 | 6 |
| 7 |
→ 3 hàng, item 7 nằm đầu hàng cuối.

Phần C:
Câu C1:
Tình huống	    Dùng gì	  Giải thích
Navbar ngang	Flexbox	  Layout 1 chiều
Lưới Instagram	Grid	  Chia cột đều
Blog + sidebar	Grid	  Layout 2 chiều
Footer 4 cột	Grid	  Chia cột rõ ràng
Card sản phẩm	Flexbox	  Căn nút xuống đáy dễ

Câu C2:
Lỗi 1
Nguyên nhân
Card cao thấp khác nhau nên nút bị lệch.
Sửa
.card{
   display:flex;
   flex-direction:column;
}
.card .btn{
   margin-top:auto;
}

Lỗi 2
Nguyên nhân
Thiếu căn giữa flex.
Sửa
.hero{
   height:100vh;
   display:flex;
   justify-content:center;
   align-items:center;
}

Lỗi 3
Nguyên nhân
Sidebar bị flex co lại.
Sửa
.sidebar{
   width:250px;
   flex-shrink:0;
}
Gợi ý commit message
[SETUP] Create project structure
[FEATURE] Add positioning playground
[FEATURE] Build flexbox navbar and cards
[FEATURE] Create ecommerce grid layout
[STYLE] Add responsive CSS layout