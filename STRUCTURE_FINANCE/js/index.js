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
    posterUrl: "https://mensfolio.vn/wp-content/uploads/2024/03/11032024_MFonline_dune2review4.jpg",
    description: "Tiếp nối phần trước, Paul Atreides hợp nhất với Fremen để trả thù gia tộc Harkonnen và đối mặt với số phận của vũ trụ.",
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
    description: "Po tiếp tục hành trình trở thành Chiến binh Rồng, đối mặt với kẻ thù mới và tìm người kế nhiệm.",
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
    posterUrl: "https://m.media-amazon.com/images/M/MV5BMTY0N2MzODctY2ExYy00OWYxLTkyNDItMTVhZGIxZjliZjU5XkEyXkFqcGc@._V1_.jpg",
    description: "Godzilla và Kong hợp sức chống lại mối đe dọa mới từ lòng đất.",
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
    posterUrl: "https://cdn-images.vtv.vn/562122370168008704/2023/11/28/photo-1-17011453442011344132442.jpg",
    description: "Câu chuyện về một người phụ nữ mạnh mẽ đối mặt với những biến cố trong cuộc sống.",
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
    posterUrl: "https://www.elle.vn/wp-content/uploads/2024/03/17/576655/exhuma-1.jpg",
    description: "Một nhóm chuyên gia phong thủy khai quật mộ cổ và đối mặt với lời nguyền đáng sợ.",
    ticketPrice: 80000,
  },
];

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

// ==================== RENDER PHIM ĐANG CHIẾU ====================
function renderNowShowingMovies() {
  let movieGrid = document.getElementById("movie-grid-now");
  if (!movieGrid) {
    return;
  }
  movieGrid.innerHTML = "";
  let nowShowing = movies.filter(function (movie) {
    return movie.status === 1;
  });

  let newHtmlContent = nowShowing.map(function (movie) {
    return `
      <div class="movie-card">
        <div class="poster-wrapper">
          <img src="${movie.posterUrl}" alt="${movie.titleVi}">
        </div>
        <div class="movie-info">
          <h3>${movie.titleVi}</h3>
          <p>${movie.duration} phút • ${movie.genres}</p>
          <button class="btn-buy" onclick="handleBooking(${movie.id})">Mua Vé</button>
        </div>
      </div>
    `;
  }).join("");
  movieGrid.innerHTML = newHtmlContent;
}

// ==================== RENDER PHIM NỔI BẬT (ĐANG THỊNH HÀNH) ====================
function renderTrendingMovie() {
  let trendingMovies = movies.filter(function (movie) {
    return movie.status === 1;
  });
  if (trendingMovies.length === 0) {
    return;
  }

  // Lấy ngẫu nhiên 1 phim đang chiếu (bạn có thể thay bằng phim cố định nếu muốn)
  let randomIndex = Math.floor(Math.random() * trendingMovies.length);
  let trending = trendingMovies[randomIndex];
  // Cập nhật tiêu đề
  let titleEl = document.querySelector('.hero h1');
  if (titleEl) {
    titleEl.textContent = trending.titleVi;
  }

  // Cập nhật mô tả
  var descEl = document.querySelector('.hero p');
  if (descEl) {
    descEl.textContent = trending.description;
  }

  // Cập nhật background ảnh Hero
  let heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroSection.style.backgroundImage = 
      "linear-gradient(to right, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.4)), url('" + trending.posterUrl + "')";
    heroSection.style.backgroundSize = "cover";
    heroSection.style.backgroundPosition = "center";
  }

  // Cập nhật nút Đặt Vé Ngay
  let btnBooking = document.querySelector('.btn-red');
  if (btnBooking) {
    btnBooking.setAttribute("onclick", "handleBooking(" + trending.id + ")");
  }
}

// ==================== XỬ LÝ ĐẶT VÉ ====================
function handleBooking(movieId) {
  let handleMovie = movies.find(function (movie) {
    return movie.id === movieId;
  });

  if (handleMovie) {
    alert("Đang chuyển đến trang đặt vé cho phim: " + movie.titleVi);
    // Sau này bạn có thể chuyển sang trang booking:
    // window.location.href = "booking.html?id=" + movieId;
  }
}

// ==================== KHỞI CHẠY KHI TRANG LOAD ====================
function init() {
  renderNowShowingMovies();
  renderTrendingMovie();
}
document.addEventListener("DOMContentLoaded", init);