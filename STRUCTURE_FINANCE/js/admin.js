let STORAGE_KEY = "movies";
let movies = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: 1,
    title: "Dune: Part Two",
    titleVi: "Dune: Hành Tinh Cát - Phần 2",
    genres: "Hành động, Viễn tưởng",
    duration: 166,
    releaseDate: "01/03/2024",
    status: 1, // 0: Đã chiếu, 1: Đang chiếu, 2: Sắp chiếu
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
    status: 2,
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

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

function showToast(title, message, type) {
  if (type === undefined) {
    type = "success";
  }

  let iconHtml = "";
  let toastClass = "";

  // Thiết lập icon và class dựa trên loại thông báo
  if (type === "success") {
    iconHtml = '<i class="fa-solid fa-circle-check"></i>';
    toastClass = "toast-success";
  } else if (type === "update") {
    iconHtml = '<i class="fa-solid fa-square-check"></i>';
    toastClass = "toast-info";
  } else if (type === "cancel") {
    iconHtml = '<i class="fa-solid fa-circle-xmark"></i>';
    toastClass = "toast-error";
  } else if (type === "delete") {
    iconHtml = '<i class="fa-solid fa-trash-can"></i>';
    toastClass = "toast-error";
  }

  Toastify({
    text:
      '<div class="toast-custom-wrapper">' +
      '<div class="toast-icon">' +
      iconHtml +
      "</div>" +
      '<div class="toast-content">' +
      '<div class="toast-title">' +
      title +
      "</div>" +
      '<div class="toast-message">' +
      message +
      "</div>" +
      "</div>" +
      "</div>",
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

/**
 * Hàm hiển thị modal xác nhận xóa phim
 * @param {number} movieId - ID của phim cần xóa
 * @param {string} movieName - Tên phim để hiển thị trong câu hỏi
 */
function confirmDeleteMovie(movieId, movieName) {
  // 1. Tạo phần tử overlay (lớp nền mờ)
  let overlay = document.createElement("div");
  overlay.className = "custom-modal-overlay";
  overlay.id = "delete-modal-overlay";

  // 2. Cấu trúc nội dung Modal (giống ảnh Figma bạn gửi)
  overlay.innerHTML =
    '<div class="custom-modal-container">' +
    '<div class="modal-body-top">' +
    '<div class="modal-icon-warning">' +
    '<i class="fa-solid fa-triangle-exclamation"></i>' +
    "</div>" +
    "<h3>Xác nhận xóa phim</h3>" +
    '<p>Bạn có chắc chắn muốn xóa phim "<strong>' +
    movieName +
    '</strong>" không? Hành động này không thể hoàn tác.</p>' +
    "</div>" +
    '<div class="modal-footer-actions">' +
    '<button id="btn-cancel-delete" class="btn-cancel">Hủy</button>' +
    '<button id="btn-confirm-delete" class="btn-confirm-red">Xóa ngay</button>' +
    "</div>" +
    "</div>";

  // 3. Thêm modal vào body của trang web
  document.body.appendChild(overlay);

  // 4. Xử lý sự kiện khi nhấn nút Hủy
  let btnCancel = document.getElementById("btn-cancel-delete");
  btnCancel.onclick = function () {
    document.body.removeChild(overlay);
    showToast(" Đã hủy", "Đã hủy thao tác xóa.", "cancel");
  };

  // 5. Xử lý sự kiện khi nhấn nút Xóa ngay
  let btnConfirm = document.getElementById("btn-confirm-delete");
  btnConfirm.onclick = function () {
    let index = movies.findIndex(function (movie) {
      return movie.id === movieId;
    });

    if (index !== -1) {
      movies.splice(index, 1);
    }

    // Cập nhật lại LocalStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));

    // Xóa modal khỏi giao diện
    document.body.removeChild(overlay);

    // Hiển thị thông báo thành công
    showToast("Đã xóa", "Đã xóa phim thành công!", "delete");

    // Gọi lại hàm hiển thị danh sách phim để cập nhật bảng (nếu bạn đã viết hàm này)
    if (typeof renderMovies === "function") {
      renderMovies();
    }
  };
}

let titleInput = document.getElementById("title");
let titleViInput = document.getElementById("titleVi");
let genresInput = document.getElementById("genres");
let durationInput = document.getElementById("duration");
let releaseDateInput = document.getElementById("releaseDate");
let statusInput = document.getElementById("status");
let posterUrlInput = document.getElementById("posterUrl");
let descriptionInput = document.getElementById("description");
let ticketPriceInput = document.getElementById("ticketPrice");

let movieTable = document.getElementById("movieTableBody");
let formTitle = document.getElementById("formTitle");
let submitBtn = document.getElementById("submitBtn");

let editingId = null;

function handleSubmit() {
  let title = titleInput.value.trim();
  let genre = genreInput.value.trim();
  let duration = durationInput.value.trim();
  let releaseDate = releaseDateInput.value;
  let status = statusInput.value;
  let poster = posterInput.value.trim();
  let description = descriptionInput.value.trim();

  if (
    title === "" ||
    genre === "" ||
    duration === "" ||
    releaseDate === "" ||
    poster === ""
  ) {
    alert("Thông tin không được để trống");
    return;
  }

  addMovies(title, genre, duration, releaseDate, status, poster, description);
}

function resetForm() {
  titleInput.value = "";
  titleViInput.value = "";
  genresInput.value = "";
  durationInput.value = "";
  releaseDateInput.value = "";
  posterUrlInput.value = "";
  descriptionInput.value = "";
  ticketPriceInput.value = "";
  editingId = null;
  formTitle.innerText = "Thêm phim";
  submitBtn.innerText = "Thêm";
}

function addMovies(
  title,
  titleVi,
  genres,
  duration,
  status,
  releaseDate,
  posterUrl,
  description,
  ticketPrice,
) {
  let newMovie = {
    id: movies.length > 0 ? movies[movies.length - 1].id + 1 : 1,
    title: title,
    titleVi: titleVi,
    genres: genres,
    duration: duration,
    releaseDate: releaseDate,
    status: status,
    posterUrl: posterUrl,
    description: description,
    ticketPrice: ticketPrice,
  };
  movies.push(newMovie);
  saveData();
  renderMovies();
  resetForm();
  showToast("Thành công", "Đã thêm phim mới!", "success");
}

function renderMovies(list = movies) {
  movieTable.innerHTML = "";
  list.forEach(function (movie) {
    let createTr = document.createElement("tr");
    createTr.innerHTML = `
      <td><img src="${movie.posterUrl}" class="poster"></td>
      <td><b>${movie.title}</b><br><small>${movie.titleVi}</small></td>
      <td>${movie.genres}</td>
      <td>${movie.duration} phút</td>
      <td>${movie.releaseDate}</td>
      <td>${getStatusBadge(movie.status)}</td>
      <td class="action-buttons">
        <button onclick="openEditModal(${movie.id})" title="Sửa">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button onclick="openDeleteModal(${movie.id}, '${movie.title.replace(/'/g, "\\'")}')" title="Xóa">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    `;
    movieTable.appendChild(createTr);
  });
}

function getStatusText(status) {
  if (status === 1) {
    return "Đang chiếu";
  }
  if (status === 2) {
    return "Sắp chiếu";
  }
  return "Đã chiếu";
}

function deleteMovie(id) {
  let findIndexMovie = movies.findIndex(function (movie) {
    return movie.id === id;
  });
  let isConfirm = confirm("Bạn có chắc muốn xóa phim không");
  if (isConfirm) {
    movies.splice(findIndexMovie, 1);
    saveData();
    renderMovies();
    showToast("Đã xóa", "Đã xóa phim thành công!", "delete");
  }
}

function startEdit(id) {
  let findMovie = movies.find(function (movie) {
    return movie.id === id;
  });

  if (findMovie) {
    titleInput.value = findMovie.title;
    titleViInput.value = findMovie.titleVi;
    genresInput.value = findMovie.genres;
    durationInput.value = findMovie.duration;
    releaseDateInput.value = findMovie.releaseDate;
    statusInput.value = findMovie.status;
    posterUrlInput.value = findMovie.posterUrl;
    descriptionInput.value = findMovie.description;
    ticketPriceInput.value = findMovie.ticketPrice;
    editingId = id;
    formTitle.innerText = "Sửa phim";
    submitBtn.innerText = "Cập nhật";
  }
}

function editMovie(
  title,
  titleVi,
  genres,
  duration,
  status,
  releaseDate,
  posterUrl,
  description,
  ticketPrice,
) {
  let findIndexMovie = movies.findIndex(function (movie) {
    return movie.id === editingId;
  });

  if (findIndexMovie !== -1) {
    movies[findIndexMovie].title = title;
    movies[findIndexMovie].titleVi = titleVi;
    movies[findIndexMovie].genres = genres;
    movies[findIndexMovie].duration = duration;
    movies[findIndexMovie].releaseDate = releaseDate;
    movies[findIndexMovie].status = status;
    movies[findIndexMovie].posterUrl = posterUrl;
    movies[findIndexMovie].description = description;
    movies[findIndexMovie].ticketPrice = ticketPrice;
    saveData();
    renderMovies();
    resetForm();
    showToast("Cập nhật", "Đã cập nhật phim!", "update");
  }
}
renderMovies();

// ====================== QUẢN LÝ MODAL MỚI ======================
const modalOverlay = document.getElementById("modal-overlay");
const btnAddMovie = document.getElementById("btnAddMovie");
const modalClose = document.getElementById("modal-close");
const btnCancelModal = document.getElementById("btn-cancel-modal");
const btnSubmitModal = document.getElementById("btn-submit-modal");

// Mở modal
btnAddMovie.addEventListener("click", () => {
  modalOverlay.classList.add("active");
});

// Đóng modal
function closeAddMovieModal() {
  modalOverlay.classList.remove("active");
}

modalClose.addEventListener("click", closeAddMovieModal);
btnCancelModal.addEventListener("click", closeAddMovieModal);

// Click ra ngoài đóng modal
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeAddMovieModal();
});

// ====================== XỬ LÝ THÊM PHIM ======================
btnSubmitModal.addEventListener("click", () => {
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

  // Chuyển trạng thái text sang số
  let status = 1;
  if (statusText === "Sắp chiếu") status = 2;
  if (statusText === "Đã chiếu" || statusText === "Ngừng chiếu") status = 0;

  const newMovie = {
    id: movies.length > 0 ? movies[movies.length - 1].id + 1 : 1,
    title: title,
    titleVi: title,
    genres: genre,
    duration: parseInt(duration),
    releaseDate: releaseDate.split("-").reverse().join("/"), // chuyển yyyy-mm-dd sang dd/mm/yyyy nếu cần
    status: status,
    posterUrl: poster,
    description: description || "Chưa có mô tả.",
    ticketPrice: parseInt(price.replace(/[^0-9]/g, "")) || 80000,
  };

  movies.push(newMovie);
  saveData();
  renderMovies();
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
});

// ====================== QUẢN LÝ MODAL CẬP NHẬT ======================
const editModal = document.getElementById("editMovieModal");
const editModalClose = document.getElementById("edit-modal-close");
const btnCancelEdit = document.getElementById("btn-cancel-edit");
const btnUpdate = document.getElementById("btn-update");

let currentEditingId = null;

// Hàm mở modal chỉnh sửa
function openEditModal(movieId) {
  const movie = movies.find((m) => m.id === movieId);
  if (!movie) return;

  currentEditingId = movieId;

  document.getElementById("edit-id").value = movie.id;
  document.getElementById("edit-title").value = movie.title || "";
  document.getElementById("edit-genre").value = movie.genres || "";
  document.getElementById("edit-duration").value = movie.duration || "";
  document.getElementById("edit-date").value = movie.releaseDate
    ? movie.releaseDate.split("/").reverse().join("-")
    : ""; // chuyển dd/mm/yyyy sang yyyy-mm-dd
  document.getElementById("edit-status").value = movie.status || 1;
  document.getElementById("edit-price").value = movie.ticketPrice || "";
  document.getElementById("edit-poster").value = movie.posterUrl || "";
  document.getElementById("edit-desc").value = movie.description || "";

  editModal.classList.add("active");
}

// Hàm đóng modal chỉnh sửa
function closeEditModal() {
  editModal.classList.remove("active");
  currentEditingId = null;
}

// Gắn sự kiện đóng modal edit
editModalClose.addEventListener("click", closeEditModal);
btnCancelEdit.addEventListener("click", closeEditModal);

editModal.addEventListener("click", (e) => {
  if (e.target === editModal) closeEditModal();
});

// ====================== XỬ LÝ CẬP NHẬT PHIM ======================
btnUpdate.addEventListener("click", () => {
  if (!currentEditingId) return;

  const title = document.getElementById("edit-title").value.trim();
  const genres = document.getElementById("edit-genre").value.trim();
  const duration = parseInt(document.getElementById("edit-duration").value);
  const releaseDate = document.getElementById("edit-date").value;
  const status = parseInt(document.getElementById("edit-status").value);
  const ticketPrice =
    parseInt(document.getElementById("edit-price").value) || 80000;
  const posterUrl = document.getElementById("edit-poster").value.trim();
  const description = document.getElementById("edit-desc").value.trim();

  if (!title || !genres || !duration || !releaseDate || !posterUrl) {
    alert("Vui lòng điền đầy đủ các trường bắt buộc (*)");
    return;
  }

  // Tìm và cập nhật phim
  const index = movies.findIndex((movie) => movie.id === currentEditingId);
  if (index !== -1) {
    movies[index].title = title;
    movies[index].titleVi = title;
    movies[index].genres = genres;
    movies[index].duration = duration;
    movies[index].releaseDate = releaseDate.split("-").reverse().join("/"); // lưu dạng dd/mm/yyyy
    movies[index].status = status;
    movies[index].ticketPrice = ticketPrice;
    movies[index].posterUrl = posterUrl;
    movies[index].description = description || "Chưa có mô tả.";

    saveData();
    renderMovies();
    closeEditModal();

    showToast(
      "Cập nhật thành công",
      "Thông tin phim đã được cập nhật!",
      "update",
    );
  }
});

// ====================== QUẢN LÝ XÓA PHIM ======================
const deleteModal = document.getElementById("delete-confirm-modal");
const deleteMovieName = document.getElementById("delete-movie-name");
const btnCancelDelete = document.getElementById("btn-cancel-delete");
const btnConfirmDelete = document.getElementById("btn-confirm-delete");

let movieIdToDelete = null;

// Hàm mở modal xác nhận xóa
function openDeleteModal(movieId, movieTitle) {
  movieIdToDelete = movieId;
  deleteMovieName.textContent = `"${movieTitle}"`;
  deleteModal.classList.add("active");
}

// Hàm đóng modal xóa
function closeDeleteModal() {
  deleteModal.classList.remove("active");
  movieIdToDelete = null;
}

// Gắn sự kiện
btnCancelDelete.addEventListener("click", closeDeleteModal);
btnConfirmDelete.addEventListener("click", () => {
  if (movieIdToDelete === null) return;

  // Tìm và xóa phim
  const index = movies.findIndex((movie) => movie.id === movieIdToDelete);
  if (index !== -1) {
    const deletedTitle = movies[index].title;
    movies.splice(index, 1);
    saveData();
    renderMovies();

    showToast(
      "Đã xóa",
      `Phim "${deletedTitle}" đã được xóa thành công!`,
      "delete",
    );
  }

  closeDeleteModal();
});

// Đóng khi click ra ngoài
deleteModal.addEventListener("click", (e) => {
  if (e.target === deleteModal) closeDeleteModal();
});

// Hàm tạo badge trạng thái đẹp
function getStatusBadge(status) {
  if (status === 1) {
    return `<span class="status-tag status-dang-chieu">Đang chiếu</span>`;
  } 
  else if (status === 2) {
    return `<span class="status-tag status-sap-chieu">Sắp chiếu</span>`;
  } 
  else {
    return `<span class="status-tag status-da-chieu">Đã chiếu</span>`;
  }
}

// ====================== QUẢN LÝ ĐĂNG XUẤT ======================
// ====================== QUẢN LÝ ĐĂNG XUẤT (ĐÃ FIX) ======================
const logoutBtn = document.getElementById("logoutBtn");
const logoutModal = document.getElementById("logout-confirm-modal");
const btnCancelLogout = document.getElementById("btn-cancel-logout");
const btnConfirmLogout = document.getElementById("btn-confirm-logout");

function openLogoutModal() {
  logoutModal.classList.add("active");
}

function closeLogoutModal() {
  logoutModal.classList.remove("active");
}

// Mở modal khi click icon logout
logoutBtn.addEventListener("click", openLogoutModal);

// Nút Hủy
btnCancelLogout.addEventListener("click", () => {
  closeLogoutModal();
  showToast("Đã hủy", "Đã hủy thao tác đăng xuất.", "cancel");
});

// Nút Đăng xuất ngay - Phiên bản FIX mạnh
btnConfirmLogout.addEventListener("click", () => {
  showToast("Đang đăng xuất", "Vui lòng chờ...", "update");

  // Xóa dữ liệu
  localStorage.clear();

  // Đóng modal ngay
  closeLogoutModal();

  // Redirect mạnh mẽ hơn (sử dụng replace để tránh cache lịch sử)
  setTimeout(() => {
    window.location.replace("../pages/login.html");
  
  }, 400);
});

// Click ngoài modal để đóng
logoutModal.addEventListener("click", (e) => {
  if (e.target === logoutModal) closeLogoutModal();
});