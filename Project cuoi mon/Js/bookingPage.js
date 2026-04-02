// Khai báo các phần tử DOM 
const modal = document.getElementById("bookingModal");
const btnOpen = document.querySelector(".btn-add");
const btnClose = document.getElementById("closeModal");
const btnSave = document.getElementById("saveBooking");
const tableBody = document.querySelector("#bookingTable");

const inputClass = document.getElementById("modalClass");
const inputDate = document.getElementById("modalDate");
const inputTime = document.getElementById("modalTime");

// Khai báo các thẻ chứa thông báo lỗi 
const errorClass = document.getElementById("errorClass");
const errorDate = document.getElementById("errorDate");
const errorTime = document.getElementById("errorTime");

// Hàm xóa thông báo lỗi cũ 
function clearErrors() {
    errorClass.innerText = "";
    errorDate.innerText = "";
    errorTime.innerText = "";
}

// Hàm hiển thị danh sách từ LocalStorage 
function renderTable() {
    let bookings = JSON.parse(localStorage.getItem("gymBookings"));

    if (!bookings || bookings.length === 0) {
        bookings = [
            { className: "Gym", date: "2025-03-26", time: "07:00 - 09:00" },
            { className: "Yoga", date: "2025-03-27", time: "09:00 - 11:00" }
        ];
        localStorage.setItem("gymBookings", JSON.stringify(bookings));
    }
    
    const rows = tableBody.querySelectorAll("tr");
    for (let i = 1; i < rows.length; i++) {
        rows[i].remove();
    }

    bookings.forEach((item) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.className}</td>
            <td>${item.date}</td>
            <td>${item.time}</td>
            <td>Tran Giang Long</td> 
            <td>tlong@gmail.com</td>
            <td>
                <a href="#" class="edit-link">Sửa</a>
                <a href="#" class="delete-link">xóa</a>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Hàm xử lý Lưu Validation error
btnSave.onclick = function() {
    clearErrors(); // Xóa các thông báo đỏ cũ

    const className = inputClass.value;
    const date = inputDate.value;
    const time = inputTime.value;
    let hasError = false;

    // Validation: Kiểm tra trống
    if (!className) {
        errorClass.innerText = "Vui lòng chọn lớp học";
        hasError = true;
    }
    if (!date) {
        errorDate.innerText = "Vui lòng chọn ngày tập";
        hasError = true;
    }
    if (!time) {
        errorTime.innerText = "Vui lòng chọn khung giờ";
        hasError = true;
    }

    if (hasError) return; // Nếu có lỗi trống thì dừng lại
 

    // Validation: Kiểm tra trùng lặp
    let bookings = JSON.parse(localStorage.getItem("gymBookings")) || [];
    const isDuplicate = bookings.some(item => 
        item.className === className && 
        item.date === date && 
        item.time === time
    );

    if (isDuplicate) {
        errorTime.innerText = "Lịch tập này đã tồn tại trong danh sách!";
        return;
    }

    // Nếu mọi thứ ổn thì Lưu
    bookings.push({ className, date, time });
    localStorage.setItem("gymBookings", JSON.stringify(bookings));

    modal.style.display = "none";
    renderTable();
};

// Điều khiển ẩn/hiện Modal 
btnOpen.onclick = () => {
    inputClass.selectedIndex = 0;
    inputDate.value = "";
    inputTime.selectedIndex = 0;
    clearErrors(); // Xóa lỗi khi mở lại modal mới
    modal.style.display = "flex";
};

btnClose.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

// Khởi chạy
renderTable();