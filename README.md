# Waitematā Web — Auckland Local Web Studio

Live websites, interactive restaurant menus, and mobile-first pages for Auckland small businesses.

## Repo Layout

```text
Waitemata-Web/
├── index.html                           ← Main agency site (GitHub Pages root)
├── styles.css                           ← Agency stylesheet
├── script.js                            ← Interactive nav, FAQ & copy-email widget
├── assets/
│   ├── waitemata-web-logo.png           ← 512x512 PNG logo (Google account / socials)
│   ├── waitemata-web-logo-email.png     ← 144x144 PNG logo (Gmail HTML signature)
│   ├── waitemata-web-logo-alt.png       ← Alternate WW interlocking monogram PNG
│   ├── logo.svg / logo-dark.svg         ← Vector header/footer wordmarks
│   └── favicon.svg                      ← Browser tab icon
├── demos/
│   ├── restaurant-cafe/index.html       ← Kauri Kitchen (Interactive Mobile Menu Demo)
│   ├── tradie-plumbing/index.html       ← Harbourside Plumbing & Gas (Tradie Demo)
│   ├── auto-mechanic/index.html         ← Onehunga Precision Auto (Mechanic Demo)
│   └── barber-studio/index.html         ← Waitematā Cuts Co. (Barbershop Demo)
├── business/
│   ├── CNAME-AND-GITHUB-PAGES.md        ← Exact GitHub Pages & DNS CNAME instructions
│   ├── email-signature.html             ← Interactive Gmail Signature ("email tag") builder
│   ├── DRAFT-EMAILS.md                  ← Stat-backed ready-to-send outreach emails
│   ├── OUTREACH-SCRIPTS.md              ← SMS, phone, DM & follow-up scripts
│   ├── LAUNCH-PLAYBOOK.md               ← $0 launch guide & NZ sole trader basics
│   └── PROPOSAL-AND-AGREEMENT.md        ← 1-page NZ quote & onboarding checklist
└── leads/
    ├── auckland-leads.csv               ← 21 researched Auckland leads (spreadsheet)
    └── AUCKLAND-LEADS-REPORT.md         ← Detailed lead breakdown & pitch angles
```

> **Privacy tip:** Before pushing to a *public* GitHub repository, consider moving `leads/` and `business/` outside the public web repo (or adding them to `.gitignore`) so prospective clients can't browse your outreach scripts and lead list on GitHub!
