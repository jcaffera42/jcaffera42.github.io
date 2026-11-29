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


})();
