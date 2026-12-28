// Regenerates assets/shots/<id>.webp (1280x800) and assets/thumbs/<id>.webp (800x500) from the demos.
// Usage: npm.cmd install   then   npm.cmd run shots            (all projects)
//        npm.cmd run shots -- floor-map,gery-assistant          (only these)
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.resolve(__dirname, "..");
const only = process.argv[2] ? process.argv[2].split(",") : null;

// Optional steps that put a demo into a representative state before the screenshot.
const PREP = {
  "session-hub": [["click", "#fill"], ["wait", 300], ["eval", "window.scrollTo(0,0)"]],
  "accountability-form": [["click", "#sample"], ["wait", 300], ["eval", "window.scrollTo(0,0)"]],
  "session-segregator": [["wait", 300], ["click", "#seg"], ["wait", 1900], ["click", "#fix"], ["wait", 1600], ["click", '[data-ep="episode_000003"]'], ["wait", 300]],
  "trajectory-audit-exporter": [["wait", 2800]],
  "session-inspector": [["wait", 3800], ["eval", "window.scrollTo(0,0)"]],
  "phase3-dashboard": [["wait", 1400]],
  "gery-assistant": [["wait", 1800]],
  "globalprotect-helper": [["eval", 'installMode = "cli"; setStatus("Connected"); setMode(); log("$ globalprotect connect --portal vpn.example.com"); log("Connected.");']],
  "gr00t-ticketing": [["wait", 600]],
  "hotel-booking-review": [["wait", 1500]],
  "sales-inventory-review": [["wait", 600]],
  "credit-card-anomaly": [["wait", 2500], ["eval", "document.querySelector('.cell[data-i=\"15\"]').scrollIntoView({ block: 'start' })"], ["wait", 300]],
  "rfid-attendance": [["wait", 900]],
  "rld-inquiry-autopilot": [["wait", 1800]],
  "smm-onboarding-kit": [["wait", 1800]],
  "b2b-billing-tracker": [["wait", 1800]],
  "content-calendar": [["wait", 1800]],
  "weekly-report": [["wait", 1800]],
};

function loadProjects() {
  const ctx = {};
  new Function("window", fs.readFileSync(path.join(ROOT, "data", "projects.js"), "utf8"))(ctx);
  return [...ctx.PROJECTS, ...(ctx.MORE_PROJECTS || []), ...(ctx.AUTOMATION_PROJECTS || [])];
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const converter = await browser.newPage();
    for (const project of loadProjects()) {
      if (only && !only.includes(project.id)) continue;
      const url = pathToFileURL(path.join(ROOT, "demos", project.id, "index.html")).href + "?shot=1";
      await page.goto(url, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      for (const [action, arg] of PREP[project.id] || []) {
        if (action === "click") await page.click(arg);
        else if (action === "wait") await page.waitForTimeout(arg);
        else if (action === "eval") await page.evaluate(arg);
      }
      await page.waitForTimeout(400);
      const png = (await page.screenshot({ type: "png" })).toString("base64");
      const out = await converter.evaluate(async (b64) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const encode = (w, h, q) => {
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, w, h);
          return canvas.toDataURL("image/webp", q).split(",")[1];
        };
        return { shot: encode(1280, 800, 0.84), thumb: encode(800, 500, 0.8) };
      }, png);
      fs.writeFileSync(path.join(ROOT, "assets", "shots", `${project.id}.webp`), Buffer.from(out.shot, "base64"));
      fs.writeFileSync(path.join(ROOT, "assets", "thumbs", `${project.id}.webp`), Buffer.from(out.thumb, "base64"));
      console.log(`saved ${project.id}`);
    }
  } finally {
    await browser.close();
  }
})();
