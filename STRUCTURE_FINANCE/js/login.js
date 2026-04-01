let STORAGE_KEY = "users";
let users = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: 1,
    fullName: "Admin Chính",
    email: "LQTuan@rikkei.edu.vn",
    password: "Admin123456",
    role: "admin",
    createdAt: "2026-03-03T12:26:21.617Z",
    isActive: true,
  },
  {
    id: 2,
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    password: "Matkhau123",
    role: "user",
    createdAt: "2026-03-01T12:26:21.617Z",
    isActive: true,
  },
  {
    id: 3,
    fullName: "Trần Thị B",
    email: "tranthib@example.com",
    password: "12345678",
    role: "user",
    createdAt: "2026-03-03T12:26:21.617Z",
    isActive: false,
  },
];

function showToast(title, message, type = "success") {
  let maxToasts = 5;
  let currentToasts = document.querySelectorAll(".toastify");

  if (currentToasts.length >= maxToasts) {
    currentToasts[0].remove();
  }
  
  let iconHtml =
    type === "success"
      ? '<i class="fa-solid fa-circle-check toast-icon"></i>'
      : '<i class="fa-solid fa-circle-xmark toast-icon"></i>';
  Toastify({
    text: `
        <div class="toast-custom-wrapper">
            ${iconHtml}
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
        </div>
    `,
    duration: 2000,
    escapeMarkup: false,
    gravity: "top",
    position: "right",
    close: true,
    className: type === "success" ? "toast-success" : "toast-error",
    stopOnFocus: true,
    style: {
      background: "transparent",
      boxShadow: "none",
    },
  }).showToast();
}

let emailInput = document.getElementById("email");
let passInput = document.getElementById("passcode");

const errEmail = document.getElementById("errorEmail");
const errPasscode = document.getElementById("errorPasscode");

function handleSubmit(event) {
  event.preventDefault();

  let email = emailInput.value.trim();
  let passcode = passInput.value;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (email === "") {
    showToast("Lỗi", "Vui lòng nhập email", "error");
    return;
  }

  if (!emailRegex.test(email)) {
    showToast("Lỗi", "Email không hợp lệ", "error");
    return;
  }

  if (passcode === "") {
    showToast("Lỗi", "Vui lòng nhập mật khẩu", "error");
    return;
  }

  let findUser = users.find(function (user) {
    return user.email === email && user.password === passcode;
  });

  if (!findUser) {
    showToast("Thất bại", "Đăng nhập không thành công", "error");
    return;
  }

  if (!findUser.isActive) {
    showToast("Cảnh báo", "Tài khoản của bạn đã bị khóa!", "error");
    return;
  }

  showToast("Thành công", "Đăng nhập thành công!", "success");
  setTimeout(function () {
    if (findUser.role === "admin") {
      window.location.href = "../pages/admin.html";
    } else {
      window.location.href = "../pages/index.html";
    }
  }, 1500);
}