/* Shared engine for the automation demos: browser windows, the n8n / Make / Zapier editors and small versions of the apps they update. */
(() => {
  const { esc, sleep, shot } = Kit;

  // ---------- Icons (simplified glyphs, drawn for these demos) ----------
  const I = {
    n8n: '<svg viewBox="0 0 24 24" fill="none" stroke="#ea4b71" stroke-width="2.2" stroke-linecap="round"><circle cx="4.6" cy="12" r="2.4"/><circle cx="12.6" cy="6.6" r="2.4"/><circle cx="12.6" cy="17.4" r="2.4"/><circle cx="20" cy="12" r="2.2"/><path d="M7 12h2.6l1.6-3.6M9.6 12l1.6 3.6M15 6.6l2.6 3.8M15 17.4l2.6-3.8"/></svg>',
    make: '<svg viewBox="0 0 24 24"><path d="M3.5 18.5 8.3 5.5h3.1L6.6 18.5zM10.2 18.5 15 5.5h3.1l-4.8 13zM17.6 18.5v-13h2.9v13z" fill="#6d00cc"/></svg>',
    zapier: '<svg viewBox="0 0 24 24" stroke="#ff4f00" stroke-width="3.1" stroke-linecap="round"><path d="M12 3.2v17.6M3.2 12h17.6M5.8 5.8l12.4 12.4M18.2 5.8 5.8 18.2"/></svg>',
    notion: '<svg viewBox="0 0 24 24"><rect x="3.5" y="2.8" width="17" height="18.4" rx="2.6" fill="#fff" stroke="#191919" stroke-width="1.7"/><path d="M8.6 16.8V7.6l6.8 9.2V7.4" fill="none" stroke="#191919" stroke-width="2"/></svg>',
    trello: '<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0c66e4"/><rect x="6" y="6" width="5" height="11.5" rx="1.3" fill="#fff"/><rect x="13" y="6" width="5" height="7" rx="1.3" fill="#fff"/></svg>',
    airtable: '<svg viewBox="0 0 24 24"><path d="M12 3.2 21 6.7 12 10.3 3 6.7z" fill="#fcb400"/><path d="M13 12 21.4 8.7v9.1L13 21.1z" fill="#18bfff"/><path d="M11 12.1 2.6 8.6v8.9L11 21z" fill="#f82b60"/></svg>',
    gmail: '<svg viewBox="0 0 24 24"><path d="M3 7v11.2A1.6 1.6 0 0 0 4.6 19.8H7.2V10.6z" fill="#4285f4"/><path d="M16.8 19.8h2.6a1.6 1.6 0 0 0 1.6-1.6V7l-4.2 3.6z" fill="#34a853"/><path d="M16.8 5.6v5l4.2-3.6V6.1a1.9 1.9 0 0 0-3-1.5z" fill="#fbbc04"/><path d="M7.2 10.6v-5L12 9.4l4.8-3.8v5L12 14.4z" fill="#ea4335"/><path d="M3 6.1V7l4.2 3.6v-5L6 4.6a1.9 1.9 0 0 0-3 1.5z" fill="#c5221f"/></svg>',
    slack: '<svg viewBox="0 0 24 24" stroke-width="3.3" stroke-linecap="round"><path d="M9.2 3.6v6.6" stroke="#36c5f0"/><path d="M20.4 9.2h-6.6" stroke="#2eb67d"/><path d="M14.8 20.4v-6.6" stroke="#ecb22e"/><path d="M3.6 14.8h6.6" stroke="#e01e5a"/></svg>',
    sheets: '<svg viewBox="0 0 24 24"><path d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1-1.5z" fill="#0f9d58"/><path d="M14.5 2.5V7H19" fill="#87ceac"/><path d="M8 11h8v7H8zM8 13.4h8M8 15.8h8M11 11v7" fill="none" stroke="#fff" stroke-width="1.2"/></svg>',
    drive: '<svg viewBox="0 0 24 24"><path d="M8.3 3.5h7.4l6.2 10.8h-7.4z" fill="#fbbc04"/><path d="M8.3 3.5 2.1 14.3l3.7 6.4 6.2-10.8z" fill="#0f9d58"/><path d="M5.8 20.7h12.4l3.7-6.4H9.5z" fill="#4285f4"/></svg>',
    docs: '<svg viewBox="0 0 24 24"><path d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1-1.5z" fill="#4285f4"/><path d="M14.5 2.5V7H19" fill="#a1c2fa"/><path d="M8 11h8M8 13.5h8M8 16h5.5" stroke="#fff" stroke-width="1.3"/></svg>',
    gcal: '<svg viewBox="0 0 24 24"><rect x="3" y="3.5" width="18" height="17.5" rx="2.5" fill="#fff" stroke="#4285f4" stroke-width="1.6"/><path d="M3 8h18" stroke="#4285f4" stroke-width="3"/><text x="12" y="18.2" font-size="8.2" font-weight="700" text-anchor="middle" fill="#4285f4" font-family="Arial">31</text></svg>',
    forms: '<svg viewBox="0 0 24 24"><path d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1-1.5z" fill="#7248b9"/><path d="M14.5 2.5V7H19" fill="#b9a2e0"/><circle cx="9" cy="11.5" r="1" fill="#fff"/><circle cx="9" cy="14.5" r="1" fill="#fff"/><circle cx="9" cy="17.5" r="1" fill="#fff"/><path d="M11 11.5h5M11 14.5h5M11 17.5h5" stroke="#fff" stroke-width="1.3"/></svg>',
    webhook: '<svg viewBox="0 0 24 24" fill="none" stroke="#ea4b71" stroke-width="2" stroke-linecap="round"><path d="M10.2 7.4a3.6 3.6 0 1 1 5.6 3l2.6 4.7"/><path d="M6.4 18.6a3.6 3.6 0 1 1 1.4-6.9L10.6 7"/><path d="M17.2 17.8a3.6 3.6 0 1 1-3.3-5.2H8.4"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="#ff9922" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 6 3.5 12l5 6M15.5 6l5 6-5 6"/></svg>',
    switch: '<svg viewBox="0 0 24 24" fill="none" stroke="#506000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h6M9 12l4-6h8M9 12l4 6h8M13 12h8"/><path d="M18.5 3.5 21 6l-2.5 2.5M18.5 15.5 21 18l-2.5 2.5M18.5 9.5 21 12l-2.5 2.5" stroke="#408000"/></svg>',
    if: '<svg viewBox="0 0 24 24" fill="none" stroke="#408000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h5l4-6h9M8 12l4 6h9M18 3.5 21 6l-3 2.5M18 15.5l3 2.5-3 2.5"/></svg>',
    agent: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f2023" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4.5M9.5 4.5h5"/><circle cx="9.3" cy="13.2" r="1.3" fill="#1f2023"/><circle cx="14.7" cy="13.2" r="1.3" fill="#1f2023"/><path d="M2.5 12.5v3M21.5 12.5v3"/></svg>',
    model: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f2023" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 13.8 9 19.5 10.5 13.8 12 12 17.5 10.2 12 4.5 10.5 10.2 9z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
    memory: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f2023" stroke-width="1.8"><ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/></svg>',
    wait: '<svg viewBox="0 0 24 24" fill="none" stroke="#f2a43b" stroke-width="2" stroke-linecap="round"><path d="M7 3.5h10M7 20.5h10M8 3.5c0 4.6 8 5 8 8.5s-8 3.9-8 8.5M16 3.5c0 2.4-2 3.6-4 4.8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="#ea4b71" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    set: '<svg viewBox="0 0 24 24" fill="none" stroke="#4361ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
    merge: '<svg viewBox="0 0 24 24" fill="none" stroke="#00bbce" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h4l5 7h7M4 19h4l5-7M17 9l3 3-3 3"/></svg>',
    aggregate: '<svg viewBox="0 0 24 24" fill="none" stroke="#00bbce" stroke-width="2" stroke-linecap="round"><path d="M4 6h6M4 12h6M4 18h6M10 6l5 6-5 6M15 12h5"/></svg>',
    http: '<svg viewBox="0 0 24 24" fill="none" stroke="#0088cc" stroke-width="1.9"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5S14.6 18.1 12 20.5M12 3.5C9.4 5.9 8.2 8.7 8.2 12s1.2 6.1 3.8 8.5"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.5 5h17l-6.6 7.6V19l-3.8 1.6v-8z"/></svg>',
    router: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12H10l4-6h6.5M10 12l4 6h6.5M18 3.5 20.5 6 18 8.5M18 15.5l2.5 2.5-2.5 2.5"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="#7f8c8d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6.5a4 4 0 0 0 5 5l-8.6 8.6a2.1 2.1 0 0 1-3-3z"/><path d="M14.5 6.5 17 4l3 3-2.5 2.5"/></svg>',
    pdf: '<svg viewBox="0 0 24 24"><path d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1-1.5z" fill="#e5252a"/><text x="12" y="17" font-size="5.6" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial">PDF</text></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.8l2 2h8.2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" fill="#5f6368"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1877f2"/><path d="M13.3 20v-6.3h2.1l.4-2.6h-2.5V9.4c0-.7.4-1.4 1.5-1.4h1.1V5.8s-1-.2-2-.2c-2 0-3.3 1.2-3.3 3.4v2.1H8.4v2.6h2.2V20z" fill="#fff"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5.2" fill="#d62976"/><path d="M3 14.5V8.2A5.2 5.2 0 0 1 8.2 3H12C7 6 4.6 10 3 14.5z" fill="#fa7e1e" opacity=".75"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.8" cy="7.2" r="1.1" fill="#fff"/></svg>',
    canva: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#00c4cc"/><path d="M15.6 15.2a4.6 4.6 0 1 1 .3-6.1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    calendly: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#006bff"/><path d="M15.4 9a4.4 4.4 0 1 0 0 6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    messenger: '<svg viewBox="0 0 24 24"><path d="M12 2.8c-5.2 0-9.2 3.8-9.2 8.9 0 2.7 1.1 5 2.9 6.6V21l2.7-1.5c1.1.3 2.3.5 3.6.5 5.2 0 9.2-3.8 9.2-8.9S17.2 2.8 12 2.8z" fill="#0a7cff"/><path d="m6.8 14.4 3-4.6 2.3 1.8 3.2-1.8-3 4.6-2.3-1.8z" fill="#fff"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#ffc93c"/><g stroke="#f5a623" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="#5f6368" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5S14.6 18.1 12 20.5M12 3.5C9.4 5.9 8.2 8.7 8.2 12s1.2 6.1 3.8 8.5"/></svg>',
    db: '<svg viewBox="0 0 24 24" fill="none" stroke="#37352f" stroke-width="1.7"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9.5 9.5v10"/></svg>',
    page: '<svg viewBox="0 0 24 24" fill="none" stroke="#37352f" stroke-width="1.7"><path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20z"/><path d="M14 3.5v4h4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="m7.5 12.2 3 3 6-6.4" stroke="#fff"/></svg>',
    okc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1a8754"/><path d="m7.5 12.2 3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    skipc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#b8b4aa"/><path d="M8 12h8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    stopc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#c7a500"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="#fff"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>',
    formatter: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#ff4f00"/><path d="M8 8h8M8 12h5M8 16h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    filterz: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#ff4f00"/><path d="M7 8h10l-4 4.6V17l-2 1v-5.4z" fill="#fff"/></svg>',
    delay: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="#ff4f00"/><circle cx="12" cy="12" r="5.2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M12 9.5V12l1.8 1.2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="#5f6368" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20.5c1-4 4.2-6 8-6s7 2 8 6"/></svg>',
    stripe: '<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#635bff"/><path d="M14.6 9.4c-.6-.4-1.5-.7-2.4-.7-.8 0-1.3.3-1.3.8 0 1.4 4.6.8 4.6 4 0 1.7-1.4 2.8-3.4 2.8-1.1 0-2.3-.3-3.1-.9l.6-1.6c.7.5 1.6.8 2.4.8.9 0 1.4-.3 1.4-.8 0-1.5-4.6-.8-4.6-4 0-1.6 1.3-2.7 3.3-2.7 1 0 2 .2 2.9.7z" fill="#fff"/></svg>',
  };
  const icon = (name) => I[name] || I.globe;

  // ---------- Small helpers ----------
  function json(value, depth = 0) {
    const pad = "  ".repeat(depth);
    if (value === null || value === undefined) return '<span class="jl">null</span>';
    if (typeof value === "string") return `<span class="js">"${esc(value)}"</span>`;
    if (typeof value === "number") return `<span class="jn">${value}</span>`;
    if (typeof value === "boolean") return `<span class="jl">${value}</span>`;
    if (Array.isArray(value)) {
      if (!value.length) return "[]";
      return `[\n${value.map((v) => `${pad}  ${json(v, depth + 1)}`).join(",\n")}\n${pad}]`;
    }
    const keys = Object.keys(value);
    if (!keys.length) return "{}";
    return `{\n${keys.map((k) => `${pad}  <span class="jk">"${esc(k)}"</span>: ${json(value[k], depth + 1)}`).join(",\n")}\n${pad}}`;
  }
  const jsonBlock = (value) => `<pre class="st-json">${json(value)}</pre>`;
  const delay = (ms) => sleep(shot ? 0 : ms);
  const initials = (name) => String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  // ---------- Demo harness bar ----------
  function bar({ title, sub, steps = [], controls = "" }) {
    const el = document.createElement("header");
    el.className = "st-bar";
    el.innerHTML = `<div class="st-title"><h1>${esc(title)}</h1>${sub ? `<span class="st-sub">${esc(sub)}</span>` : ""}</div>
      <ol class="st-steps">${steps.map((s, i) => `<li data-i="${i}"><b>${i + 1}</b>${esc(s)}</li>`).join("")}</ol>
      <div class="st-ctl">${controls}</div>`;
    document.body.prepend(el);
    const items = [...el.querySelectorAll(".st-steps li")];
    return {
      el,
      step(i) { items.forEach((li, k) => { li.classList.toggle("on", k === i); li.classList.toggle("done", k < i); }); },
      done() { items.forEach((li) => { li.classList.remove("on"); li.classList.add("done"); }); },
      reset() { items.forEach((li) => li.classList.remove("on", "done")); },
    };
  }

  // ---------- Two browser windows ----------
  function desk({ left, right }) {
    const root = document.createElement("main");
    root.className = `st-desk ${left.layout || "rows"}`;
    document.body.append(root);
    const tabs = new Map();
    const wins = [left, right].map((spec, w) => {
      const win = document.createElement("div");
      win.className = `st-win${spec.auto ? " auto" : ""}${spec.tabs.length === 1 ? " single" : ""}`;
      win.setAttribute("aria-label", spec.label || (w ? "Apps" : "Automation"));
      win.innerHTML = `<div class="st-tabs" role="tablist"></div><div class="st-addr"><span class="nav" aria-hidden="true">←→↻</span><div class="url"></div></div><div class="st-view"></div>`;
      root.append(win);
      const tabbar = win.querySelector(".st-tabs");
      const view = win.querySelector(".st-view");
      spec.tabs.forEach((t) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "st-tab";
        btn.setAttribute("role", "tab");
        btn.innerHTML = `${icon(t.icon)}<span class="t">${esc(t.title)}</span><span class="badge" hidden></span>`;
        const sec = document.createElement("section");
        sec.hidden = true;
        sec.setAttribute("role", "tabpanel");
        view.append(sec);
        tabbar.append(btn);
        tabs.set(t.id, { ...t, btn, sec, win, w });
        btn.addEventListener("click", () => api.show(t.id, true));
      });
      return { win, url: win.querySelector(".url"), current: null };
    });
    const api = {
      follow: true,
      el: (id) => tabs.get(id).sec,
      render(id) { const t = tabs.get(id); if (t && t.render) t.render(t.sec); },
      renderAll() { tabs.forEach((t) => t.render && t.render(t.sec)); },
      url(id, url) { const t = tabs.get(id); t.url = url; if (wins[t.w].current === id) wins[t.w].url.innerHTML = fmtUrl(url); },
      show(id, force = false) {
        const t = tabs.get(id);
        if (!t || (!force && !api.follow)) return;
        const w = wins[t.w];
        tabs.forEach((x) => { if (x.w === t.w) { x.sec.hidden = x !== t; x.btn.setAttribute("aria-selected", String(x === t)); } });
        w.current = id;
        w.url.innerHTML = fmtUrl(t.url || "");
        api.badge(id, 0);
      },
      badge(id, n) {
        const t = tabs.get(id);
        if (!t) return;
        if (n === 0 || wins[t.w].current === id) { t.badgeN = 0; t.btn.querySelector(".badge").hidden = true; return; }
        t.badgeN = (t.badgeN || 0) + (n || 1);
        const b = t.btn.querySelector(".badge");
        b.hidden = false;
        b.textContent = t.badgeN;
      },
      touch(id) { if (api.follow) api.show(id); api.render(id); if (!api.follow) api.badge(id); },
    };
    const fmtUrl = (u) => { const m = String(u).match(/^(https?:\/\/)?([^/]+)(.*)$/); return m ? `${esc(m[2])}<i>${esc(m[3])}</i>` : esc(u); };
    api.renderAll();
    wins.forEach((w, k) => { const first = [left, right][k].tabs[0]; if (first) api.show([left, right][k].start || first.id, true); });
    return api;
  }

  // ---------- Modal ----------
  function modal(title, html) {
    const wrap = document.createElement("div");
    wrap.className = "st-modal";
    wrap.innerHTML = `<div class="st-dialog" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header>${esc(title)}<button type="button" aria-label="Close">×</button></header><div class="body">${html}</div></div>`;
    document.body.append(wrap);
    const close = () => { wrap.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    wrap.addEventListener("click", (e) => { if (e.target === wrap || e.target.closest("header button")) close(); });
    document.addEventListener("keydown", onKey);
    return close;
  }

  // ---------- Fit a fixed-size stage into its container ----------
  function fit(container, stage, w, h, pad = 30, zoomEl = null, reserve = 64) {
    const v = { s: 1, x: 0, y: 0, auto: true };
    const draw = () => { stage.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.s})`; };
    const auto = () => {
      const cw = container.clientWidth; const ch = container.clientHeight;
      if (!cw || !ch) return;
      v.s = Math.min(1, (cw - pad * 2) / w, (ch - pad - reserve) / h);
      v.x = (cw - w * v.s) / 2; v.y = Math.max(pad * 0.6, (ch - reserve + 6 - h * v.s) / 2);
      v.auto = true; draw();
    };
    const zoom = (k) => {
      const cw = container.clientWidth / 2; const ch = container.clientHeight / 2;
      const ns = Math.max(0.3, Math.min(1.6, v.s * k));
      v.x = cw - ((cw - v.x) / v.s) * ns; v.y = ch - ((ch - v.y) / v.s) * ns; v.s = ns; v.auto = false; draw();
    };
    auto();
    new ResizeObserver(() => { if (v.auto) auto(); }).observe(container);
    let drag = null;
    container.addEventListener("pointerdown", (e) => { if (e.button !== 0 || e.target.closest("[data-n], [data-m], .mk-circle, .mk-filter, button")) return; drag = { x: e.clientX - v.x, y: e.clientY - v.y, id: e.pointerId }; container.setPointerCapture(e.pointerId); container.style.cursor = "grabbing"; });
    container.addEventListener("pointermove", (e) => { if (!drag) return; v.x = e.clientX - drag.x; v.y = e.clientY - drag.y; v.auto = false; draw(); });
    const end = () => { drag = null; container.style.cursor = ""; };
    container.addEventListener("pointerup", end);
    container.addEventListener("pointercancel", end);
    if (zoomEl) zoomEl.querySelectorAll("[data-z]").forEach((b) => b.addEventListener("click", () => { const z = b.dataset.z; if (z === "fit") auto(); else zoom(z === "in" ? 1.2 : 1 / 1.2); }));
    return { auto, zoom };
  }

  // ---------- n8n editor ----------
  function n8n(el, cfg) {
    const S = { states: {}, items: {}, data: {}, execs: [], view: "canvas", busy: false, ndv: null };
    const nodes = cfg.nodes;
    const W = (n) => n.w || (n.kind === "agent" ? 220 : n.kind === "sub" ? 74 : 100);
    const H = (n) => (n.kind === "sub" ? 74 : 100);
    const box = { w: Math.max(...nodes.map((n) => n.x + W(n))) + 60, h: Math.max(...nodes.map((n) => n.y + H(n))) + 70 };
    const byId = (id) => nodes.find((n) => n.id === id);
    const outPort = (n, out = 0, outs = 1) => [n.x + W(n), n.y + (H(n) / (outs + 1)) * (out + 1)];
    const inPort = (n) => [n.x, n.y + H(n) / 2];
    const ekey = (e) => `${e.from}>${e.to}`;
    function edgePath(e) {
      const a = byId(e.from); const b = byId(e.to);
      if (e.ai) { const sx = a.x + W(a) * (e.slot ?? 0.5); const sy = a.y + H(a); const tx = b.x + W(b) / 2; const ty = b.y; return `M${sx},${sy} C${sx},${sy + 40} ${tx},${ty - 40} ${tx},${ty}`; }
      const [sx, sy] = outPort(a, e.out || 0, e.outs || 1); const [tx, ty] = inPort(b);
      const dx = Math.max(40, (tx - sx) / 2);
      return `M${sx},${sy} C${sx + dx},${sy} ${tx - dx},${ty} ${tx},${ty}`;
    }
    el.innerHTML = `<div class="n8n"><div class="n8n-top"><div class="n8n-crumb">${esc(cfg.project || "Personal")}<em>/</em><strong>${esc(cfg.name)}</strong></div>
      <div class="n8n-sw" role="tablist"><button type="button" data-v="canvas" aria-selected="true">Editor</button><button type="button" data-v="executions" aria-selected="false">Executions</button></div>
      <span class="n8n-active"><span>${cfg.activeLabel || "Active"}</span><i class="${cfg.active === false ? "" : "on"}"></i></span><button class="n8n-save" type="button" disabled>Saved</button></div>
      <div class="n8n-body"><div class="n8n-canvas"><div class="n8n-stage" style="width:${box.w}px;height:${box.h}px"><svg class="n8n-edges" width="${box.w}" height="${box.h}"></svg></div></div>
      <div class="n8n-zoom"><button type="button" data-z="fit" title="Zoom to fit" aria-label="Zoom to fit">⤢</button><button type="button" data-z="in" title="Zoom in" aria-label="Zoom in">+</button><button type="button" data-z="out" title="Zoom out" aria-label="Zoom out">−</button></div>
      <button class="n8n-run" type="button">${I.play}${esc(cfg.runLabel || "Test workflow")}</button><div class="n8n-execs" hidden></div></div></div>`;
    const canvas = el.querySelector(".n8n-canvas"); const stage = el.querySelector(".n8n-stage"); const svg = el.querySelector(".n8n-edges");
    const runBtn = el.querySelector(".n8n-run"); const execsEl = el.querySelector(".n8n-execs");
    stage.insertAdjacentHTML("beforeend", nodes.map((n) => `<div class="n8n-node ${n.kind || ""}" data-n="${n.id}" style="left:${n.x}px;top:${n.y}px;width:${W(n)}px" role="button" tabindex="0" aria-label="${esc(n.name)}"><div class="box">${n.kind === "agent" ? `${icon(n.icon)}<strong>${esc(n.name)}<small>${esc(n.sub || "")}</small></strong>` : icon(n.icon)}<span class="st-spin spin"></span><span class="pin">⏸</span><span class="chk">${I.check}</span></div>${n.kind === "agent" ? "" : `<div class="lbl"><b>${esc(n.name)}</b>${n.sub ? `<small>${esc(n.sub)}</small>` : ""}</div>`}</div>`).join(""));
    cfg.edges.forEach((e) => {
      if (e.label) { const a = byId(e.from); const [sx, sy] = outPort(a, e.out || 0, e.outs || 1); stage.insertAdjacentHTML("beforeend", `<span class="n8n-hlbl" style="left:${sx}px;top:${sy}px">${esc(e.label)}</span>`); }
      if (e.ai && e.sublabel) { const a = byId(e.from); stage.insertAdjacentHTML("beforeend", `<span class="n8n-sublbl" style="left:${a.x + W(a) * (e.slot ?? 0.5)}px;top:${a.y + H(a)}px">${esc(e.sublabel)}</span>`); }
    });
    function drawEdges() {
      svg.innerHTML = cfg.edges.map((e) => `<path d="${edgePath(e)}" class="${e.ai ? "ai" : ""} ${S.items[ekey(e)] != null ? "ok" : ""} ${S.items[ekey(e)] === 0 ? "dim" : ""}"/>`).join("");
      stage.querySelectorAll(".n8n-elbl").forEach((x) => x.remove());
      cfg.edges.forEach((e) => {
        const n = S.items[ekey(e)];
        if (!n || e.ai) return;
        const a = byId(e.from); const b = byId(e.to);
        const [sx, sy] = outPort(a, e.out || 0, e.outs || 1); const [tx, ty] = inPort(b);
        stage.insertAdjacentHTML("beforeend", `<span class="n8n-elbl" style="left:${(sx + tx) / 2}px;top:${(sy + ty) / 2}px">${n} item${n === 1 ? "" : "s"}</span>`);
      });
    }
    drawEdges();
    fit(canvas, stage, box.w, box.h, 30, el.querySelector(".n8n-zoom"));
    const setState = (id, st) => { S.states[id] = st; const node = stage.querySelector(`[data-n="${id}"]`); node.classList.remove("run", "ok", "err", "skip", "wait"); if (st) node.classList.add(st); };
    function openNdv(id) {
      const n = byId(id); const d = S.data[id];
      const wrap = document.createElement("div");
      wrap.className = "n8n-ndv";
      const io = (v, empty) => (v == null ? `<p class="none">${empty}</p>` : jsonBlock(v));
      wrap.innerHTML = `<header>${icon(n.icon)}${esc(n.name)}<button type="button">Back to canvas</button></header><div class="cols">
        <div class="col"><h5>Input</h5>${io(d && d.input, n.kind === "trigger" ? "This is the trigger: it starts the workflow." : "Run the workflow to see the data this node received.")}</div>
        <div class="col params"><h5>Parameters</h5>${(n.params || []).map(([k, v]) => `<div class="param"><label>${esc(k)}</label><div>${String(v).startsWith("{{") ? `<code>${esc(v)}</code>` : esc(v)}</div></div>`).join("") || '<p class="none">No parameters.</p>'}</div>
        <div class="col"><h5>Output</h5>${io(d && d.output, "No output yet. Run the workflow first.")}</div></div>`;
      el.querySelector(".n8n-body").append(wrap);
      wrap.querySelector("header button").addEventListener("click", () => wrap.remove());
    }
    stage.querySelectorAll(".n8n-node").forEach((node) => {
      node.addEventListener("click", () => openNdv(node.dataset.n));
      node.addEventListener("keydown", (e) => { if (e.key === "Enter") openNdv(node.dataset.n); });
    });
    function renderExecs() {
      execsEl.innerHTML = S.execs.length ? S.execs.map((x) => `<div class="row ${x.status === "Waiting" ? "wait" : x.status === "Error" ? "err" : ""}"><i></i><div><b>${esc(x.title)}</b><small>${esc(x.status)} · ${esc(x.mode || "Webhook")} · ${esc(x.time)}</small></div><span>${esc(x.took || "")}</span></div>`).join("") : '<p class="empty">No executions yet. Run the workflow from the editor.</p>';
    }
    el.querySelectorAll(".n8n-sw button").forEach((b) => b.addEventListener("click", () => ctl.view(b.dataset.v)));
    runBtn.addEventListener("click", () => { if (!S.busy && cfg.onRun) cfg.onRun(); });
    const ctl = {
      state: setState,
      items(from, to, n) { S.items[`${from}>${to}`] = n; drawEdges(); },
      data(id, d) { S.data[id] = { ...(S.data[id] || {}), ...d }; },
      reset() { S.states = {}; S.items = {}; nodes.forEach((n) => setState(n.id, "")); drawEdges(); el.querySelectorAll(".n8n-ndv").forEach((x) => x.remove()); },
      busy(b) { S.busy = b; runBtn.disabled = b; runBtn.innerHTML = b ? `<span class="st-spin" style="width:14px;height:14px;border-color:rgba(255,255,255,.4);border-top-color:#fff"></span>Executing workflow` : `${I.play}${esc(cfg.runLabel || "Test workflow")}`; },
      addExecution(x) { S.execs.unshift(x); renderExecs(); },
      view(v) { S.view = v; el.querySelectorAll(".n8n-sw button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.v === v))); execsEl.hidden = v !== "executions"; renderExecs(); },
      async step(id, fn, ms = 700) {
        setState(id, "run");
        await delay(ms);
        const res = await fn();
        if (res && res.skip) { setState(id, "skip"); return res; }
        setState(id, res && res.wait ? "wait" : "ok");
        if (res && (res.input !== undefined || res.output !== undefined)) ctl.data(id, { input: res.input, output: res.output });
        return res;
      },
    };
    renderExecs();
    return ctl;
  }

  // ---------- Make scenario editor ----------
  function make(el, cfg) {
    const S = { ops: {}, states: {}, filters: {}, bundles: {}, runs: [], busy: false };
    const mods = cfg.modules;
    const byId = (id) => mods.find((m) => m.id === id);
    const OX = 85; const OY = 58;
    const box = { w: Math.max(...mods.map((m) => m.x)) + OX * 2, h: Math.max(...mods.map((m) => m.y)) + OY + 92 };
    const r = (m) => (m.router ? 32 : 42);
    function linkPath(l) {
      const a = byId(l.from); const b = byId(l.to);
      const ax = a.x + OX; const ay = a.y + OY; const bx = b.x + OX; const by = b.y + OY;
      const ang = Math.atan2(by - ay, bx - ax);
      const sx = ax + Math.cos(ang) * r(a); const sy = ay + Math.sin(ang) * r(a);
      const tx = bx - Math.cos(ang) * r(b); const ty = by - Math.sin(ang) * r(b);
      const mx = (sx + tx) / 2;
      return { d: `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${tx},${ty}`, mid: [(sx + tx) / 2, (sy + ty) / 2] };
    }
    el.innerHTML = `<div class="mk"><div class="mk-top"><span class="back" aria-hidden="true">←</span><b>${esc(cfg.name)}</b><div class="mk-sw" role="tablist"><button type="button" data-v="editor" aria-selected="true">Diagram</button><button type="button" data-v="history" aria-selected="false">History</button></div></div>
      <div class="mk-body"><div class="mk-canvas"><div class="mk-stage" style="width:${box.w}px;height:${box.h}px"><svg class="mk-links" width="${box.w}" height="${box.h}"></svg></div></div><div class="n8n-zoom mk-zoom"><button type="button" data-z="fit" title="Zoom to fit" aria-label="Zoom to fit">⤢</button><button type="button" data-z="in" title="Zoom in" aria-label="Zoom in">+</button><button type="button" data-z="out" title="Zoom out" aria-label="Zoom out">−</button></div><div class="mk-hist" hidden></div></div>
      <div class="mk-bottom"><button class="mk-runonce" type="button"><i>${I.play.replace('fill="currentColor"', 'fill="#6d00cc" width="14" height="14"')}</i>${esc(cfg.runLabel || "Run once")}</button><span class="mk-sched"><i></i><span>${esc(cfg.schedule || "Immediately as data arrives")}</span></span></div></div>`;
    const canvas = el.querySelector(".mk-canvas"); const stage = el.querySelector(".mk-stage"); const svg = el.querySelector(".mk-links");
    const runBtn = el.querySelector(".mk-runonce"); const hist = el.querySelector(".mk-hist");
    stage.insertAdjacentHTML("beforeend", mods.map((m) => `<div class="mk-mod ${m.router ? "router" : ""}" data-m="${m.id}" style="left:${m.x + OX}px;top:${m.y + OY}px"><div class="mk-circle" style="--c:${m.color || "#6d00cc"}" role="button" tabindex="0" aria-label="${esc(m.name)}"><div class="in">${m.router ? I.router.replace('stroke="#fff"', 'stroke="#a3a3b5"') : icon(m.icon)}</div></div>${m.router ? "<b>Router</b>" : `<b>${esc(m.name)}</b><small>${esc(m.sub || "")}</small>`}</div>`).join(""));
    (cfg.links || []).forEach((l, i) => { if (!l.filter) return; const { mid } = linkPath(l); stage.insertAdjacentHTML("beforeend", `<span class="mk-filter" data-f="${i}" style="left:${mid[0]}px;top:${mid[1]}px" title="${esc(l.filter)}">${I.filter}<span>${esc(l.filter)}</span></span>`); });
    function draw() {
      svg.innerHTML = cfg.links.map((l, i) => `<path d="${linkPath(l).d}" class="${S.filters[i] === "fail" ? "dim" : S.ops[l.to] ? "ok" : ""}"/>`).join("");
      stage.querySelectorAll(".mk-filter").forEach((f) => { f.classList.toggle("pass", S.filters[f.dataset.f] === "pass"); f.classList.toggle("fail", S.filters[f.dataset.f] === "fail"); });
      mods.forEach((m) => {
        const node = stage.querySelector(`[data-m="${m.id}"]`);
        node.classList.remove("run", "skip", "err");
        if (S.states[m.id]) node.classList.add(S.states[m.id]);
        node.querySelector(".mk-bubble")?.remove();
        if (S.ops[m.id]) node.querySelector(".mk-circle").insertAdjacentHTML("beforeend", `<span class="mk-bubble" title="Operations">${S.ops[m.id]}</span>`);
      });
    }
    draw();
    fit(canvas, stage, box.w, box.h, 34, el.querySelector(".mk-zoom"), 8);
    function inspect(id) {
      const m = byId(id); const b = S.bundles[id];
      el.querySelectorAll(".mk-insp").forEach((x) => x.remove());
      const wrap = document.createElement("div");
      wrap.className = "mk-insp";
      wrap.innerHTML = `<header>${m.router ? I.router.replace('stroke="#fff"', 'stroke="#a3a3b5"') : icon(m.icon)}<b>${esc(m.router ? "Router" : m.name)}</b><button type="button" aria-label="Close">×</button></header><div class="scroll">${b && b.length ? b.map((x, k) => `<div class="op">Operation ${k + 1}</div>${x.input !== undefined ? `<h6>Input</h6>${jsonBlock(x.input)}` : ""}${x.output !== undefined ? `<h6>Output</h6>${jsonBlock(x.output)}` : ""}`).join("<hr>") : `<p style="color:#77778a">${esc(m.sub || "")}. Click Run once to see the bundles this module processes.</p>${(m.params || []).map(([k, v]) => `<h6>${esc(k)}</h6><p style="margin:0">${esc(v)}</p>`).join("")}`}</div>`;
      el.querySelector(".mk-body").append(wrap);
      wrap.querySelector("header button").addEventListener("click", () => wrap.remove());
    }
    stage.querySelectorAll(".mk-circle").forEach((c) => {
      const id = c.closest(".mk-mod").dataset.m;
      c.addEventListener("click", () => inspect(id));
      c.addEventListener("keydown", (e) => { if (e.key === "Enter") inspect(id); });
    });
    function renderHist() {
      hist.innerHTML = S.runs.length ? `<table><thead><tr><th>Started</th><th>Status</th><th>Duration</th><th>Operations</th><th>Data</th></tr></thead><tbody>${S.runs.map((x) => `<tr><td>${esc(x.time)}</td><td><span class="mk-ok ${x.warn ? "warn" : ""}">${esc(x.status || "Success")}</span></td><td>${esc(x.took || "")}</td><td>${x.ops}</td><td>${esc(x.note || "")}</td></tr>`).join("")}</tbody></table>` : '<p class="empty">No runs yet.</p>';
    }
    el.querySelectorAll(".mk-sw button").forEach((b) => b.addEventListener("click", () => ctl.view(b.dataset.v)));
    runBtn.addEventListener("click", () => { if (!S.busy && cfg.onRun) cfg.onRun(); });
    const ctl = {
      state(id, st) { S.states[id] = st; draw(); },
      ops(id, n) { S.ops[id] = (S.ops[id] || 0) + n; draw(); },
      filter(i, v) { S.filters[i] = v; draw(); },
      bundle(id, b) { (S.bundles[id] = S.bundles[id] || []).push(b); },
      reset() { S.ops = {}; S.states = {}; S.filters = {}; S.bundles = {}; draw(); el.querySelectorAll(".mk-insp").forEach((x) => x.remove()); },
      busy(b) { S.busy = b; runBtn.disabled = b; },
      addRun(x) { S.runs.unshift(x); renderHist(); },
      view(v) { el.querySelectorAll(".mk-sw button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.v === v))); hist.hidden = v !== "history"; renderHist(); },
      async step(id, fn, ms = 600) {
        ctl.state(id, "run");
        await delay(ms);
        const res = await fn();
        ctl.state(id, res && res.skip ? "skip" : "");
        if (res && !res.skip) { ctl.ops(id, res.ops || 1); if (res.input !== undefined || res.output !== undefined) ctl.bundle(id, { input: res.input, output: res.output }); }
        return res;
      },
    };
    renderHist();
    return ctl;
  }

  // ---------- Zapier editor ----------
  function zapier(el, cfg) {
    const S = { states: {}, data: {}, runs: [], busy: false };
    el.innerHTML = `<div class="zp"><div class="zp-top"><b>${esc(cfg.name)}</b><div class="zp-sw" role="tablist"><button type="button" data-v="editor" aria-selected="true">Editor</button><button type="button" data-v="history" aria-selected="false">Zap runs</button></div><span class="zp-pub"><i></i>On</span></div>
      <div class="zp-body"><div class="zp-canvas"><div class="zp-steps"></div></div><div class="zp-runs" hidden></div></div></div>`;
    const list = el.querySelector(".zp-steps"); const runs = el.querySelector(".zp-runs");
    function draw() {
      list.innerHTML = cfg.steps.map((s, i) => `${i ? `<div class="zp-link ${S.states[s.id] && S.states[s.id] !== "skip" ? "ok" : ""}"></div>` : ""}<button type="button" class="zp-step ${S.states[s.id] || ""}" data-s="${s.id}"><span class="ico">${icon(s.icon)}</span><span><small>${i ? `${i + 1}.` : "1."} ${esc(s.app)}</small><b>${esc(s.title)}</b></span><span class="s">${S.states[s.id] === "ok" ? I.okc : S.states[s.id] === "skip" ? I.skipc : S.states[s.id] === "stop" ? I.stopc : S.states[s.id] === "run" ? '<span class="st-spin" style="color:#ff4f00"></span>' : ""}</span></button>`).join("");
      list.querySelectorAll(".zp-step").forEach((b) => b.addEventListener("click", () => detail(b.dataset.s)));
    }
    function detail(id) {
      const s = cfg.steps.find((x) => x.id === id); const d = S.data[id];
      el.querySelectorAll(".zp-detail").forEach((x) => x.remove());
      const wrap = document.createElement("div");
      wrap.className = "zp-detail";
      const kv = (o) => `<dl class="zp-kv">${Object.entries(o).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(typeof v === "object" ? JSON.stringify(v) : v)}</dd>`).join("")}</dl>`;
      wrap.innerHTML = `<header>${icon(s.icon)}<b>${esc(s.app)}: ${esc(s.event)}</b><button type="button" aria-label="Close">×</button></header><div class="scroll">${s.setup ? `<h6>Setup</h6>${kv(s.setup)}` : ""}${d ? `${d.in ? `<h6>Data in</h6>${kv(d.in)}` : ""}${d.out ? `<h6>Data out</h6>${kv(d.out)}` : ""}` : '<p style="color:#6b6b6b">Run the Zap to see the data for this step.</p>'}</div>`;
      el.querySelector(".zp-body").append(wrap);
      wrap.querySelector("header button").addEventListener("click", () => wrap.remove());
    }
    function renderRuns() {
      runs.innerHTML = S.runs.length ? `<table><thead><tr><th>Started</th><th>Status</th><th>Tasks</th><th>Run</th></tr></thead><tbody>${S.runs.map((x) => `<tr><td>${esc(x.time)}</td><td><span class="mk-ok ${x.status === "Stopped" ? "gray" : ""}">${esc(x.status)}</span></td><td>${x.tasks}</td><td>${esc(x.title)}</td></tr>`).join("")}</tbody></table>` : '<p class="empty">No Zap runs yet.</p>';
    }
    el.querySelectorAll(".zp-sw button").forEach((b) => b.addEventListener("click", () => ctl.view(b.dataset.v)));
    const ctl = {
      state(id, st) { S.states[id] = st; draw(); },
      data(id, d) { S.data[id] = d; },
      reset() { S.states = {}; S.data = {}; draw(); el.querySelectorAll(".zp-detail").forEach((x) => x.remove()); },
      addRun(x) { S.runs.unshift(x); renderRuns(); },
      view(v) { el.querySelectorAll(".zp-sw button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.v === v))); runs.hidden = v !== "history"; renderRuns(); },
      async step(id, fn, ms = 650) {
        ctl.state(id, "run");
        list.querySelector(`[data-s="${id}"]`)?.scrollIntoView({ block: "nearest", behavior: shot ? "auto" : "smooth" });
        await delay(ms);
        const res = await fn();
        ctl.state(id, res && res.skip ? "skip" : res && res.stop ? "stop" : "ok");
        if (res && (res.in || res.out)) ctl.data(id, { in: res.in, out: res.out });
        return res;
      },
    };
    draw();
    renderRuns();
    return ctl;
  }

  // ---------- Notion ----------
  const PROP_ICON = {
    title: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 3h10v2H9v8H7V5H3z"/></svg>',
    status: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.5"/><path d="M8 2.5A5.5 5.5 0 0 1 8 13.5z" fill="currentColor"/></svg>',
    select: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.5"/><path d="m5.5 7 2.5 2.5L10.5 7"/></svg>',
    multi: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h7"/></svg>',
    date: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="3.5" width="11" height="10" rx="1.5"/><path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"/></svg>',
    text: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h8"/></svg>',
    number: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2.5 4.5 13.5M11.5 2.5 10 13.5M2.5 6h11M2 10h11"/></svg>',
    person: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="5.5" r="2.8"/><path d="M2.8 14c.6-2.8 2.7-4.2 5.2-4.2s4.6 1.4 5.2 4.2"/></svg>',
    url: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.8 9.2 9.2 6.8M7.4 4.6l1-1a2.9 2.9 0 0 1 4 4l-1 1M8.6 11.4l-1 1a2.9 2.9 0 0 1-4-4l1-1"/></svg>',
    phone: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 2.5h2.5l1 3-1.5 1a8 8 0 0 0 3.5 3.5l1-1.5 3 1V13a1 1 0 0 1-1 1A11 11 0 0 1 3 3.5a1 1 0 0 1 1-1z"/></svg>',
    email: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="m2.5 4.5 5.5 4 5.5-4"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="m5 8 2 2 4-4"/></svg>',
    rel: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 11 11 5M6 5h5v5"/></svg>',
  };
  const VIEW_ICON = { table: PROP_ICON.text, board: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2.5" width="3.5" height="11" rx="1"/><rect x="6.3" y="2.5" width="3.5" height="7" rx="1"/><rect x="10.6" y="2.5" width="3.5" height="9" rx="1"/></svg>', calendar: PROP_ICON.date };
  function ntValue(p, v) {
    if (v === undefined || v === null || v === "") return "";
    if (p.type === "status") return `<span class="nt-status c-${(p.options || {})[v] || "gray"}">${esc(v)}</span>`;
    if (p.type === "select") return `<span class="nt-pill c-${(p.options || {})[v] || "default"}">${esc(v)}</span>`;
    if (p.type === "multi") return [].concat(v).map((x) => `<span class="nt-pill c-${(p.options || {})[x] || "default"}">${esc(x)}</span>`).join(" ");
    if (p.type === "check") return v ? "☑" : "☐";
    if (p.type === "person") return `<span style="display:inline-flex;align-items:center;gap:6px"><span style="display:grid;place-items:center;width:20px;height:20px;font-size:10.5px;font-weight:600;color:#fff;background:#8d6e63;border-radius:50%">${esc(initials(v))}</span>${esc(v)}</span>`;
    if (p.type === "url") return `<span style="color:#37352f;text-decoration:underline;text-decoration-color:rgba(55,53,47,.35)">${esc(v)}</span>`;
    if (p.type === "number" && p.fmt) return esc(p.fmt(v));
    return esc(v);
  }
  function notion(el, model) {
    const ui = (model._ui = model._ui || { page: model.current, views: {}, peek: null });
    const page = model.pages[ui.page];
    const side = model.sidebar.map((s) => (s.group ? `<small>${esc(s.group)}</small>` : `<button type="button" class="${s.id === ui.page ? "on" : ""}" data-p="${s.id}">${s.emoji ? `<span>${s.emoji}</span>` : icon(s.icon || "page")}<span>${esc(s.label)}</span></button>`)).join("");
    let body = "";
    if (page.type === "page") body = `<h1 class="nt-title">${page.emoji ? `<span>${page.emoji}</span>` : ""}${esc(page.title)}</h1><div class="nt-blocks">${typeof page.blocks === "function" ? page.blocks() : page.blocks || ""}</div>`;
    else {
      const view = page.views.find((v) => v.id === ui.views[ui.page]) || page.views[0];
      const rows = (view.filter ? page.rows.filter(view.filter) : page.rows).slice().sort(view.sort || (() => 0));
      const props = page.props;
      let content = "";
      if (view.type === "table") content = `<table class="nt-table"><thead><tr>${props.map((p) => `<th>${PROP_ICON[p.type] || PROP_ICON.text}${esc(p.name)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr class="${r._new ? "flash" : ""}" data-r="${r.id}">${props.map((p) => `<td class="${p.type === "title" ? "title" : ""}">${p.type === "title" ? `${r.emoji ? `${r.emoji} ` : ""}${esc(r[p.key])}` : ntValue(p, r[p.key])}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${props.length}" style="color:#9b9a97">No pages yet</td></tr>`}</tbody></table>`;
      if (view.type === "board") {
        const p = props.find((x) => x.key === view.group);
        const groups = Object.keys(p.options);
        content = `<div class="nt-board">${groups.map((g) => { const list = rows.filter((r) => r[view.group] === g); return `<div class="nt-col"><header>${ntValue(p, g)}<span>${list.length}</span></header>${list.map((r) => `<div class="nt-card ${r._new ? "flash" : ""}" data-r="${r.id}"><b>${r.emoji ? `${r.emoji} ` : ""}${esc(r[props[0].key])}</b><div class="meta">${(view.show || []).map((k) => { const pp = props.find((x) => x.key === k); return r[k] ? `<span>${ntValue(pp, r[k])}</span>` : ""; }).join("")}</div></div>`).join("")}</div>`; }).join("")}</div>`;
      }
      if (view.type === "calendar") {
        const month = view.month; const first = view.start ? new Date(view.start) : new Date(month.getFullYear(), month.getMonth(), 1); const start = new Date(first); start.setDate(first.getDate() - ((first.getDay() + 6) % 7));
        const cells = []; for (let k = 0; k < (view.weeks || 5) * 7; k += 1) { const d = new Date(start); d.setDate(start.getDate() + k); cells.push(d); }
        const key = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        content = `<div style="margin:10px 0 0;font-size:15px;font-weight:600">${esc(view.label || month.toLocaleDateString("en-US", { month: "long", year: "numeric" }))}</div><div class="nt-cal">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<div class="dow">${d}</div>`).join("")}${cells.map((d) => `<div class="day ${!view.start && d.getMonth() !== month.getMonth() ? "out" : ""} ${view.today && key(view.today) === key(d) ? "today" : ""}"><span class="n"><span>${d.getDate()}</span></span>${rows.filter((r) => r[view.date] && key(r[view.date]) === key(d)).map((r) => `<span class="ev ${r._new ? "flash" : ""}" data-r="${r.id}" title="${esc(r[props[0].key])}">${view.dot ? view.dot(r) : ""}${esc(r[props[0].key])}</span>`).join("")}</div>`).join("")}</div>`;
      }
      body = `<h1 class="nt-title">${page.emoji ? `<span>${page.emoji}</span>` : ""}${esc(page.title)}</h1>${page.desc ? `<p class="nt-desc">${esc(page.desc)}</p>` : ""}<div class="nt-viewbar"><div class="nt-views" role="tablist">${page.views.map((v) => `<button type="button" data-v="${v.id}" aria-selected="${v === view}">${VIEW_ICON[v.type]}${esc(v.name)}</button>`).join("")}</div><div class="nt-tools"><span>Filter</span><span>Sort</span><button class="nt-new" type="button" tabindex="-1">New</button></div></div>${content}`;
    }
    el.innerHTML = `<div class="nt"><nav class="nt-side"><div class="nt-ws"><i>${esc(model.wsInitial || initials(model.ws))}</i>${esc(model.ws)}</div>${side}</nav><div class="nt-main"><div class="nt-scroll">${body}</div></div></div>`;
    if (page.rows) page.rows.forEach((r) => { delete r._new; });
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { ui.page = b.dataset.p; ui.peek = null; notion(el, model); }));
    el.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => { ui.views[ui.page] = b.dataset.v; notion(el, model); }));
    el.querySelectorAll("[data-r]").forEach((r) => r.addEventListener("click", () => { ui.peek = r.dataset.r; peek(); }));
    function peek() {
      el.querySelectorAll(".nt-peek").forEach((x) => x.remove());
      const row = page.rows && page.rows.find((r) => r.id === ui.peek);
      if (!row) return;
      const wrap = document.createElement("div");
      wrap.className = "nt-peek";
      wrap.innerHTML = `<div class="x"><button type="button">↦ Close</button><span>${esc(page.title)}</span></div><h2>${row.emoji ? `${row.emoji} ` : ""}${esc(row[page.props[0].key])}</h2><dl class="nt-props">${page.props.slice(1).map((p) => `<dt>${PROP_ICON[p.type] || PROP_ICON.text}${esc(p.name)}</dt><dd>${p.editable && p.options ? `<select data-k="${p.key}">${Object.keys(p.options).map((o) => `<option ${row[p.key] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>` : ntValue(p, row[p.key]) || '<span style="color:#b9b9b6">Empty</span>'}</dd>`).join("")}</dl><div class="nt-blocks">${page.rowPage ? page.rowPage(row) : ""}</div>`;
      el.querySelector(".nt-main").append(wrap);
      wrap.querySelector(".x button").addEventListener("click", () => { ui.peek = null; wrap.remove(); });
      wrap.querySelectorAll("select[data-k]").forEach((s) => s.addEventListener("change", () => { row[s.dataset.k] = s.value; if (model.onEdit) model.onEdit(page, row, s.dataset.k, s.value); notion(el, model); }));
    }
    if (ui.peek) peek();
    if (model.onRender) model.onRender(el);
  }

  // ---------- Trello ----------
  function trello(el, model) {
    const ui = (model._ui = model._ui || { open: null });
    const due = (c) => (c.due ? `<span class="due ${c.dueState || ""}">🕓 ${esc(c.due)}</span>` : "");
    el.innerHTML = `<div class="tr" style="${model.bg ? `--tr-bg:${model.bg}` : ""}"><div class="tr-head"><b>${esc(model.name)}</b><span class="btn">☆</span><span class="btn">${esc(model.visibility || "Workspace visible")}</span><span class="btn">Board</span><span class="sp"></span><span class="tr-avatars">${(model.members || []).map((m) => `<span class="tr-av" style="--a:${m.color}" title="${esc(m.name)}">${esc(initials(m.name))}</span>`).join("")}</span><span class="btn">Share</span></div>
      <div class="tr-lists">${model.lists.map((l) => { const cards = model.cards.filter((c) => c.list === l.id); return `<section class="tr-list"><h4>${esc(l.name)}<span>${cards.length || ""}</span></h4><div class="tr-cards">${cards.map((c) => `<button type="button" class="tr-card ${c._new ? "flash" : ""}" data-c="${c.id}">${c.labels && c.labels.length ? `<span class="tr-labels">${c.labels.map((x) => `<span class="tr-label l-${x.color}">${esc(x.text || "")}</span>`).join("")}</span>` : ""}<span class="t">${esc(c.title)}</span>${c.due || c.checklist || c.members || c.desc ? `<span class="tr-badges">${due(c)}${c.desc ? "<span>≡</span>" : ""}${c.comments ? `<span>💬 ${c.comments}</span>` : ""}${c.checklist ? `<span>☑ ${c.checklist.filter((x) => x.done).length}/${c.checklist.length}</span>` : ""}${c.members ? `<span class="av">${c.members.map((m) => `<span class="tr-av" style="--a:${(model.members.find((x) => x.name === m) || {}).color || "#5e4db2"}">${esc(initials(m))}</span>`).join("")}</span>` : ""}</span>` : ""}</button>`).join("")}</div><div class="tr-add">+ Add a card</div></section>`; }).join("")}</div></div>`;
    model.cards.forEach((c) => { delete c._new; });
    el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { ui.open = b.dataset.c; openCard(); }));
    function openCard() {
      const c = model.cards.find((x) => x.id === ui.open);
      if (!c) return;
      const list = model.lists.find((l) => l.id === c.list);
      const wrap = document.createElement("div");
      wrap.className = "tr-modal";
      const done = c.checklist ? c.checklist.filter((x) => x.done).length : 0;
      wrap.innerHTML = `<div class="tr-dlg" role="dialog" aria-modal="true"><div class="top"><div><h3>${esc(c.title)}</h3><div class="in">in list <u>${esc(list.name)}</u></div></div><button type="button">Close</button></div>
        ${c.labels && c.labels.length ? `<h5>Labels</h5><span class="tr-labels">${c.labels.map((x) => `<span class="tr-label l-${x.color}">${esc(x.text || "")}</span>`).join("")}</span>` : ""}
        ${c.due ? `<h5>Due date</h5><div>${esc(c.due)}</div>` : ""}
        <h5>Move to list</h5><select>${model.lists.map((l) => `<option value="${l.id}" ${l.id === c.list ? "selected" : ""}>${esc(l.name)}</option>`).join("")}</select>
        ${c.desc ? `<h5>Description</h5><div class="desc">${esc(c.desc)}</div>` : ""}
        ${c.checklist ? `<h5>${esc(c.checklistName || "Checklist")} · ${Math.round((done / c.checklist.length) * 100)}%</h5><div class="bar"><i style="width:${(done / c.checklist.length) * 100}%"></i></div>${c.checklist.map((x, k) => `<label class="check ${x.done ? "done" : ""}"><input type="checkbox" data-k="${k}" ${x.done ? "checked" : ""}><span>${esc(x.t)}</span></label>`).join("")}` : ""}
        ${c.activity ? `<h5>Activity</h5>${c.activity.map((a) => `<div style="font-size:13px;margin-bottom:4px"><b>${esc(a.who)}</b> ${esc(a.text)} <span style="color:#626f86">${esc(a.when)}</span></div>`).join("")}` : ""}</div>`;
      el.querySelector(".tr").append(wrap);
      const close = () => { ui.open = null; wrap.remove(); trello(el, model); };
      wrap.addEventListener("click", (e) => { if (e.target === wrap || e.target.closest(".top button")) close(); });
      wrap.querySelector("select").addEventListener("change", (e) => { c.list = e.target.value; if (model.onMove) model.onMove(c, e.target.value); close(); });
      wrap.querySelectorAll("input[data-k]").forEach((x) => x.addEventListener("change", () => { c.checklist[x.dataset.k].done = x.checked; if (model.onCheck) model.onCheck(c); wrap.remove(); openCard(); }));
    }
    if (ui.open) openCard();
    if (model.onRender) model.onRender(el);
  }

  // ---------- Airtable ----------
  const AT_ICON = { text: PROP_ICON.title, single: PROP_ICON.select, currency: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 1.8v12.4M11.2 4.6C10.6 3.8 9.4 3.4 8 3.4c-1.9 0-3.2.9-3.2 2.3 0 3.3 6.6 1.6 6.6 4.8 0 1.4-1.5 2.4-3.4 2.4-1.6 0-2.9-.6-3.6-1.5"/></svg>', date: PROP_ICON.date, link: PROP_ICON.rel, formula: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.5 2.5H8.8c-1 0-1.6.6-1.8 1.6L5.5 12c-.2 1-.8 1.5-1.8 1.5H2.5M4.5 6.5h6M9.5 9l4 4M13.5 9l-4 4"/></svg>', number: PROP_ICON.number, email: PROP_ICON.email, check: PROP_ICON.check, rollup: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12.5 8 3.5l5 9z"/></svg>' };
  function atValue(f, v) {
    if (v === undefined || v === null || v === "") return "";
    if (f.type === "single") return `<span class="at-pill p-${(f.options || {})[v] || "gray"}">${esc(v)}</span>`;
    if (f.type === "link") return [].concat(v).map((x) => `<span class="at-link">${esc(x)}</span>`).join(" ");
    if (f.type === "currency") return esc(`${f.symbol || "₱"}${Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    if (f.type === "check") return v ? "✅" : "";
    return esc(f.fmt ? f.fmt(v) : v);
  }
  function airtable(el, model) {
    const ui = (model._ui = model._ui || { table: model.table, views: {}, open: null });
    const t = model.data[ui.table];
    const view = t.views.find((v) => v.id === ui.views[ui.table]) || t.views[0];
    const rows = (view.filter ? t.rows.filter(view.filter) : t.rows).slice().sort(view.sort || (() => 0));
    el.innerHTML = `<div class="at" style="--at:${model.color || "#1f7ae0"};--at2:${model.color2 || "#1868c2"}"><div class="at-head"><span class="logo">${I.airtable}</span><b>${esc(model.base)}</b><nav><span class="on">Data</span><span>Automations</span><span>Interfaces</span><span>Forms</span></nav><span class="share">Share</span></div>
      <div class="at-tabs" role="tablist">${model.tables.map((x) => `<button type="button" data-t="${x.id}" aria-selected="${x.id === ui.table}">${esc(x.name)}</button>`).join("")}</div>
      <div class="at-bar"><select aria-label="View">${t.views.map((v) => `<option value="${v.id}" ${v === view ? "selected" : ""}>☰ ${esc(v.name)}</option>`).join("")}</select><span>Hide fields</span><span class="${view.filter ? "on" : ""}">${view.filter ? "Filtered" : "Filter"}</span><span>Group</span><span class="${view.sort ? "on" : ""}">${view.sort ? "Sorted" : "Sort"}</span>${model.addLabel ? `<button class="add" type="button" data-add>${esc(model.addLabel)}</button>` : ""}</div>
      <div class="at-grid"><table><thead><tr><th></th>${t.fields.map((f) => `<th>${AT_ICON[f.type] || AT_ICON.text}${esc(f.name)}</th>`).join("")}</tr></thead><tbody>${rows.map((r, i) => `<tr class="${r._new ? "flash" : ""}" data-r="${r.id}"><td class="rn">${i + 1}</td>${t.fields.map((f, k) => `<td class="${k === 0 ? "prim" : ""} ${f.type === "currency" || f.type === "number" ? "num" : ""} ${f.type === "formula" ? "fx" : ""}">${atValue(f, typeof f.calc === "function" ? f.calc(r) : r[f.key])}</td>`).join("")}</tr>`).join("") || `<tr><td></td><td colspan="${t.fields.length}" style="color:#777b83">No records</td></tr>`}</tbody></table></div>
      <div class="at-foot"><span>${rows.length} record${rows.length === 1 ? "" : "s"}</span>${(view.sums || []).map(([label, fn]) => `<span>${esc(label)}: <b>${esc(fn(rows))}</b></span>`).join("")}</div></div>`;
    t.rows.forEach((r) => { delete r._new; });
    el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => { ui.table = b.dataset.t; airtable(el, model); }));
    el.querySelector(".at-bar select").addEventListener("change", (e) => { ui.views[ui.table] = e.target.value; airtable(el, model); });
    el.querySelector("[data-add]")?.addEventListener("click", () => model.onAdd && model.onAdd());
    el.querySelectorAll("tr[data-r]").forEach((tr) => tr.addEventListener("click", () => { ui.open = tr.dataset.r; expand(); }));
    function expand() {
      const r = t.rows.find((x) => x.id === ui.open);
      if (!r) return;
      const wrap = document.createElement("div");
      wrap.className = "at-modal";
      wrap.innerHTML = `<div class="at-dlg" role="dialog" aria-modal="true"><header><b>${esc(r[t.fields[0].key])}</b><button type="button" aria-label="Close">×</button></header><div class="fields">${t.fields.slice(1).map((f) => `<label>${esc(f.name)}${f.editable && f.options ? `<select data-k="${f.key}">${Object.keys(f.options).map((o) => `<option ${r[f.key] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>` : `<div>${atValue(f, typeof f.calc === "function" ? f.calc(r) : r[f.key]) || "&nbsp;"}</div>`}</label>`).join("")}</div>${model.recordActions ? `<footer>${model.recordActions(r).map((a, k) => `<button type="button" class="${a.primary ? "pri" : ""}" data-a="${k}">${esc(a.label)}</button>`).join("")}</footer>` : ""}</div>`;
      el.querySelector(".at").append(wrap);
      const close = () => { ui.open = null; wrap.remove(); airtable(el, model); };
      wrap.addEventListener("click", (e) => { if (e.target === wrap || e.target.closest("header button")) close(); });
      wrap.querySelectorAll("select[data-k]").forEach((s) => s.addEventListener("change", () => { r[s.dataset.k] = s.value; if (model.onEdit) model.onEdit(r, s.dataset.k, s.value); close(); }));
      if (model.recordActions) wrap.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { const a = model.recordActions(r)[Number(b.dataset.a)]; close(); a.run(r); }));
    }
    if (ui.open) expand();
    if (model.onRender) model.onRender(el);
  }

  // ---------- Gmail ----------
  function gmail(el, model) {
    const ui = (model._ui = model._ui || { folder: "Inbox", open: null });
    const folders = model.folders || ["Inbox", "Sent"];
    const list = model.messages.filter((m) => m.folder === ui.folder).sort((a, b) => b.ts - a.ts);
    const count = (f) => model.messages.filter((m) => m.folder === f && m.unread).length;
    const msg = ui.open && model.messages.find((m) => m.id === ui.open);
    el.innerHTML = `<div class="gm"><div class="gm-top"><span class="gm-logo">${I.gmail}Gmail</span><div class="gm-search">Search mail</div><span class="gm-me" style="--me:${model.me.color || "#0b57d0"}" title="${esc(model.me.email)}">${esc(initials(model.me.name))}</span></div>
      <nav class="gm-nav"><button class="gm-compose" type="button" tabindex="-1">✎ Compose</button>${folders.map((f) => `<button type="button" class="f ${f === ui.folder ? "on" : ""}" data-f="${esc(f)}"><span>${esc(f)}</span><span>${count(f) || ""}</span></button>`).join("")}</nav>
      <div class="gm-main">${msg ? `<div class="gm-msg"><button class="back" type="button">← Back to ${esc(ui.folder)}</button><h2>${esc(msg.subject)}<span>${esc(msg.folder)}</span></h2><div class="gm-from"><span class="av" style="--av:${msg.color || "#5f6368"}">${esc(initials(msg.folder === "Sent" ? model.me.name : msg.from))}</span><div><b>${esc(msg.folder === "Sent" ? model.me.name : msg.from)}</b> <small>&lt;${esc(msg.folder === "Sent" ? model.me.email : msg.fromEmail || "")}&gt;</small><br><small>to ${esc(msg.to || model.me.email)}</small></div><span class="t">${esc(msg.time)}</span></div><div class="gm-body">${msg.html}</div>${msg.attachments ? `<div class="gm-atts">${msg.attachments.map((a) => `<span class="gm-att"><i>${esc(a.type || "PDF")}</i>${esc(a.name)}</span>`).join("")}</div>` : ""}<div class="gm-reply"><span>↩ Reply</span><span>↪ Forward</span></div></div>` : list.length ? list.map((m) => `<div class="gm-row ${m.unread ? "unread" : ""} ${m._new ? "flash" : ""}" data-m="${m.id}" role="button" tabindex="0"><span class="who">${esc(m.folder === "Sent" ? `To: ${m.toName || m.to}` : m.from)}</span><span class="sub">${m.tag ? `<span class="tag">${esc(m.tag)}</span>` : ""}${esc(m.subject)} <span>– ${esc(m.snippet || "")}</span></span><span class="time">${esc(m.time)}</span></div>`).join("") : `<p class="gm-empty">No messages in ${esc(ui.folder)}.</p>`}</div></div>`;
    model.messages.forEach((m) => { delete m._new; });
    el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { ui.folder = b.dataset.f; ui.open = null; gmail(el, model); }));
    el.querySelectorAll("[data-m]").forEach((r) => { const open = () => { ui.open = r.dataset.m; const m = model.messages.find((x) => x.id === ui.open); m.unread = false; gmail(el, model); }; r.addEventListener("click", open); r.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); }); });
    el.querySelector(".gm-msg .back")?.addEventListener("click", () => { ui.open = null; gmail(el, model); });
    if (model.onRender) model.onRender(el);
  }

  // ---------- Slack ----------
  function slack(el, model) {
    const ui = (model._ui = model._ui || { ch: model.active });
    const msgs = model.msgs[ui.ch] || [];
    el.innerHTML = `<div class="sl"><nav class="sl-side"><div class="sl-ws">${esc(model.ws)}</div><small>Channels</small>${model.channels.map((c) => `<button type="button" class="${c === ui.ch ? "on" : ""} ${(model.unread || {})[c] && c !== ui.ch ? "unread" : ""}" data-c="${esc(c)}"># ${esc(c)}</button>`).join("")}</nav>
      <div class="sl-main"><div class="sl-head"># ${esc(ui.ch)} <small>${esc((model.topics || {})[ui.ch] || "")}</small></div><div class="sl-msgs">${msgs.length ? msgs.map((m) => `<div class="sl-msg ${m._new ? "flash" : ""}"><span class="av ${m.icon ? "" : "p"}" style="--a:${m.color || "#2bac76"}">${m.icon ? icon(m.icon) : esc(initials(m.name))}</span><div><div class="hd"><b>${esc(m.name)}</b>${m.app ? "<em>APP</em>" : ""}<small>${esc(m.time)}</small></div><div class="tx">${m.html}</div></div></div>`).join("") : '<p class="sl-empty">No messages yet. Alerts from the workflow will appear here.</p>'}</div><div class="sl-compose">Message #${esc(ui.ch)}</div></div></div>`;
    Object.values(model.msgs).flat().forEach((m) => { delete m._new; });
    if (model.unread) delete model.unread[ui.ch];
    el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { ui.ch = b.dataset.c; slack(el, model); }));
    const box = el.querySelector(".sl-msgs"); box.scrollTop = box.scrollHeight;
    if (model.onRender) model.onRender(el);
  }

  // ---------- Google Sheets ----------
  function sheets(el, model) {
    const letters = "ABCDEFGHIJKLMNOP";
    el.innerHTML = `<div class="gs"><div class="gs-top">${I.sheets}<div><b>${esc(model.title)}</b><small><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Data</span></small></div></div><div class="gs-tool"><span>↶ ↷</span><span>100%</span><span>₱ % .0 .00</span><span>Default (Arial)</span><span>10</span><span>B I S A</span></div><div class="gs-fx"><b>${esc(model.cell || "A1")}</b><span>${esc(model.formula || model.cols[0])}</span></div>
      <div class="gs-grid"><table><thead><tr><th></th>${model.cols.map((_, i) => `<th>${letters[i]}</th>`).join("")}</tr></thead><tbody><tr class="head"><td class="rh">1</td>${model.cols.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>${model.rows.map((r, i) => `<tr class="${r._new ? "flash" : ""}"><td class="rh">${i + 2}</td>${r.cells.map((v, k) => `<td class="${typeof v === "number" ? "num" : ""}" ${model.colWidths ? `style="min-width:${model.colWidths[k]}px"` : ""}>${esc(typeof v === "number" && model.fmt ? model.fmt(v, k) : v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="gs-tabs"><span>${esc(model.sheet || "Sheet1")}</span></div></div>`;
    model.rows.forEach((r) => { delete r._new; });
    if (model.onRender) model.onRender(el);
  }

  // ---------- Google Drive ----------
  function drive(el, model) {
    el.innerHTML = `<div class="gd"><div class="gd-top">${I.drive}<b>Drive</b></div><div class="gd-crumb">${model.path.map((p, i) => (i === model.path.length - 1 ? `<span>${esc(p)}</span>` : `${esc(p)} › `)).join("")}</div><div class="gd-list"><div class="gd-row head"><span>Name</span><span>Owner</span><span>Last modified</span></div>${model.items.length ? model.items.map((x) => `<div class="gd-row ${x._new ? "flash" : ""}"><span class="nm">${icon(x.icon || "folder")}${esc(x.name)}</span><small>${esc(x.owner || "me")}</small><small>${esc(x.modified || "")}</small></div>`).join("") : '<p class="gm-empty">This folder is empty.</p>'}</div></div>`;
    model.items.forEach((x) => { delete x._new; });
    if (model.onRender) model.onRender(el);
  }

  window.Stack = { I, icon, json, jsonBlock, delay, initials, bar, desk, modal, n8n, make, zapier, notion, trello, airtable, gmail, slack, sheets, drive };
})();
