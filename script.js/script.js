// Dark/Light mode toggle
const modeToggle =
document.getElementById("mode-toggle");
modeToggle.addEventListener("click", ()=> {
  document.body.classList.toggle("dark");
  modeToggle.textContent =
document.body.classList.contains("dark") ? "🔅" : "🌙";
});

// Hamburger menu toggle

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");


// change hamburger icon to x
hamburger. textContent =
navLinks.classList.contains("show") ? "x" : "="; 
});

// Close menu after clicking a link 
document.querySelectorAll(".nav-links a").forEach(link =>
{
  link.addEventListener("click", () => {
    if (navLinks.classList.contains("show")) {
    navLinks.classList.remove("show");
    hamburger.textContent = "="; // reset icon

  }
  });
});



// Get elements

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

// When user clicks an image
document.querySelectorAll(".gallery img").forEach(img =>
{
  img.addEventListener("click", () => {
    popup.style.display ="block";
    popupImg.src = img.src;
    captionText.innerHTML = img.alt;
  });
});

// Close popup

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// Close when clicking outside image

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});