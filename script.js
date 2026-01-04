/* =========================================================
   NAVIGATION TOGGLE (MOBILE)
   Toggles visibility of nav menu on small screens
   ========================================================= */

function toggleNav() {
  const menu = document.getElementById("navMenu");
  if (menu) {
    menu.classList.toggle("show");
  }
}

/* =========================================================
   COMMUNITY POST (FRONTEND-ONLY)
   Adds a new post to the page (no backend yet)
   ========================================================= */

function addPost() {
  const textarea = document.querySelector(".post-box textarea");
  const postsContainer = document.getElementById("posts");

  if (!textarea || !postsContainer) return;

  const text = textarea.value.trim();
  if (!text) return;

  const post = document.createElement("div");
  post.textContent = text;

  postsContainer.prepend(post);
  textarea.value = "";
}

/* =========================================================
   CANVAS BACKGROUND ANIMATION
   Creates slow drifting particles for cinematic effect
   ========================================================= */

const canvas = document.getElementById("bg-canvas");

if (canvas) {
  const ctx = canvas.getContext("2d");

  let width, height;

  // Resize canvas to full screen
  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // Particle setup
  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.5 + 0.5,
    velocityX: (Math.random() - 0.5) * 0.2,
    velocityY: (Math.random() - 0.5) * 0.2
  }));

  // Animation loop
  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(220, 20, 60, 0.6)";

    particles.forEach(p => {
      p.x += p.velocityX;
      p.y += p.velocityY;

      // Bounce particles off screen edges
      if (p.x < 0 || p.x > width) p.velocityX *= -1;
      if (p.y < 0 || p.y > height) p.velocityY *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(animateParticles);
  }

  animateParticles();
}
