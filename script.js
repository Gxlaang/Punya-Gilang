/* =============================================
   SCRIPT.JS — Romantic Website
   ✏️ EDIT: Lihat bagian berlabel EDIT
============================================= */

/* ─── ✏️ KONFIGURASI UTAMA ─────────────────────────────
   Ganti nilai di bawah ini sesuai kebutuhan
──────────────────────────────────────────────────────── */
const CONFIG = {
  namapacar: "Widya",                     // ✏️ Nama pacar kamu
  pesan_acak: [                            // ✏️ Pesan romantis random
    "Kamu adalah alasan kenapa hari-hariku terasa lebih indah ❤️",
    "Terima kasih sudah menjadi bagian dari hidupku.",
    "Aku harap kita bisa terus bersama sampai tua.",
    "Senyummu adalah hal terindah yang pernah aku lihat.",
    "Bersamamu, setiap momen terasa sempurna.",
    "Kamu bukan hanya pacarku, kamu adalah hidupku.",
    "Aku mencintaimu bukan karena siapa dirimu, tapi karena siapa aku saat bersamamu.",
    "Setiap hari aku bersyukur karena memilikimu.",
    "Kamu selalu ada di setiap doaku. ❤️",
    "Semoga kita bisa menulis cerita indah bersama selamanya.",
  ],
  isi_surat: `Hei, kamu yang selalu ada di hatiku...

Aku tidak tahu dari mana harus memulai, tapi satu hal yang pasti — aku sangat bersyukur kamu ada di hidupku.

Setiap pagi yang kamu jadikan lebih cerah, setiap tawa yang kita bagikan, setiap momen kecil yang terasa besar karena kamu ada — semua itu sangat berarti bagiku.

Aku ingin kamu tahu bahwa kamu dicintai sepenuh hati. Bukan karena kamu sempurna, tapi karena kamu luar biasa apa adanya.

Terima kasih sudah mau menjadi dirimu. Terima kasih sudah memilih untuk bersamaku.

Dengan seluruh cintaku,`,  // ✏️ Isi surat
};

/* ─── STATE ─────────────────────────────────────────── */
let currentSlide    = 0;
let typingInterval  = null;
let confettiAnim    = null;
let heartInterval   = null;
let isLetterOpen    = false;

/* ─── INISIALISASI ─────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  initStars();
  initSlideDots();
  bindEvents();
  initScrollReveal();
});

/* =============================================
   BINTANG & PARTIKEL (Canvas Intro)
============================================= */
function initStars() {
  const canvas = document.getElementById('stars-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, stars = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    stars = [];
    const count = Math.floor((W * H) / 3500);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        delta: (Math.random() * 0.005 + 0.002) * (Math.random() < 0.5 ? 1 : -1),
        twinkleSpeed: Math.random() * 0.008 + 0.003,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.alpha += s.delta;
      if (s.alpha <= 0.1 || s.alpha >= 1) s.delta *= -1;
      ctx.save();
      ctx.globalAlpha = Math.max(0.1, s.alpha);
      ctx.fillStyle   = '#ffffff';
      ctx.shadowColor = '#e8a4b4';
      ctx.shadowBlur  = 4;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* =============================================
   BIND EVENTS
============================================= */
function bindEvents() {
  // Tombol masuk
  document.getElementById('btn-enter').addEventListener('click', enterReveal);
  // Tombol lanjut ke cerita
  document.getElementById('btn-story').addEventListener('click', goToStory);
  // Tombol buka surat
  document.getElementById('btn-letter').addEventListener('click', openLetter);
  // Tombol klik random
  document.getElementById('btn-random').addEventListener('click', showRandomMessage);
}

/* =============================================
   TRANSISI INTRO → REVEAL
============================================= */
function enterReveal() {
  const intro  = document.getElementById('page-intro');
  const reveal = document.getElementById('page-reveal');

  // Fade out intro
  gsap.to(intro, {
    opacity: 0,
    duration: 0.8,
    ease: 'power2.inOut',
    onComplete: () => {
      intro.style.display  = 'none';
      reveal.style.display = 'flex';
      gsap.fromTo(reveal, { opacity: 0 }, { opacity: 1, duration: 0.6 });
      animateRevealName();
      startFloatingHearts();
    }
  });
}

/* =============================================
   ANIMASI NAMA (CINEMATIC)
============================================= */
function animateRevealName() {
  const name = document.getElementById('reveal-name');
  const sub  = document.querySelector('.reveal-sub');
  const btn  = document.getElementById('btn-story');

  name.textContent = CONFIG.namapacar;

  // Timeline GSAP
  const tl = gsap.timeline();
  tl.to(name, {
    opacity: 1,
    scale: 1,
    duration: 1.2,
    ease: 'back.out(1.7)',
  })
  .to(sub, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out',
  }, '-=0.3')
  .to(btn, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: 'power2.out',
  }, '-=0.2');

  // Set initial state untuk GSAP
  gsap.set(sub, { y: 20 });
  gsap.set(btn, { y: 20 });
}

