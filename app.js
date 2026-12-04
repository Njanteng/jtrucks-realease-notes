/* =====================================================================
   LOGIQUE D'AFFICHAGE — s'appuie sur `releases` et `MODULE_STYLES`
   définis dans data.js (chargé avant ce fichier dans index.html).
   Vous n'avez normalement pas besoin de modifier ce fichier pour
   publier une nouvelle note de version : voir data.js.
   ===================================================================== */

const svgCheck = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const svgChevron = `<svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
const svgCode = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;

// Les deux types de fonctionnalités, dans l'ordre d'affichage.
// `key` est le nom de la liste dans data.js.
const FEATURE_TYPES = [
  { key:"fonctionnelles", type:"fonctionnel", label:"Fonctionnel", icon: svgCheck },
  { key:"techniques",     type:"technique",   label:"Technique",   icon: svgCode  }
];

function formatDate(iso){
  if(!iso) return "Date non renseignée";
  const [y,m,d] = iso.split("-");
  const mois = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
  return `${parseInt(d,10)} ${mois[parseInt(m,10)-1]} ${y}`;
}

function pluralFeatures(n){
  return `${n} fonctionnalité${n>1?"s":""}`;
}

// Groupes non vides d'un module. Un ancien `features` (format d'avant
// la séparation) est traité comme une liste de fonctionnalités fonctionnelles.
function featureGroups(mod){
  return FEATURE_TYPES
    .map(t=>{
      const items = [...(mod[t.key]||[])];
      if(t.key === "fonctionnelles" && mod.features) items.push(...mod.features);
      return { ...t, items };
    })
    .filter(g=>g.items.length > 0);
}

function countFeatures(r, type){
  return (r.modules||[]).reduce((sum,m)=>
    sum + featureGroups(m)
      .filter(g=>!type || g.type === type)
      .reduce((s,g)=>s+g.items.length,0), 0);
}

function totalFeatures(r){
  return countFeatures(r);
}

function allModuleNames(){
  const set = new Set();
  releases.forEach(r=>(r.modules||[]).forEach(m=>set.add(m.name)));
  return [...set];
}

function renderStats(){
  const latest = releases[releases.length-1];
  const totalFeats = releases.reduce((s,r)=>s+totalFeatures(r),0);
  const byType = Object.fromEntries(FEATURE_TYPES.map(t=>
    [t.type, releases.reduce((s,r)=>s+countFeatures(r, t.type),0)]
  ));
  const stats = [
    { label:"Version actuelle", value: "v"+latest.version },
    { label:"Dernière mise à jour", value: latest.date ? formatDate(latest.date) : "—" },
    { label:"Versions publiées", value: releases.length },
    { label:"Fonctionnalités documentées", value: totalFeats,
      sub: `${byType.fonctionnel} fonctionnelle${byType.fonctionnel>1?"s":""} · ${byType.technique} technique${byType.technique>1?"s":""}` }
  ];
  document.getElementById("statsRow").innerHTML = stats.map(s=>`
    <div class="stat-card">
      <div class="label">${s.label}</div>
      <div class="value">${s.value}</div>
      ${s.sub ? `<div class="sub">${s.sub}</div>` : ``}
    </div>`).join("");
  document.getElementById("currentVersionPill").textContent = "v"+latest.version;
  return byType;
}

function renderTypeFilter(byType){
  const wrap = document.getElementById("typeFilter");
  const total = Object.values(byType).reduce((a,b)=>a+b,0);
  const options = [{ type:"tout", label:"Tout", count: total },
                   ...FEATURE_TYPES.map(t=>({ type:t.type, label:t.label, count: byType[t.type] }))];
  wrap.innerHTML = options.map((o,i)=>`
    <button class="segmented__btn${i===0?" active":""}" data-type="${o.type}" aria-pressed="${i===0}">
      ${o.label}<span class="segmented__count">${o.count}</span>
    </button>`).join("");
  wrap.querySelectorAll(".segmented__btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      wrap.querySelectorAll(".segmented__btn").forEach(b=>{
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on);
      });
      applyFilters();
    });
  });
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
  const groups = featureGroups(mod);
  const total = groups.reduce((s,g)=>s+g.items.length,0);
  return `
    <div class="module-block" data-module="${mod.name}">
      <div class="module-block__head">
        <span class="module-chip" style="background:${style.bg}; color:${style.fg}">${style.code}</span>
        <span class="module-block__name">${mod.name}</span>
        <span class="module-block__count">${pluralFeatures(total)}</span>
      </div>
      ${groups.map(g=>`
      <div class="feature-group feature-group--${g.type}" data-type="${g.type}">
        <div class="feature-group__head">
          <span class="type-tag type-tag--${g.type}">${g.label}</span>
          <span class="feature-group__count">${g.items.length}</span>
        </div>
        <ul class="feature-list">
          ${g.items.map(f=>`<li>${g.icon}<span>${f}</span></li>`).join("")}
        </ul>
      </div>`).join("")}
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
  const activeTypeBtn = document.querySelector("#typeFilter .segmented__btn.active");
  const activeType = activeTypeBtn ? activeTypeBtn.dataset.type : "tout";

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
      block.querySelectorAll(".feature-group").forEach(group=>{
        const allowedByType = activeType === "tout" || group.dataset.type === activeType;
        let groupVisibleCount = 0;
        group.querySelectorAll(".feature-list li").forEach(li=>{
          const matchesQuery = !query || moduleNameMatches || releaseMetaMatches
            || li.textContent.toLowerCase().includes(query);
          const featureVisible = allowedByType && matchesQuery;
          li.classList.toggle("hidden", !featureVisible);
          if(featureVisible) groupVisibleCount++;
        });
        group.classList.toggle("hidden", groupVisibleCount === 0);
        const groupCountEl = group.querySelector(".feature-group__count");
        if(groupCountEl) groupCountEl.textContent = groupVisibleCount;
        visibleFeatureCount += groupVisibleCount;
      });

      const moduleVisible = allowedByChips && visibleFeatureCount > 0;
      block.classList.toggle("hidden", !moduleVisible);

      const countEl = block.querySelector(".module-block__count");
      if(countEl){
        countEl.textContent = pluralFeatures(visibleFeatureCount);
      }

      if(moduleVisible) anyModuleVisible = true;
    });

    // Une version sans détail documenté n'a ni module ni type :
    // elle disparaît dès qu'un filtre de module ou de type est actif.
    const hasModules = moduleBlocks.length > 0;
    const releaseVisible = hasModules
      ? anyModuleVisible
      : (activeModules.length === 0 && activeType === "tout" && releaseMetaMatches);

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

renderTypeFilter(renderStats());
renderChips();
renderTimeline();
window.addEventListener("resize", ()=>document.querySelectorAll(".release.expanded").forEach(syncBodyHeight));
