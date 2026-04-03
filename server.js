require("dotenv").config();
const express  = require("express");
const cors     = require("cors");
const helmet   = require("helmet");
const rateLimit = require("express-rate-limit");
const path     = require("path");
const fs       = require("fs");

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Middleware ─────────────────────────────────────────────────── */
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 5,
  message: { success: false, message: "Too many requests. Try again in 15 minutes." },
});

/* ── Data ───────────────────────────────────────────────────────── */
const messages = [];

const projects = [
  {
    id: 1,
    title: "Stock Price Prediction (LSTM)",
    description: "Deep learning model using stacked LSTM layers to predict stock prices based on historical data. Implements time-series forecasting with Python, Pandas & TensorFlow, integrates real-time data via yfinance API, and delivers predictions through an interactive Streamlit dashboard comparing predicted vs actual prices.",
    tags: ["Python", "TensorFlow", "Keras", "LSTM", "yfinance", "Streamlit", "Pandas"],
    github: "https://github.com/anthonysuman/stock-prediction",
    live: "",
    featured: true,
    year: 2024,
    icon: "📈",
  },
  {
    id: 2,
    title: "Disease Prediction System",
    description: "Machine learning system that predicts diseases from patient symptom inputs. Built with a Random Forest classifier trained on a symptom-based dataset. Features a clean Streamlit interface for real-time inference — users select symptoms and receive an instant diagnosis prediction.",
    tags: ["Python", "scikit-learn", "Random Forest", "Pandas", "Streamlit", "ML"],
    github: "https://github.com/anthonysuman/disease-prediction",
    live: "",
    featured: true,
    year: 2024,
    icon: "🏥",
  },
  {
    id: 3,
    title: "Movie Recommendation System",
    description: "Collaborative filtering recommendation engine built with Python. Implements cosine similarity on a user-item matrix built from the MovieLens dataset to recommend similar movies. Includes a popularity fallback and an interactive Streamlit UI for exploring recommendations.",
    tags: ["Python", "Pandas", "NumPy", "scikit-learn", "Cosine Similarity", "Streamlit"],
    github: "https://github.com/anthonysuman/movie-recommendation",
    live: "",
    featured: true,
    year: 2024,
    icon: "🎬",
  },
];

const skills = {
  aiml:        ["Supervised Learning", "Deep Learning", "Neural Networks", "NLP", "Model Evaluation"],
  frameworks:  ["TensorFlow", "PyTorch", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
  genai:       ["Prompt Engineering", "LLMOps", "RAG", "Model Fine-tuning", "OpenAI API", "Hugging Face"],
  webdev:      ["React.js", "Node.js", "HTML", "CSS", "JavaScript", "REST APIs"],
  tools:       ["Python", "SQL", "MySQL", "MongoDB", "Firebase", "AWS", "Docker", "VS Code", "Jupyter"],
};

/* ── API ────────────────────────────────────────────────────────── */
app.get("/api/projects", (req, res) => {
  let result = [...projects];
  if (req.query.featured === "true") result = result.filter(p => p.featured);
  res.json({ success: true, data: result, count: result.length });
});

app.get("/api/projects/:id", (req, res) => {
  const p = projects.find(p => p.id === parseInt(req.params.id));
  if (!p) return res.status(404).json({ success: false, message: "Not found" });
  res.json({ success: true, data: p });
});

app.get("/api/skills", (req, res) => {
  res.json({ success: true, data: skills });
});

app.post("/api/contact", contactLimiter, (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message)
    return res.status(400).json({ success: false, message: "All fields are required." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ success: false, message: "Invalid email address." });
  if (message.length < 10)
    return res.status(400).json({ success: false, message: "Message too short." });
  const msg = { id: messages.length + 1, name, email, subject, message, ts: new Date().toISOString() };
  messages.push(msg);
  console.log(`📩 #${msg.id} from ${msg.name} — ${msg.subject}`);
  res.json({ success: true, message: "Message received! I'll get back to you within 24 hours. 🚀" });
});

// ✅ FIXED: Resume download
app.get("/api/resume/download", (req, res) => {
  const resumePath = path.join(__dirname, "public", "assets", "resume.pdf");
  if (fs.existsSync(resumePath)) {
    res.setHeader("Content-Disposition", "attachment; filename=Anthony_Suman_A_Resume.pdf");
    res.setHeader("Content-Type", "application/pdf");
    return res.sendFile(resumePath);
  }
  res.status(404).json({ success: false, message: "Resume file not found in public/assets/resume.pdf" });
});

app.get("/api/health", (req, res) =>
  res.json({ success: true, status: "online", uptime: Math.floor(process.uptime()), ts: new Date().toISOString() })
);

// Catch-all → frontend
app.get("*", (req, res) =>
  res.sendFile(path.join(__dirname, "public", "index.html"))
);

app.listen(PORT, () => {
  const resumeExists = fs.existsSync(path.join(__dirname, "public", "assets", "resume.pdf"));
  console.log(`\n🌿 Portfolio running → http://localhost:${PORT}`);
  console.log(`   Resume PDF: ${resumeExists ? "✅ Found" : "❌ Missing — add to public/assets/resume.pdf"}`);
  console.log(`   Projects: ${projects.length} loaded\n`);
});

module.exports = app;
