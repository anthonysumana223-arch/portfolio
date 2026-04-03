# 🌿 Anthony Suman A — Portfolio

## 📁 Final Folder Structure
```
anthony-portfolio/
├── server.js                 ← Express backend
├── package.json
├── Procfile                  ← For Railway/Render deploy
├── .gitignore
├── README.md
└── public/
    ├── index.html            ← Full frontend (all-in-one)
    └── assets/
        └── resume.pdf        ← ✅ Your resume (already included)
```

---

## 🚀 Run Locally

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## ✏️ Personalise (5 things to update in index.html)

Search and replace these 4 values in `public/index.html`:

| Find | Replace with |
|---|---|
| `github.com/anthonysuman` | Your real GitHub profile URL |
| `anthonysuman@email.com` | Your real email address |
| The two `href="#"` footer links | Your GitHub & LinkedIn URLs |

In `server.js` — update the `github:` field in each project with your real repo URLs.

---

## 🌐 DEPLOY — Best Option: Railway (FREE, 2 minutes)

### Step 1 — Push to GitHub
Open VS Code terminal and run:
```bash
cd anthony-portfolio
git init
git add .
git commit -m "portfolio v1"
```
Then create a new repo on GitHub (github.com → New Repository → name it `portfolio`), then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### Step 2 — Deploy on Railway
1. Go to **https://railway.app**
2. Click **"Start a New Project"**
3. Click **"Deploy from GitHub repo"**
4. Select your `portfolio` repo
5. Railway auto-detects Node.js — click **"Deploy Now"**
6. Wait ~2 minutes for build to complete
7. Go to **Settings → Networking → Generate Domain**
8. Your live URL: `https://yourname.up.railway.app` 🎉

### Step 3 — Update your portfolio URL in your resume
Once deployed, open your `resume.pdf` and add the live URL to the "Portfolio Website" field.

---

## 🌐 Alternative: Render (also FREE)
1. Go to **https://render.com** → New → Web Service
2. Connect GitHub → select your repo
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Click **Create Web Service** → live in ~3 min

---

## 🔌 API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Returns your 3 projects |
| GET | `/api/skills` | Returns skill categories |
| POST | `/api/contact` | Contact form (rate-limited) |
| GET | `/api/resume/download` | Downloads resume PDF |
| GET | `/api/health` | Server health check |

---

## ✅ What's Fixed in This Version
- Resume download now works correctly
- Projects always visible (hardcoded fallback — no server needed)
- All real data from your actual resume PDF
- Real education: CHRIST University, B.Tech AIML (2023–2027)
- Real certificates: Infosys, Deloitte, GeeksforGeeks
- Live interactive demo in each project card
- TradingView live stock chart (AAPL, TSLA, any symbol)
