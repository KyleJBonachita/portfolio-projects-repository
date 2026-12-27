/* Shared helpers for the portfolio demos. No dependencies. */
(function () {
  const params = new URLSearchParams(location.search);
  const shot = params.has("shot");
  if (shot) document.documentElement.classList.add("kit-shot");

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function rng(seed = 7) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (list, r = Math.random) => list[Math.floor(r() * list.length)];
  const int = (min, max, r = Math.random) => Math.floor(r() * (max - min + 1)) + min;

  let toastRegion;
  function toast(message, kind = "info", ms = 3200) {
    if (!toastRegion) {
      toastRegion = document.createElement("div");
      toastRegion.className = "kit-toasts";
      toastRegion.setAttribute("aria-live", "polite");
      document.body.appendChild(toastRegion);
    }
    const node = document.createElement("div");
    node.className = `kit-toast ${kind}`;
    node.textContent = message;
    toastRegion.appendChild(node);
    setTimeout(() => node.remove(), ms);
  }

  function download(filename, text, mime = "text/plain") {
    const url = URL.createObjectURL(new Blob([text], { type: `${mime};charset=utf-8` }));
    const link = Object.assign(document.createElement("a"), { href: url, download: filename });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(`Downloaded ${filename} (sample data)`, "ok");
  }

  async function copy(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = Object.assign(document.createElement("textarea"), { value: text });
      area.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    toast(label, "ok");
  }

  const csv = (rows) => rows.map((row) => row.map((cell) => {
    const value = String(cell ?? "");
    return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
  }).join(",")).join("\n");

  const pad = (n) => String(n).padStart(2, "0");
  const fmtDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fmtTime = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const fmtDateTime = (d) => `${fmtDate(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const daysAgo = (n, base = new Date()) => { const d = new Date(base); d.setDate(d.getDate() - n); return d; };
  const human = (d) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });

  // ---- Tiny SVG charts (responsive to their container width) ----
  function chartFrame(el, opts, draw) {
    const render = () => {
      const width = Math.max(260, el.clientWidth || 600);
      el.innerHTML = draw(width);
    };
    render();
    if (!el.__kitObserver && "ResizeObserver" in window) {
      let last = el.clientWidth;
      el.__kitObserver = new ResizeObserver(() => { if (Math.abs(el.clientWidth - last) > 4) { last = el.clientWidth; render(); } });
      el.__kitObserver.observe(el);
    }
    el.__kitRender = render;
  }

  function scaleMax(max) {
    if (max <= 0) return 4;
    const pow = 10 ** Math.floor(Math.log10(max));
    const n = max / pow;
    const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return step * pow;
  }

  function bars(el, { labels, series, stacked = false, height = 220, grid = "rgba(148,163,184,.18)", text = "#94a3b8", fmt = (v) => v, radius = 4 }) {
    chartFrame(el, {}, (W) => {
      const H = height, L = 40, R = 10, T = 12, B = 34;
      const iw = W - L - R, ih = H - T - B;
      const totals = labels.map((_, i) => stacked ? series.reduce((s, x) => s + (x.values[i] || 0), 0) : Math.max(...series.map((x) => x.values[i] || 0)));
      const max = scaleMax(Math.max(1, ...totals));
      const y = (v) => T + ih - (v / max) * ih;
      const band = iw / labels.length;
      const groupW = Math.min(band * 0.72, 46);
      let out = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">`;
      for (let k = 0; k <= 4; k++) {
        const v = (max / 4) * k, yy = y(v);
        out += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="${grid}"/><text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="${text}">${esc(fmt(Math.round(v)))}</text>`;
      }
      const every = Math.ceil(labels.length / Math.max(1, Math.floor(iw / 46)));
      labels.forEach((lab, i) => {
        const cx = L + band * i + band / 2;
        if (stacked) {
          let acc = 0;
          series.forEach((s) => {
            const v = s.values[i] || 0; if (!v) return;
            const y1 = y(acc + v), h = y(acc) - y1; acc += v;
            out += `<rect x="${cx - groupW / 2}" y="${y1}" width="${groupW}" height="${Math.max(0, h)}" fill="${s.color}" rx="1.5"><title>${esc(lab)} · ${esc(s.name)}: ${esc(fmt(v))}</title></rect>`;
          });
        } else {
          const bw = groupW / series.length;
          series.forEach((s, j) => {
            const v = s.values[i] || 0, yy = y(v);
            out += `<rect x="${cx - groupW / 2 + j * bw + 1}" y="${yy}" width="${Math.max(2, bw - 2)}" height="${Math.max(0, T + ih - yy)}" fill="${s.color}" rx="${radius}"><title>${esc(lab)} · ${esc(s.name)}: ${esc(fmt(v))}</title></rect>`;
          });
        }
        if (i % every === 0) out += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="10" fill="${text}">${esc(lab)}</text>`;
      });
      return out + "</svg>";
    });
  }

  function line(el, { labels, series, height = 220, grid = "rgba(148,163,184,.18)", text = "#94a3b8", area = true, fmt = (v) => v }) {
    chartFrame(el, {}, (W) => {
      const H = height, L = 40, R = 12, T = 12, B = 34;
      const iw = W - L - R, ih = H - T - B;
      const max = scaleMax(Math.max(1, ...series.flatMap((s) => s.values)));
      const x = (i) => L + (labels.length === 1 ? iw / 2 : (iw * i) / (labels.length - 1));
      const y = (v) => T + ih - (v / max) * ih;
      let out = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">`;
      for (let k = 0; k <= 4; k++) {
        const v = (max / 4) * k, yy = y(v);
        out += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="${grid}"/><text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="${text}">${esc(fmt(Math.round(v)))}</text>`;
      }
      series.forEach((s, j) => {
        const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
        if (area && j === 0) out += `<polygon points="${x(0)},${T + ih} ${pts.join(" ")} ${x(s.values.length - 1)},${T + ih}" fill="${s.color}" opacity=".14"/>`;
        out += `<polyline points="${pts.join(" ")}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
        s.values.forEach((v, i) => { out += `<circle cx="${x(i)}" cy="${y(v)}" r="2.8" fill="${s.color}"><title>${esc(labels[i])} · ${esc(s.name)}: ${esc(fmt(v))}</title></circle>`; });
      });
      const every = Math.ceil(labels.length / Math.max(1, Math.floor(iw / 52)));
      labels.forEach((lab, i) => { if (i % every === 0) out += `<text x="${x(i)}" y="${H - 12}" text-anchor="middle" font-size="10" fill="${text}">${esc(lab)}</text>`; });
      return out + "</svg>";
    });
  }

  function donut(el, { segments, size = 170, thickness = 24, center = "", sub = "", text = "#e5e7eb", muted = "#94a3b8" }) {
    const total = segments.reduce((s, x) => s + x.value, 0) || 1;
    const r = (size - thickness) / 2, c = 2 * Math.PI * r;
    let offset = 0;
    let out = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart"><g transform="rotate(-90 ${size / 2} ${size / 2})">`;
    segments.forEach((s) => {
      const len = (s.value / total) * c;
      out += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${thickness}" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}"><title>${esc(s.label)}: ${s.value}</title></circle>`;
      offset += len;
    });
    out += `</g><text x="50%" y="${size / 2 + 2}" text-anchor="middle" font-size="22" font-weight="700" fill="${text}">${esc(center)}</text><text x="50%" y="${size / 2 + 20}" text-anchor="middle" font-size="10.5" fill="${muted}">${esc(sub)}</text></svg>`;
    el.innerHTML = out;
  }

  // ---- Floating demo pill ----
  function mountPill() {
    if (shot) return;
    const body = document.body;
    const id = body.dataset.demo || "";
    const app = body.dataset.app || document.title;
    const home = body.dataset.home || "../../index.html";
    const pill = document.createElement("div");
    pill.className = "kit-pill";
    pill.innerHTML = `
      <a href="${home}${id ? `#${id}` : ""}" title="Back to all projects"><span aria-hidden="true">←</span><span class="kit-hide-min">All projects</span></a>
      <span class="kit-sep kit-hide-min" aria-hidden="true"></span>
      <button type="button" class="kit-info kit-hide-min" aria-expanded="false" aria-controls="kit-pop"><span class="kit-dot" aria-hidden="true"></span>Demo · sample data</button>
      <button type="button" class="kit-min" aria-label="Minimise demo bar" title="Minimise">–</button>`;
    const pop = document.createElement("div");
    pop.className = "kit-pop";
    pop.id = "kit-pop";
    pop.hidden = true;
    pop.innerHTML = `<strong>${esc(app)} — portfolio demo</strong>
      <p>${esc(body.dataset.about || "A recreation of a tool Kyle built on his own initiative at HCLTech Philippines to support NVIDIA GR00T robotics production. It runs entirely in your browser.")}</p>
      <p>${esc(body.dataset.sample || "All names, IDs, devices and numbers are fictional sample data. Nothing is sent or saved, and reloading the page resets it.")}</p>`;
    body.append(pill, pop);
    const info = pill.querySelector(".kit-info");
    info.addEventListener("click", () => { pop.hidden = !pop.hidden; info.setAttribute("aria-expanded", String(!pop.hidden)); });
    pill.querySelector(".kit-min").addEventListener("click", (event) => {
      const min = pill.classList.toggle("is-min");
      event.currentTarget.textContent = min ? "i" : "–";
      event.currentTarget.setAttribute("aria-label", min ? "Show demo bar" : "Minimise demo bar");
      pop.hidden = true;
    });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") pop.hidden = true; });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPill);
  else mountPill();

  window.Kit = { shot, esc, $, $$, sleep, rng, pick, int, toast, download, copy, csv, pad, fmtDate, fmtTime, fmtDateTime, daysAgo, human, bars, line, donut };
})();
