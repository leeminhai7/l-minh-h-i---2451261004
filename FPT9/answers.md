Phần A:
DOM Tree:
app
├── header
│   ├── h1
│   └── nav
│       ├── a.active
│       ├── a
│       └── a
└── main
    ├── form#todoForm
    │   ├── input#todoInput
    │   └── button
    └── ul#todoList
        ├── li.todo-item
        └── li.todo-item.completed

### Query Selector

```javascript
document.querySelector("h1");

document.querySelector("#todoForm input");

document.querySelectorAll(".todo-item");

document.querySelector("a.active");

document.querySelector("#todoList li");

document.querySelectorAll("nav a");

Câu A2:
innerHTML
Đọc/ghi HTML bên trong element
Có thể render tags HTML

Ví dụ:
div.innerHTML = "<b>Hello</b>";
textContent
Chỉ xử lý text
Không render HTML
An toàn hơn

Ví dụ:
div.textContent = "<b>Hello</b>";
XSS Risk
const userInput =
document.querySelector("#search").value;
document.querySelector("#result")
.innerHTML = userInput;

Nếu user nhập:
<img src=x onerror="alert('Hacked!')">
→ JS độc sẽ chạy.

Cách sửa
document.querySelector("#result")
.textContent = userInput;

Câu A3:
Output:
BUTTON
INNER
OUTER

Vì event bubbling từ trong ra ngoài.
Nếu dùng stopPropagation()
e.stopPropagation();

Output:
BUTTON
Event không bubble lên parent

PHẦN C
```md id="b8x7r3"

PHẦN C:
Câu C1:

Các lỗi:

1. Sai event:
```javascript
addEventListener("onclick")

Sửa:
addEventListener("click")
countDisplay là const nhưng bị gán lại:
countDisplay = count;

Sửa:
countDisplay.textContent = count;
innerHTML = null
historyList.innerHTML = null;

Sửa:
historyList.innerHTML = "";
item.remove thiếu ()

Sai:
item.remove;

Sửa:
item.remove();
localStorage trả string

Sai:
count = localStorage.getItem("count");

Sửa:
count = Number(localStorage.getItem("count")) || 0;
Không load history từ localStorage

Thiếu:
historyList.innerHTML =
localStorage.getItem("history") || "";
Dùng innerHTML cho count không cần thiết

Nên dùng:
textContent

Câu C2:
1. Event Delegation
Bind event cho 1000 elements:
tốn memory
chậm
khó quản lý

Event Delegation:
chỉ bind 1 event lên parent
dùng bubbling xử lý child
→ tối ưu hơn.

2. DocumentFragment
Nhanh hơn vì:
chỉ reflow 1 lần
render tối ưu hơn