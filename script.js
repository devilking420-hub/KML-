// ============================================
// KHADDAR KARIGAR — futuristic interactions
// (no custom cursor — system pointer is used)
// ============================================

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Digital loom thread canvas (hero signature visual) ---------- */
  const canvas = document.getElementById("threadCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height, dpr;

    function resize() {
      dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const rowCount = 7;
    const rows = Array.from({ length: rowCount }, (_, i) => ({
      y: (height / (rowCount - 1)) * i,
      offset: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.5,
      color: i % 2 === 0 ? "rgba(51,240,192," : "rgba(139,92,255,",
    }));

    let t = 0;
    function draw() {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      rows.forEach((row) => {
        const yBase = (row.y / height) * canvas.clientHeight;
        ctx.beginPath();
        ctx.lineWidth = 1.2;
        const pulse = 0.15 + Math.abs(Math.sin(t * row.speed + row.offset)) * 0.55;
        ctx.strokeStyle = row.color + pulse + ")";
        for (let x = 0; x <= width; x += 4) {
          const wave = Math.sin(x * 0.04 + t * row.speed + row.offset) * 3;
          const yy = yBase + wave;
          if (x === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      });

      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => io.observe(el));

  /* ---------- Mobile nav toggle ---------- */
  const hamburger = document.getElementById("hamburger");
  const mainNav = document.getElementById("mainNav");
  hamburger?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    mainNav.style.cssText = isOpen
      ? "display:flex; position:absolute; top:100%; left:0; right:0; flex-direction:column; background:#0B0E16; padding:20px 32px; gap:18px; border-bottom:1px solid rgba(255,255,255,.09);"
      : "";
  });
  mainNav?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mainNav.style.cssText = "";
    })
  );

  /* ---------- Cart ---------- */
  let cartCount = 0;
  const cartCountEl = document.getElementById("cartCount");
  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      cartCount++;
      cartCountEl.textContent = cartCount;
      const original = btn.textContent;
      btn.textContent = "Added ✓";
      setTimeout(() => (btn.textContent = original), 1400);
    });
  });

  /* ---------- Newsletter form (demo only, no backend) ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = newsletterForm.querySelector("button");
    const original = btn.textContent;
    btn.textContent = "Thank you! ✓";
    newsletterForm.reset();
    setTimeout(() => (btn.textContent = original), 2200);
  });

});
