# NVIDIA × HCLTech Project Repository

**Live site:** https://kylejbonachita.github.io/portfolio-projects-repository/

Tools I built on my own initiative at HCLTech Philippines to support NVIDIA's GR00T robotics production, all in one place. None of them were assigned: each one started with a problem I saw slowing production down. Every project has a card that shows how the tool looked, the problem it solved, why I built it and what it changed for production, plus an **interactive demo** that runs in the browser with sample data.

The directory is also featured in my portfolio's *Project Showcase* at https://kylejbonachita.github.io/#projects.

A second section, **School & data projects**, holds my own work outside the job: my BS Computer Science and high school theses and two data-quality reviews of public datasets, each rebuilt as an interactive demo.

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

## School & data projects

These are my own projects, not NVIDIA or HCLTech tools.

| Project | What it is | What the demo shows | Source |
| --- | --- | --- | --- |
| [Credit Card Anomaly Detection](https://kylejbonachita.github.io/portfolio-projects-repository/demos/credit-card-anomaly/) | My BS Computer Science thesis at Negros Oriental State University (2024): *Optimized OC-SVM Using Grid Search for Enhanced Credit Card Anomaly Detection* | A notebook you can re-run: a One-Class SVM that really trains in the browser on simulated transactions, an editable grid search with an F1 heatmap, the learned frontier and an alert threshold | Private |
| [RFID Attendance Management System](https://kylejbonachita.github.io/portfolio-projects-repository/demos/rfid-attendance/) | My high school thesis at Siquijor State College: a Java program, an Arduino and an RFID reader that recorded attendance in a central database, recreated from my past records | The gate display students see when they tap their ID (USB readers work too), and an office program styled like a Java desktop program: students, attendance logs, guardian texts and print-ready reports | Private |
| [Hotel Booking Record Review](https://kylejbonachita.github.io/portfolio-projects-repository/demos/hotel-booking-review/) | A Python check of 36,275 public hotel bookings | A data-cleaning tool: run both checks over 36,275 rows, filter to the 115 flagged bookings (37 impossible arrival dates, 78 zero-night stays) and fix them with an undo history | [Public](https://github.com/KyleJBonachita/kylebonachita-va-portfolio/blob/main/scripts/hotel_qa.py) |
| [Sales & Inventory Record Review](https://kylejbonachita.github.io/portfolio-projects-repository/demos/sales-inventory-review/) | A Python reconciliation of 128,975 order lines against a 9,271-row inventory list | A validation report: 15 checks with their real counts, why deleting repeated Order IDs would remove 8,597 real lines, and example rows to resolve | [Public](https://github.com/KyleJBonachita/kylebonachita-va-portfolio/blob/main/scripts/ecommerce_qa.py) |

<p>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/credit-card-anomaly/"><img src="assets/shots/credit-card-anomaly.webp" alt="Credit Card Anomaly Detection notebook: the learned frontier of the tuned model" width="49%"></a>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/rfid-attendance/"><img src="assets/shots/rfid-attendance.webp" alt="RFID Attendance demo: the gate display after a student taps in" width="49%"></a>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/hotel-booking-review/"><img src="assets/shots/hotel-booking-review.webp" alt="Hotel Booking Record Review demo: the 115 flagged bookings with a fix open" width="49%"></a>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/sales-inventory-review/"><img src="assets/shots/sales-inventory-review.webp" alt="Sales and Inventory Record Review demo: the validation report for the sales file" width="49%"></a>
</p>

## Automation systems

Five automations with n8n, Make, Zapier, Notion, Trello and Airtable. Each demo shows the automation tool next to the apps it updates, and runs every step with sample data.

| Project | What it is | What the demo shows | Built with |
| --- | --- | --- | --- |
| [RLD Resort Inquiry Autopilot](https://kylejbonachita.github.io/portfolio-projects-repository/demos/rld-inquiry-autopilot/) | An n8n workflow designed for my client RLD Resort's real reservation form | Submit an inquiry and watch the AI Agent sort it, a Notion lead and Trello card appear, the reply go out, events wait for approval in Slack, and the daily follow-up | n8n, AI Agent, Notion, Trello, Gmail, Slack |
| [Social Media Client Onboarding Kit](https://kylejbonachita.github.io/portfolio-projects-repository/demos/smm-onboarding-kit/) | A Zapier kit for social media managers | One intake form creates the Drive folder, brand brief, Notion client page and Trello checklist, then sends the welcome email and kickoff invite | Zapier, Google Forms, Docs, Drive, Notion, Trello, Gmail, Calendar, Slack |
| [B2B Client Billing Tracker](https://kylejbonachita.github.io/portfolio-projects-repository/demos/b2b-billing-tracker/) | An Airtable base with three Make scenarios for agencies with business clients | Monthly invoices as PDFs, a reminder router by days late, and payments marked from a webhook, with full or part payments | Make, Airtable, Google Docs, Gmail, Slack |
| [Content Calendar Autopilot](https://kylejbonachita.github.io/portfolio-projects-repository/demos/content-calendar/) | A Notion content calendar with client approval and auto-publishing | Send a post for approval, approve it from the client's inbox, then watch it go live on the Facebook and Instagram replicas | Notion, Make, Gmail, Facebook, Instagram, Slack |
| [RLD Resort Weekly Report](https://kylejbonachita.github.io/portfolio-projects-repository/demos/weekly-report/) | An n8n workflow that reports on RLD Resort's week of inquiries | A Monday email with numbers, a chart and a summary calculated from the Notion rows, plus Slack, Notion and Google Sheets copies | n8n, Notion, QuickChart, Gmail, Slack, Google Sheets |

<p>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/rld-inquiry-autopilot/"><img src="assets/shots/rld-inquiry-autopilot.webp" alt="RLD Resort Inquiry Autopilot: the n8n workflow waiting for approval in Slack" width="49%"></a>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/smm-onboarding-kit/"><img src="assets/shots/smm-onboarding-kit.webp" alt="Social Media Client Onboarding Kit: the Zapier steps after a new client signs up" width="49%"></a>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/b2b-billing-tracker/"><img src="assets/shots/b2b-billing-tracker.webp" alt="B2B Client Billing Tracker: the Make invoicing scenario and the Airtable base" width="49%"></a>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/content-calendar/"><img src="assets/shots/content-calendar.webp" alt="Content Calendar Autopilot: the Make publishing scenario and the Notion calendar" width="49%"></a>
  <a href="https://kylejbonachita.github.io/portfolio-projects-repository/demos/weekly-report/"><img src="assets/shots/weekly-report.webp" alt="RLD Resort Weekly Report: the n8n workflow and the Monday email" width="49%"></a>
</p>

## About the demos

- Each demo is a **recreation** of the original tool's interface and main workflow. They were written from scratch for this portfolio.
- All names, emails, IDs, serial numbers, devices, floor layouts and numbers are **fictional sample data**. No NVIDIA or HCLTech source code, internal data, credentials or internal links are included.
- In the two data-quality demos, the totals are the real results from my scripts on public datasets; the rows are synthetic stand-ins or invented examples. The thesis notebook uses the same method as the thesis; only its data are simulated samples, so the exact numbers differ. The RFID demo was recreated from my past records of the original system; its students, card numbers and phone numbers are fictional, and it isn't an official Siquijor State College system.
- In the automation demos, the n8n, Make, Zapier, Notion, Trello, Airtable, Gmail and Slack screens are replicas drawn in the browser. The logic runs for real on sample data; nothing is sent to those services. RLD Resort's visit types, rooms and contact channels are its real public details; its guests are fictional.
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
demos/shared/stack.*     Automation demos: the n8n, Make and Zapier editors and the apps they update
scripts/                 Screenshot generator (Playwright Chromium)
```

## License

Code is released under the MIT License. See [LICENSE](LICENSE).
