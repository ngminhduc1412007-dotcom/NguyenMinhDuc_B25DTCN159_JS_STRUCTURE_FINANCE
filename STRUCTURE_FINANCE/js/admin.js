let STORAGE_KEY = "movies";
let movies = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: 1,
    title: "Dune: Part Two",
    titleVi: "Dune: Hành Tinh Cát - Phần 2",
    genres: "Hành động, Viễn tưởng",
    duration: 166,
    releaseDate: "01/03/2024",
    status: 1,
    posterUrl:
      "https://mensfolio.vn/wp-content/uploads/2024/03/11032024_MFonline_dune2review4.jpg",
    description:
      "Tiếp nối phần trước, Paul Atreides hợp nhất với Fremen để trả thù...",
    ticketPrice: 95000,
  },
  {
    id: 2,
    title: "Kung Fu Panda 4",
    titleVi: "Kung Fu Panda 4",
    genres: "Hoạt hình, Hài",
    duration: 94,
    releaseDate: "08/03/2024",
    status: 1,
    posterUrl: "https://metiz.vn/media/uploads/2024/03/06/kung-fu-panda-4.jpg",
    description: "Po tiếp tục hành trình trở thành Chiến binh Rồng...",
    ticketPrice: 80000,
  },
  {
    id: 3,
    title: "Godzilla x Kong: The New Empire",
    titleVi: "Godzilla x Kong: Đế Chế Mới",
    genres: "Hành động, Viễn tưởng",
    duration: 115,
    releaseDate: "29/03/2024",
    status: 1,
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BMTY0N2MzODctY2ExYy00OWYxLTkyNDItMTVhZGIxZjliZjU5XkEyXkFqcGc@._V1_.jpg",
    description: "Godzilla và Kong hợp sức chống lại mối đe dọa mới.",
    ticketPrice: 80000,
  },
  {
    id: 4,
    title: "Mai",
    titleVi: "Mai",
    genres: "Tâm lý, Tình cảm",
    duration: 131,
    releaseDate: "10/02/2024",
    status: 0,
    posterUrl:
      "https://cdn-images.vtv.vn/562122370168008704/2023/11/28/photo-1-17011453442011344132442.jpg",
    description: "Câu chuyện về một người phụ nữ mạnh mẽ...",
    ticketPrice: 80000,
  },
  {
    id: 5,
    title: "Exhuma",
    titleVi: "Exhuma: Quật Mộ Trùng Ma",
    genres: "Kinh dị, Bí ẩn",
    duration: 134,
    releaseDate: "15/03/2024",
    status: 1,
    posterUrl:
      "https://www.elle.vn/wp-content/uploads/2024/03/17/576655/exhuma-1.jpg",
    description: "Một nhóm chuyên gia phong thủy khai quật mộ cổ...",
    ticketPrice: 80000,
  },
];

// ====================== CẤU HÌNH PHÂN TRANG & LỌC ======================
const MOVIES_PER_PAGE = 5;           // Số phim mỗi trang (bạn có thể đổi thành 8, 12, 15...)
let currentPage = 1;
let currentStatusFilter = "all";      // "all" | "dang-chieu" | "sap-chieu" | "da-chieu"
let currentSearchKeyword = "";

// ====================== HÀM LƯU DỮ LIỆU ======================
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

// ====================== TOAST NOTIFICATION ======================
function showToast(title, message, type) {
  if (type === undefined) type = "success";

  let iconHtml = "";
  let toastClass = "";

  if (type === "success") {
    iconHtml = '<i class="fa-solid fa-circle-check"></i>';
    toastClass = "toast-success";
  } 
  else if (type === "update") {
    iconHtml = '<i class="fa-solid fa-check"></i>';
    toastClass = "success-update";
  } 
  else if (type === "cancel") {
    iconHtml = '<i class="fa-solid fa-circle-xmark"></i>';
    toastClass = "toast-error";
  } 
  else if (type === "delete") {
    iconHtml = '<i class="fa-solid fa-trash-can"></i>';
    toastClass = "toast-error";
  }

  Toastify({
    text: `
      <div class="toast-custom-wrapper">
        <div class="toast-icon">${iconHtml}</div>
        <div class="toast-content">
          <div class="toast-title">${title}</div>
          <div class="toast-message">${message}</div>
        </div>
      </div>
    `,
    duration: 3000,
    escapeMarkup: false,
    gravity: "top",
    position: "right",
    close: true,
    className: toastClass,
    style: {
      background: "transparent",
      boxShadow: "none",
    },
  }).showToast();
}

