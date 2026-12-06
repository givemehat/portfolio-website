window.appData = window.appData || {};

window.appData.featuredCertifications = [
  {
    title: "Fundamentals of Quantum Algorithms",
    issuer: "IBM Quantum",
    date: "May 2026",
    image: "assets/certs/ibm_quantum.png",
    focus: ["Quantum Algorithms"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.35);",
  },
  {
    title: "Summer Analytics 2026",
    issuer: "IIT Guwahati",
    date: "Summer 2026",
    image: "images/cert_iitg.png",
    focus: ["Data Science", "Machine Learning"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.35);",
  },
  {
    title: "Electronics Design Carnival",
    issuer: "IIIT Delhi & MeitY",
    date: "July 2026",
    image: "images/cert_iiitd.png",
    focus: ["Hardware", "Systems Design"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.35);",
  },
  {
    title: "McKinsey Forward Program",
    issuer: "McKinsey & Company",
    date: "Jun 2026",
    image: "assets/certs/mckinsey.png",
    focus: ["Problem-Solving", "Strategy"],
    imgStyle:
      "border: 2px solid var(--cyan); box-shadow: 0 0 15px rgba(0, 229, 255, 0.35);",
  },
  {
    title: "Qiskit Developer Workshop",
    issuer: "IBM & Quantica",
    date: "Mar 2026",
    image: "assets/certs/qiskit_developer.png",
    focus: ["Qiskit", "Quantum"],
  },
  {
    title: "Basics of Quantum Information",
    issuer: "IBM Quantum",
    date: "Mar 2026",
    image: "assets/certs/ibm_basics_quantum.png",
    focus: ["Quantum Information"],
  },
];

window.appData.certifications = [];

window.appData.featuredProjects = [
  {
    title: "Quantum Dissipative Market Simulator (QDMS)",
    date: "2026 • Open Quantum Systems",
    description:
      "Models financial liquidity cascades as environmental decoherence by solving the Lindblad Master Equation via QuTiP. Features a FastAPI backend streaming real-time state-fidelity heatmaps to a React 19 dashboard with 3.4x faster VaR convergence than Monte Carlo.",
    link: "https://github.com/givemehat/qdms-quantum-market-simulator",
    image: "assets/projects/shots/qdms.png",
    skills: ["QuTiP", "Qiskit", "FastAPI", "React 19", "Python"],
  },
  {
    title: "NIFTY Volatility & Options Liquidity Engine",
    date: "2026 • Live on GitHub Pages",
    description:
      "Realized volatility forecasting benchmarking HAR, Sector-HAR, PCA, and LightGBM over 3+ years of 5-min tick data with Diebold-Mariano statistical tests. Includes an options short-strangle screener evaluating 50+ strikes in <15 ms via DuckDB.",
    link: "https://givemehat.github.io/nifty-volatility-options-engine/",
    image: "assets/projects/shots/volvantage.png",
    skills: ["LightGBM", "DuckDB", "FastAPI", "Econometrics", "Python"],
  },
  {
    title: "INDRAMESH: Post-Quantum Cryptographic Risk Scanner",
    date: "2026 • SIH Rank 1 / 80 Teams",
    description:
      "Static and dynamic cryptographic discovery engine evaluating quantum migration urgency via Mosca's Theorem (D + S > T) against NIST FIPS 203/204 standards and generating CycloneDX Cryptographic Bills of Materials (CBOM).",
    link: "https://github.com/givemehat/INDRAMESH",
    image: "assets/projects/shots/indramesh.png",
    skills: ["Post-Quantum Crypto", "NIST FIPS 203/204", "CycloneDX", "Python"],
  },
  {
    title: "Noise Resilience of Quantum Classifiers (QSVC vs VQC)",
    date: "2026 • IBM Qiskit 2.x",
    description:
      "Controlled empirical study comparing Variational Quantum Classifiers (VQC) and Quantum Kernel SVMs (QSVC) under depolarizing, thermal relaxation, and readout noise channels with paired statistical t-tests.",
    link: "https://github.com/givemehat/Noise_Resilience_Quantum_Classifiers",
    image: "assets/projects/shots/qml-noise.png",
    skills: ["Qiskit", "QML", "NISQ Noise", "Statistical Testing"],
  },
  {
    title: "Efficient Multi-Sensor Neural Docking",
    date: "2026 • Zenodo DOI: 10.5281/zenodo.24183694",
    description:
      "INT8 quantized multi-sensor fusion and TinyML neural docking pipeline for resource-constrained aerial platforms, published with reproducible training and embedded inference code.",
    link: "https://github.com/givemehat/efficient-neural-docking",
    image: "assets/projects/shots/neural-docking.png",
    skills: ["PyTorch", "TinyML", "INT8 Quantization", "Sensor Fusion"],
  },
  {
    title: "HyPQ-Mess: Hybrid Post-Quantum Messaging",
    date: "2026 • Applied Cryptography",
    description:
      "Quantum-safe authenticated messaging protocol combining classical X25519 key exchange with NIST-standardized ML-KEM-768 (Kyber) and AES-256-GCM encryption so security holds if either primitive is broken.",
    link: "https://github.com/givemehat/quantum-project-1",
    image: "assets/projects/shots/hypq-mess.png",
    skills: ["C++", "Python", "ML-KEM-768", "X25519", "AES-GCM"],
  },
];

window.appData.githubUser = "givemehat";

window.appData.results = [
  { title: "Semester 1 & 2 Result", image: "assets/results/semester-1-2.jpg" },
  { title: "Semester 3 & 4 Result", image: "assets/results/semester-3-4.jpg" },
];
