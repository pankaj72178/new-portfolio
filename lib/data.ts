// Single source of truth for the portfolio content.
export const profile = {
  name: "Pankaj Kumar",
  firstName: "Pankaj",
  roles: ["Full-Stack Developer", "AI/ML Explorer", "DSA Problem-Solver", "Curious Builder"],
  headline: "I build things for the web.",
  subheadline:
    "CSE @ NIT Durgapur · Full-stack developer turning ideas into fast, polished products — and diving deep into AI/ML and Data Science.",
  location: "Sitamarhi, Bihar, India",
  email: "pankaj721784@gmail.com",
  // Update these if your handles differ.
  socials: {
    github: "https://github.com/pankaj72178",
    linkedin: "https://www.linkedin.com/in/pankaj-kumar721/",
    codechef: "https://www.codechef.com/users/pankaj72178",
  },
  badges: ["3⭐ CodeChef", "NIT Durgapur", "Open to internships"],
};

export const about = {
  paragraphs: [
    "Curiosity is my default setting. The question I keep coming back to — “How does this actually work?” — is what pulled me into software, and it’s what keeps me building every single day.",
    "I’ve focused on a genuine full-stack foundation — React on the frontend, Node/Express + MongoDB on the backend — while sharpening problem-solving through DSA in Python and C. Right now I’m going deeper into Data Science: working with data, drawing insights, and building things that make smarter decisions.",
    "What I enjoy most is the moment an idea becomes a working project — debugging until it clicks, competing in coding challenges, and shipping with people in hackathons and tech communities.",
  ],
  stats: [
    { value: "3⭐", label: "CodeChef" },
    { value: "9.24", label: "CGPA @ NIT DGP" },
    { value: "7+", label: "Shipped projects" },
    { value: "20+", label: "Technologies" },
  ],
};

export type Tech = { name: string; color: string };
export const techStack: Tech[] = [
  { name: "React", color: "#61dafb" },
  { name: "Next.js", color: "#ffffff" },
  { name: "TypeScript", color: "#3178c6" },
  { name: "JavaScript", color: "#f7df1e" },
  { name: "Node.js", color: "#3c873a" },
  { name: "Express", color: "#cccccc" },
  { name: "MongoDB", color: "#47a248" },
  { name: "Tailwind", color: "#38bdf8" },
  { name: "Python", color: "#3776ab" },
  { name: "Pandas", color: "#e70488" },
  { name: "NumPy", color: "#4dabcf" },
  { name: "scikit-learn", color: "#f7931e" },
  { name: "XGBoost", color: "#189fdd" },
  { name: "PyTorch", color: "#ee4c2c" },
  { name: "TensorFlow", color: "#ff6f00" },
  { name: "Transformers", color: "#ffd21e" },
  { name: "Embeddings", color: "#22d3ee" },
  { name: "RAG pipelines", color: "#a78bfa" },
  { name: "Jupyter", color: "#f37626" },
  { name: "Streamlit", color: "#ff4b4b" },
  { name: "C", color: "#5c6bc0" },
  { name: "Git", color: "#f1502f" },
  { name: "Firebase", color: "#ffca28" },
  { name: "Vercel", color: "#ffffff" },
  { name: "JWT", color: "#fb015b" },
  { name: "OAuth", color: "#4285f4" },
  { name: "REST", color: "#a855f7" },
  { name: "AI/ML", color: "#10b981" },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  live?: string;
  github?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Khata Manager",
    tagline: "Digital udhaar book for kirana shops",
    description:
      "The paper udhaar register every Indian kirana shop runs on, rebuilt for a phone — in Hinglish, so a shopkeeper can use it without learning an app. Track each customer's credit, settle an udhaar in part or in full, and see exactly how much was paid and on which date, with a WhatsApp reminder one tap away. Balances and per-udhaar settlement are never stored — both are derived from the ledger, so the numbers can't drift — and the whole app runs on three Firestore listeners to stay inside the free tier.",
    tags: ["React", "Firebase", "Firestore", "Vite"],
    live: "https://khata-manager-amber.vercel.app/",
    github: "https://github.com/pankaj72178/khata-manager",
    accent: "#fb923c",
  },
  {
    title: "Credit Risk Scorecard",
    tagline: "Loan default-risk & credit-score engine",
    description:
      "A bank-style credit scorecard: enter a borrower's profile — income, loan amount, tenure, credit utilization, delinquency history and more (11 inputs) — and get an instant default probability, a CIBIL-style 300–900 credit score, and a Poor → Excellent rating. A logistic-regression model scores engineered bureau features like loan-to-income ratio, delinquency ratio, and average days-past-due, served live through Streamlit.",
    tags: ["Python", "scikit-learn", "Pandas", "Streamlit"],
    live: "https://ml-project-credit-score.streamlit.app/",
    github: "https://github.com/pankaj72178/ml-project-credit-score",
    accent: "#f59e0b",
  },
  {
    title: "Health Insurance Cost Predictor",
    tagline: "ML premium-prediction engine",
    description:
      "Predicts a person's annual health-insurance premium from their profile — age, BMI, smoking, income, medical history and more — trained on 50K policyholder records. Error analysis showed young customers were being mispriced, so it routes ages 18–25 and 26+ to separately trained models (Linear Regression + tuned XGBoost) — hitting 0.99 R² and cutting extreme pricing errors from ~30% to ~2%.",
    tags: ["Python", "scikit-learn", "XGBoost", "Streamlit"],
    live: "https://ml-project-premium-prediction-1.streamlit.app/",
    github: "https://github.com/pankaj72178/ml-project-premium-prediction",
    accent: "#10b981",
  },
  {
    title: "JobFit AI",
    tagline: "AI résumé ↔ job matcher",
    description:
      "Paste a résumé (or upload a PDF) and any job description to get an instant match score, missing keywords, improvement tips, roles that fit you, and AI-rewritten bullets — plus a built-in application tracker. Powered by the Claude API with structured outputs.",
    tags: ["Next.js", "TypeScript", "Claude API", "Tailwind"],
    live: "https://jobfit-ai-one.vercel.app/",
    github: "https://github.com/pankaj72178/jobfit-ai",
    accent: "#8b5cf6",
  },
  {
    title: "Pachtaki Yadu",
    tagline: "Digital Village Governance Portal",
    description:
      "A civic-tech platform where citizens report local issues online and admins manage everything from one dashboard — role-based access, email confirmations, and a public anonymized complaint tracker (Pending → Ongoing → Completed).",
    tags: ["JavaScript", "Node.js", "MongoDB", "Google OAuth"],
    live: "https://pachtaki-yadu-new.vercel.app/",
    github: "https://github.com/pankaj72178",
    accent: "#a855f7",
  },
  {
    title: "MERN To-Do",
    tagline: "Full-stack task manager",
    description:
      "A secure task manager with JWT + bcrypt auth and Google Sign-In, full CRUD, per-user tasks, and a glassmorphism UI with 3D effects — deployed serverlessly on Vercel with MongoDB Atlas.",
    tags: ["React", "Express", "MongoDB", "JWT", "Vercel"],
    live: "https://mern-to-do-list-sigma.vercel.app/login",
    github: "https://github.com/pankaj72178",
    accent: "#22d3ee",
  },
];

