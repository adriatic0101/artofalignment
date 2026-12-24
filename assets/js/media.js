(function () {
  "use strict";
  const root = "public/images/";
  const images = {
    bones: { file:"anatomy/foot-bones.jpg", alt:"OpenStax labeled plate of foot bones with superior, medial and lateral views.", caption:"Foot bones: superior, medial and lateral panels. OpenStax’s original labels are preserved." },
    muscles: { file:"anatomy/leg-muscles.jpg", alt:"OpenStax labeled anterior, superficial posterior and deep posterior lower-leg muscles and their tendons.", caption:"Lower-leg muscles and tendons: anterior and posterior panels, including a deep posterior dissection. Original OpenStax labels." },
    intrinsics: { file:"anatomy/intrinsic-muscles.jpg", alt:"OpenStax diagram of intrinsic foot muscles in dorsal and layered plantar views.", caption:"Intrinsic foot muscles in dorsal and plantar views. Each dissection layer is labeled in the original plate." },
    tendons: { file:"anatomy/posterior-tendons.png", alt:"Gray’s Anatomy posterior lower-leg plate labeling the Achilles tendon and the medial and lateral ankle tendons.", caption:"Posterior calf and ankle tendons from Gray’s Anatomy. Historical terminology, including “peroneus,” is retained." },
    medialLigaments: { file:"anatomy/medial-ligaments.png", alt:"Gray’s Anatomy labeled medial ankle and foot ligaments, including the deltoid ligament.", caption:"Medial ankle and foot ligaments, Gray’s Anatomy. The original anatomical labels remain intact." },
    lateralLigaments: { file:"anatomy/lateral-ligaments.png", alt:"Gray’s Anatomy lateral ankle and foot ligaments with original talofibular and calcaneofibular labels.", caption:"Lateral ankle and foot ligaments, Gray’s Anatomy. Original labels and leader lines are preserved." },
    arches: { file:"anatomy/medial-arch.png", alt:"Gray’s Anatomy medial skeleton of the foot showing the longitudinal arch from the calcaneus through the talus and midfoot to the forefoot.", caption:"Medial skeleton of the foot, Gray’s Anatomy: the bony profile of the medial longitudinal arch. This is a medial view, not a transverse-arch diagram." },
    fascia: { file:"anatomy/plantar-fascia-atlas.jpg", alt:"Sobotta’s 1909 atlas plate of the sole, labeling the plantar aponeurosis and surrounding structures.", caption:"Plantar aponeurosis (plantar fascia) and supporting structures, Sobotta’s 1909 atlas. Original English labels." },
    flexion: { file:"anatomy/dorsiflexion-plantarflexion.jpg", alt:"OpenStax illustration comparing dorsiflexion toward the shin and plantar flexion away from the shin, with original labels and motion arrows.", caption:"Dorsiflexion and plantar flexion, OpenStax / Connexions. The original movement arrows and labels are preserved." },
    inversion: { file:"anatomy/eversion-inversion.jpg", alt:"OpenStax labeled comparison of eversion and inversion of the foot.", caption:"Eversion and inversion, OpenStax / Connexions. These are components of coupled pronation and supination." },
    sprain: { file:"injuries/ankle-sprain-illustration.jpg", alt:"Injurymap medical illustration of a sprained ankle, highlighting the lateral ankle region.", caption:"Lateral ankle sprain, illustrated by Injurymap. The highlighted outer ankle corresponds to the region discussed below." },
    achilles: { file:"injuries/achilles-tendonitis.jpg", alt:"Injurymap medical illustration highlighting irritation along the Achilles tendon behind the ankle.", caption:"Achilles tendon irritation, illustrated by Injurymap. The highlighted region corresponds to the posterior tendon." },
    stress: { file:"injuries/metatarsal-stress-fracture.jpg", alt:"Radiograph of an old stress fracture of the second metatarsal bone.", caption:"Radiograph of an old second-metatarsal stress fracture. Early stress injuries may look different or be invisible on an initial radiograph." },
    impingement: { file:"injuries/os-trigonum.jpg", alt:"Lateral ankle radiograph showing an os trigonum behind the talus.", caption:"An os trigonum behind the talus: one possible contributor to posterior ankle impingement. Its presence alone does not establish painful impingement." },
    heel: { file:"injuries/plantar-fascia.jpg", alt:"Injurymap illustration highlighting the plantar fascia near its attachment beneath the heel.", caption:"Plantar fascia irritation near the heel, illustrated by Injurymap. Plantar heel pain can also arise from other tissues." },
    toe: { file:"injuries/big-toe-joint-radiograph.jpg", alt:"Forefoot radiograph showing arthritic change at the first metatarsophalangeal joint, known as hallux rigidus.", caption:"Hallux rigidus affecting the first metatarsophalangeal joint—one possible cause of big-toe joint pain, not a representation of every form of irritation." },
    pointe: { file:"dance/pointe-shoes.jpg", alt:"Close-up of a real ballet dancer’s feet in pale pointe shoes resting on a studio floor.", caption:"Ballet studio detail. Photograph by MART PRODUCTION / Pexels." },
    contemporary: { file:"dance/contemporary-dancer.jpg", alt:"A barefoot contemporary dancer in a low, expressive movement on a studio floor.", caption:"Contemporary dance in the studio. Photograph by Jean-Daniel Francoeur / Pexels." },
    studio: { file:"dance/studio-training.jpg", alt:"Black-and-white photograph of a contemporary dancer practicing a low movement in a bright studio.", caption:"Contemporary studio practice. Editorial photograph by Cathy B. / Pexels; no survey participation is implied." }
  };
  const escape = (value) => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function figure(id, options = {}) {
    const item = images[id];
    if (!item) return "";
    const filename = root + item.file;
    return `<figure class="licensed-figure ${options.photo ? "photo-figure" : "medical-figure"} ${escape(options.className || "")}"><a class="image-enlarge" href="${filename}" data-enlarge aria-label="Enlarge: ${escape(item.alt)}"><img src="${filename}" alt="${escape(item.alt)}" loading="lazy" decoding="async"></a><figcaption>${escape(options.caption || item.caption)} <span class="enlarge-hint">Select image to enlarge.</span><span class="image-attribution" data-credit-file="${filename}"><a href="#image-credits">Image credit</a></span></figcaption></figure>`;
  }
  window.SiteMedia = { images, figure };

  const injuryIds = ["sprain", "achilles", "stress", "impingement", "heel", "toe"];
  const briefs = [
    "Original photograph needed: bare foot in standing tripod contact, then a gentle pressure shift with long toes.",
    "Original photographs needed: supported parallel stance with heels down, then a controlled calf raise. Show both heels and the complete forefoot.",
    "Original photographs needed: single-leg stance and forward, side and back reaches, showing the standing knee, ankle and foot.",
    "Original photographs needed: start and knee-to-wall glide with the heel grounded and the knee tracking over the toes.",
    "Original photographs needed: small rise and controlled lowering, showing the ankle, knee, hip and full floor contact."
  ];

  function decorate() {
    document.querySelectorAll(".injury-item").forEach((article, index) => article.insertAdjacentHTML("afterbegin", figure(injuryIds[index])));
    document.querySelectorAll(".exercise-item").forEach((article, index) => article.insertAdjacentHTML("beforeend", `<div class="exercise-photo-space" role="note"><p class="label">Original photography pending</p><p>${briefs[index]}</p></div>`));
    const page = location.pathname.split("/").pop();
    const hero = document.querySelector(".page-hero");
    const bannerIds = { "anatomy.html":"pointe", "injuries.html":"pointe", "exercises.html":"contemporary", "research.html":"studio", "about.html":"contemporary" };
    if (hero && bannerIds[page]) hero.insertAdjacentHTML("afterend", `<div class="shell editorial-banner">${figure(bannerIds[page], {photo:true})}</div>`);
  }

  let dialog;
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-enlarge]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "image-viewer";
      dialog.setAttribute("aria-label", "Enlarged image");
      dialog.innerHTML = '<form method="dialog"><button class="viewer-close">Close image</button></form><p class="viewer-description"></p><div class="viewer-scroll"><img alt=""></div>';
      document.body.append(dialog);
      dialog.addEventListener("click", e => {if (e.target === dialog) dialog.close();});
    }
    const source = link.querySelector("img");
    const expanded = dialog.querySelector("img");
    expanded.src = link.href;
    expanded.alt = source.alt;
    dialog.querySelector(".viewer-description").textContent = source.alt + " Scroll horizontally to read large plates at full resolution.";
    dialog.showModal();
  });

  function renderCredits(entries) {
    const footer = document.querySelector("[data-site-footer]");
    if (!footer) return;
    const credit = item => `${escape(item.creator)} · <a href="${escape(item.original_source_url)}" target="_blank" rel="noopener noreferrer">Original source</a> · <a href="${escape(item.license_url)}" target="_blank" rel="noopener noreferrer">${escape(item.license)}</a>`;
    const details = document.createElement("details");
    details.id = "image-credits";
    details.className = "site-image-credits";
    details.innerHTML = `<summary>Image credits</summary><p>Photography and medical illustrations are stored locally. Each work retains its own license.</p><dl>${entries.map(item => `<div><dt>${escape(item.filename.split("/").pop())}</dt><dd>${credit(item)}<p>${escape(item.required_attribution)}</p><p>${escape(item.changes)}</p></dd></div>`).join("")}</dl><a href="image-credits.json">Download image-credits.json</a>`;
    footer.append(details);
    const update = () => document.querySelectorAll("[data-credit-file]:not([data-credit-rendered])").forEach(node => {const item = entries.find(item => item.filename === node.dataset.creditFile); if(item){node.dataset.creditRendered = "true";node.innerHTML = credit(item);}});
    update();
    new MutationObserver(update).observe(document.querySelector("main"), { childList:true, subtree:true });
  }
  // Defer decoration until the existing shared content renderer has populated the page.
  document.addEventListener("DOMContentLoaded", () => {
    decorate();
    fetch("image-credits.json").then(response => { if(!response.ok)throw new Error("Image credits unavailable"); return response.json(); }).then(data => renderCredits(data.images)).catch(() => {
      const footer = document.querySelector("[data-site-footer]");
      if (footer) footer.insertAdjacentHTML("beforeend", '<p id="image-credits"><a href="image-credits.json">Image credits and licenses</a></p>');
    });
  });
})();
