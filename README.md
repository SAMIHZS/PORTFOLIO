# Shaik Sami Hassan – Cybersecurity Portfolio 🛡️

## 📝 Overview
A highly professional, responsive, and recruiter-friendly single-page cybersecurity portfolio website. This space showcases practical experience, technical projects, academic progress, and key industry certifications.

* **Live Website:** [https://samihzs.in](https://samihzs.in)
* **GitHub Repository:** [https://github.com/SAMIHZS/PORTFOLIO](https://github.com/SAMIHZS/PORTFOLIO)

---

## 🧭 Portfolio Sections
The single-page portfolio is neatly organized into the following segments:
- **About:** Personal introduction, career aspirations, and current educational focus.
- **Experience:** Chronological professional journey (Deloitte, SIH 2025, Cyber Intern, etc.).
- **Skills:** Categorized core competencies including defensive/offensive tools, VAPT, SOC, networks, and systems.
- **Projects:** Interactive list of curated open-source projects with active GitHub repository links.
- **Certifications:** Interactive lightbox gallery showcasing professional security achievements.
- **Achievements:** Academic highlights, hackathons, and TryHackMe platform status.
- **Contact:** Clean, functional contact options including LinkedIn, GitHub, and email.

---

## 🛠️ Tech Stack
* **HTML5:** Clean, accessible semantic architecture with complete SEO, Open Graph, and Twitter metadata.
* **Vanilla CSS3:** 100% bespoke design system without any CSS frameworks or runtime CDN bloat (`style.css`, `components.css`, `responsive.css`).
* **Vanilla JavaScript (ES6+):** Zero-dependency interactive logic (`assets/js/main.js`) handling accessible navigation, scroll spy, live email copy, and a responsive certificate lightbox modal.
* **Hosting Platform:** GitHub Pages with custom domain routing (`samihzs.in`).

---

## ✨ Features
* **Zero Frameworks & Zero CDN Bloat:** High performance, instant loading, fully compliant with strict CSP and offline viewing.
* **Refined Dark Architecture:** Minimalist, charcoal-palette aesthetic inspired by high-end design (`raifkaya.nl`), avoiding neon stereotypes.
* **Recruiter-Focused Positioning:** Accurate, evidence-backed representation as a *Cybersecurity Student & Enthusiast*.
* **Dedicated Case-Study Pages:** Deep-dive case studies for 4 featured security projects with architectures, findings, and technical verification.
* **Interactive Accessible Lightbox:** Full-screen modal for 12 extracted and verified certificate credentials with zoom and arrow/touch navigation.
* **Responsible SARA AI Privacy:** Strict preservation of personal project boundaries without leaking internal workflows or models.
* **Bulletproof Responsiveness:** Tested and verified across 360px, 390px, 768px, 1024px, and 1440px+ viewport widths.

---

## 🌟 Project Structure
```text
PORTFOLIO/
├── index.html                  # Reconstructed homepage
├── 404.html                    # Custom branded 404 error page
├── robots.txt                  # Production search engine instructions
├── sitemap.xml                 # XML Sitemap with all routes
├── CNAME                       # Custom domain routing (samihzs.in)
├── favicon.ico                 # Multi-resolution root favicon
│
├── projects/                   # Dedicated Project Case Studies
│   ├── sih2026.html            # SIH 2026 Privacy-Preserving Browser AI Assistant
│   ├── vulnerability-assessment.html # Website Security Assessment (Future Interns CS-01)
│   ├── email-security-analysis.html  # Email Forensics & Phishing (Future Interns CS-02)
│   └── api-security-analysis.html    # API Security Risk Analysis (Future Interns CS-03)
│
├── assets/                     # Production static assets
│   ├── css/
│   │   ├── style.css           # Tokens, reset, base typography & utility classes
│   │   ├── components.css      # Header, cards, timeline, skills, case-study styles
│   │   └── responsive.css      # Viewport media queries & mobile drawer navigation
│   ├── js/
│   │   └── main.js             # Mobile menu, scroll spy, modal, email copy
│   ├── images/
│   │   ├── certifications/     # 12 verified credentials (WebP + high-res JPEG)
│   │   ├── profile/            # Profile photo
│   │   └── icons/              # Favicon and device icons
│   └── resume/
│       └── resume.pdf          # Professional candidate resume
└── .gitignore                  # Git hygiene and sensitive file exclusion
```

---

## 💻 Local Development
To run this project locally without any dependencies:

### Step 1: Clone the repository
```bash
git clone https://github.com/SAMIHZS/PORTFOLIO.git
cd PORTFOLIO
```

### Step 2: Start a local server
Start a lightweight web server from the project root:

**Using Python (Recommended):**
```bash
python -m http.server 8000
```

**Using Node.js (Alternative):**
```bash
npm install -g local-server
local-server
```

### Step 3: Open in browser
Navigate to `http://localhost:8000` in your web browser.

---

## 🚀 Deployment Info
This portfolio is hosted for free using **GitHub Pages** integrated with a custom domain name:
* **Custom Domain:** `samihzs.in`
* **Routing:** Handled automatically by the root-level `CNAME` file.
* **SSL/HTTPS:** Provided and managed securely by GitHub Pages with automatically generated Let's Encrypt certificates.
