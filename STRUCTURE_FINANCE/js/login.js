let STORAGE_KEY = "data";
let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    users: [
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
    ],
  },
];

function showToast(title, message, type = "success") {
  let iconHtml = type === "success" 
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
let errEmail = document.getElementById("errorEmail");
let errPasscode = document.getElementById("errorPasscode");

function handleSubmit(event) {
  event.preventDefault();

  errEmail.innerText = "";
  errPasscode.innerText = "";

  let email = emailInput.value.trim();
  let passcode = passInput.value;

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    errEmail.innerText = "Email không được để trống";
    showToast("Lỗi", "Vui lòng nhập email", "error");
    return;
  }

  if (!emailRegex.test(email)) {
    errEmail.innerText = "Email phải đúng định dạng";
    showToast("Lỗi", "Email không hợp lệ", "error");
    return;
  }

  if (passcode === "") {
    errPasscode.innerText = "Mật khẩu không được để trống";
    showToast("Lỗi", "Vui lòng nhập mật khẩu", "error");
    return;
  }

  let users = data[0].users;
  let findUser = users.find(function (user) {
    return user.email === email && user.password === passcode;
  });

  if (!findUser) {
    errPasscode.innerText = "Tài khoản hoặc mật khẩu không chính xác";
    showToast("Thất bại", "Đăng nhập không thành công", "error");
    return;
  }

  if (!findUser.isActive) {
    showToast("Cảnh báo", "Tài khoản của bạn đã bị khóa!", "error");
    return;
  }

  showToast("Thành công", "Đăng nhập thành công!", "success");

  localStorage.setItem("currentUser", JSON.stringify(findUser));

  setTimeout(function () {
    if (findUser.role === "admin") {
      window.location.href = "../pages/admin.html";
    } else {
      window.location.href = "../pages/index.html";
    }
  }, 1500);
}

document.getElementById("loginForm").addEventListener("submit", handleSubmit);