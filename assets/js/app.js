(function () {
  const pages = [["index.html", "Home"], ["anatomy.html", "Anatomy"], ["injuries.html", "Injuries"], ["exercises.html", "Exercises"], ["research.html", "Research"], ["about.html", "About"]];
  const current = window.location.pathname.split("/").pop() || "index.html";
  const nav = pages.map(([href, label]) => `<a href="${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.innerHTML = `<a class="skip-link" href="#main-content">Skip to content</a><div class="nav-shell"><a class="brand" href="index.html" aria-label="The Art of Alignment, home"><span class="brand-mark" aria-hidden="true">A</span><span>The Art of Alignment</span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span class="sr-only">Toggle navigation</span><span></span><span></span></button><nav id="primary-nav" class="primary-nav" aria-label="Primary navigation">${nav}</nav></div>`;
    const toggle = header.querySelector(".menu-toggle");
    const primaryNav = header.querySelector(".primary-nav");
    toggle.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") === "true"; toggle.setAttribute("aria-expanded", String(!open)); primaryNav.classList.toggle("is-open", !open); });
  }
  const footer = document.querySelector("[data-site-footer]");
  if (footer) footer.innerHTML = `<div class="footer-grid"><div><p class="eyebrow">The Art of Alignment</p><p class="footer-statement">Where movement meets understanding.</p></div><div><p class="footer-heading">Explore</p><nav aria-label="Footer navigation">${nav}</nav></div><div><p class="footer-heading">Educational use</p><p>This website shares general education, not diagnosis or individualized treatment.</p></div></div><div class="footer-base"><span>© ${new Date().getFullYear()} The Art of Alignment</span><a href="about.html#disclaimer">Medical disclaimer</a></div>`;
  const injuryGrid = document.querySelector("[data-injury-grid]");
  if (injuryGrid && window.SITE_CONTENT) injuryGrid.innerHTML = window.SITE_CONTENT.injuries.map((item) => `<article class="injury-item"><p class="label">${item.area}</p><h2>${item.title}</h2><p>${item.summary}</p><details><summary>Signs & next steps</summary><p><strong>Notice:</strong> ${item.signs}</p><p><strong>Respond:</strong> ${item.response}</p></details></article>`).join("");
  const exerciseList = document.querySelector("[data-exercise-list]");
  if (exerciseList && window.SITE_CONTENT) exerciseList.innerHTML = window.SITE_CONTENT.exercises.map((item) => `<article class="exercise-item"><div class="exercise-number" aria-hidden="true">${item.number}</div><div><p class="label">${item.goal}</p><h2>${item.title}</h2><p>${item.steps}</p></div><div class="exercise-note"><p>${item.dose}</p><p><em>${item.note}</em></p></div></article>`).join("");
  const sourceList = document.querySelector("[data-source-list]");
  if (sourceList && window.SITE_CONTENT) sourceList.innerHTML = window.SITE_CONTENT.sources.map((item) => `<a class="source-item" href="${item.url}" target="_blank" rel="noopener noreferrer"><span class="label">${item.type}</span><strong>${item.title}</strong><span>${item.description}</span><span class="source-link">Visit resource <span aria-hidden="true">↗</span></span></a>`).join("");
})();
