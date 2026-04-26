// ======================== ADMIN CONFIG ========================
const ADMIN_EMAIL = "duladagn25@gmail.com";
let isAdminLoggedIn = false;

let students = JSON.parse(localStorage.getItem("students")) || [];
let uploadedFiles = JSON.parse(localStorage.getItem("files")) || [];

// ======================== SAVE ========================
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("files", JSON.stringify(uploadedFiles));
}

// ======================== NOTIFICATION ========================
function show(msg) {
    alert(msg);
}

// ======================== LOGIN PAGE ========================
function loginPage() {
    return `
    <div>
        <h2>🔐 Admin Login</h2>
        <input id="email" placeholder="Enter admin email">
        <button onclick="login()">Login</button>
    </div>
    `;
}

// ======================== LOGIN ========================
function login() {
    const email = document.getElementById("email").value;

    if (email === ADMIN_EMAIL) {
        isAdminLoggedIn = true;
        render("dashboard");
    } else {
        show("❌ Access denied");
    }
}

// ======================== DASHBOARD ========================
function dashboard() {
    return `
    <h2>Admin Dashboard</h2>
    <button onclick="render('register')">Register Student</button>
    <button onclick="render('students')">View Students</button>
    <button onclick="render('upload')">Upload Files</button>
    <button onclick="logout()">Logout</button>
    `;
}

// ======================== REGISTER ========================
function registerPage() {
    return `
    <h2>Register Student</h2>
    <input id="name" placeholder="Full name"><br>
    <input id="email" placeholder="Email"><br>
    <input id="phone" placeholder="Phone"><br>
    <button onclick="addStudent()">Add</button>
    <br><br>
    <button onclick="render('dashboard')">Back</button>
    `;
}

function addStudent() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    if (!name || !email || !phone) {
        show("Fill all fields");
        return;
    }

    students.push({ name, email, phone });
    saveData();

    show("✅ Student added");
    render("students");
}

// ======================== STUDENTS ========================
function studentsPage() {
    return `
    <h2>Students (${students.length})</h2>
    ${students.map((s, i) => `
        <div>
            ${s.name} - ${s.email} - ${s.phone}
            <button onclick="deleteStudent(${i})">Delete</button>
        </div>
    `).join("")}
    <br>
    <button onclick="render('dashboard')">Back</button>
    `;
}

function deleteStudent(i) {
    students.splice(i, 1);
    saveData();
    render("students");
}

// ======================== FILE UPLOAD ========================
function uploadPage() {
    return `
    <h2>Upload Files</h2>
    <input type="file" id="file"><br><br>
    <button onclick="upload()">Upload</button>

    <h3>Files:</h3>
    ${uploadedFiles.map((f, i) => `
        <div>
            ${f.name}
            <button onclick="deleteFile(${i})">Delete</button>
        </div>
    `).join("")}

    <br>
    <button onclick="render('dashboard')">Back</button>
    `;
}

function upload() {
    const fileInput = document.getElementById("file");
    const file = fileInput.files[0];

    if (!file) {
        show("Select file");
        return;
    }

    uploadedFiles.push({ name: file.name });
    saveData();

    render("upload");
}

function deleteFile(i) {
    uploadedFiles.splice(i, 1);
    saveData();
    render("upload");
}

// ======================== LOGOUT ========================
function logout() {
    isAdminLoggedIn = false;
    render("login");
}

// ======================== ROUTER ========================
function render(page) {

    // 🔒 protect admin pages
    if (!isAdminLoggedIn && page !== "login") {
        page = "login";
    }

    let html = "";

    switch (page) {
        case "login": html = loginPage(); break;
        case "dashboard": html = dashboard(); break;
        case "register": html = registerPage(); break;
        case "students": html = studentsPage(); break;
        case "upload": html = uploadPage(); break;
    }

    document.getElementById("app").innerHTML = html;
}

// ======================== INIT ========================
render("login");