export type JourneyEntry = {
  period: string;
  title: string;
  tagline: string;
  bullets: string[];
  tags: string[];
  accent: string;
};

// Projects framed as a journey — oldest first, building up to "now".
export const journey: JourneyEntry[] = [
  {
    period: "2026",
    title: "MERN To-Do — first full-stack app",
    tagline: "Where it clicked",
    bullets: [
      "Built a secure task manager with JWT + bcrypt auth and Google Sign-In.",
      "Full CRUD with per-user tasks and a glassmorphism UI.",
      "Shipped it serverlessly on Vercel with MongoDB Atlas.",
    ],
    tags: ["React", "Express", "MongoDB", "JWT"],
    accent: "#22d3ee",
  },
  {
    period: "2026",
    title: "Pachtaki Yadu — civic portal",
    tagline: "Tech for my hometown",
    bullets: [
      "Let citizens report local issues and admins manage them from one dashboard.",
      "Built role-based access, email confirmations, and a public status tracker.",
    ],
    tags: ["JavaScript", "Node.js", "MongoDB", "Google OAuth"],
    accent: "#a855f7",
  },
  {
    period: "2026",
    title: "JobFit AI — résumé matcher",
    tagline: "Building with AI",
    bullets: [
      "Built an AI tool that scores a résumé against any job and rewrites bullets.",
      "Integrated the Claude API with structured outputs for reliable JSON results.",
      "Added PDF résumé upload, role recommendations, and an application tracker.",
    ],
    tags: ["Next.js", "TypeScript", "Claude API", "Tailwind"],
    accent: "#8b5cf6",
  },
  {
    period: "2026",
    title: "Health Insurance Cost Predictor — first ML product",
    tagline: "From notebooks to a live model",
    bullets: [
      "Trained premium-prediction models on 50K policyholder records.",
      "Diagnosed why 18–25s were mispriced and fixed it with age-segmented models (Linear Regression + XGBoost, 0.99 R²).",
      "Shipped both models behind a Streamlit app for live predictions.",
    ],
    tags: ["Python", "scikit-learn", "XGBoost", "Streamlit"],
    accent: "#10b981",
  },
  {
    period: "2026",
    title: "Credit Risk Scorecard — ML meets finance",
    tagline: "Thinking like a bank",
    bullets: [
      "Built a loan-default prediction model on borrower, loan, and bureau features.",
      "Engineered risk signals — loan-to-income, delinquency ratio, average days-past-due.",
      "Mapped default probability to a CIBIL-style 300–900 score with Poor → Excellent ratings, live on Streamlit.",
    ],
    tags: ["Python", "scikit-learn", "Pandas", "Streamlit"],
    accent: "#f59e0b",
  },
  {
    period: "2026",
    title: "Khata Manager — udhaar book for kirana shops",
    tagline: "Building for people, not developers",
    bullets: [
      "Rebuilt the paper udhaar register as a Hinglish mobile web app a shopkeeper can use without a tutorial.",
      "Tracked every udhaar on its own — part payments, the date each one was paid, and a chukta mark when it clears.",
      "Derived every number from the ledger so nothing can drift, and kept the whole app on three Firestore listeners to stay free.",
    ],
    tags: ["React", "Firebase", "Firestore", "Vite"],
    accent: "#fb923c",
  },
  {
    period: "Now",
    title: "Leveling up",
    tagline: "What's next",
    bullets: [
      "Going deeper into Data Science — data wrangling, insights, and ML.",
      "Sharpening DSA in C & Python — 3★ on CodeChef and climbing.",
    ],
    tags: ["Python", "DSA", "Data Science"],
    accent: "#10b981",
  },
];

export const education = [
  {
    school: "National Institute of Technology, Durgapur",
    detail: "B.Tech — Computer Science & Engineering · SGPA 9.43 (Sem 1) · 9.05 (Sem 2)",
    period: "2025 – 2029",
  },
  { school: "Bairgania High School", detail: "BSEB · Class 12 (PCM) · 85.6%", period: "2023 – 2025" },
  { school: "Sitamarhi Central School", detail: "CBSE · Class 10 · 88.2%", period: "2022 – 2023" },
];
