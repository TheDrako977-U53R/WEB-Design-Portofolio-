document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault(); // prevent default form submission
    window.location.href = "submission.html"; // redirect to new page
});

const circle = document.querySelector(".circle");

document.addEventListener("mousemove", (e) => {
    circle.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

const openBtn = document.getElementById("heroBtn");
const closeBtn = document.getElementById("closePopup");
const popup = document.getElementById("popup");

openBtn.addEventListener("click", () => {
  popup.style.display = "flex"; // show popup
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none"; // hide popup
});

// Close popup when clicking outside the box
window.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});
