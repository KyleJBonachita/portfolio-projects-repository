# NVIDIA × HCLTech Project Repository

**Live site:** https://kylejbonachita.github.io/portfolio-projects-repository/

Tools I built on my own initiative at HCLTech Philippines to support NVIDIA's GR00T robotics production, all in one place. None of them were assigned: each one started with a problem I saw slowing production down. Every project has a card that shows how the tool looked, the problem it solved, why I built it and what it changed for production, plus an **interactive demo** that runs in the browser with sample data.

The directory is also featured in my portfolio's *Project Showcase* at https://kylejbonachita.github.io/#projects.

## Projects

| Project | Area | Type | What it does | Source |
| --- | --- | --- | --- | --- |
| [NVGS Ticketing Server](https://kylejbonachita.github.io/portfolio-projects-repository/demos/nvgs-ticketing/) | Support & ticketing | Django web platform | An on-premises Django and PostgreSQL ticketing platform that carries the team's ticket workflow onto a dedicated server. | [Public](https://github.com/KyleJBonachita/NVGS-Server) |
| [Production Equipment Floor Map](https://kylejbonachita.github.io/portfolio-projects-repository/demos/floor-map/) | Assets & equipment | Apps Script web app | An interactive map of the production floor showing every workstation, its equipment, health status and daily audit. | Private |
| [Session Segregator](https://kylejbonachita.github.io/portfolio-projects-repository/demos/session-segregator/) | Data collection tools | Python desktop app | A desktop tool that splits a recorded session into LI 1 and LI 2 folders and fixes every episode's description in one guided flow. | [Public](https://github.com/KyleJBonachita/groot-session-description-fixer) |
| [NVIDIA Session Hub](https://kylejbonachita.github.io/portfolio-projects-repository/demos/session-hub/) | Session & workflow hubs | Apps Script web app | One form that writes each finished session to the BOB, Output Tracker and Meshcat Tracker sheets at the same time. | [Public](https://github.com/KyleJBonachita/nvidia-session-hub) |
| [Gery the Gr00t Robot Assistant](https://kylejbonachita.github.io/portfolio-projects-repository/demos/gery-assistant/) | Support & ticketing | Node.js service | A support chatbot that answers from approved SOPs, shows its source, and walks technicians through troubleshooting one check at a time. | [Public](https://github.com/KyleJBonachita/NVGS-Server/tree/main/Chatbot_Gery_the_Robot_Assistant) |
| [iPhone Pair Tracker](https://kylejbonachita.github.io/portfolio-projects-repository/demos/iphone-pair-tracker/) | Assets & equipment | Apps Script web app | A custody tracker for production iPhone pairs: QR checkout, returns with inspection, issues, end-of-shift audits and Teams reports. | Private |
| [NVIDIA Asset Management Portal](https://kylejbonachita.github.io/portfolio-projects-repository/demos/asset-portal/) | Assets & equipment | Apps Script web app | An inventory portal for production equipment: registration with smart suggestions, action queues, assignments and management summaries. | Private |
| [Asset Accountability Form](https://kylejbonachita.github.io/portfolio-projects-repository/demos/accountability-form/) | Assets & equipment | Apps Script web app | A digital accountability form for issued equipment that captures a signature, generates the signed PDF and supports quarterly verification. | Private |
| [Gr00t Ticketing System](https://kylejbonachita.github.io/portfolio-projects-repository/demos/gr00t-ticketing/) | Support & ticketing | Apps Script web app | A downtime and support ticketing system for the robotics floor, with operations dashboards, analytics and Teams notifications. | Private |
| [Universal Session Hub](https://kylejbonachita.github.io/portfolio-projects-repository/demos/universal-session-hub/) | Session & workflow hubs | Apps Script web app | A multi-project session tracker with one intake form, per-project routing and live operator and project statistics. | Private |
| [Trajectory Audit Exporter](https://kylejbonachita.github.io/portfolio-projects-repository/demos/trajectory-audit-exporter/) | Data collection tools | Apps Script web app | A QA tool that scans session folders and writes one audit row per trajectory, without duplicates and without touching the source files. | Private |
| [NVIDIA Session Inspector](https://kylejbonachita.github.io/portfolio-projects-repository/demos/session-inspector/) | Data collection tools | Apps Script web app | An inspector that checks session folders for trajectory counts, missing video or data files, wrong descriptions, durations and duplicates. | Private |
| [Foot Pedal Configurator](https://kylejbonachita.github.io/portfolio-projects-repository/demos/foot-pedal-configurator/) | Data collection tools | Python desktop app | A plug-and-play Ubuntu tool that detects a foot pedal, learns each pedal press and maps it to a key, combo or macro. | [Public](https://github.com/KyleJBonachita/gr00t-foot-pedal-configurator) |
| [Gr00t Robotics Hub](https://kylejbonachita.github.io/portfolio-projects-repository/demos/robotics-hub/) | Session & workflow hubs | Apps Script web app | A central page for every robotics sheet, form and web tool, with resource submissions, AI-drafted descriptions and approvals. | Private |
| [NVIDIA Timekeeping](https://kylejbonachita.github.io/portfolio-projects-repository/demos/time-logger/) | Session & workflow hubs | Apps Script web app | One-click activity time logging (setup, collection, troubleshooting, breaks and more) with role-based dashboards. | Private |
| [Task Progress Dashboard](https://kylejbonachita.github.io/portfolio-projects-repository/demos/task-dashboard/) | Dashboards & reporting | Apps Script web app | A collection-progress dashboard with targets, LI 1 and LI 2 splits, episode integrity checks and an output calculator. | Private |
| [Phase 3 Performance Dashboard](https://kylejbonachita.github.io/portfolio-projects-repository/demos/phase3-dashboard/) | Dashboards & reporting | Apps Script web app | A fast, read-only view of performance tabs, with cached loading, a date selector and clean formatting. | Private |
| [GlobalProtect Helper](https://kylejbonachita.github.io/portfolio-projects-repository/demos/globalprotect-helper/) | Support & ticketing | PySide6 desktop app | A Windows and Ubuntu desktop app that lets production users connect, check, repair and switch their VPN client without terminal commands. | Private |
| [Morning Tech Team Reminder](https://kylejbonachita.github.io/portfolio-projects-repository/demos/teams-reminder/) | Support & ticketing | Power Automate flow | A scheduled Power Automate flow that posts an Adaptive Card in Teams every weekday morning so the Tech Team logs its daily work. | Private |
| [Performance Appraisal Maker](https://kylejbonachita.github.io/portfolio-projects-repository/demos/appraisal-maker/) | Dashboards & reporting | Apps Script web app | A small tool that turns appraisal scores into consistent, ready-to-paste AI prompts for performance and behaviour write-ups. | Private |

## About the demos

- Each demo is a **recreation** of the original tool's interface and main workflow. They were written from scratch for this portfolio.
- All names, emails, IDs, serial numbers, devices, floor layouts and numbers are **fictional sample data**. No NVIDIA or HCLTech source code, internal data, credentials or internal links are included.
- Nothing is sent or saved. Reloading a demo resets it.
- "Source" links go only to my own public repositories. The other tools live in private repositories.
- NVIDIA, GR00T and HCLTech are trademarks of their owners. They are named only to describe where this work was done.

## How it's built

Plain HTML, CSS and JavaScript. There is no build step, and GitHub Pages serves the files as they are.

```
index.html               Project directory (cards, filters, search, details pop-up)
data/projects.js         Project content: issue, motivation, impact, stack, links
assets/css, assets/js    Directory styles and script
assets/shots/*.webp      1280×800 screenshots used by the directory
assets/thumbs/*.webp     800×500 thumbnails used by the main portfolio's pop-up
demos/<id>/index.html    One self-contained demo per project
demos/shared/kit.*       Shared demo helpers: back-to-projects pill, toasts, CSV download, small SVG charts
scripts/                 Screenshot generator (Playwright Chromium)
```

### Run locally

Open `index.html` in a browser, or serve the folder:

```
npx.cmd http-server . -p 8080
```

### Add or update a project

1. Add an entry to `data/projects.js`.
2. Create `demos/<id>/index.html`. Copy a similar demo and include `../shared/kit.css` and `../shared/kit.js`.
3. Regenerate the screenshots with Playwright's Chromium:

   ```
   npm.cmd install
   npm.cmd run shots -- <id>
   ```

4. If the project should also appear in the portfolio pop-up, add it to `nvidiaProjects` in the main portfolio's `src/data.js`, and copy `assets/thumbs/<id>.webp` to its `public/assets/nvidia-projects/` folder.

## License

Code is released under the MIT License. See [LICENSE](LICENSE).
