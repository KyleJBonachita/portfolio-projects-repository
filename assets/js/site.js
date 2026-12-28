(function () {
  const projects = window.PROJECTS || [];
  const more = window.MORE_PROJECTS || [];
  const auto = window.AUTOMATION_PROJECTS || [];
  const categories = window.CATEGORIES || [];
  const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));
  const SITE = "kylejbonachita.github.io/portfolio-projects-repository";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let active = "all";

  const types = new Set(projects.map((p) => p.type.split(" ")[0]));
  $("#stats").innerHTML = [
    [projects.length, "self-initiated tools"],
    [projects.length, "interactive demos"],
    [types.size, "platforms"],
    [projects.filter((p) => (p.links || []).some((l) => l.label === "Source")).length, "with public source"],
  ].map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join("");

  function chips() {
    $("#chips").innerHTML = categories.map((c) => {
      const n = c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length;
      return `<button class="chip" role="tab" aria-selected="${c.id === active}" data-cat="${c.id}">${esc(c.label)}<small>${n}</small></button>`;
    }).join("");
    document.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => { active = b.dataset.cat; chips(); render(); }));
  }

  function card(p, i) {
    const demo = `demos/${p.id}/`;
    const source = (p.links || []).find((l) => l.label === "Source");
    return `<article class="card" id="${p.id}" style="animation-delay:${Math.min(i, 8) * 45}ms">
      <div class="card-head"><span class="tag"><i aria-hidden="true"></i>${esc(catLabel[p.category] || p.area)}</span><span class="badge ${p.badge}">${p.badge}</span></div>
      <a class="mockup" href="${demo}" aria-label="Try the ${esc(p.title)} demo">
        <span class="bar" aria-hidden="true"><i></i><i></i><i></i><span>${SITE}/demos/${p.id}/</span></span>
        <span class="shot"><img src="assets/shots/${p.id}.webp" alt="Screenshot of the ${esc(p.title)} demo" loading="lazy" decoding="async" width="1280" height="800"><span class="over" aria-hidden="true"><span>Try demo ↗</span></span></span>
      </a>
      <h2>${esc(p.title)}</h2>
      <p class="orig">${esc(p.type)}${p.appName && p.appName !== p.title ? ` · originally <b>${esc(p.appName)}</b>` : ""}</p>
      <dl class="story">
        <div class="issue"><dt>The issue</dt><dd>${esc(p.issue)}</dd></div>
        <div class="why"><dt>Why I built it</dt><dd>${esc(p.why)}</dd></div>
        <div class="impact"><dt>What it changed</dt><dd>${esc(p.impact)}</dd></div>
      </dl>
      <ul class="tech" aria-label="${esc(p.title)} technologies">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="links">
        <a class="btn pri" href="${demo}">Try demo</a>
        <button class="btn" type="button" data-details="${p.id}">Details</button>
        ${source ? `<a class="btn" href="${source.href}" target="_blank" rel="noreferrer">Source ↗</a>` : ""}
      </div>
    </article>`;
  }

  function render() {
    const q = $("#search").value.trim().toLowerCase();
    const list = projects.filter((p) => (active === "all" || p.category === active) && (!q || [p.title, p.appName, p.summary, p.issue, p.why, p.impact, p.type, p.users, ...p.stack, ...p.built].join(" ").toLowerCase().includes(q)));
    $("#grid").innerHTML = list.map(card).join("") || `<p class="empty">No projects match “${esc(q)}”. Try another word or clear the filter.</p>`;
    $("#count").textContent = `Showing ${list.length} of ${projects.length} projects${active !== "all" ? ` in ${catLabel[active]}` : ""}${q ? ` matching “${q}”` : ""}.`;
    $("#grid").querySelectorAll("[data-details]").forEach((b) => b.addEventListener("click", () => openDetails(b.dataset.details)));
  }

  function renderMore() {
    [["#more-grid", more], ["#auto-grid", auto]].forEach(([sel, list]) => {
      const grid = $(sel);
      if (!grid) return;
      grid.innerHTML = list.map(card).join("");
      grid.querySelectorAll("[data-details]").forEach((b) => b.addEventListener("click", () => openDetails(b.dataset.details)));
    });
  }

  const dialog = $("#details");
  function openDetails(id) {
    const p = [...projects, ...more, ...auto].find((x) => x.id === id);
    if (!p) return;
    const links = [{ label: "Try demo", href: `demos/${p.id}/`, pri: true }, ...(p.links || []).map((l) => ({ ...l, label: l.label === "Source" ? "Source code ↗" : l.label === "Video" ? "Watch video ↗" : `${l.label} ↗`, ext: true }))];
    dialog.innerHTML = `<div class="d-wrap">
      <button class="d-close" type="button" aria-label="Close details">✕</button>
      <div class="d-head"><span class="tag"><i aria-hidden="true"></i>${esc(catLabel[p.category] || p.area)}</span> <span class="badge ${p.badge}">${p.badge}</span><h2 id="d-title">${esc(p.title)}</h2><p>${esc(p.summary)}</p></div>
      <div class="d-grid">
        <div>
          <a class="d-shot" href="demos/${p.id}/" aria-label="Open the ${esc(p.title)} demo" style="display:block"><img src="assets/shots/${p.id}.webp" alt="Screenshot of the ${esc(p.title)} demo" width="1280" height="800"></a>
          <div class="d-meta">
            <span><b>Type:</b> ${esc(p.type)}${p.appName ? ` · originally “${esc(p.appName)}”` : ""}</span>
            ${p.thesisTitle ? `<span><b>Thesis title:</b> ${esc(p.thesisTitle)}</span>` : ""}
            <span><b>Built for:</b> ${esc(p.users)}</span>
            <span><b>Where:</b> ${esc(p.where || "Built on my own initiative at HCLTech Philippines to support NVIDIA GR00T robotics production")}</span>
            ${p.credit ? `<span><b>Team:</b> ${esc(p.credit)}</span>` : ""}
            ${p.note ? `<span><b>History:</b> ${esc(p.note)}</span>` : ""}
          </div>
          <ul class="tech" aria-label="Technologies">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>
        <div>
          <div class="d-sec"><h3>The issue</h3><p>${esc(p.issue)}</p></div>
          <div class="d-sec"><h3>Why I built it</h3><p>${esc(p.why)}</p></div>
          <div class="d-sec"><h3>What I built</h3><ul>${p.built.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
          <div class="d-sec"><h3>${esc(p.impactsTitle || "How it supported production")}</h3><ul>${p.impacts.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
        </div>
      </div>
      <div class="d-links">${links.map((l) => `<a class="btn${l.pri ? " pri" : ""}" href="${l.href}"${l.ext ? ' target="_blank" rel="noreferrer"' : ""}>${esc(l.label)}</a>`).join("")}</div>
    </div>`;
    dialog.querySelector(".d-close").addEventListener("click", () => dialog.close());
    if (!dialog.open) dialog.showModal();
    history.replaceState(null, "", `#details-${p.id}`);
  }
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));

  $("#search").addEventListener("input", render);
  chips();
  render();
  renderMore();

  // Deep links: #<id> scrolls to the card (used by the demo "All projects" button); #details-<id> opens the details.
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash.startsWith("details-")) openDetails(hash.slice(8));
  else if (hash) {
    const el = document.getElementById(hash);
    if (el) requestAnimationFrame(() => { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); });
  }
})();
