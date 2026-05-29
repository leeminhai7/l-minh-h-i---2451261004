const userList =
document.querySelector("#userList");

const loading =
document.querySelector("#loading");

const form =
document.querySelector("#userForm");

const searchInput =
document.querySelector("#searchInput");

let users = [];

let editingId = null;

const api = {

    baseURL:
    "https://jsonplaceholder.typicode.com",

    async getUsers() {

        const res = await fetch(
            `${this.baseURL}/users`
        );

        return res.json();
    },

    async createUser(data) {

        const res = await fetch(
            `${this.baseURL}/users`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify(data)
            }
        );

        return res.json();
    },

    async updateUser(id, data) {

        const res = await fetch(
            `${this.baseURL}/users/${id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify(data)
            }
        );

        return res.json();
    },

    async deleteUser(id) {

        await fetch(
            `${this.baseURL}/users/${id}`,
            {
                method: "DELETE"
            }
        );
    }
};

const ui = {

    renderUsers(data) {

        userList.innerHTML = "";

        data.forEach(user => {

            const div =
            document.createElement("div");

            div.className = "user-card";

            div.innerHTML = `
                <h3>${user.name}</h3>

                <p>${user.email}</p>

                <button onclick="editUser(${user.id})">
                    Edit
                </button>

                <button onclick="deleteUser(${user.id})">
                    Delete
                </button>
            `;

            userList.appendChild(div);
        });
    },

    showLoading() {

        loading.textContent =
        "⏳ Loading...";
    },

    hideLoading() {

        loading.textContent = "";
    },

    showError(message) {

        alert(message);
    }
};

async function loadUsers() {

    try {

        ui.showLoading();

        users = await api.getUsers();

        ui.renderUsers(users);

    } catch (error) {

        ui.showError("Lỗi API");
    }
    finally {

        ui.hideLoading();
    }
}

form.addEventListener("submit",
async (e) => {

    e.preventDefault();

    const name =
    document.querySelector("#name").value;

    const email =
    document.querySelector("#email").value;

    const data = { name, email };

    try {

        if (editingId) {

            const updated =
            await api.updateUser(
                editingId,
                data
            );

            users = users.map(user =>
                user.id === editingId
                ? updated
                : user
            );

            editingId = null;

        } else {

            const newUser =
            await api.createUser(data);

            users.push({
                ...newUser,
                id: Date.now()
            });
        }

        ui.renderUsers(users);

        form.reset();

    } catch {

        ui.showError("Lỗi lưu user");
    }
});

function editUser(id) {

    const user =
    users.find(u => u.id === id);

    document.querySelector("#name").value =
    user.name;

    document.querySelector("#email").value =
    user.email;

    editingId = id;
}

async function deleteUser(id) {

    const confirmDelete =
    confirm("Delete user?");

    if (!confirmDelete) return;

    try {

        await api.deleteUser(id);

        users =
        users.filter(user => user.id !== id);

        ui.renderUsers(users);

    } catch {

        ui.showError("Delete failed");
    }
}

searchInput.addEventListener("input",
() => {

    const keyword =
    searchInput.value.toLowerCase();

    const filtered =
    users.filter(user =>

        user.name.toLowerCase()
        .includes(keyword)

        ||

        user.email.toLowerCase()
        .includes(keyword)
    );

    ui.renderUsers(filtered);
});

loadUsers();