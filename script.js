// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("is-visible");
  });
}, { threshold: 0.2 });
revealEls.forEach(el => obs.observe(el));

// Simple "typed" effect by swapping text
const words = ["Adventure", "Happiness", "Freedom", "Wonder"];
let idx = 0;
const typedEl = document.querySelector(".typed");
setInterval(() => {
  typedEl.textContent = words[idx];
  idx = (idx + 1) % words.length;
}, 2400);

// Video player logic
const player = document.getElementById("player");
const videoEl = document.getElementById("videoEl");
const closeBtn = document.getElementById("closePlayer");

document.querySelectorAll(".video-card").forEach(btn => {
  btn.addEventListener("click", () => {
    const src = btn.getAttribute("data-video");
    videoEl.src = src;
    player.classList.remove("hidden");
  });
});

closeBtn.addEventListener("click", () => {
  videoEl.pause();
  videoEl.removeAttribute("src");
  player.classList.add("hidden");
});
