window.appData = window.appData || {};

window.appData.featuredCertifications = [
  {
    title: "Electronics Design Carnival",
    issuer: "IIIT Delhi & MeitY",
    date: "July 2026",
    image: "images/cert_iiitd.png",
    focus: ["Electronics", "Design"],
    imgStyle: "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "Summer Analytics 2026",
    issuer: "IIT Guwahati",
    date: "Summer 2026",
    image: "images/cert_iitg.png",
    focus: ["Data Science", "Machine Learning"],
    imgStyle: "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  // 1. Companies
  {
    title: "Fundamentals of Quantum Algorithms",
    issuer: "IBM",
    date: "May 2026",
    image: "assets/certs/ibm_quantum.png",
    focus: ["Quantum Algorithms"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "Qiskit Developer Workshop",
    issuer: "IBM & Quantica",
    date: "Mar 2026",
    image: "assets/certs/qiskit_developer.png",
    focus: ["Qiskit", "Quantum"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "Basics of Quantum Information",
    issuer: "IBM",
    date: "Mar 2026",
    image: "assets/certs/ibm_basics_quantum.png",
    focus: ["Quantum Info"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "McKinsey Forward Program",
    issuer: "McKinsey & Company",
    date: "Jun 2026",
    image: "assets/certs/mckinsey.png",
    focus: ["Problem-Solving", "Strategy"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "SEBI Investor Awareness",
    issuer: "SEBI",
    date: "Jun 2025",
    image: "assets/certs/sebi_nism.png",
    focus: ["Finance", "Markets"],
  },
  {
    title: "AWS AI Practitioner Challenge",
    issuer: "Udacity",
    date: "Apr 2026",
    image: "assets/certs/udacity_aws.png",
    focus: ["AWS", "AI"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "AWS AI & ML Scholars Challenge",
    issuer: "Udacity",
    date: "Mar 2026",
    image: "assets/certs/aws.png",
    focus: ["AWS", "AI/ML"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "AWS Cloud Clubs - AI/ML Team",
    issuer: "AWS",
    date: "2025-26",
    image: "assets/certs/aws_cloud_club.png",
    focus: ["AWS", "Community"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.6);",
  },
  {
    title: "Optimization problems and algorithms",
    issuer: "Udemy",
    date: "Jun 2026",
    image: "assets/certs/udemy_optimization.png",
    focus: ["Algorithms", "PSO"],
  },
  {
    title: "Certified Legal Researcher in Online Research",
    issuer: "Manupatra Academy",
    date: "Oct 2025",
    image: "assets/certs/manupatra_legal.png",
    focus: ["Legal Research"],
  },

  // 2. IITs
  {
    title: "Hands-on Quantum Computing",
    issuer: "IIT Delhi (GIAN)",
    date: "Oct 2025",
    image: "assets/certs/gian_quantum.png",
    focus: ["Quantum", "Qiskit"],
  },
  {
    title: "Workshop on Quantum Computing and QKD",
    issuer: "IIT Delhi",
    date: "Mar 2026",
    image: "assets/certs/iitd_qkd.png",
    focus: ["Quantum", "QKD"],
  },
  {
    title: "Probability for Computer Science",
    issuer: "NPTEL",
    date: "May 2026",
    image: "assets/certs/nptel_prob.png",
    focus: ["Mathematics"],
  },

  // 3. NITs
  {
    title: "India US UK SPARC Workshop",
    issuer: "NIT Delhi",
    date: "Jul 2026",
    image: "assets/certs/sparc_new.png",
    focus: ["6G", "Open RAN"],
  },
  {
    title: "Bacterial Chemotaxis Talk",
    issuer: "NIT Calicut",
    date: "Oct 2025",
    image: "assets/certs/bhauthiki.png",
    focus: ["Biophysics", "Statistics"],
  },
  {
    title: "Cognitive Engineering",
    issuer: "NIT Rourkela (GIAN)",
    date: "Aug 2025",
    image: "assets/certs/gian_cognitive.png",
    focus: ["Human Factors"],
  },

  // 4. IIITs & IISERs
  {
    title: "Electronic Design Carnival Training",
    issuer: "IIIT Delhi",
    date: "Jul 2026",
    image: "assets/certs/edc_new.png",
    focus: ["CAD", "PCB Design"],
  },
  {
    title: "AI in Mental Health Assessment",
    issuer: "IISER Bhopal & ICMR",
    date: "Mar 2026",
    image: "assets/certs/iiser_ai_mental_health.png",
    focus: ["AI", "Healthcare"],
  },

  // 5. Others
  {
    title: "Summer School UOB",
    issuer: "University of Brighton",
    date: "Jul 2026",
    image: "assets/certs/summer_school.png",
    focus: ["Computing Edge"],
  },
  {
    title: "AWS Student Community Day Attendee",
    issuer: "Sharda University",
    date: "Apr 2026",
    image: "assets/certs/sharda_aws.png",
    focus: ["Cloud", "Community"],
  },
  {
    title: "STTP Emerging Trends in AI, ML & Cyber",
    issuer: "Gautam Buddha University",
    date: "Feb 2026",
    image: "assets/certs/gbu_ai_sttp.png",
    focus: ["AI", "Cybersecurity"],
  },
  {
    title: "Learning on Sustainability",
    issuer: "University of East London",
    date: "Nov 2025",
    image: "assets/certs/uel_sustainability.jpg",
    focus: ["Sustainability"],
  },
  {
    title: "Certificate of Appreciation",
    issuer: "Drone Federation India",
    date: "Nov 2025",
    image: "assets/certs/nidar_drone.png",
    focus: ["Drones", "Volunteering"],
  },
  {
    title: "GLP Sensitization Workshop",
    issuer: "NGCMA",
    date: "Oct 2025",
    image: "assets/certs/glp.png",
    focus: ["Compliance", "GLP"],
  },
  {
    title: "Eclipses Exchanges and Explosions",
    issuer: "Propagation Institute",
    date: "2025",
    image: "assets/certs/propagation_astro.png",
    focus: ["Astrophysics"],
  },
  {
    title: "Java Programming",
    issuer: "Incapp",
    date: "Nov 2025",
    image: "assets/certs/incapp.png",
    focus: ["Java"],
  },
  {
    title: "Nasha Mukt Viksit Bharat Pledge",
    issuer: "Ministry of Youth Affairs",
    date: "2026",
    image: "assets/certs/nasha_mukt_pledge.png",
    focus: ["Social Cause", "Pledge"],
  },
  {
    title: "Nasha Mukt Yuva Quiz",
    issuer: "NSS & NCC Cell, GBU",
    date: "Aug 2026",
    image: "assets/certs/nasha_mukt_quiz.jpg",
    focus: ["Quiz", "Awareness"],
  },
  {
    title: "Special Internship on Voter Registration (SIR)",
    issuer: "District Magistrate Office & GBU",
    date: "Nov 2025",
    image: "assets/certs/gbu_internship_sir.png",
    focus: ["Internship", "Civic Duty"],
  },
  {
    title: "Legal Shield of the Digital World: DPDPA",
    issuer: "Cyber Shakti Foundation",
    date: "Dec 2025",
    image: "assets/certs/cyber_shakti.png",
    focus: ["Cyber Law", "Data Privacy"],
  },
  {
    title: "Team Sponsor - GDG on Campus",
    issuer: "Google Developers Group GBU",
    date: "2026",
    image: "assets/certs/gdg_sponsor.png",
    focus: ["Community", "Sponsor"],
  },
];

window.appData.certifications = [];

window.appData.featuredProjects = [
  {
    title: "Freno: Smart Application AutoPilot (Chrome Extension)",
    date: "2026 • Product · ₹149 One-Time",
    description:
      "Local-first Chrome extension to fill your profile once and auto-fill internship, job, and university forms in 1 click (Google Forms, Workday, Greenhouse, Lever). Includes tailored SOP & professor cold-email drafts, local application tracker, and JSON profile backup.",
    link: "https://givemehat.github.io/freno-site/",
    image: "assets/projects/freno-cover.png",
    skills: ["Chrome Extension", "Manifest V3", "JavaScript", "100% Local", "Product"],
  },
  {
    title: "VolVantage: Institutional NIFTY Volatility Engine",
    date: "2026 • Live on GitHub Pages",
    description:
      "Institutional volatility forecasting engine benchmarking HAR, Sector-HAR, and LightGBM over 3+ years of 5-min tick data using Diebold-Mariano testing. Features an options short-strangle liquidity screener evaluating 50+ strikes in <15ms via embedded DuckDB and FastAPI.",
    link: "https://givemehat.github.io/nifty-volatility-options-engine/",
    image: "assets/qdms_thumbnail.jpg",
    skills: ["Quantitative Finance", "LightGBM", "DuckDB", "FastAPI", "Streamlit", "Diebold-Mariano"],
  },
  {
    title: "Quantum Dissipative Market Simulator (QDMS)",
    date: "May 2026 – Present",
    description:
      "QDMS models financial liquidity cascades and shock propagation via Open Quantum System dynamics. It solves the Lindblad Master Equation using Qiskit/QuTiP to simulate market crashes. Built with a FastAPI backend, ML predictors (LSTM/XGBoost), and a React 19 dashboard streaming real-time risk heatmaps.",
    link: "https://givemehat.github.io/qdms-quantum-market-simulator/",
    image: "assets/qdms_thumbnail.jpg",
    skills: ["Quantum Computing", "Qiskit", "QuTiP", "FastAPI", "React 19"],
  },
  {
    title: "HyPQ-Mess: Hybrid Post-Quantum Messaging",
    date: "2026 • PQC Standards",
    description:
      "Quantum-safe authenticated messaging protocol integrating classical X25519 with NIST-standardized ML-KEM-768 (Kyber) and AES-256-GCM encryption. Provides dual-layer forward secrecy against classical interception and future cryptanalytic quantum attacks.",
    link: "https://github.com/givemehat/quantum-project-1",
    image: "assets/projects/quantum.jpg",
    skills: ["Post-Quantum Cryptography", "ML-KEM-768", "Kyber", "C++", "Python", "AES-GCM"],
  },
  {
    title: "QTerm: Quantum Circuit Simulator",
    date: "Published on PyPI",
    description:
      "Pure NumPy-powered terminal quantum circuit and matrix statevector simulator. Features 48 comprehensive unit tests, interactive terminal circuit visualization, and published package distribution on PyPI.",
    link: "https://pypi.org/project/QTerm/",
    image: "assets/projects/quantum.jpg",
    skills: ["Quantum Computing", "NumPy", "PyPI", "Unit Testing", "Python"],
  },
  {
    title: "HabitFlow: Native macOS Habit Tracker",
    date: "2026 • macOS Native",
    description:
      "Native, lightweight, and privacy-first macOS habit tracker with desktop widgets, GitHub-style contribution heatmaps, local-first SwiftData storage, and Apple Charts analytics. Strictly adheres to Apple Human Interface Guidelines.",
    link: "https://github.com/givemehat/habitflow",
    image: "assets/projects/devpulse.jpg",
    skills: ["Swift", "SwiftData", "Apple Charts", "macOS", "Desktop Widgets"],
  },
  {
    title: "AI/ML Capstone Project - IIT Guwahati",
    date: "Completed",
    description:
      "A comprehensive Machine Learning and AI capstone consisting of 5 major tasks: Predictive Maintenance Classification (LogReg, Decision Tree), Gas Turbine Regression, Palmer Penguins Clustering (K-Means), and Advanced Computer Vision using a fine-tuned YOLOv8n on VisDrone2019 and a custom CNN on Fashion MNIST.",
    link: "https://drive.google.com/drive/u/1/folders/1zGVdV4yGSP7T_nODbi_nbBGst107jPBY",
    image: "assets/aiml_capstone.jpg",
    skills: ["Machine Learning", "YOLOv8", "CNN", "K-Means", "Regression"],
  },
  {
    title: "DevPulse - CLI Productivity Tracker",
    date: "Published / v1.0.4",
    image: "assets/projects/devpulse.jpg",
    description:
      "A lightweight, distraction-free terminal-based productivity tracker. Features include a GitHub-style Activity Heatmap, Session Timer, Coding Streaks, Weekly Summaries, and local SQLite storage. Install via `pip install raj-devpulse-cli` and run `devpulse stats`.",
    link: "https://pypi.org/project/raj-devpulse-cli/",
    skills: ["Python", "CLI", "SQLite", "Productivity"],
  },
  {
    title: "Human Temporal Prediction Under Uncertainty",
    date: "Jul 2026",
    image: "assets/projects/human_temporal.jpg",
    description:
      "Data collected from 6 participants across UNO rounds to analyze behavior under uncertainty. Evaluated 'Experienced' vs 'No Mercy' precursor rounds using statistical and ML models. This served as a pilot/proof of concept for predicting temporal outcomes and human decision-making under hidden information constraints.",
    link: "#",
    skills: ["Cognitive Neuroscience", "Human Psychology", "Machine Learning"],
  },
  {
    title:
      "Restoring Damaged Indian Folk Art Using Deep Learning: An AI-Driven Framework for Cultural Heritage Preservation",
    date: "Under Review",
    image: "assets/projects/indian_art.jpg",
    description:
      "Research paper on restoring damaged Indian folk art using deep learning. Co-authored with Utkrisht Patel.",
    link: "#",
    skills: ["Deep Learning", "Computer Vision", "Research Paper"],
  },
  {
    title:
      "Noise Resilience and Parameter Efficiency of Quantum Classifiers: A Comparative Analysis Using IBM Qiskit 1.x",
    date: "Completed",
    image: "assets/projects/quantum.jpg",
    description:
      "Research paper evaluating the parameter efficiency and noise resilience of quantum classifiers using Qiskit. Co-authored with Utkrisht Patel and Dr. Rakesh Kumar Yadav (Associate Professor, Gautam Buddha University).",
    link: "#",
    skills: ["Quantum Computing", "Qiskit", "Research Paper"],
  },
  {
    title:
      "The Prophecy of Faith: A Love Beyond Belief But In Different Manner",
    date: "Published: 28 July 2026",
    image: "assets/projects/prophecy.jpg",
    description:
      "In the dusty lanes of Sultanpur, where prophecy is spoken before love is confessed, Aditya and Srivelli find each other only to be told their Rashi's are fatally incompatible. A literary tragedy about love, friendship, and the grief of knowing an ending before it arrives. Co-authored with Shagun Raghuwanshi.",
    link: "https://www.amazon.in/dp/B0HBYX9X5T",
    skills: ["Author", "Book", "Amazon Kindle"],
  },
  {
    title: "GSSoC 2026 Contributor / Mentee",
    date: "2026",
    image: "assets/projects/open_source.jpg",
    description:
      "Selected as a Contributor and Mentee for GirlScript Summer of Code (GSSoC) 2026 in the Open Source + AI/Agents Track. Actively contributing, learning, and collaborating with amazing developers in the open-source AI community.",
    link: "https://lnkd.in/geJgNZ7t",
    skills: ["Open Source", "AI/Agents", "GSSoC"],
  },
  {
    title: "SSoC Season 5 Contributor",
    date: "2026",
    image: "assets/projects/open_source.jpg",
    description:
      "Selected as a Contributor for Social Summer of Code (SSoC) Season 5, India's largest open source program. Contributing to real projects, learning from mentors, and shipping code that matters.",
    link: "https://lnkd.in/gHNU23YS",
    skills: ["Open Source", "SSoC", "Mentorship"],
  },
  {
    title: "Qiskit Community Tools",
    date: "Active",
    description:
      "Open-source contributions to Qiskit ecosystem tooling and educational resources.",
    link: "https://github.com/givemehat",
    image: "assets/projects/quantum.jpg",
    skills: ["Python", "Qiskit", "Jupyter"],
  },
];

window.appData.githubUser = "givemehat";

window.appData.results = [
  { title: "Semester 1 Result", image: "assets/results/sem1.png" },
  { title: "Semester 2 Result", image: "assets/results/sem2.png" },
  { title: "Semester 3 Result", image: "assets/results/sem3.png" },
  { title: "Semester 4 Result", image: "assets/results/sem4.png" },
];
