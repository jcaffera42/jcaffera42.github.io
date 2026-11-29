(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  const links = (window.PORTFOLIO_CONFIG || {});
  const social = document.getElementById("social-links");
  if (social) {
    [["github", "GitHub"], ["linkedin", "LinkedIn"], ["itch", "Itch.io"]].forEach(([key, label]) => {
      const url = links[key];
      if (typeof url === "string" && /^https:\/\/\S+/i.test(url)) {
        const a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = label + " ↗";
        social.appendChild(a);
      }
    });
  }

  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const image = lightbox.querySelector(".lightbox-image");
    const caption = lightbox.querySelector(".lightbox-caption");
    const close = lightbox.querySelector(".lightbox-close");
    const prev = lightbox.querySelector(".lightbox-prev");
    const next = lightbox.querySelector(".lightbox-next");
    const galleries = {};
    document.querySelectorAll(".media-thumb[data-gallery]").forEach(btn => {
      const name = btn.dataset.gallery;
      const index = Number(btn.dataset.index || 0);
      const img = btn.querySelector("img");
      galleries[name] = galleries[name] || [];
      galleries[name][index] = { src: img?.getAttribute("src") || "", alt: img?.getAttribute("alt") || "" };
    });
    let active = null;
    let lastFocus = null;
    const render = () => {
      if (!active) return;
      const items = galleries[active.name] || [];
      const item = items[active.index];
      if (!item) return;
      image.src = item.src;
      image.alt = item.alt;
      caption.textContent = item.alt + " (" + (active.index + 1) + "/" + items.length + ")";
      const many = items.length > 1;
      prev.hidden = !many; next.hidden = !many;
    };
    const open = (name, index) => {
      const items = galleries[name] || [];
      if (!items[index]) return;
      lastFocus = document.activeElement;
      active = { name, index };
      render();
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      close.focus();
    };
    const hide = () => {
      lightbox.hidden = true;
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      image.src = "";
      if (lastFocus?.focus) lastFocus.focus();
      active = null;
    };
    const step = dir => {
      if (!active) return;
      const items = galleries[active.name] || [];
      active.index = (active.index + dir + items.length) % items.length;
      render();
    };
    document.querySelectorAll(".media-thumb[data-gallery]").forEach(btn => {
      btn.addEventListener("click", () => open(btn.dataset.gallery, Number(btn.dataset.index || 0)));
    });
    close.addEventListener("click", hide);
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    lightbox.addEventListener("click", e => { if (!e.target.closest(".lightbox-figure") && !e.target.closest(".lightbox-nav") && !e.target.closest(".lightbox-close")) hide(); });
    document.addEventListener("keydown", e => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") hide();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }
})();
