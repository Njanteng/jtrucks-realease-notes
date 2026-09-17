/* =====================================================================
   LOGIQUE D'AFFICHAGE — s'appuie sur `releases` et `MODULE_STYLES`
   définis dans data.js (chargé avant ce fichier dans index.html).
   Vous n'avez normalement pas besoin de modifier ce fichier pour
   publier une nouvelle note de version : voir data.js.
   ===================================================================== */

const svgCheck = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const svgChevron = `<svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

function formatDate(iso){
  if(!iso) return "Date non renseignée";
  const [y,m,d] = iso.split("-");
  const mois = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
  return `${parseInt(d,10)} ${mois[parseInt(m,10)-1]} ${y}`;
}

function totalFeatures(r){
  return (r.modules||[]).reduce((sum,m)=>sum+m.features.length,0);
}

function allModuleNames(){
  const set = new Set();
  releases.forEach(r=>(r.modules||[]).forEach(m=>set.add(m.name)));
  return [...set];
}

function renderStats(){
  const latest = releases[releases.length-1];
  const totalFeats = releases.reduce((s,r)=>s+totalFeatures(r),0);
  const stats = [
    { label:"Version actuelle", value: "v"+latest.version },
    { label:"Dernière mise à jour", value: latest.date ? formatDate(latest.date) : "—" },
    { label:"Versions publiées", value: releases.length },
    { label:"Fonctionnalités documentées", value: totalFeats }
  ];
  document.getElementById("statsRow").innerHTML = stats.map(s=>`
    <div class="stat-card">
      <div class="label">${s.label}</div>
      <div class="value">${s.value}</div>
    </div>`).join("");
  document.getElementById("currentVersionPill").textContent = "v"+latest.version;
}

function renderChips(){
  const chips = allModuleNames();
  const wrap = document.getElementById("moduleChips");
  wrap.innerHTML = chips.map(name=>`<button class="chip" data-module="${name}">${name}</button>`).join("");
  wrap.querySelectorAll(".chip").forEach(chip=>{
    chip.addEventListener("click", ()=>{
      chip.classList.toggle("active");
      applyFilters();
    });
  });
}

function moduleBlockHTML(mod){
  const style = MODULE_STYLES[mod.name] || { code:"??", bg:"#F1F5F9", fg:"#334155" };
  return `
    <div class="module-block" data-module="${mod.name}">
      <div class="module-block__head">
        <span class="module-chip" style="background:${style.bg}; color:${style.fg}">${style.code}</span>
        <span class="module-block__name">${mod.name}</span>
        <span class="module-block__count">${mod.features.length} fonctionnalité${mod.features.length>1?"s":""}</span>
      </div>
      <ul class="feature-list">
        ${mod.features.map(f=>`<li>${svgCheck}<span>${f}</span></li>`).join("")}
      </ul>
    </div>`;
}

function releaseCardHTML(r, isLatest){
  const badgeClass = r.criticality === "Majeure" ? "badge--major" : "badge--minor";
  const modulesHTML = (r.modules && r.modules.length)
    ? r.modules.map(moduleBlockHTML).join("")
    : `<div class="empty-note">Détail des fonctionnalités non documenté pour cette version.</div>`;

  return `
  <article class="release${isLatest ? " expanded" : ""}" data-latest="${isLatest}" data-version="${r.version}">
    <div class="release__dot"></div>
    <div class="card">
      <div class="card__head" role="button" tabindex="0" aria-expanded="${isLatest}">
        <div>
          <div class="card__title-row">
            <span class="card__version">v${r.version}</span>
            <span class="badge ${badgeClass}">${r.criticality}</span>
            ${isLatest ? `<span class="badge badge--latest">Dernière version</span>` : ``}
          </div>
          <p class="card__desc">${r.description}</p>
          <div class="card__meta">
            <span class="meta-item">Date : <strong>${formatDate(r.date)}</strong></span>
          </div>
        </div>
        ${svgChevron}
      </div>
      <div class="card__body">
        <div class="card__body-inner">
          ${modulesHTML}
        </div>
      </div>
    </div>
  </article>`;
}

function renderTimeline(){
  const ordered = [...releases].reverse(); // plus récent en premier
  const html = ordered.map((r,i)=>releaseCardHTML(r, i===0)).join("");
  document.getElementById("timeline").innerHTML = html;

  document.querySelectorAll(".card__head").forEach(head=>{
    const toggle = ()=>{
      const release = head.closest(".release");
      const expanded = release.classList.toggle("expanded");
      head.setAttribute("aria-expanded", expanded);
      syncBodyHeight(release);
    };
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", (e)=>{
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); toggle(); }
    });
  });

  document.querySelectorAll(".release").forEach(syncBodyHeight);
}

function syncBodyHeight(release){
  const body = release.querySelector(".card__body");
  if(release.classList.contains("expanded")){
    body.style.maxHeight = body.scrollHeight + "px";
  } else {
    body.style.maxHeight = "0px";
  }
}

function applyFilters(){
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const activeModules = [...document.querySelectorAll(".chip.active")].map(c=>c.dataset.module);

  document.querySelectorAll(".release").forEach(release=>{
    const version = release.dataset.version;
    const r = releases.find(x=>x.version === version);

    // Un texte tapé qui correspond à la version, l'auteur ou la description
    // de la release révèle toutes les fonctionnalités des modules concernés
    // (plutôt que de les masquer une à une).
    const releaseMetaText = [r.version, r.description].filter(Boolean).join(" ").toLowerCase();
    const releaseMetaMatches = !query || releaseMetaText.includes(query);

    const moduleBlocks = release.querySelectorAll(".module-block");
    let anyModuleVisible = false;

    moduleBlocks.forEach(block=>{
      const modName = block.dataset.module;
      const allowedByChips = activeModules.length === 0 || activeModules.includes(modName);
      const moduleNameMatches = query && modName.toLowerCase().includes(query);

      let visibleFeatureCount = 0;
      block.querySelectorAll(".feature-list li").forEach(li=>{
        const featureVisible = !query || moduleNameMatches || releaseMetaMatches
          ? true
          : li.textContent.toLowerCase().includes(query);
        li.classList.toggle("hidden", !featureVisible);
        if(featureVisible) visibleFeatureCount++;
      });

      const moduleVisible = allowedByChips && visibleFeatureCount > 0;
      block.classList.toggle("hidden", !moduleVisible);

      const countEl = block.querySelector(".module-block__count");
      if(countEl){
        countEl.textContent = `${visibleFeatureCount} fonctionnalité${visibleFeatureCount>1?"s":""}`;
      }

      if(moduleVisible) anyModuleVisible = true;
    });

    const hasModules = moduleBlocks.length > 0;
    const releaseVisible = hasModules
      ? anyModuleVisible
      : (activeModules.length === 0 && releaseMetaMatches);

    release.classList.toggle("hidden", !releaseVisible);
    if(releaseVisible) syncBodyHeight(release);
  });
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("expandAllBtn").addEventListener("click", ()=>{
  document.querySelectorAll(".release").forEach(r=>{ r.classList.add("expanded"); syncBodyHeight(r); });
});
document.getElementById("collapseAllBtn").addEventListener("click", ()=>{
  document.querySelectorAll(".release").forEach(r=>{ r.classList.remove("expanded"); syncBodyHeight(r); });
});

renderStats();
renderChips();
renderTimeline();
window.addEventListener("resize", ()=>document.querySelectorAll(".release.expanded").forEach(syncBodyHeight));
