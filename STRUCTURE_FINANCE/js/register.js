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

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passcodeInput = document.getElementById("passcode");
let confirmPasscodeInput = document.getElementById("confirm-passcode");

const errName = document.getElementById("errorName");
const errEmail = document.getElementById("errorEmail");
const errPasscode = document.getElementById("errorPasscode");
const errConfirmPasscode = document.getElementById("errorConfirmPasscode");

function handleSubmit(event) {
  event.preventDefault();

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let passcode = passcodeInput.value;
  let confirmPasscode = confirmPasscodeInput.value;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passcodeRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

  if (name === "") {
    showToast("Lỗi", "Vui lòng nhập họ tên", "error");
    return;
  }

  if (email === "") {
    showToast("Lỗi", "Vui lòng nhập email", "error");
    return;
  }

  if (!emailRegex.test(email)) {
    showToast("Lỗi", "Email không hợp lệ", "error");
    return;
  }

  const isExist = users.some(function (user) {
    return user.email === email;
  });

  if (isExist) {
    showToast("Thất bại", "Email đã được sử dụng", "error");
    return;
  }

  if (passcode === "") {
    showToast("Lỗi", "Vui lòng nhập mật khẩu", "error");
    return;
  }

  if (!passcodeRegex.test(passcode)) {
    showToast("Lỗi", "Mật khẩu không đủ mạnh (cần 8 ký tự và 1 ký tự đặc biệt)", "error");
    return;
  }

  if (confirmPasscode === "") {
    showToast("Lỗi", "Vui lòng xác nhận mật khẩu", "error");
    return;
  }

  if (passcode !== confirmPasscode) {
    showToast("Lỗi", "Xác nhận mật khẩu sai", "error");
    return;
  }
  addRegisterInfor(name, email, passcode);
}

function addRegisterInfor(name, email, passcode) {
  let newUser = {
    id: Date.now(),
    fullName: name,
    email: email,
    password: passcode,
    role: "user",
    createdAt: new Date().toISOString(),
    isActive: true,
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  showToast("Thành công", "Tài khoản đã được tạo!", "success");
  setTimeout(function () {
    window.location.href = "../pages/login.html";
  }, 1500);
}