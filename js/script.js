let currentSlide = 0;
const slides = document.querySelectorAll(".slider img");
slides[currentSlide].classList.add("active");

document.getElementById("nextBtn").addEventListener("click", function() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
});

document.getElementById("prevBtn").addEventListener("click", function() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
});

document.getElementById("animateBtn").addEventListener("click", function() {
  const box = document.querySelector(".interactive-box .box");
  box.classList.toggle("animate");
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("formMsg");

    if(name && email && message) {
      msg.textContent = "Message sent successfully!";
      msg.style.color = "green";
      contactForm.reset();
    } else {
      msg.textContent = "Please fill out all fields!";
      msg.style.color = "red";
    }
  });
}
