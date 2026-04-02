// lấy mảng 
let users = JSON.parse(localStorage.getItem("users")) || [];
// check nếu chưa đăng nhập thì không vào được trang chủ
if(users.length === 0){
    window.location.href="login.html"
}