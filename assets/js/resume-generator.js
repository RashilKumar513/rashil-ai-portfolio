/* =====================================================
   RASHIL.AI - High-Impact Elaborate Tailored Resume Generator
   Target Candidate: RASHIL KUMAR SURESH KUMAR
===================================================== */

class ResumeGeneratorEngine {
    constructor() {
        this.activeFilter = "all";
        this.initUI();
    }

    initUI() {
        if (document.getElementById("resume-generator-modal")) return;

        const modal = document.createElement("div");
        modal.id = "resume-generator-modal";
        modal.style.display = "none";
        modal.style.position = "fixed";
        modal.style.inset = "0";
        modal.style.background = "rgba(4, 7, 17, 0.94)";
        modal.style.backdropFilter = "blur(18px)";
        modal.style.zIndex = "9999999";
        modal.style.alignItems = "center";
        modal.style.justifyContent = "center";
        modal.style.padding = "1.5rem";

        modal.innerHTML = `
            <div class="custom-resume-modal-body" style="max-width: 950px; width: 100%; max-height: 92vh; overflow-y: auto; padding: 2.2rem; border-radius: 24px; border: 1px solid rgba(56, 189, 248, 0.45); background: #060B17; box-shadow: 0 0 70px rgba(56, 189, 248, 0.35);">
                
                <!-- HEADER -->
                <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 1.2rem; margin-bottom: 1.5rem;">
                    <div>
                        <span style="font-family: 'Orbitron', sans-serif; font-size: 0.72rem; color: #38BDF8; font-weight: 800; letter-spacing: 0.06em; background: rgba(56, 189, 248, 0.15); padding: 0.25rem 0.7rem; border-radius: 9999px;">
                            📄 EXECUTIVE ELABORATE TAILORED RESUME
                        </span>
                        <h2 style="font-family: 'Orbitron', sans-serif; font-size: 1.5rem; color: #FFFFFF; margin-top: 0.5rem;">
                            Customize Rashil's Resume by Candidate Role Focus
                        </h2>
                    </div>
                    <button onclick="resumeGenerator.close()" style="color: #94A3B8; background: transparent; border: none; font-size: 1.6rem; cursor: pointer;">✕</button>
                </div>

                <!-- ROLE FOCUS TABS -->
                <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-bottom: 1.75rem;">
                    <button class="filter-tab-btn active" id="res-tab-all" onclick="resumeGenerator.filter('all')">
                        ⭐ Full Master Resume (${typeof internshipsData !== 'undefined' ? internshipsData.length : 18} Verified: 16 Internships + 2 Jobs)
                    </button>
                    <button class="filter-tab-btn" id="res-tab-ai" onclick="resumeGenerator.filter('ai')">
                        🤖 AI, ML & RAG Vector Focus
                    </button>
                    <button class="filter-tab-btn" id="res-tab-fullstack" onclick="resumeGenerator.filter('fullstack')">
                        ⚡ Full Stack MERN Focus
                    </button>
                    <button class="filter-tab-btn" id="res-tab-data" onclick="resumeGenerator.filter('data')">
                        📊 Data Analyst Focus
                    </button>
                    <button class="filter-tab-btn" id="res-tab-leadership" onclick="resumeGenerator.filter('leadership')">
                        👥 Leadership & Ops Focus
                    </button>
                </div>

                <!-- LIVE PREVIEW CONTAINER (SLEEK DARK CYBER THEME) -->
                <div id="resume-preview-box" style="background: rgba(10, 16, 28, 0.95); color: #F8FAFC; padding: 2.5rem; border-radius: 18px; border: 1px solid rgba(56, 189, 248, 0.3); font-family: 'Inter', sans-serif; font-size: 0.88rem; line-height: 1.6; box-shadow: 0 20px 50px rgba(0,0,0,0.7);">
                    <!-- Dynamic Content -->
                </div>

                <!-- FOOTER ACTIONS -->
                <div style="display: flex; justify-content: center; margin-top: 1.75rem;">
                    <button onclick="resumeGenerator.close()" class="btn-glowing" style="padding: 0.85rem 2.5rem !important; font-size: 0.88rem !important; width: auto !important;">
                        CLOSE PREVIEW
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        this.renderResume();
    }

    open() {
        if (window.cyberSFX && typeof window.cyberSFX.playClickSFX === "function") {
            window.cyberSFX.playClickSFX();
        }
        let modal = document.getElementById("resume-generator-modal");
        if (!modal) {
            this.initUI();
            modal = document.getElementById("resume-generator-modal");
        }
        if (modal) {
            modal.style.display = "flex";
            this.renderResume();
        }
    }

    close() {
        if (window.cyberSFX && typeof window.cyberSFX.playClickSFX === "function") {
            window.cyberSFX.playClickSFX();
        }
        const modal = document.getElementById("resume-generator-modal");
        if (modal) modal.style.display = "none";
    }

    filter(cat) {
        if (window.cyberSFX && typeof window.cyberSFX.playClickSFX === "function") {
            window.cyberSFX.playClickSFX();
        }
        this.activeFilter = cat;
        
        document.querySelectorAll("[id^='res-tab-']").forEach(btn => btn.classList.remove("active"));
        const activeBtn = document.getElementById(`res-tab-${cat}`);
        if (activeBtn) activeBtn.classList.add("active");

        this.renderResume();
    }

    renderResume() {
        const box = document.getElementById("resume-preview-box");
        if (!box || typeof internshipsData === "undefined") return;

        let filteredItems = internshipsData;
        let filteredProjects = typeof projectsData !== "undefined" ? projectsData : [];
        let roleTitle = "AI & MERN Full-Stack Engineer";
        let summaryText = "High-yield, disciplined 3rd-Year B.Tech Artificial Intelligence & Data Science candidate combining technical engineering mastery with operational leadership. Proven track record across 18 verified experiences (16 internships & 2 leadership jobs), achieving 100% verified attendance and a 7.7 CGPA.";
        
        let skillsGridHTML = "";

        if (this.activeFilter === "ai") {
            roleTitle = "AI, Deep Learning & RAG Vector Specialist";
            summaryText = "Specialized AI/ML Candidate with hands-on research and engineering experience building Gemini 2.5 API RAG vector stores, ChromaDB semantic search engines, OpenCV computer vision pipelines, and Hawking Defense drone object detection algorithms.";
            filteredItems = internshipsData.filter(i => i.category === "technical" && (
                i.title.toLowerCase().includes("aiml") || 
                i.title.toLowerCase().includes("data analyst") || 
                i.title.toLowerCase().includes("ai & cloud") ||
                i.title.toLowerCase().includes("agentic ai") ||
                i.title.toLowerCase().includes("microsoft elevate") ||
                i.skills.some(s => s.toLowerCase() === "object detection" || s.toLowerCase().includes("deep learning") || s.toLowerCase().includes("drone ai") || s.toLowerCase().includes("gemini") || s.toLowerCase().includes("ai cloud") || s.toLowerCase().includes("predictive modeling") || s.toLowerCase().includes("agentic ai") || s.toLowerCase().includes("ibm granite") || s.toLowerCase().includes("watsonx") || s.toLowerCase().includes("rag architecture"))
            ));
            if (typeof projectsData !== "undefined") {
                filteredProjects = projectsData.filter(p => p.category === "AI / Cloud" || p.technologies.some(t => t.toLowerCase().includes("gemini") || t.toLowerCase().includes("rag") || t.toLowerCase().includes("opencv") || t.toLowerCase().includes("streamlit") || t.toLowerCase().includes("sentence transformers")));
            }
            
            skillsGridHTML = `
                <div style="background: rgba(56, 189, 248, 0.1); padding: 0.85rem 1.1rem; border-radius: 10px; border-left: 4px solid #38BDF8; grid-column: span 2;">
                    <strong style="color: #38BDF8; font-size: 0.9rem; font-family: 'Orbitron', sans-serif;">🤖 PRIMARY FOCUS: AI, RAG & DEEP LEARNING ENGINE ARCHITECTURE</strong>
                    <div style="margin-top: 0.4rem; color: #CBD5E1;">
                        Gemini 2.5 API, ChromaDB Vector Store, Ollama, LangChain, PyTorch, OpenCV, Computer Vision, Autonomous Drone Object Detection, Vector Embeddings & Cosine Similarity.
                    </div>
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #34D399; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #34D399;">Supporting Backend:</strong> Python (FastAPI/Flask), Node.js REST Endpoints, Docker Containers.
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #A855F7; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #A855F7;">Model Optimization:</strong> Dataset Annotation, Fine-Tuning, Prompt Engineering.
                </div>
            `;
        } else if (this.activeFilter === "fullstack") {
            roleTitle = "MERN Full-Stack & Web Security Specialist";
            summaryText = "Production-grade Full Stack Web Engineer specializing in React.js frontend performance, Node/Express microservices, MongoDB schemas, and OWASP Top 10 security standards. Developer behind 100% Best Quality automated certificate generation systems.";
            filteredItems = internshipsData.filter(i => i.category === "technical" && (
                i.skills.some(s => s.toLowerCase().includes("mern") || s.toLowerCase().includes("react") || s.toLowerCase().includes("android testing") || s.toLowerCase().includes("manual qa") || s.toLowerCase().includes("owasp") || s.toLowerCase().includes("express") || s.toLowerCase().includes("5s standards") || s.toLowerCase().includes("pega") || s.toLowerCase().includes("workflow") || s.toLowerCase().includes("system architecture"))
            ));
            if (typeof projectsData !== "undefined") {
                filteredProjects = projectsData.filter(p => p.category === "Full Stack" || p.category === "Backend" || p.technologies.some(t => t.toLowerCase().includes("react") || t.toLowerCase().includes("node") || t.toLowerCase().includes("mern") || t.toLowerCase().includes("flask") || t.toLowerCase().includes("express") || t.toLowerCase().includes("three.js")));
            }
            
            skillsGridHTML = `
                <div style="background: rgba(52, 211, 153, 0.1); padding: 0.85rem 1.1rem; border-radius: 10px; border-left: 4px solid #34D399; grid-column: span 2;">
                    <strong style="color: #34D399; font-size: 0.9rem; font-family: 'Orbitron', sans-serif;">⚡ PRIMARY FOCUS: FULL-STACK MERN ARCHITECTURE & WEB SECURITY</strong>
                    <div style="margin-top: 0.4rem; color: #CBD5E1;">
                        React.js (ES6+), Node.js, Express.js, MongoDB Atlas, PostgreSQL, OWASP Top 10 Threat Mitigation, XSS/SQLi Prevention, RESTful Microservices, Tailwind CSS.
                    </div>
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #38BDF8; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #38BDF8;">Security & Auth:</strong> SHA-256 Hashing, JWT Tokens, Watermarking APIs.
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #F59E0B; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #F59E0B;">Quality & Testing:</strong> Android QA Testing, Lighthouse 95+ Optimization.
                </div>
            `;
        } else if (this.activeFilter === "data") {
            roleTitle = "Data Analyst & Quality Assurance Engineer";
            summaryText = "Analytical Data & Quality Specialist with hands-on experience at Beeskilled (AICTE & MSME Reg.) and Delphi TVS, mastering Python data pipelines, SQL queries, automated report generation, and 5S Lean Quality standards.";
            filteredItems = internshipsData.filter(i => i.category === "technical" && (
                i.title.toLowerCase().includes("data analyst") || i.title.toLowerCase().includes("manufacturing & quality") || i.skills.some(s => s.toLowerCase().includes("data analytics") || s.toLowerCase().includes("sql") || s.toLowerCase().includes("5s standards") || s.toLowerCase().includes("lean manufacturing"))
            ));
            if (typeof projectsData !== "undefined") {
                filteredProjects = projectsData.filter(p => p.technologies.some(t => t.toLowerCase().includes("python") || t.toLowerCase().includes("pandas") || t.toLowerCase().includes("sql") || t.toLowerCase().includes("plotly")) || p.summary.toLowerCase().includes("analys") || p.summary.toLowerCase().includes("data"));
            }
            
            skillsGridHTML = `
                <div style="background: rgba(245, 158, 11, 0.1); padding: 0.85rem 1.1rem; border-radius: 10px; border-left: 4px solid #F59E0B; grid-column: span 2;">
                    <strong style="color: #F59E0B; font-size: 0.9rem; font-family: 'Orbitron', sans-serif;">📊 PRIMARY FOCUS: DATA ANALYTICS, PYTHON & QUALITY CONTROL</strong>
                    <div style="margin-top: 0.4rem; color: #CBD5E1;">
                        Python (Pandas, NumPy, Matplotlib), SQL Relational Databases, Automated CSV/Excel Data Pipelines, 5S Lean Manufacturing & Quality Inspection (Delphi TVS).
                    </div>
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #34D399; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #34D399;">Business Intelligence:</strong> Automated PDF Certificate Generation, Student Analytics.
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #A855F7; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #A855F7;">QA Testing:</strong> Warehouse Logistics Inspection, Android App Bug Auditing.
                </div>
            `;
        } else if (this.activeFilter === "leadership") {
            roleTitle = "Leadership, HR Talent Sourcing & Event Operations Specialist";
            summaryText = "Proven Student Leader and Event Coordinator with demonstrated expertise managing 2,000+ attendee hackathons, campus community outreach for 500+ members at Hypedin, and administrative HR talent sourcing across 5 verified organizations.";
            filteredItems = internshipsData.filter(i => i.category === "leadership");
            if (typeof projectsData !== "undefined") {
                filteredProjects = projectsData.filter(p => p.featured || p.id === "rashil-ai-portfolio" || p.id === "intern-hub" || p.id === "courier-management-system");
            }
            
            skillsGridHTML = `
                <div style="background: rgba(168, 85, 247, 0.1); padding: 0.85rem 1.1rem; border-radius: 10px; border-left: 4px solid #A855F7; grid-column: span 2;">
                    <strong style="color: #A855F7; font-size: 0.9rem; font-family: 'Orbitron', sans-serif;">👥 PRIMARY FOCUS: EVENT OPERATIONS, HR SOURCING & LEADERSHIP</strong>
                    <div style="margin-top: 0.4rem; color: #CBD5E1;">
                        Hackathon & Event Management (2,000+ Attendees), HR Talent Sourcing, Administrative Logistics (Renu Sharma Foundation), Community Growth (Hypedin 500+ Members).
                    </div>
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #EC4899; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #EC4899;">Communication:</strong> Executive Outreach, Marketing Campaigns, Student Mentorship.
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #38BDF8; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #38BDF8;">Operations:</strong> On-Site Logistics, Workspace Filing & Digital Archiving.
                </div>
            `;
        } else {
            // Master Overview (All)
            filteredProjects = typeof projectsData !== "undefined" ? projectsData : [];
            skillsGridHTML = `
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #38BDF8; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #38BDF8;">AI & Machine Learning:</strong> Gemini API v2.5, RAG Vector Search (ChromaDB), OpenCV, Computer Vision, Deep Learning (Drone AI).
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #34D399; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #34D399;">Full-Stack Web Architecture:</strong> React.js, Node.js, Express.js, MongoDB Atlas, REST APIs, Tailwind CSS, Lighthouse 95+.
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #F59E0B; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #F59E0B;">Data Analytics & QA:</strong> Python (Pandas/NumPy), SQL, Data Visualization, Android QA Testing, 5S Quality Standards.
                </div>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 0.75rem 0.95rem; border-radius: 8px; border-left: 3px solid #A855F7; border: 1px solid rgba(255,255,255,0.08);">
                    <strong style="color: #A855F7;">Security & Operations:</strong> OWASP Top 10, SHA-256 Hashing, HR Talent Sourcing, Event Operations (2,000+ Attendees).
                </div>
            `;
        }

        box.innerHTML = `
            <!-- CANDIDATE HEADER -->
            <div style="border-bottom: 2px solid rgba(56, 189, 248, 0.35); padding-bottom: 1.25rem; margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
                    <div style="flex: 1; min-width: 280px;">
                        <h1 style="font-family: 'Orbitron', sans-serif; font-size: 1.75rem; font-weight: 900; color: #FFFFFF; text-transform: uppercase; margin: 0; letter-spacing: 0.03em; line-height: 1.2;">
                            RASHIL KUMAR SURESH KUMAR
                        </h1>
                        <p style="font-size: 0.95rem; font-weight: 700; color: #38BDF8; margin-top: 0.4rem; margin-bottom: 0;">
                            ${roleTitle} | Panimalar Engineering College (B.Tech AI & DS)
                        </p>
                    </div>

                    <div style="background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(56, 189, 248, 0.35); padding: 0.6rem 1.1rem; border-radius: 12px; font-size: 0.78rem; text-align: right; font-weight: 700; color: #E2E8F0; flex-shrink: 0;">
                        <div>⭐ <strong style="color: #38BDF8;">${typeof internshipsData !== 'undefined' ? internshipsData.length : 18} Verified Roles (16 Internships + 2 Jobs)</strong></div>
                        <div>🚀 <strong style="color: #A855F7;">${typeof projectsData !== 'undefined' ? projectsData.length : 10}+ Production Projects</strong></div>
                        <div>🏅 <strong style="color: #34D399;">100% Verified Attendance (7.7 CGPA)</strong></div>
                    </div>
                </div>

                <div style="font-size: 0.82rem; color: #94A3B8; display: flex; gap: 1.2rem; flex-wrap: wrap; font-weight: 600; padding-top: 0.6rem; border-top: 1px dashed rgba(255, 255, 255, 0.12);">
                    <span>📧 rashidrashil2006@gmail.com</span>
                    <span>🔗 linkedin.com/in/rashil-kumar-suresh-kumar</span>
                    <span>💻 github.com/RashilKumar513</span>
                    <span>📍 Chennai, Tamil Nadu, India</span>
                </div>
            </div>

            <!-- EXECUTIVE SUMMARY -->
            <div style="margin-bottom: 1.5rem;">
                <h3 style="font-family: 'Orbitron', sans-serif; font-size: 0.95rem; font-weight: 800; color: #38BDF8; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.4rem; margin-bottom: 0.75rem; letter-spacing: 0.05em;">
                    TAILORED EXECUTIVE CANDIDATE SUMMARY
                </h3>
                <p style="font-size: 0.88rem; color: #CBD5E1; margin: 0; line-height: 1.65;">
                    ${summaryText}
                </p>
            </div>

            <!-- TECHNICAL SKILLS MATRIX -->
            <div style="margin-bottom: 1.5rem;">
                <h3 style="font-family: 'Orbitron', sans-serif; font-size: 0.95rem; font-weight: 800; color: #38BDF8; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.4rem; margin-bottom: 0.75rem; letter-spacing: 0.05em;">
                    TECHNICAL SKILLS & ENGINEERING COMPETENCIES (TAILORED)
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.85rem; font-size: 0.84rem;">
                    ${skillsGridHTML}
                </div>
            </div>

            <!-- VERIFIED EXPERIENCE -->
            <div style="margin-bottom: 1.5rem;">
                <h3 style="font-family: 'Orbitron', sans-serif; font-size: 0.95rem; font-weight: 800; color: #38BDF8; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.4rem; margin-bottom: 0.95rem; letter-spacing: 0.05em;">
                    RELEVANT VERIFIED WORK EXPERIENCE (${filteredItems.length} RELEVANT ROLES)
                </h3>
                ${(() => {
                    const renderCard = (item) => `
                        <div style="background: rgba(15, 23, 42, 0.6); padding: 1rem 1.25rem; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.06); margin-bottom: 1rem;">
                            <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.5rem; font-weight: 800; color: #FFFFFF; font-size: 0.92rem;">
                                <span>${item.title} <span style="color: #38BDF8;">@ ${item.organization}</span></span>
                                <span style="color: #94A3B8; font-size: 0.8rem; font-weight: 600;">${item.period} | ${item.location}</span>
                            </div>
                            <p style="font-size: 0.85rem; color: #CBD5E1; margin: 0.4rem 0; line-height: 1.55;">${item.description}</p>
                            <div style="font-size: 0.78rem; color: #60A5FA; font-weight: 700; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.4rem;">
                                <span>Skills: ${item.skills.join(" • ")}</span>
                                <span style="color: #34D399;">Verification Hash: ${item.hash} (${item.status})</span>
                            </div>
                        </div>
                    `;
                    const jobsList = filteredItems.filter(i => i.experienceType === "job");
                    const internsList = filteredItems.filter(i => i.experienceType !== "job");
                    let html = "";
                    if (jobsList.length) {
                        html += `<div style="font-family: 'Orbitron', sans-serif; font-size: 0.8rem; font-weight: 800; color: #10B981; margin: 0.4rem 0 0.7rem;">💼 VERIFIED JOBS & LEADERSHIP ROLES (${jobsList.length})</div>`;
                        html += jobsList.map(renderCard).join("");
                    }
                    if (internsList.length) {
                        html += `<div style="font-family: 'Orbitron', sans-serif; font-size: 0.8rem; font-weight: 800; color: #EC4899; margin: 0.9rem 0 0.7rem;">🎓 VERIFIED INTERNSHIPS (${internsList.length})</div>`;
                        html += internsList.map(renderCard).join("");
                    }
                    return html;
                })()}
            </div>

            <!-- FEATURED PRODUCTION PROJECTS -->
            <div style="margin-bottom: 1.5rem;">
                <h3 style="font-family: 'Orbitron', sans-serif; font-size: 0.95rem; font-weight: 800; color: #38BDF8; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.4rem; margin-bottom: 0.95rem; letter-spacing: 0.05em;">
                    RELEVANT PRODUCTION PROJECTS (${filteredProjects.length} RELEVANT SYSTEMS)
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 0.85rem;">
                    ${filteredProjects.map(proj => `
                        <div style="background: rgba(15, 23, 42, 0.6); padding: 0.9rem 1.1rem; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.06);">
                            <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.5rem; font-weight: 800; color: #FFFFFF; font-size: 0.88rem;">
                                <span>${proj.title}</span>
                                <span style="color: #F59E0B; font-size: 0.76rem;">[${proj.category}]</span>
                            </div>
                            <p style="font-size: 0.82rem; color: #CBD5E1; margin: 0.35rem 0; line-height: 1.5;">${proj.summary}</p>
                            <div style="font-size: 0.76rem; color: #38BDF8; font-weight: 700; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.3rem;">
                                <span>Stack: ${proj.technologies.slice(0, 4).join(" • ")}</span>
                                <span style="color: #34D399;">GitHub: ${proj.github}</span>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>

            <!-- ACADEMICS & SERVICES -->
            <div>
                <h3 style="font-family: 'Orbitron', sans-serif; font-size: 0.95rem; font-weight: 800; color: #38BDF8; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.4rem; margin-bottom: 0.75rem; letter-spacing: 0.05em;">
                    ACADEMIC DISTINCTION & ENTERPRISE SERVICES
                </h3>
                <div style="font-size: 0.85rem; color: #CBD5E1; background: rgba(15, 23, 42, 0.6); padding: 1rem 1.25rem; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.06);">
                    <div style="margin-bottom: 0.5rem;">
                        <strong style="color: #FFFFFF;">Panimalar Engineering College:</strong> B.Tech in AI & Data Science (2024–2028) | CGPA: <strong style="color: #F59E0B;">7.7 / 10</strong> | Distinction: <strong style="color: #34D399;">100% Verified Attendance Record</strong>.
                    </div>
                    <div>
                        <strong style="color: #FFFFFF;">Enterprise Services Offered:</strong> Automated 300 DPI Bulk PDF Generation (<30s for 1000+ certificates), Tamper-Proof QR & SHA-256 Hash Protocol, Custom MERN HR Portals, and End-to-End Event Management.
                    </div>
                </div>
            </div>
        `;
    }
}

// Global Instance & Helper
window.resumeGenerator = null;

function openCustomResume() {
    if (!window.resumeGenerator) {
        window.resumeGenerator = new ResumeGeneratorEngine();
    }
    if (window.resumeGenerator) {
        window.resumeGenerator.open();
    }
}

function initResumeGeneratorEngine() {
    if (!window.resumeGenerator) {
        window.resumeGenerator = new ResumeGeneratorEngine();
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initResumeGeneratorEngine);
} else {
    initResumeGeneratorEngine();
}
