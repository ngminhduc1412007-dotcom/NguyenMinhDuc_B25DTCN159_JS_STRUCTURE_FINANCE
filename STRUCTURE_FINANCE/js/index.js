let STORAGE_KEY = "movies";
let movies = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  {
    id: 1,
    title: "Dune: Part Two",
    titleVi: "Dune: Hành Tinh Cát - Phần 2",
    genres: "Hành động, Viễn tưởng",
    duration: 166,
    releaseDate: "01/03/2024",
    status: 1, // 0: "Đã chiếu", 1: "Đang chiếu", 2: "Sắp chiếu"
    posterUrl: "../assets/images/60991d37f21899c8098aa4cc1a2cd38a52307b96.jpg",
    description:
      "Tiếp nối phần trước, Paul Atreides hợp nhất với Fremen để trả thù gia tộc Harkonnen và đối mặt với số phận của vũ trụ.",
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
    posterUrl: "../assets/images/cc67125c31f8203b0c338f78af94b47ebaec3db0.jpg",
    description:
      "Po tiếp tục hành trình trở thành Chiến binh Rồng, đối mặt với kẻ thù mới và tìm người kế nhiệm.",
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
    posterUrl: "../assets/images/c96318ede5a6e6852ee3dae60bb6e8c95536af8c.jpg",
    description:
      "Godzilla và Kong hợp sức chống lại mối đe dọa mới từ lòng đất.",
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
    posterUrl: "../assets/images/cffcc0039a61b63eb63302152d84f06c1a509083.jpg",
    description:
      "Câu chuyện về một người phụ nữ mạnh mẽ đối mặt với những biến cố trong cuộc sống.",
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
    posterUrl: "../assets/images/28c160ae8cfb67d913ca8ccc6d246d3d4bd0f686.jpg",
    description:
      "Một nhóm chuyên gia phong thủy khai quật mộ cổ và đối mặt với lời nguyền đáng sợ.",
    ticketPrice: 80000,
  },
];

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
          <img src="${movie.posterUrl}" alt="">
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

renderNowShowingMovies();