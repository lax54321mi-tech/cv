document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initMobileNav();
  initScrollEffects();
  initActiveSectionNav();
  initRevealAnimations();
  initSkillFilters();
  initAbstractToggles();
  initCertificateModal();
  initContactSection();
});

function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  if (!navToggle || !primaryNav) return;

  const closeMenu = () => {
    primaryNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("open")) {
      closeMenu();
      navToggle.focus();
    }
  });
}

function initScrollEffects() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  const updateOnScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 12);
    }
    if (backToTopBtn) {
      backToTopBtn.hidden = scrollTop < 380;
    }
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function initActiveSectionNav() {
  const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if (!navLinks.length || !sections.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", matches);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActiveLink(visible[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0.1, 0.35, 0.6],
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initRevealAnimations() {
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const progressBars = Array.from(document.querySelectorAll(".progress-fill"));

  const animateBar = (bar) => {
    const value = bar.getAttribute("data-progress") || "0";
    bar.style.width = `${value}%`;
  };

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    progressBars.forEach(animateBar);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".progress-fill").forEach(animateBar);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((el) => observer.observe(el));
}

function initSkillFilters() {
  const filterBtns = Array.from(document.querySelectorAll("[data-skill-filter]"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));
  if (!filterBtns.length || !skillCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-skill-filter");

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

function initAbstractToggles() {
  const toggleBtns = Array.from(document.querySelectorAll(".toggle-abstract-btn"));
  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const box = targetId ? document.getElementById(targetId) : null;
      if (!box) return;

      const isHidden = box.hidden;
      box.hidden = !isHidden;
      btn.setAttribute("aria-expanded", String(isHidden));
      btn.textContent = isHidden ? "Hide Abstract" : "Read Abstract";
    });
  });
}

function initCertificateModal() {
  const modal = document.getElementById("cert-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const titleEl = document.getElementById("modal-cert-title");
  const issuerEl = document.getElementById("modal-cert-issuer");
  const dateEl = document.getElementById("modal-cert-date");
  const idEl = document.getElementById("modal-cert-id");
  const descEl = document.getElementById("modal-cert-desc");
  const viewBtns = Array.from(document.querySelectorAll(".view-cert-btn"));

  if (!modal || !closeBtn || !viewBtns.length) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTrigger = btn;
      titleEl.textContent = btn.getAttribute("data-cert-title") || "";
      issuerEl.textContent = btn.getAttribute("data-cert-issuer") || "";
      dateEl.textContent = btn.getAttribute("data-cert-date") || "";
      idEl.textContent = btn.getAttribute("data-cert-id") || "";
      descEl.textContent = btn.getAttribute("data-cert-desc") || "";
      modal.hidden = false;
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initContactSection() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailLink = document.getElementById("contact-email");
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (copyBtn && emailLink) {
    copyBtn.addEventListener("click", async () => {
      const email = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch {
        copyBtn.textContent = "Select & Copy";
      }
    });
  }

  if (form && statusEl) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      statusEl.className = "form-status";

      if (!name || !email || !subject || !message) {
        statusEl.classList.add("error");
        statusEl.textContent = "Please fill in all fields before submitting.";
        return;
      }

      if (!emailValid) {
        statusEl.classList.add("error");
        statusEl.textContent = "Please enter a valid email address.";
        return;
      }

      statusEl.classList.add("success");
      statusEl.textContent = `Thank you, ${name}! Your message regarding "${subject}" is ready (static demo form).`;
      form.reset();
    });
  }
}
