// Scroll animation
const faders = document.querySelectorAll('.fade');

const appear = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

faders.forEach(el => appear.observe(el));

// Music on first click
const music = document.getElementById("bgMusic");
document.body.addEventListener("click", () => {
  if (music) music.play();
}, { once: true });