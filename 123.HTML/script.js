/* Section Visibility Animation */
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) sec.classList.add("visible");
  });
});

/* Typing Animation */
const roles = ["Software Developer", "Creative Developer", "Developer"];
let index = 0, char = 0, erasing = false;
const typing = document.getElementById("typing");

function typeLoop() {
  if (!erasing && char <= roles[index].length) {
    typing.textContent = roles[index].slice(0, char++);
  }
  else if (erasing && char >= 0) {
    typing.textContent = roles[index].slice(0, char--);
  }
  else {
    erasing = !erasing;
    if (!erasing) index = (index + 1) % roles.length;
  }
  setTimeout(typeLoop, erasing ? 60 : 120);
}
typeLoop();

/* Dark / Light Mode */
const toggle = document.getElementById("modeToggle");
toggle.onclick = () => {
  document.body.classList.toggle("light-mode");
  toggle.textContent =
    document.body.classList.contains("light-mode") ? "Dark Mode" : "Light Mode";
};

/* Background Particle Animation */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let particles = [];

function init() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = [];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 1,
      speedY: (Math.random() - 0.5) * 1
    });
  }
}

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

    ctx.fillStyle = "#4fc3f7";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#4fc3f7";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

init();
animate();
window.onresize = init;
