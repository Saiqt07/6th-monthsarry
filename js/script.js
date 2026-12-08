document.addEventListener("DOMContentLoaded", () => {
  initFloatingBackground();
  initScrollReveal();
  initLoveEnvelope();
  initMobileNavCollapse();
  initKiligBurst();
});

/**
 * Generates subtle floating hearts and cat paws in the background.
 */
function initFloatingBackground() {
  const container = document.getElementById("floating-bg");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const heartSvg = `
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
               2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
               C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
               c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  `;

  const pawSvg = `
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="7" cy="8.5" r="2.1"/>
      <circle cx="11.2" cy="5.8" r="2.1"/>
      <circle cx="15.8" cy="6.8" r="2.1"/>
      <circle cx="18.8" cy="10.8" r="2"/>
      <path d="M12.2 10.6c-3 0-5.4 2.5-5.4 5.2 0 1.8 1.5 3 3.4 3
               1.1 0 1.7-.4 2.1-.4.4 0 1.1.4 2.2.4 1.8 0 3.2-1.2 3.2-3
               0-2.7-2.5-5.2-5.5-5.2z"/>
    </svg>
  `;

  const particleCount = window.innerWidth < 768 ? 14 : 22;

  for (let i = 0; i < particleCount; i++) {
    const el = document.createElement("span");
    el.className = "floating-particle";

    const isPaw = i % 3 === 0;
    el.innerHTML = isPaw ? pawSvg : heartSvg;

    const size = Math.floor(Math.random() * 14) + 14; // 14px - 27px
    const left = Math.random() * 100;
    const duration = Math.random() * 11 + 13; // 13s - 24s
    const delay = -(Math.random() * duration);
    const sway = (Math.random() * 50 - 25).toFixed(1) + "px";
    const spin = (Math.random() * 44 - 22).toFixed(1) + "deg";

    el.style.left = `${left}%`;
    el.style.fontSize = `${size}px`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;
    el.style.setProperty("--sway", sway);
    el.style.setProperty("--spin", spin);
    el.style.color = i % 2 === 0 ? "#9370DB" : "#7E57C2";

    container.appendChild(el);
  }
}

/**
 * Reveals sections smoothly as they enter the viewport.
 */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Handles the clickable envelope and opens the Taglish love note modal.
 */
function initLoveEnvelope() {
  const envelope = document.getElementById("loveEnvelope");
  const envelopeTrigger = document.getElementById("envelopeTrigger");
  const openLetterBtn = document.getElementById("openLetterBtn");
  const modalEl = document.getElementById("loveNoteModal");

  if (!envelope || !modalEl || typeof bootstrap === "undefined") return;

  const loveModal = new bootstrap.Modal(modalEl);

  const openEnvelopeAndModal = (originEl) => {
    envelope.classList.add("is-open");

    if (originEl) {
      const rect = originEl.getBoundingClientRect();
      spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
    }

    window.setTimeout(() => {
      loveModal.show();
    }, 320);
  };

  if (envelopeTrigger) {
    envelopeTrigger.addEventListener("click", () => openEnvelopeAndModal(envelopeTrigger));
  }

  if (openLetterBtn) {
    openLetterBtn.addEventListener("click", () => openEnvelopeAndModal(openLetterBtn));
  }

  modalEl.addEventListener("hidden.bs.modal", () => {
    envelope.classList.remove("is-open");
  });
}

/**
 * Collapses the mobile navbar when a section link is clicked.
 */
function initMobileNavCollapse() {
  const navCollapse = document.getElementById("mainNav");
  if (!navCollapse || typeof bootstrap === "undefined") return;

  const navLinks = navCollapse.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    });
  });
}

/**
 * Adds interactive heart bursts inside modals and hero hug button.
 */
function initKiligBurst() {
  const confettiBtn = document.getElementById("confettiHeartsBtn");
  const hugBtn = document.getElementById("openHugModalBtn");

  if (confettiBtn) {
    confettiBtn.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnHeartBurst(rect.left + rect.width / 2, rect.top, 16);
    });
  }

  if (hugBtn) {
    hugBtn.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnHeartBurst(rect.left + rect.width / 2, rect.top, 10);
    });
  }
}

/**
 * Spawns floating lavender hearts from a given viewport coordinate.
 */
function spawnHeartBurst(x, y, count = 12) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const symbols = ["💜", "🤍", "✨", "🐾"];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = symbols[i % symbols.length];

    const angle = (Math.random() * Math.PI * 2);
    const distance = Math.random() * 90 + 45;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 50;
    const rot = Math.random() * 50 - 25;

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.fontSize = `${Math.floor(Math.random() * 10) + 16}px`;
    heart.style.setProperty("--tx", `${tx.toFixed(1)}px`);
    heart.style.setProperty("--ty", `${ty.toFixed(1)}px`);
    heart.style.setProperty("--rot", `${rot.toFixed(1)}deg`);

    document.body.appendChild(heart);

    window.setTimeout(() => {
      heart.remove();
    }, 1500);
  }
}
