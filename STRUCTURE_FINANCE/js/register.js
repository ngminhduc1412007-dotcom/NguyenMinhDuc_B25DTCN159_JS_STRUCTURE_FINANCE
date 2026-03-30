let register = [];

let STORAGE_KEY = "register_data";

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passcodeInput = document.getElementById("passcode");
let confirmPasscodeInput = document.getElementById("confirm-passcode");

const errName = document.getElementById("errorName");
const errEmail = document.getElementById("errorEmail");
const errPasscode = document.getElementById("errorPasscode");
const errConfirmPasscode = document.getElementById("errorConfirmPasscode");

function handleSubmit() {
  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let passcode = passcodeInput.value;
  let confirmPasscode = confirmPasscodeInput.value;

  let isValid = true;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passcodeRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

  if (name === "") {
    alert("Họ và tên không được để trống");
    isValid = false;
  } else if (email === "") {
    alert("Email không được để trống");
    isValid = false;
  } else if (!emailRegex.test(email)) {
    alert("Email phải đúng định dạng");
    isValid = false;
  } else if (passcode === "") {
    alert("Mật khẩu không được để trống");
    isValid = false;
  } else if (!passcodeRegex.test(passcode)) {
    alert("Mật khẩu tối thiểu 8 ký tự và có ít nhất một ký tự đặc biệt");
    isValid = false;
  } else if (confirmPasscode === "") {
    alert("Mật khẩu xác nhận không được để trống");
    isValid = false;
  } else if (passcode !== confirmPasscode) {
    alert("Mật khẩu không trùng khớp");
    isValid = false;
  }

  if (isValid) {
    const newUser = { name, email, passcode };
    register.push(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(register));
    alert("Đăng ký thành công!");

    document.getElementById("registration-form").reset();
  }
}