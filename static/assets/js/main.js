/**
 * Everest Car Accessories — "Drive in Style"
 * Complete Homepage Interactions: Navbar active state, Hero carousel,
 * Gallery Lightbox, Contact Form (accessories catalog now lives in catalog.js + Django)
 */
(function () {
  "use strict";

  // 1. Mobile Navbar Auto-Close & Active State
  const navCollapse = document.getElementById("navbarMenu");
  const navLinks = document.querySelectorAll(".nav-icon-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // 2. Hero Carousel Dots (Cycles Hero Showcase Image / Highlight)
  const heroDots = document.querySelectorAll(".hero-dot");
  const heroImg = document.getElementById("heroCarImg");
  // Works with Django static: take the folder prefix from the hero image's own src
  const assetBase = heroImg ? heroImg.getAttribute("src").replace(/images\/hero-car\.jpg.*$/, "") : "assets/";
  const heroSlides = [
    { src: assetBase + "images/hero-car.jpg", alt: "Black sports car with red studio lighting" },
    { src: assetBase + "images/gallery/after-detailing.jpg", alt: "Glossy black luxury coupe front profile" },
    { src: assetBase + "images/about-shop.jpg", alt: "Everest Car Accessories showroom bay" }
  ];

  heroDots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      heroDots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      if (heroImg && heroSlides[idx]) {
        heroImg.src = heroSlides[idx].src;
        heroImg.alt = heroSlides[idx].alt;
      }
    });
  });

  // 3. Accessories catalog is rendered by catalog.js (data comes from Django).
  // Nav / service links with data-jump-filter just click the matching category button.
  document.querySelectorAll("[data-jump-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.getAttribute("data-jump-filter");
      const btn = Array.from(document.querySelectorAll("[data-acc-filter]"))
        .find((b) => b.getAttribute("data-acc-filter") === cat);
      if (btn) btn.click();
    });
  });

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // 4. Gallery Lightbox Modal
  const galleryModalEl = document.getElementById("galleryModal");
  const galleryModalImg = document.getElementById("galleryModalImg");
  const galleryModalCaption = document.getElementById("galleryModalCaption");

  document.querySelectorAll("[data-gallery-src]").forEach((tile) => {
    tile.addEventListener("click", () => {
      if (!galleryModalEl || !window.bootstrap) return;
      galleryModalImg.src = tile.getAttribute("data-gallery-src");
      galleryModalCaption.textContent = tile.getAttribute("data-gallery-title") || "Everest Work Gallery";
      window.bootstrap.Modal.getOrCreateInstance(galleryModalEl).show();
    });
  });

  // 5. Contact Form Validation & Submission Feedback
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      const name = document.getElementById("contactName").value.trim();
      const phone = document.getElementById("contactPhone").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      contactForm.classList.remove("was-validated");
      contactForm.reset();

      const waBody = encodeURIComponent(
        `Hello Everest Car Accessories,\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
      );

      if (contactFeedback) {
        contactFeedback.innerHTML = `
          <div class="alert alert-dark border-danger text-light d-flex align-items-center justify-content-between flex-wrap gap-2 mt-2 mb-0 small" role="alert">
            <span><i class="bi bi-check-circle-fill text-success me-1"></i> Message validated for <strong>${escapeHtml(name)}</strong>.</span>
            <a href="https://wa.me/?text=${waBody}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-success py-1 px-2">
              <i class="bi bi-whatsapp me-1"></i> Send via WhatsApp
            </a>
          </div>
        `;
      }
    });
  }

  // 6. Footer Copyright Year
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();