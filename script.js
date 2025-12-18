
document.getElementById("scrollTop").onclick = function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

const img = document.getElementById("profileImage");
const video = document.getElementById("profileVideo");

// ПК — наведение
img.addEventListener("mouseenter", () => {
  img.style.display = "none";
  video.style.display = "block";
  video.play();
});

video.addEventListener("mouseleave", () => {
  video.pause();
  video.currentTime = 0;
  video.style.display = "none";
  img.style.display = "block";
});

// Телефон — клик
img.addEventListener("click", () => {
  img.style.display = "none";
  video.style.display = "block";
  video.play();
});

video.addEventListener("click", () => {
  video.pause();
  video.currentTime = 0;
  video.style.display = "none";
  img.style.display = "block";
});