/* =============================================
   HATI MELAYANG
============================================= */
const HEARTS = ['❤️', '🩷', '💕', '💖', '💗', '💓'];

function startFloatingHearts() {
  const container = document.getElementById('hearts-container');

  function spawnHeart() {
    const el   = document.createElement('div');
    const size = Math.random() * 1.2 + 0.8;
    const dur  = Math.random() * 4 + 5;
    const left = Math.random() * 100;

    el.className = 'floating-heart';
    el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    el.style.cssText = `
      left: ${left}%;
      font-size: ${size}rem;
      animation-duration: ${dur}s;
      animation-delay: 0s;
      opacity: ${Math.random() * 0.5 + 0.5};
    `;
    container.appendChild(el);
    // Hapus setelah animasi selesai
    setTimeout(() => el.remove(), dur * 1000);
  }

  heartInterval = setInterval(spawnHeart, 700);
  // Stop setelah 12 detik agar tidak berat
  setTimeout(() => clearInterval(heartInterval), 12000);
}

/* =============================================
   NAVIGASI KE CERITA
============================================= */
function goToStory() {
  const reveal = document.getElementById('page-reveal');
  const story  = document.getElementById('page-story');

  gsap.to(reveal, {
    opacity: 0, duration: 0.7, ease: 'power2.inOut',
    onComplete: () => {
      reveal.style.display = 'none';
      story.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* =============================================
   SLIDESHOW FOTO
============================================= */
function initSlideDots() {
  const slides   = document.querySelectorAll('.slide');
  const dotsEl   = document.getElementById('slide-dots');
  if (!dotsEl) return;

  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
  });
}

function changeSlide(dir) {
  const slides = document.querySelectorAll('.slide');
  goToSlide((currentSlide + dir + slides.length) % slides.length);
}

function goToSlide(n) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide]?.classList.remove('active');
  currentSlide = n;
  slides[currentSlide].classList.add('active');
  dots[currentSlide]?.classList.add('active');
}

/* =============================================
   SCROLL REVEAL
============================================= */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(t => observer.observe(t));
}

/* =============================================
   MODAL SURAT CINTA
============================================= */
function openLetter() {
  if (isLetterOpen) return;
  isLetterOpen = true;

  const modal    = document.getElementById('letter-modal');
  const envelope = document.getElementById('envelope');
  const paper    = document.getElementById('letter-paper');

  modal.classList.remove('hidden');
  modal.style.display = 'flex';

  // Animasi buka amplop
  gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.4 });
  gsap.fromTo(envelope, { scale: 0.5, opacity: 0 }, {
    scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.5)',
    onComplete: () => {
      envelope.classList.add('open');
      // Munculkan kertas surat setelah flap terbuka
      setTimeout(() => {
        envelope.style.display = 'none';
        paper.classList.remove('hidden');
        gsap.fromTo(paper, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          onComplete: startTypingLetter,
        });
      }, 700);
    }
  });
}

function closeLetter() {
  const modal = document.getElementById('letter-modal');
  const paper = document.getElementById('letter-paper');
  const env   = document.getElementById('envelope');

  clearInterval(typingInterval);
  isLetterOpen = false;

  gsap.to(modal, {
    opacity: 0, duration: 0.4,
    onComplete: () => {
      modal.style.display = 'none';
      modal.classList.add('hidden');
      // Reset state untuk dibuka lagi
      paper.classList.add('hidden');
      env.style.display = '';
      env.classList.remove('open');
      document.getElementById('letter-typed').textContent = '';
    }
  });
}

function startTypingLetter() {
  const el   = document.getElementById('letter-typed');
  const text = CONFIG.isi_surat;
  let   i    = 0;
  el.textContent = '';

  typingInterval = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i] === '\n' ? '\n' : text[i];
      i++;
      // Scroll ke bawah mengikuti teks
      const paper = document.getElementById('letter-paper');
      paper.scrollTop = paper.scrollHeight;
    } else {
      clearInterval(typingInterval);
    }
  }, 28); // ✏️ kecepatan mengetik: angka kecil = lebih cepat
}

// Tutup modal jika klik luar
document.addEventListener('click', (e) => {
  const modal = document.getElementById('letter-modal');
  if (e.target === modal) closeLetter();
});

/* =============================================
   PESAN ROMANTIS RANDOM
============================================= */
let lastMsgIndex = -1;

