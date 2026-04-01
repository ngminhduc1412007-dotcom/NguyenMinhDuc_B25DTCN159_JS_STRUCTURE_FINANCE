function showConfirmLogout() {
  let maxToasts = 1;
  let currentToasts = document.querySelectorAll(".toastify");

  if (currentToasts.length >= maxToasts) {
    currentToasts[0].remove();
  }
  let toastConfirm = Toastify({
    text: `
        <div class="toast-confirm-container">
            <div class="toast-content">
                <div class="toast-title">
                  <h3>Xác nhận xóa</h3>
                  <span id="cancelLogout" class="btn-toast-cancel">❌</span>
                </div>
                <div class="toast-message">Bạn có chắc muốn đăng xuất không?</div>
            </div>
            <div class="toast-actions">
                <button id="cancelLogout" class="btn-toast-cancel">Hủy</button>
                <button id="confirmLogout" class="btn-toast-confirm">Xác nhận</button>
            </div>
        </div>
    `,
    duration: -1,
    escapeMarkup: false,
    gravity: "top",
    position: "center",
    close: false,
    className: "toast-confirm-style",
    style: {
      background: "#1e2532",
      color: "white",
      border: "1px solid #374151",
      borderRadius: "12px"
    }
  }).showToast();

  setTimeout(function () {
    let btnCancel = document.getElementById("cancelLogout");
    let btnConfirm = document.getElementById("confirmLogout");

    if (btnCancel) {
      btnCancel.onclick = function () {
        toastConfirm.hideToast(); 
      };
    }

    if (btnConfirm) {
      btnConfirm.onclick = function () {
        handleLogout();
      };
    }
  }, 100); 
}

function handleLogout() {
  localStorage.removeItem("currentUser");
  window.location.href = "../pages/login.html";
}
let logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.onclick = function () {
    showConfirmLogout();
  };
}