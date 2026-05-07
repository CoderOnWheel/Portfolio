# Mihir Shirsath — Portfolio

A modern, dark-mode personal portfolio built with **React**.  
No Tailwind required — pure CSS-in-JS with CSS variables for theming.

---

## 📁 Folder Structure

```
mihir-portfolio/
├── public/
│   └── index.html              ← HTML shell + Google Fonts
│   └── Mihir_Shirsath_Resume.pdf  ← (add your actual resume here)
│
├── src/
│   ├── index.js                ← React entry point
│   ├── App.jsx                 ← Root: scroll tracking, layout
│   │
│   ├── data/                   ← ✏️ Edit these to update content
│   │   ├── config.js           ← Name, email, links, resume URL
│   │   ├── skills.js           ← Tech stack categories
│   │   ├── projects.js         ← Project cards (problem/approach/impact)
│   │   ├── experience.js       ← Work history
│   │   └── certifications.js  ← Certs + status
│   │
│   ├── hooks/
│   │   └── useScrollReveal.js  ← Scroll animation hook
│   │
│   ├── components/             ← Reusable UI pieces
│   │   ├── Navbar.jsx
│   │   ├── ScrollBtn.jsx
│   │   ├── SectionTitle.jsx
│   │   └── Footer.jsx
│   │
│   ├── sections/               ← One file per page section
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Resume.jsx
│   │   ├── Certifications.jsx
│   │   └── Contact.jsx
│   │
│   └── styles/
│       └── global.css          ← CSS variables, reset, animations
│
├── package.json
└── README.md
```

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm start
```

---

## 🌐 Deploy to Vercel (Free, Recommended)

```bash
# Install Vercel CLI once
npm install -g vercel

# Deploy from the project root
vercel

# Follow the prompts — your site is live in ~60 seconds!
```

Or connect your GitHub repo directly at https://vercel.com/new for auto-deploys on every push.

---

## ✏️ How to Update Your Content

All content lives in `src/data/`. You never need to touch the section files.

| File | What to edit |
|------|-------------|
| `config.js` | Name, email, GitHub, LinkedIn, resume URL |
| `skills.js` | Tech stack categories and items |
| `projects.js` | Project title, stack, problem, approach, impact |
| `experience.js` | Work history, bullet points |
| `certifications.js` | Cert names, issuer, status |

---

## 📬 Google Sheets Contact Form Setup

The contact form sends submissions to a Google Sheet and auto-replies to the user.

### Step 1 — Create the Google Sheet
1. Go to https://sheets.new
2. Name columns: `Timestamp | Name | Email | Message`

### Step 2 — Create the Apps Script
1. In your Sheet → **Extensions → Apps Script**
2. Delete existing code and paste:

```javascript
function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Save to sheet
  sheet.appendRow([
    e.parameter.timestamp,
    e.parameter.name,
    e.parameter.email,
    e.parameter.message
  ]);

  // Auto-reply to the person who submitted
  GmailApp.sendEmail(
    e.parameter.email,
    "Thanks for reaching out, Mihir will be in touch!",
    `Hi ${e.parameter.name},\n\nThank you for your message! I've received it and will get back to you within 24 hours.\n\nBest regards,\nMihir Shirsath\n${CONFIG_EMAIL}`
  );

  return ContentService.createTextOutput("OK");
}
```

3. Replace `CONFIG_EMAIL` with your actual email string, e.g. `"mihirshirsath2308@gmail.com"`.

### Step 3 — Deploy as Web App
1. Click **Deploy → New Deployment**
2. Type: **Web app**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. Click **Deploy** → copy the Web App URL

### Step 4 — Add URL to portfolio
Open `src/data/config.js` and replace:
```js
googleSheetWebAppUrl: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",
```
with your actual URL.

---

## 📄 Adding Your Resume PDF

1. Copy your PDF into the `public/` folder:
   ```
   public/Mihir_Shirsath_Resume.pdf
   ```
2. In `src/data/config.js`, set:
   ```js
   resumeUrl: "/Mihir_Shirsath_Resume.pdf",
   ```

The download button in the Resume section will now serve the real file.

---

## 🎨 Changing Colors / Fonts

All design tokens live in `src/styles/global.css` under `:root {}`.  
Change `--cyan`, `--violet`, `--bg`, etc. to retheme the entire site.

```css
:root {
  --cyan:   #00d4ff;   /* primary accent */
  --violet: #a78bfa;   /* secondary accent */
  --bg:     #050a14;   /* background */
  ...
}
```
