// Smooth scrolling for navbar links
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Scroll animation for sections
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
// Typing Animation
const words = ["Video Editor", "3D Artist", "Storyteller"];
let i = 0, j = 0;
let currentWord = "", isDeleting = false;
function type() {
  currentWord = words[i];
  let typingElement = document.getElementById("typing");

  if (!isDeleting && j <= currentWord.length) {
    typingElement.innerHTML = currentWord.substring(0, j++);
    setTimeout(type, 150);
  } else if (isDeleting && j >= 0) {
    typingElement.innerHTML = currentWord.substring(0, j--);
    setTimeout(type, 100);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) i = (i + 1) % words.length;
    setTimeout(type, 800);
  }
}
type();

