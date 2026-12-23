/* ================================================================
   HARMAN KHAIRA — PERSONAL PORTFOLIO INTERACTIONS
   Lightweight vanilla JavaScript (no frameworks, zero dependencies).
   ================================================================ */
(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const hud = document.getElementById("hud");
  const hudProgress = document.getElementById("hudProgress");
  const scrollPct = document.getElementById("scrollPct");
  const scrollBar = document.getElementById("scrollBar");
  const contactSection = document.getElementById("contact");
  const navLinks = Array.from(document.querySelectorAll(".hud-nav a[data-nav]"));
  const navSections = navLinks
    .map((a) => document.getElementById(a.getAttribute("data-nav")))
    .filter(Boolean);

  /* ----------------------------------------------------------------
     1. Scroll Progress Rail, Active Nav Pill & Red Header Inversion
     ---------------------------------------------------------------- */
  let ticking = false;

  function updateOnScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    const pct = Math.round(ratio * 100);

    if (scrollPct) {
      scrollPct.textContent = String(pct).padStart(2, "0") + " %";
    }
    if (scrollBar) {
      scrollBar.style.transform = "scaleY(" + ratio.toFixed(4) + ")";
    }

    // Invert HUD when overlapping the full-bleed red Contact section
    if (contactSection && hud) {
      const rect = contactSection.getBoundingClientRect();
      const onRed = rect.top <= 72;
      hud.classList.toggle("on-red", onRed);
      if (hudProgress) {
        hudProgress.classList.toggle("hidden-on-red", onRed);
      }
    }

    // Highlight active section in floating pill nav
    let activeId = "";
    const probeY = scrollTop + window.innerHeight * 0.32;
    for (let i = 0; i < navSections.length; i++) {
      const sec = navSections[i];
      if (sec.offsetTop <= probeY) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-nav") === activeId);
    });

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();

  /* ----------------------------------------------------------------
     2. Subtle Scroll Reveal Animations (IntersectionObserver)
     ---------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ----------------------------------------------------------------
     3. Subtle 3D Tilt on About Stat Cards (desktop pointers only)
     ---------------------------------------------------------------- */
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (supportsHover && !reducedMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(600px) rotateY(" +
          (x * 8).toFixed(2) +
          "deg) rotateX(" +
          (-y * 8).toFixed(2) +
          "deg) translateY(-2px)";
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ----------------------------------------------------------------
     4. Mobile Drawer Navigation
     ---------------------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuToggle) menuToggle.addEventListener("click", () => setDrawerOpen(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* ----------------------------------------------------------------
     5. Certifications Category Filter
     ---------------------------------------------------------------- */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const certCards = Array.from(document.querySelectorAll(".cert-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      certCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        const show = cat === "all" || cardCat === cat;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ----------------------------------------------------------------
     6. Certificate Preview Lightbox Modal
     ---------------------------------------------------------------- */
  const modal = document.getElementById("certModal");
  const modalBackdrop = document.getElementById("certModalBackdrop");
  const modalClose = document.getElementById("certModalClose");
  const modalDone = document.getElementById("certModalDone");
  const modalTitle = document.getElementById("certModalTitle");
  const modalMeta = document.getElementById("certModalMeta");
  const modalImg = document.getElementById("certModalImg");
  const modalVerify = document.getElementById("certModalVerify");
  let lastTrigger = null;

  function openCertModal(trigger) {
    if (!modal || !modalImg) return;
    lastTrigger = trigger;
    const src = trigger.getAttribute("data-cert-src") || "";
    const title = trigger.getAttribute("data-cert-title") || "Certificate";
    const issuer = trigger.getAttribute("data-cert-issuer") || "";
    const date = trigger.getAttribute("data-cert-date") || "";
    const verify = trigger.getAttribute("data-cert-verify") || "";

    modalTitle.textContent = title;
    modalMeta.textContent = [issuer, date].filter(Boolean).join(" · ");
    modalImg.src = src;
    modalImg.alt = title + " certificate";

    if (verify) {
      modalVerify.href = verify;
      modalVerify.hidden = false;
    } else {
      modalVerify.hidden = true;
      modalVerify.removeAttribute("href");
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeCertModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalImg) modalImg.src = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll("[data-cert-src]").forEach((btn) => {
    btn.addEventListener("click", () => openCertModal(btn));
  });

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeCertModal);
  if (modalClose) modalClose.addEventListener("click", closeCertModal);
  if (modalDone) modalDone.addEventListener("click", closeCertModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("open")) {
        closeCertModal();
      } else if (mobileDrawer && mobileDrawer.classList.contains("open")) {
        setDrawerOpen(false);
      }
    }
  });

  /* ----------------------------------------------------------------
     7. Back to Top
     ---------------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }
})();
