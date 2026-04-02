function login(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let isValid = true;

    // if (email === "") {
    //     showError("error-email");
    //     isValid = false;
    // } else {
    //     showError("error-email", "");
    // }

    if (password === "") {
        showError("error-password", "Email và Mật khẩu không được để trống");
        isValid = false;
    } else {
        showError("error-password", "");
    }

    if (!isValid) return;

    let user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        showError("error-login", "Thông tin đăng nhập không đúng");
        return;
    }

    showError("error-login", "");

    localStorage.setItem("currentUser", JSON.stringify(user));

    if (user.role === "admin") {
        window.location.href = "admin-project.html";
    } else {
        window.location.href = "home.html";
    }
}

function showError(className, message) {
    let element = document.getElementsByClassName(className)[0];

    if (!element) return;

    if (message === "") {
        element.style.display = "none";
    } else {
        element.style.display = "block";
        element.innerHTML = message;
    }
}