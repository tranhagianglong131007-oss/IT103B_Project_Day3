function register(e) {
    e.preventDefault();

    let name = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

    let emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let isValid = true;

    // name
    if (name.length == 0) {
        showError("error-name", "Họ và tên không được để trống");
        isValid = false;
    } else {
        showError("error-name", "");
    }

    // email
    if (email.length == 0) {
        showError("error-email", "Email không được để trống");
        isValid = false;
    } else if (!emailValidation.test(email)) {
        showError("error-email", "Email không đúng định dạng");
        isValid = false;
    } else {
        let checkEmail = users.find(user => user.email === email);
        if (checkEmail) {
            showError("error-email", "Email đã tồn tại");
            isValid = false;
        } else {
            showError("error-email", "");
        }
    }

    // password
    if (password.length == 0) {
        showError("error-password", "Mật khẩu không được để trống");
        isValid = false;
    } else if (password.length < 8) {
        showError("error-password", "Mật khẩu phải tối thiểu 8 ký tự");
        isValid = false;
    } else {
        showError("error-password", "");
    }

    // confirm
    if (confirm.length == 0) {
        showError("error-confirm", "Mật khẩu xác nhận không được để trống");
        isValid = false;
    } else if (password !== confirm) {
        showError("error-confirm", "Mật khẩu không trùng khớp");
        isValid = false;
    } else {
        showError("error-confirm", "");
    }

    if (!isValid) return;

    // tạo user
    let newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    console.log("Đăng ký thành công");

    window.location.href = "login.html";
}

function showError(display, value) {
    let element = document.getElementsByClassName(display)[0];

    if (value == "") {
        element.style.display = "none";
    } else {
        element.style.display = "block";
        element.innerHTML = value;
    }
}