function showRandomMessage() {
  const display = document.getElementById('message-display');
  const msgs    = CONFIG.pesan_acak;

  // Pilih pesan yang berbeda dari terakhir
  let idx;
  do { idx = Math.floor(Math.random() * msgs.length); }
  while (idx === lastMsgIndex && msgs.length > 1);
  lastMsgIndex = idx;

  // Animasi keluar lalu masuk
  gsap.to(display, {
    opacity: 0, scale: 0.95, duration: 0.25,
    onComplete: () => {
      display.querySelector('p').textContent = msgs[idx];
      gsap.to(display, {
        opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.4)',
      });
    }
  });

  // Spawn hati kecil di sekitar tombol
  spawnClickHearts();
}

function spawnClickHearts() {
  const btn = document.getElementById('btn-random');
  const rect = btn.getBoundingClientRect();

  for (let i = 0; i < 6; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position: fixed;
      left: ${rect.left + rect.width / 2 + (Math.random() * 100 - 50)}px;
      top: ${rect.top + (Math.random() * 40 - 20)}px;
      font-size: ${Math.random() * 1 + 0.8}rem;
      pointer-events: none;
      z-index: 9999;
      animation: none;
    `;
    el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    document.body.appendChild(el);

    gsap.to(el, {
      y: -80 - Math.random() * 60,
      x: (Math.random() - 0.5) * 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out',
      onComplete: () => el.remove(),
    });
  }
}

/* =============================================
   HALAMAN FINAL — CONFETTI & HATI
============================================= */
function finalAnswer() {
  const btns    = document.getElementById('final-buttons');
  const msg     = document.getElementById('final-message');
  const question = document.getElementById('final-question');

  // Update nama di pesan akhir (jika perlu)
  const loveEl = document.querySelector('.final-love');
  if (loveEl) loveEl.textContent = `I Love You, ${CONFIG.namapacar} ❤️`;

  // Sembunyikan tombol dan pertanyaan
  gsap.to([btns, question], {
    opacity: 0, y: -20, duration: 0.5,
    onComplete: () => {
      btns.style.display     = 'none';
      question.style.display = 'none';
      msg.classList.remove('hidden');
      gsap.fromTo(msg, { opacity: 0, scale: 0.8 }, {
        opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)'
      });
    }
  });

  // Ubah background lebih romantis
  gsap.to('#page-final', {
    background: 'radial-gradient(ellipse at center, #2a0a1e 0%, #0d0514 70%)',
    duration: 1.5,
  });

  // Mulai confetti dan hati
  startConfetti();
  startFinalHearts();
}

/* ── Confetti ── */
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, pieces = [];
  const COLORS = ['#c97b8a', '#f0c080', '#7b5ea7', '#e8a4b4', '#ffffff', '#ff6b9d'];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  // Spawn banyak partikel
  for (let i = 0; i < 160; i++) {
    pieces.push({
      x: Math.random() * W,
      y: Math.random() * H - H,
      w: Math.random() * 10 + 4,
      h: Math.random() * 6 + 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rot: Math.random() * 360,
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 3 + 2,
      vr: (Math.random() - 0.5) * 5,
      opacity: 1,
    });
  }

  let frame = 0;
  function drawConfetti() {
    ctx.clearRect(0, 0, W, H);
    pieces.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      p.rot += p.vr;
      if (p.y > H) {
        p.y = -20;
        p.x = Math.random() * W;
      }
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = p.color;
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    // Hentikan setelah ~8 detik
    if (frame < 480) requestAnimationFrame(drawConfetti);
    else {
      gsap.to(canvas, { opacity: 0, duration: 1 });
    }
  }

  drawConfetti();
}

/* ── Hati melayang di halaman final ── */
function startFinalHearts() {
  const container = document.getElementById('hearts-container');
  const finalSection = document.getElementById('page-final');
  let count = 0;

  const interval = setInterval(() => {
    if (count++ > 30) { clearInterval(interval); return; }
    const el   = document.createElement('div');
    const size = Math.random() * 2 + 1;
    const dur  = Math.random() * 4 + 5;

    el.className  = 'floating-heart';
    el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    el.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      bottom: 0;
      font-size: ${size}rem;
      animation-duration: ${dur}s;
    `;
    finalSection.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }, 300);
}

/* =============================================
   MUSIK (opsional — aktifkan di index.html)
============================================= */
let musicPlaying = false;
function toggleMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;
  if (musicPlaying) {
    audio.pause();
    document.getElementById('music-toggle').textContent = '🎵';
  } else {
    audio.play();
    document.getElementById('music-toggle').textContent = '⏸';
  }
  musicPlaying = !musicPlaying;
}

/* =============================================
   SHOW TOMBOL ENTER SETELAH TEKS MUNCUL
============================================= */
setTimeout(() => {
  const btn = document.getElementById('btn-enter');
  if (btn) {
    btn.classList.remove('hidden');
    btn.style.opacity = '0';
    btn.style.animation = 'none';
    gsap.to(btn, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
      onStart: () => { btn.style.transform = 'translateY(20px)'; }
    });
  }
}, 3000); // muncul setelah 3 detik
