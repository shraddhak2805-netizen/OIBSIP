// Simple popup for "Watch Tutorial" button
const playBtn = document.getElementById("play-video");
const modal = document.getElementById("video-modal");
const closeModal = document.getElementById("close-modal");

if (playBtn && modal && closeModal) {
  playBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

// Prevent actual form submit (demo only)
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for joining the Glam Squad! 💖");
    contactForm.reset();
  });
}
