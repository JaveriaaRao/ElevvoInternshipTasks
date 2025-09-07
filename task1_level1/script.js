const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});


let index = 0;
const slides = document.querySelectorAll(".slides img");

function showSlide() {
  slides.forEach(img => img.classList.remove("active"));
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}

setInterval(showSlide, 3000); 