// ====================== QUẢN LÝ MODAL XÓA PHIM ======================
function openDeleteConfirmModal(movieId, movieName) {
  const overlay = document.createElement("div");
  overlay.className = "custom-modal-overlay";
  overlay.id = "delete-modal-overlay";

  overlay.innerHTML = `
    <div class="custom-modal-container">
      <div class="modal-body-top">
        <div class="modal-icon-warning">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <h3>Xác nhận xóa phim</h3>
        <p>Bạn có chắc chắn muốn xóa phim "<strong>${movieName}</strong>" không? Hành động này không thể hoàn tác.</p>
      </div>
      <div class="modal-footer-actions">
        <button id="btn-cancel-delete" class="btn-cancel">Hủy</button>
        <button id="btn-confirm-delete" class="btn-confirm-red">Xóa ngay</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("btn-cancel-delete").onclick = function () {
    document.body.removeChild(overlay);
    showToast("Đã hủy", "Đã hủy thao tác xóa.", "cancel");
  };

  document.getElementById("btn-confirm-delete").onclick = function () {
    const index = movies.findIndex(function (movie) {
      return movie.id === movieId;
    });
    if (index !== -1) {
      movies.splice(index, 1);
      saveData();
    }

    document.body.removeChild(overlay);
    showToast("Đã xóa", "Đã xóa phim thành công!", "delete");

    if (typeof renderMovieList === "function") {
      renderMovieList();
    }
  };
}

// ====================== CÁC ELEMENT CHÍNH ======================
const movieTableBody = document.getElementById("movieTableBody");
const addMovieBtn = document.getElementById("btnAddMovie");

const addModalOverlay = document.getElementById("modal-overlay");
const addModalCloseBtn = document.getElementById("modal-close");
const cancelAddModalBtn = document.getElementById("btn-cancel-modal");
const submitAddMovieBtn = document.getElementById("btn-submit-modal");

const editModalOverlay = document.getElementById("editMovieModal");
const editModalCloseBtn = document.getElementById("edit-modal-close");
const cancelEditBtn = document.getElementById("btn-cancel-edit");
const updateMovieBtn = document.getElementById("btn-update");

const deleteModalOverlay = document.getElementById("delete-confirm-modal");
const deleteMovieNameEl = document.getElementById("delete-movie-name");
const cancelDeleteBtn = document.getElementById("btn-cancel-delete");
const confirmDeleteBtn = document.getElementById("btn-confirm-delete");

const logoutBtn = document.getElementById("logoutBtn");
const logoutModalOverlay = document.getElementById("logout-confirm-modal");
const cancelLogoutBtn = document.getElementById("btn-cancel-logout");
const confirmLogoutBtn = document.getElementById("btn-confirm-logout");

// Biến hỗ trợ chỉnh sửa
let currentEditingMovieId = null;
let movieIdToDelete = null;

// ====================== HÀM RENDER DANH SÁCH PHIM ======================
function renderMovieList() {
  const filtered = getFilteredMovies();
  const start = (currentPage - 1) * MOVIES_PER_PAGE;
  const end = start + MOVIES_PER_PAGE;
  const paginated = filtered.slice(start, end);

  movieTableBody.innerHTML = "";

  if (paginated.length === 0) {
    showEmptySearchResult(currentSearchKeyword || "từ khóa");
    return;
  }

  paginated.forEach(function (movie) {
    const createTr = document.createElement("tr");
    createTr.innerHTML = `
      <td><img src="${movie.posterUrl}" class="poster" alt="${movie.title}"></td>
      <td><b>${movie.title}</b><br><small>${movie.titleVi}</small></td>
      <td>${movie.genres}</td>
      <td>${movie.duration} phút</td>
      <td>${movie.releaseDate}</td>
      <td>${getStatusBadge(movie.status)}</td>
      <td class="action-buttons">
        <button onclick="openEditModal(${movie.id})" title="Sửa">
          <i><img src="../assets/icons/Icon (14).png"></i>
        </button>
        <button onclick="openDeleteModal(${movie.id}, '${movie.title.replace(/'/g, "\\'")}')" title="Xóa">
          <i><img src="../assets/icons/Icon (15).png"></i>
        </button>
      </td>
    `;
    movieTableBody.appendChild(createTr);
  });

  renderPagination(filtered.length);
  updateTabCounts();
}

// ====================== HÀM TẠO BADGE TRẠNG THÁI ======================
function getStatusBadge(status) {
  if (status === 1) {
    return `<span class="status-tag status-dang-chieu">Đang chiếu</span>`;
  } else if (status === 2) {
    return `<span class="status-tag status-sap-chieu">Sắp chiếu</span>`;
  } else {
    return `<span class="status-tag status-da-chieu">Đã chiếu</span>`;
  }
}

// ====================== LẤY DANH SÁCH ĐÃ LỌC (TRẠNG THÁI + TÌM KIẾM) ======================
function getFilteredMovies() {
  let filtered = movies;

  // Lọc theo trạng thái
  if (currentStatusFilter !== "all") {
    const statusMap = { "dang-chieu": 1, "sap-chieu": 2, "da-chieu": 0 };
    const targetStatus = statusMap[currentStatusFilter];
    filtered = filtered.filter(movie => movie.status === targetStatus);
  }

  // Lọc theo từ khóa tìm kiếm
  if (currentSearchKeyword) {
    const keyword = currentSearchKeyword.toLowerCase();
    filtered = filtered.filter(movie =>
      movie.title.toLowerCase().includes(keyword) ||
      movie.titleVi.toLowerCase().includes(keyword)
    );
  }

  return filtered;
}

// ====================== RENDER PHÂN TRANG ======================
function renderPagination(totalFiltered) {
  const totalPages = Math.ceil(totalFiltered / MOVIES_PER_PAGE);
  const paginationContainer = document.querySelector(".pagination");

  const start = (currentPage - 1) * MOVIES_PER_PAGE + 1;
  const end = Math.min(currentPage * MOVIES_PER_PAGE, totalFiltered);

  paginationContainer.innerHTML = `
    <span>Hiển thị <b>${start}-${end}</b> trên <b>${totalFiltered}</b> phim</span>
    <div class="pages">
      <button ${currentPage === 1 ? 'disabled' : ''} onclick="prevPage()"><i class="fa-solid fa-chevron-left"></i></button>
      ${Array.from({ length: totalPages }, (_, i) => `
        <button onclick="goToPage(${i + 1})" class="${currentPage === i + 1 ? 'active' : ''}">${i + 1}</button>
      `).join('')}
      <button ${currentPage === totalPages ? 'disabled' : ''} onclick="nextPage()"><i class="fa-solid fa-chevron-right"></i></button>
    </div>
  `;
}

// ====================== CÁC HÀM PHÂN TRANG ======================
window.prevPage = function () {
  if (currentPage > 1) {
    currentPage--;
    renderMovieList();
  }
};

window.nextPage = function () {
  const totalFiltered = getFilteredMovies().length;
  const totalPages = Math.ceil(totalFiltered / MOVIES_PER_PAGE);
  if (currentPage < totalPages) {
    currentPage++;
    renderMovieList();
  }
};

window.goToPage = function (page) {
  currentPage = page;
  renderMovieList();
};

// ====================== CẬP NHẬT SỐ LƯỢNG TRÊN TAB ======================
function updateTabCounts() {
  const counts = { all: movies.length, "dang-chieu": 0, "sap-chieu": 0, "da-chieu": 0 };

  movies.forEach(movie => {
    if (movie.status === 1) counts["dang-chieu"]++;
    else if (movie.status === 2) counts["sap-chieu"]++;
    else if (movie.status === 0) counts["da-chieu"]++;
  });

  document.querySelectorAll('.t-btn').forEach(btn => {
    const status = btn.getAttribute('data-status');
    const count = counts[status] || 0;
    let text = btn.textContent.replace(/\(\d+\)/, '').trim();
    btn.textContent = `${text} (${count})`;
  });
}

// ====================== KHỞI TẠO TAB LỌC TRẠNG THÁI ======================
function initTabFilter() {
  document.querySelectorAll('.t-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.t-btn').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      currentStatusFilter = tab.getAttribute('data-status');
      currentPage = 1;           // Reset về trang 1 khi đổi tab
      renderMovieList();
    });
  });
}

// ====================== QUẢN LÝ MODAL THÊM PHIM ======================
function openAddMovieModal() {
  addModalOverlay.classList.add("active");
}

function closeAddMovieModal() {
  addModalOverlay.classList.remove("active");
}

// ====================== XỬ LÝ THÊM PHIM MỚI ======================
function handleAddNewMovie() {
  const title = document.getElementById("input-title").value.trim();
  const genre = document.getElementById("input-genre").value;
  const duration = document.getElementById("input-duration").value.trim();
  const releaseDate = document.getElementById("input-date").value;
  const statusText = document.getElementById("input-status").value;
  const price = document.getElementById("input-price").value.trim();
  const poster = document.getElementById("input-poster").value.trim();
  const description = document.getElementById("input-desc").value.trim();

  if (!title || !genre || !duration || !releaseDate || !price || !poster) {
    alert("Vui lòng điền đầy đủ các trường bắt buộc (*)");
    return;
  }

  let status = 1;
  if (statusText === "Sắp chiếu") {
    status = 2;
  }
  if (statusText === "Đã chiếu" || statusText === "Ngừng chiếu") {
    status = 0;
  }

  const newMovie = {
    id: movies.length > 0 ? movies[movies.length - 1].id + 1 : 1,
    title: title,
    titleVi: title,
    genres: genre,
    duration: parseInt(duration),
    releaseDate: releaseDate.split("-").reverse().join("/"),
    status: status,
    posterUrl: poster,
    description: description || "Chưa có mô tả.",
    ticketPrice: parseInt(price.replace(/[^0-9]/g, "")) || 80000,
  };

  movies.push(newMovie);
  saveData();
  renderMovieList();
  closeAddMovieModal();
  showToast("Thành công", "Đã thêm phim mới!", "success");

  // Reset form
  document.getElementById("input-title").value = "";
  document.getElementById("input-genre").value = "";
  document.getElementById("input-duration").value = "";
  document.getElementById("input-date").value = "";
  document.getElementById("input-price").value = "";
  document.getElementById("input-poster").value = "";
  document.getElementById("input-desc").value = "";
}

// ====================== QUẢN LÝ MODAL CHỈNH SỬA PHIM ======================
function openEditModal(movieId) {
  const movie = movies.find(function (m) {
    return m.id === movieId;
  });
  if (!movie) {
    return;
  }
  currentEditingMovieId = movieId;

  document.getElementById("edit-id").value = movie.id;
  document.getElementById("edit-title").value = movie.title || "";
  document.getElementById("edit-genre").value = movie.genres || "";
  document.getElementById("edit-duration").value = movie.duration || "";
  document.getElementById("edit-date").value = movie.releaseDate
    ? movie.releaseDate.split("/").reverse().join("-")
    : "";
  document.getElementById("edit-status").value = movie.status || 1;
  document.getElementById("edit-price").value = movie.ticketPrice || "";
  document.getElementById("edit-poster").value = movie.posterUrl || "";
  document.getElementById("edit-desc").value = movie.description || "";

  editModalOverlay.classList.add("active");
}

function closeEditModal() {
  editModalOverlay.classList.remove("active");
  currentEditingMovieId = null;
}

function handleUpdateMovie() {
  if (!currentEditingMovieId) {
    return;
  }

  const title = document.getElementById("edit-title").value.trim();
  const genres = document.getElementById("edit-genre").value.trim();
  const duration = parseInt(document.getElementById("edit-duration").value);
  const releaseDate = document.getElementById("edit-date").value;
  const status = parseInt(document.getElementById("edit-status").value);
  const ticketPrice = parseInt(document.getElementById("edit-price").value) || 80000;
  const posterUrl = document.getElementById("edit-poster").value.trim();
  const description = document.getElementById("edit-desc").value.trim();

  if (!title || !genres || !duration || !releaseDate || !posterUrl) {
    alert("Vui lòng điền đầy đủ các trường bắt buộc (*)");
    return;
  }

  const index = movies.findIndex(function (movie) {
    return movie.id === currentEditingMovieId;
  });

  if (index !== -1) {
    movies[index].title = title;
    movies[index].titleVi = title;
    movies[index].genres = genres;
    movies[index].duration = duration;
    movies[index].releaseDate = releaseDate.split("-").reverse().join("/");
    movies[index].status = status;
    movies[index].ticketPrice = ticketPrice;
    movies[index].posterUrl = posterUrl;
    movies[index].description = description || "Chưa có mô tả.";

    saveData();
    renderMovieList();
    closeEditModal();
    showToast("Đã cập nhật", "Cập nhật thông tin thành công!", "update");
  }
}

// ====================== QUẢN LÝ MODAL XÓA PHIM ======================
function openDeleteModal(movieId, movieTitle) {
  movieIdToDelete = movieId;
  deleteMovieNameEl.textContent = `"${movieTitle}"`;
  deleteModalOverlay.classList.add("active");
}

function closeDeleteModal() {
  deleteModalOverlay.classList.remove("active");
  movieIdToDelete = null;
}

function handleConfirmDelete() {
  if (movieIdToDelete === null) return;

  const index = movies.findIndex(function (movie) {
    return movie.id === movieIdToDelete;
  });

  if (index !== -1) {
    const deletedTitle = movies[index].title;
    movies.splice(index, 1);
    saveData();
    renderMovieList();
    showToast("Đã xóa", `Phim "${deletedTitle}" đã được xóa thành công!`, "delete");
  }

  closeDeleteModal();
}

// ====================== CHỨC NĂNG TÌM KIẾM =====================
function searchMovies() {
  currentSearchKeyword = document.getElementById("searchInput").value.trim();
  currentPage = 1;                    // Reset về trang 1 khi tìm kiếm
  renderMovieList();
}

// ====================== HIỂN THỊ KẾT QUẢ RỖNG KHI TÌM KIẾM ======================
function showEmptySearchResult(keyword) {
  movieTableBody.innerHTML = `
    <tr>
      <td colspan="7" style="text-align: center; padding: 60px 20px;">
        <div style="font-size: 48px; margin-bottom: 16px; opacity: 0.3;">
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
        <p style="font-size: 18px; color: #888; margin: 0 0 8px 0;">
          Không tìm thấy phim nào
        </p>
        <p style="color: #666; font-size: 14px;">
          Không có kết quả nào phù hợp với từ khóa "<strong>${keyword}</strong>"
        </p>
      </td>
    </tr>
  `;
}

// ====================== QUẢN LÝ ĐĂNG XUẤT ======================
function openLogoutModal() {
  logoutModalOverlay.classList.add("active");
}

function closeLogoutModal() {
  logoutModalOverlay.classList.remove("active");
}

function handleConfirmLogout() {
  showToast("Đang đăng xuất", "Vui lòng chờ...", "update");

  localStorage.clear();
  closeLogoutModal();

  setTimeout(function () {
    window.location.replace("../pages/login.html");
  }, 400);
}

// ====================== KHỞI TẠO SỰ KIỆN ======================
function initializeEventListeners() {
  // Thêm phim
  addMovieBtn.addEventListener("click", openAddMovieModal);
  addModalCloseBtn.addEventListener("click", closeAddMovieModal);
  cancelAddModalBtn.addEventListener("click", closeAddMovieModal);
  submitAddMovieBtn.addEventListener("click", handleAddNewMovie);

  // Chỉnh sửa phim
  editModalCloseBtn.addEventListener("click", closeEditModal);
  cancelEditBtn.addEventListener("click", closeEditModal);
  updateMovieBtn.addEventListener("click", handleUpdateMovie);

  // Xóa phim
  cancelDeleteBtn.addEventListener("click", closeDeleteModal);
  confirmDeleteBtn.addEventListener("click", handleConfirmDelete);

  // Đăng xuất
  logoutBtn.addEventListener("click", openLogoutModal);
  cancelLogoutBtn.addEventListener("click", closeLogoutModal);
  confirmLogoutBtn.addEventListener("click", handleConfirmLogout);

  // Đóng modal khi click ra ngoài
  addModalOverlay.addEventListener("click", function (event) {
    if (event.target === addModalOverlay) closeAddMovieModal();
  });

  editModalOverlay.addEventListener("click", function (event) {
    if (event.target === editModalOverlay) closeEditModal();
  });

  deleteModalOverlay.addEventListener("click", function (event) {
    if (event.target === deleteModalOverlay) closeDeleteModal();
  });

  logoutModalOverlay.addEventListener("click", function (event) {
    if (event.target === logoutModalOverlay) closeLogoutModal();
  });
}

// ====================== KHỞI CHẠY ỨNG DỤNG ======================
function init() {
  // Reset các biến về mặc định
  currentPage = 1;
  currentStatusFilter = "all";
  currentSearchKeyword = "";

  renderMovieList();           // Render danh sách lần đầu

  initializeEventListeners();  // Các event cũ (thêm, sửa, xóa, modal...)

  initTabFilter();             // ← Quan trọng: Khởi tạo click cho các tab

  // Tìm kiếm
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", searchMovies);
  }

  // Đảm bảo tab "Tất cả" có class active ban đầu
  const allTab = document.querySelector('.t-btn[data-status="all"]');
  if (allTab) allTab.classList.add('active');
}

init();

// Tìm kiếm phim khi người dùng gõ vào ô tìm kiếm
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function () {
  searchMovies();
});