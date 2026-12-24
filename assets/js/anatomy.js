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

    // Coordinates below refer only to structures explicitly labeled in the downloaded
    // atlas plates. The old schematic coordinates in anatomy-data.js are not used.
    const atlasAnchors = {
      arches: {talus:[26,25],calcaneus:[16,57],metatarsals:[62,64],phalanges:[84,78]},
      muscles: {"tibialis-anterior":[25,29],gastrocnemius:[59,22],soleus:[59,48],"tibialis-posterior":[94,46],fibularis:[27,40]},
      tendons: {achilles:[53,81]},
      medialLigaments: {deltoid:[58,54]},
      lateralLigaments: {atfl:[39,53],cfl:[32,62],ptfl:[24,52]}
    };

    function referencePlate(view, layer) {
      let id = layer === "bones" ? (view === "medial" ? "arches" : "bones") : layer;
      if (layer === "muscles" && activeId === "intrinsics") id = "intrinsics";
      if (layer === "tendons" && ["fhl","tibialis-anterior-tendon"].includes(activeId)) id = "muscles";
      if (layer === "ligaments") id = activeId === "plantar-fascia" ? "fascia" : (view === "medial" || activeId === "deltoid" ? "medialLigaments" : "lateralLigaments");
      const media = window.SiteMedia;
      const item = media.images[id];
      const point = atlasAnchors[id]?.[activeId];
      const marker = point ? `<button type="button" class="anatomy-marker is-active" style="--x:${point[0]}%;--y:${point[1]}%" data-structure="${activeId}" aria-label="Selected: ${data.structures.find(s=>s.id===activeId).name}" aria-pressed="true"><span>●</span></button>` : "";
      return `<p class="atlas-view-note">Structure list: ${viewLabels[view].toLowerCase()} orientation. The reference plate retains its own labeled views.</p><figure class="licensed-figure medical-figure"><div class="atlas-image-wrap"><a class="image-enlarge" href="public/images/${item.file}" data-enlarge aria-label="Enlarge reference plate"><img src="public/images/${item.file}" alt="${item.alt}" decoding="async"></a>${marker}</div><figcaption>${item.caption} <span class="enlarge-hint">Select image to enlarge.</span><span class="image-attribution" data-credit-file="public/images/${item.file}"><a href="#image-credits">Image credit</a></span></figcaption></figure>`;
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
      canvas.innerHTML = referencePlate(activeView, activeLayer);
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
  const modulePlates = { skeletal:["bones"], muscles:["muscles","intrinsics","tendons"], support:["medialLigaments","lateralLigaments","fascia"], arches:["arches"], biomechanics:["flexion","inversion"] };
  if (modules) modules.innerHTML = data.modules.map((module,index) => `<article class="learning-module" id="${module.id}"><header><div><p class="label">${module.kicker}</p><h2>${module.title}</h2></div><p>${module.intro}</p></header><div class="module-items">${(modulePlates[module.id] || []).map(id=>window.SiteMedia.figure(id)).join("")}${module.items.map(([term,description],itemIndex) => `<details${index === 0 && itemIndex === 0 ? " open" : ""}><summary><span>${term}</span><span aria-hidden="true">+</span></summary><p>${description}</p></details>`).join("")}</div></article>`).join("");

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
