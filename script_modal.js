const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
//   openBtn.style.display="none";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal if clicked outside the modal content
// modal.addEventListener("click", (e) => {
//   if (e.target === modal) {
//     modal.style.display = "none";
//   }
