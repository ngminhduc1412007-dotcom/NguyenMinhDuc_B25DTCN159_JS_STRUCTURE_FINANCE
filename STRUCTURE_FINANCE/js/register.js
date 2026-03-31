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
    const iconHtml = type === "success" 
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
            boxShadow: "none"
        }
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

  errName.innerText = "";
  errEmail.innerText = "";
  errPasscode.innerText = "";
  errConfirmPasscode.innerText = "";

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let passcode = passcodeInput.value;
  let confirmPasscode = confirmPasscodeInput.value;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passcodeRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

  if (name === "") {
    errName.innerText = "Họ và tên không được để trống";
    showToast("Lỗi", "Vui lòng nhập họ tên", "error");
    return;
  }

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

  const isExist = data[0].users.some((user) => user.email === email);
  if (isExist) {
    errEmail.innerText = "Email này đã tồn tại";
    showToast("Thất bại", "Email đã được sử dụng", "error");
    return;
  }

  if (passcode === "") {
    errPasscode.innerText = "Mật khẩu không được để trống";
    showToast("Lỗi", "Vui lòng nhập mật khẩu", "error");
    return;
  }

  if (!passcodeRegex.test(passcode)) {
    errPasscode.innerText = "Mật khẩu tối thiểu 8 ký tự và có ít nhất một ký tự đặc biệt";
    showToast("Lỗi", "Mật khẩu không đủ mạnh", "error");
    return;
  }

  if (confirmPasscode === "") {
    errConfirmPasscode.innerText = "Mật khẩu xác nhận không được để trống";
    showToast("Lỗi", "Vui lòng xác nhận mật khẩu", "error");
    return;
  }

  if (passcode !== confirmPasscode) {
    errConfirmPasscode.innerText = "Mật khẩu không trùng khớp";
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

  data[0].users.push(newUser);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  
  showToast("Thành công", "Tài khoản đã được tạo!", "success");
  
  setTimeout(() => {
    window.location.href = "../pages/login.html";
  }, 2000);
}

document.querySelector("form").addEventListener("submit", handleSubmit);