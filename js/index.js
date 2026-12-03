/*
Filename:       index.js
Author:         Eaint Chu Nay Chi
Description:    FED CA2
*/
/*---------------index_page----------------------
-----------------------------------------------*/

document.querySelector(".flip-card").addEventListener("click", function () {
  this.querySelector(".flip-card-inner").classList.toggle("flipped");
});

function showCityInfo(city) {
  const modalBody = document.getElementById("modalBody");
  const modalTitle = document.getElementById("cityModalLabel");

  let content = "";
  let title = "";
  let isCorrect = false;

  switch (city) {
    case "Yangon":
      title = "Yangon";
      content = `<strong>Wrong!</strong> Yangon was the former capital of Myanmar until 2006. It's still the largest city and commercial hub.`;
      break;
    case "Naypyidaw":
      title = "Naypyidaw";
      isCorrect = true;
      content = `<strong>Correct!</strong> Naypyidaw has been the official capital of Myanmar since 2006. It's known for its massive roads and administrative buildings.`;
      break;
    case "Mandalay":
      title = "Mandalay";
      content = `<strong>Wrong!</strong> Mandalay is a major cultural and religious center, and was the royal capital in the 19th century.`;
      break;
    default:
      content = "Unknown city.";
  }

  modalTitle.textContent = title;
  modalBody.innerHTML = content;

  const cityModal = new bootstrap.Modal(document.getElementById("cityModal"));
  cityModal.show();
}

/*---------------informational_page--------------
-----------------------------------------------*/
document.querySelectorAll(".flip-card").forEach((card) => {
  card.addEventListener("click", function () {
    this.classList.toggle("rotated");
  });
});

const images = [
  { src: "../graphic_files/bagan.jpg", alt: "Bagan" },
  { src: "../graphic_files/thanakha.jpg", alt: "Thanakha" },
  { src: "../graphic_files/mohinga.jpg", alt: "Mohinga" },
  { src: "../graphic_files/laphethoke.jpg", alt: "Laphethoke" },
  { src: "../graphic_files/hill.jpg", alt: "Hill" },
  { src: "../graphic_files/yangon3.jpeg", alt: "Yangon" },
  { src: "../graphic_files/mandalay3.jpg", alt: "Mandalay" },
  { src: "../graphic_files/monks.jpg", alt: "Monks" },
  { src: "../graphic_files/Inle.jpg", alt: "Inle Lake" },
  { src: "../graphic_files/UbeinBridge.jpg", alt: "U Bein Bridge" },
];
/*Credit: google.com & pinterest.com*/
const carouselInner = document.getElementById("carouselInner");

images.forEach((img, index) => {
  const activeClass = index === 0 ? "active" : "";
  const itemDiv = document.createElement("div");
  itemDiv.className = `carousel-item ${activeClass}`;
  itemDiv.innerHTML = `<img src="${img.src}" class="d-block w-100" alt="${img.alt}">`;
  carouselInner.appendChild(itemDiv);
});
