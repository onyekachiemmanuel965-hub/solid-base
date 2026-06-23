const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");
const header = document.querySelector(".site-header");
const loader = document.querySelector(".page-loader");
const counterElements = document.querySelectorAll(".stat-value");
const contactForm = document.querySelector("#contactForm");
const robotCheck = document.querySelector("#robotCheck");
const formStatus = document.querySelector(".form-status");




const closeMenu = () => {
  if (!menuButton || !menu) return;

  menu.classList.remove("is-open");
  menuButton.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
};

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");

    menuButton.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", isOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

const setFormStatus = (message, type = "") => {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`.trim();
};

if (contactForm && robotCheck) {
  contactForm.addEventListener("submit", (event) => {
    if (!robotCheck.checked) {
      event.preventDefault();
      setFormStatus("Please verify that you are not a robot before sending.", "error");
      robotCheck.focus();
      return;
    }

    setFormStatus("Sending your message...", "");
  });
}

const tileImages = Array.from(document.querySelectorAll(".tile-grid .tile-card img"));
const lightbox = document.querySelector(".image-lightbox");
const lightboxImage = lightbox?.querySelector(".lightbox-image");
const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
const closeButton = lightbox?.querySelector(".lightbox-close");
const prevButton = lightbox?.querySelector(".lightbox-nav.prev");
const nextButton = lightbox?.querySelector(".lightbox-nav.next");
let activeIndex = 0;

const updateLightbox = (index) => {
  const image = tileImages[index];
  if (!image || !lightboxImage || !lightboxCaption) return;

  lightboxImage.src = image.dataset.fullSrc || image.src;
  lightboxImage.alt = image.alt || "Tile preview";
  lightboxCaption.textContent = image.alt || `Tile ${index + 1}`;
  activeIndex = index;
};

const openLightbox = (index) => {
  if (!lightbox) return;
  updateLightbox(index);
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

const showPrevious = () => {
  const nextIndex = (activeIndex - 1 + tileImages.length) % tileImages.length;
  updateLightbox(nextIndex);
};

const showNext = () => {
  const nextIndex = (activeIndex + 1) % tileImages.length;
  updateLightbox(nextIndex);
};

const tileNavButtons = document.querySelectorAll(".tile-nav");

if (tileImages.length && lightbox) {
  tileImages.forEach((image, index) => {
    image.addEventListener("click", () => openLightbox(index));
  });

  tileNavButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const wrapper = button.closest(".tile-image-wrapper");
      if (!wrapper) return;

      const img = wrapper.querySelector("img");
      const currentIndex = tileImages.indexOf(img);
      if (currentIndex === -1) return;

      if (button.classList.contains("prev")) {
        const prevIndex = (currentIndex - 1 + tileImages.length) % tileImages.length;
        openLightbox(prevIndex);
      } else if (button.classList.contains("next")) {
        const nextIndex = (currentIndex + 1) % tileImages.length;
        openLightbox(nextIndex);
      }
    });
  });

  closeButton?.addEventListener("click", closeLightbox);
  prevButton?.addEventListener("click", showPrevious);
  nextButton?.addEventListener("click", showNext);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.matches("[data-close]")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    if (entry.target.matches(".stat-value")) {
      const target = Number(entry.target.dataset.target || "0");
      const duration = 1600;
      const start = performance.now();
      const initial = 0;
      const step = (timestamp) => {
        const progress = Math.min((timestamp - start) / duration, 1);
        entry.target.textContent = Math.floor(progress * target + initial);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          entry.target.textContent = target;
        }
      };
      requestAnimationFrame(step);
    }
    revealObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.2,
  rootMargin: "0px 0px -80px 0px"
});

const initScrollAnimations = () => {
  document.querySelectorAll(
    ".hero, .hero-showcase, .section-intro, .tile-card, .feature-strip div, .about, .contact, .site-footer, .stat-card"
  ).forEach((item, index) => {
    if (item.classList.contains("tile-card")) {
      item.classList.add(index % 2 ? "animate-right" : "animate-bottom", "scroll-animate");
    } else if (item.classList.contains("section-intro")) {
      item.classList.add(index % 2 ? "animate-left" : "animate-right", "scroll-animate");
    } else {
      item.classList.add("scroll-animate", "animate-bottom");
    }
    revealObserver.observe(item);
  });

  counterElements.forEach((counter) => {
    revealObserver.observe(counter);
  });
};

const handleHeaderScroll = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 38);
};

window.addEventListener("load", () => {
  if (loader) {
    loader.classList.add("hidden");
    setTimeout(() => loader.remove(), 600);
  }
  initScrollAnimations();
  handleHeaderScroll();
});

window.addEventListener("scroll", handleHeaderScroll);
