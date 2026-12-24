(function () {
  const data = window.ANATOMY_CONTENT;
  if (!data) return;

  const explorer = document.querySelector("[data-anatomy-explorer]");
  if (explorer) {
    let activeView = "anterior";
    let activeLayer = "bones";
    let activeId = "tibia";
    const viewLabels = { anterior:"Anterior", posterior:"Posterior", medial:"Medial", lateral:"Lateral" };
    const layerLabels = { bones:"Bones", muscles:"Muscles", tendons:"Tendons", ligaments:"Ligaments" };
    const views = explorer.querySelector("[data-view-controls]");
    const layers = explorer.querySelector("[data-layer-controls]");
    const canvas = explorer.querySelector("[data-explorer-canvas]");
    const list = explorer.querySelector("[data-structure-list]");
    const detail = explorer.querySelector("[data-structure-detail]");

    views.innerHTML = Object.entries(viewLabels).map(([id,label]) => `<button type="button" data-view="${id}">${label}</button>`).join("");
    layers.innerHTML = Object.entries(layerLabels).map(([id,label]) => `<button type="button" data-layer="${id}">${label}</button>`).join("");

    function schematic(view, layer) {
      const side = view === "medial" || view === "lateral";
      const layerMarks = {
        bones: side ? `<path d="M128 44v210l18 56 105 45 122 6"/><path d="M163 44v205l-16 61 34 39 190 26"/><path d="M184 349l57 11 53 8 77 7"/>` : `<path d="M164 42v220l-28 72 48 25 62 17"/><path d="M230 42v220l28 72-48 25-62 17"/><path d="M148 349l42 56m20-56-20 56m37-49 20 47m-82-47-25 47"/>`,
        muscles: side ? `<path class="soft" d="M105 65c40-35 85-3 76 68l-20 118-28 42-24-70z"/><path class="soft" d="M155 95c29 6 45 37 31 95l-21 72-24-19z"/>` : `<path class="soft" d="M137 58c-32 33-27 134-3 197l28 31 22-44-3-176z"/><path class="soft" d="M257 58c32 33 27 134 3 197l-28 31-22-44 3-176z"/>`,
        tendons: side ? `<path class="tendon" d="M126 175c6 72 3 119-5 153"/><path class="tendon fine" d="M150 204c-4 68 26 100 116 143"/>` : `<path class="tendon" d="M183 185c-8 63-5 107 12 151"/><path class="tendon" d="M215 185c8 63 5 107-12 151"/>`,
        ligaments: side ? `<path class="lig" d="M143 304l38 34m-36-30-10 50m6-49 52 4"/><path class="lig long" d="M152 363c60 26 129 30 194 18"/>` : `<path class="lig" d="M158 319l38 28m44-28-38 28m-47-12 8 44m75-44-8 44"/>`
      };
      const outline = side
        ? `<path class="body" d="M111 31c-2 78 3 168-5 250-3 35-28 69-15 102 13 34 56 33 101 24 60-12 110-12 178-7 48 4 69-23 41-42-32-22-97-25-150-46-45-18-68-33-73-68L177 31z"/>`
        : `<path class="body" d="M128 31c3 111 4 215-7 264-8 38-30 62-26 94 5 42 37 50 70 29l35-23 35 23c33 21 65 13 70-29 4-32-18-56-26-94-11-49-10-153-7-264z"/>`;
      const orientation = side ? `<text x="40" y="450">HEEL</text><text x="349" y="450">TOES</text>` : `<text x="35" y="450">MEDIAL</text><text x="320" y="450">LATERAL</text>`;
      return `<svg viewBox="0 0 440 480" role="img" aria-labelledby="schematic-title schematic-desc"><title id="schematic-title">${viewLabels[view]} ${layerLabels[layer].toLowerCase()} orientation schematic</title><desc id="schematic-desc">A simplified orientation diagram. Select a marker or structure name to read its anatomical description.</desc><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${outline}${layerMarks[layer]}</g><g class="orientation">${orientation}<text x="22" y="28">${viewLabels[view].toUpperCase()} VIEW · SCHEMATIC</text></g></svg>`;
    }

    function visibleStructures() {
      return data.structures.filter((item) => item.layer === activeLayer && item.views.includes(activeView));
    }

    function renderDetail(item) {
      detail.innerHTML = `<p class="label">${layerLabels[item.layer].slice(0,-1) || item.layer}</p><h3>${item.name}${item.short ? ` <span>(${item.short})</span>` : ""}</h3><dl><div><dt>Location</dt><dd>${item.location}</dd></div><div><dt>Primary function</dt><dd>${item.function}</dd></div><div><dt>Role in dance</dt><dd>${item.dance}</dd></div><div><dt>Related movements</dt><dd>${item.movements}</dd></div><div><dt>Associated injuries</dt><dd>${item.injuries}</dd></div></dl>`;
    }

    function render() {
      const visible = visibleStructures();
      if (!visible.some((item) => item.id === activeId)) activeId = visible[0].id;
      views.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.view === activeView)));
      layers.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.layer === activeLayer)));
      canvas.innerHTML = schematic(activeView, activeLayer) + visible.map((item, index) => {
        const point = item.points[activeView];
        return `<button type="button" class="anatomy-marker${item.id === activeId ? " is-active" : ""}" style="--x:${point[0]}%;--y:${point[1]}%" data-structure="${item.id}" aria-label="Select ${item.name}" aria-pressed="${item.id === activeId}"><span>${index + 1}</span></button>`;
      }).join("");
      list.innerHTML = visible.map((item,index) => `<button type="button" data-structure="${item.id}" class="${item.id === activeId ? "is-active" : ""}" aria-pressed="${item.id === activeId}"><span>${index + 1}</span>${item.name}</button>`).join("");
      renderDetail(data.structures.find((item) => item.id === activeId));
    }

    views.addEventListener("click", (event) => { const button = event.target.closest("button[data-view]"); if (!button) return; activeView = button.dataset.view; render(); });
    layers.addEventListener("click", (event) => { const button = event.target.closest("button[data-layer]"); if (!button) return; activeLayer = button.dataset.layer; render(); });
    function selectStructure(event) { const button = event.target.closest("button[data-structure]"); if (!button) return; activeId = button.dataset.structure; render(); }
    canvas.addEventListener("click", selectStructure);
    list.addEventListener("click", selectStructure);
    render();
  }

  const modules = document.querySelector("[data-anatomy-modules]");
  if (modules) modules.innerHTML = data.modules.map((module,index) => `<article class="learning-module" id="${module.id}"><header><div><p class="label">${module.kicker}</p><h2>${module.title}</h2></div><p>${module.intro}</p></header><div class="module-items">${module.items.map(([term,description],itemIndex) => `<details${index === 0 && itemIndex === 0 ? " open" : ""}><summary><span>${term}</span><span aria-hidden="true">+</span></summary><p>${description}</p></details>`).join("")}</div></article>`).join("");

  const application = document.querySelector("[data-dance-application]");
  if (application) {
    let activeApp = data.danceApplications[0].id;
    const tabs = application.querySelector("[data-application-tabs]");
    const panel = application.querySelector("[data-application-panel]");
    tabs.innerHTML = data.danceApplications.map((item) => `<button type="button" role="tab" id="tab-${item.id}" aria-controls="panel-${item.id}" data-application="${item.id}">${item.name}</button>`).join("");
    function renderApplication(focusPanel) {
      const item = data.danceApplications.find((entry) => entry.id === activeApp);
      tabs.querySelectorAll("button").forEach((button) => { const selected = button.dataset.application === activeApp; button.setAttribute("aria-selected", String(selected)); button.tabIndex = selected ? 0 : -1; });
      panel.id = `panel-${item.id}`; panel.setAttribute("aria-labelledby", `tab-${item.id}`); panel.innerHTML = `<div><p class="label">Movement study</p><h3>${item.name}</h3><p class="application-summary">${item.summary}</p></div><ol>${item.phases.map((phase) => `<li>${phase}</li>`).join("")}</ol><div class="structure-tags" aria-label="Key structures">${item.structures.map((structure) => `<span>${structure}</span>`).join("")}</div>`;
      if (focusPanel) panel.focus();
    }
    tabs.addEventListener("click", (event) => { const button = event.target.closest("button[data-application]"); if (!button) return; activeApp = button.dataset.application; renderApplication(false); });
    tabs.addEventListener("keydown", (event) => { if (!['ArrowLeft','ArrowRight'].includes(event.key)) return; const buttons = [...tabs.querySelectorAll("button")]; const current = buttons.findIndex((button) => button.dataset.application === activeApp); const next = event.key === 'ArrowRight' ? (current + 1) % buttons.length : (current - 1 + buttons.length) % buttons.length; activeApp = buttons[next].dataset.application; renderApplication(false); buttons[next].focus(); });
    renderApplication(false);
  }

  const glossary = document.querySelector("[data-glossary]");
  if (glossary) {
    const input = glossary.querySelector("input");
    const results = glossary.querySelector("[data-glossary-results]");
    const count = glossary.querySelector("[data-glossary-count]");
    function renderGlossary() {
      const query = input.value.trim().toLowerCase();
      const matches = data.glossary.filter(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(query));
      count.textContent = `${matches.length} ${matches.length === 1 ? "term" : "terms"}`;
      results.innerHTML = matches.length ? matches.map(([term,definition]) => `<details><summary><span>${term}</span><span aria-hidden="true">+</span></summary><p>${definition}</p></details>`).join("") : `<p class="empty-state">No terms match “${input.value.replace(/[<>]/g, "")}”. Try a movement such as flexion or inversion.</p>`;
    }
    input.addEventListener("input", renderGlossary);
    renderGlossary();
  }
})();
