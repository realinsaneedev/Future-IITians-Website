/* ==========================================================================
   Studies Hub Module
   Contains Study Dashboard, IITians Materials, Mock Tests, and Pomodoro Timer
   ========================================================================== */

// --- CUSTOM DIALOG SYSTEM (Replaces native alert/confirm/prompt) ---
function showCustomAlert(title, message, onOk = null) {
    const overlay = document.createElement('div');
    overlay.className = 'custom-dialog-overlay';
    overlay.innerHTML = `
        <div class="custom-dialog-card">
            <h3 class="custom-dialog-title">${title}</h3>
            <p class="custom-dialog-msg">${message}</p>
            <div class="custom-dialog-actions" style="justify-content: center;">
                <button class="btn btn-primary" id="dialogOkBtn" style="background: #6622ba; min-width: 100px;">OK</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.classList.add('active'), 10);

    const closeDialog = () => {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    };

    overlay.querySelector('#dialogOkBtn').onclick = () => {
        closeDialog();
        if (onOk) onOk();
    };
}

function showCustomConfirm(title, message, onConfirm, onCancel = null) {
    const overlay = document.createElement('div');
    overlay.className = 'custom-dialog-overlay';
    overlay.innerHTML = `
        <div class="custom-dialog-card">
            <h3 class="custom-dialog-title">${title}</h3>
            <p class="custom-dialog-msg">${message}</p>
            <div class="custom-dialog-actions">
                <button class="btn btn-outline" id="dialogCancelBtn">Cancel</button>
                <button class="btn btn-primary" id="dialogConfirmBtn" style="background: #6622ba;">Confirm</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.classList.add('active'), 10);

    const closeDialog = () => {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    };

    overlay.querySelector('#dialogConfirmBtn').onclick = () => {
        closeDialog();
        if (onConfirm) onConfirm();
    };

    overlay.querySelector('#dialogCancelBtn').onclick = () => {
        closeDialog();
        if (onCancel) onCancel();
    };
}

function showCustomPrompt(title, message, defaultValue, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'custom-dialog-overlay';
    overlay.innerHTML = `
        <div class="custom-dialog-card">
            <h3 class="custom-dialog-title">${title}</h3>
            <p class="custom-dialog-msg">${message}</p>
            <input type="number" id="dialogPromptInput" class="form-control" value="${defaultValue}" min="0" max="100" style="margin-bottom: 20px; text-align: center; font-size: 16px; font-weight: 700;">
            <div class="custom-dialog-actions">
                <button class="btn btn-outline" id="dialogCancelBtn">Cancel</button>
                <button class="btn btn-primary" id="dialogConfirmBtn" style="background: #6622ba;">Save</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.classList.add('active'), 10);
    setTimeout(() => overlay.querySelector('#dialogPromptInput').focus(), 50);

    const closeDialog = () => {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    };

    overlay.querySelector('#dialogConfirmBtn').onclick = () => {
        const val = overlay.querySelector('#dialogPromptInput').value;
        closeDialog();
        if (onConfirm) onConfirm(val);
    };

    overlay.querySelector('#dialogCancelBtn').onclick = () => {
        closeDialog();
    };
}

// --- STATIC STUDY MATERIALS DATA ---
const STUDY_MATERIALS = [
    {
        id: "phy-notes-mechanics",
        subject: "Physics",
        title: "Mechanics & Kinematics Handbook",
        category: "Mechanics",
        type: "Revision Notes",
        desc: "Core definitions, Newton's Laws, Work-Energy theorems, and rotatory motion formulae with examples.",
        size: "PDF (1.8 MB)",
        url: "https://drive.google.com/file/d/1Xp-mechanics-handbook/view"
    },
    {
        id: "phy-notes-electro",
        subject: "Physics",
        title: "Electromagnetism Cheat Sheet",
        category: "Electrodynamics",
        type: "Formula Sheet",
        desc: "Maxwells equations, Gauss law, Coulomb forces, circuit analysis, and induction formulas.",
        size: "PDF (940 KB)",
        url: "https://drive.google.com/file/d/1Yq-electromagnetism-sheet/view"
    },
    {
        id: "phy-notes-modern",
        subject: "Physics",
        title: "Optics & Modern Physics Guide",
        category: "Modern Physics",
        type: "Cheat Sheet",
        desc: "Photoelectric effect, Bohr atom, wave optics, diffraction, and radioactive decay rates.",
        size: "PDF (1.2 MB)",
        url: "https://drive.google.com/file/d/1Zt-modern-optics-guide/view"
    },
    {
        id: "phy-pyq-all",
        subject: "Physics",
        title: "JEE Main + Advanced Physics PYQ (2020-2026)",
        category: "PYQ Papers",
        type: "Past Papers",
        desc: "Topic-wise compiled question bank with step-by-step analytical solutions.",
        size: "PDF (4.5 MB)",
        url: "https://drive.google.com/file/d/1Wp-physics-pyq-bundle/view"
    },
    {
        id: "chem-notes-organic",
        subject: "Chemistry",
        title: "Organic Reaction Roadmaps & Conversions",
        category: "Organic Chemistry",
        type: "Roadmap Chart",
        desc: "High-yield conversion pathways, Grignard reagents, Aldol condensations, and test reactions.",
        size: "PDF (2.1 MB)",
        url: "https://drive.google.com/file/d/1Ocr-organic-roadmaps/view"
    },
    {
        id: "chem-notes-inorganic",
        subject: "Chemistry",
        title: "Inorganic Block Chemistry Handbook",
        category: "Inorganic Chemistry",
        type: "Revision Notes",
        desc: "Periodic trends, anomalies of s, p, d, f blocks, metallurgy reactions, and coordinate compound colors.",
        size: "PDF (1.4 MB)",
        url: "https://drive.google.com/file/d/1Ic-inorganic-block-notes/view"
    },
    {
        id: "chem-notes-physical",
        subject: "Chemistry",
        title: "Physical Chemistry Thermodynamics Formulas",
        category: "Physical Chemistry",
        type: "Formula Sheet",
        desc: "Chemical equilibrium, kinetics equations, gas laws, electrochemistry cells, and solid states.",
        size: "PDF (850 KB)",
        url: "https://drive.google.com/file/d/1Pc-physical-chemistry-thermo/view"
    },
    {
        id: "chem-pyq-all",
        subject: "Chemistry",
        title: "JEE Main + Advanced Chemistry PYQ (2020-2026)",
        category: "PYQ Papers",
        type: "Past Papers",
        desc: "Solved chemistry question papers categorized by Physical, Organic, and Inorganic blocks.",
        size: "PDF (3.8 MB)",
        url: "https://drive.google.com/file/d/1Wc-chemistry-pyq-bundle/view"
    },
    {
        id: "math-notes-calculus",
        subject: "Mathematics",
        title: "Calculus Summary Guide",
        category: "Calculus",
        type: "Revision Notes",
        desc: "Limits, derivatives, integrations, area under curves, and differential equation shortcuts.",
        size: "PDF (1.6 MB)",
        url: "https://drive.google.com/file/d/1Mc-calculus-summary/view"
    },
    {
        id: "math-notes-coordinate",
        subject: "Mathematics",
        title: "Coordinate Geometry Handbook",
        category: "Geometry",
        type: "Formula Sheet",
        desc: "Hyperbola, parabola, ellipse, straight line angles, and 3D geometry plane formulas.",
        size: "PDF (1.1 MB)",
        url: "https://drive.google.com/file/d/1Mg-coordinate-geometry/view"
    },
    {
        id: "math-notes-algebra",
        subject: "Mathematics",
        title: "Algebra & Matrices Formula Guide",
        category: "Algebra",
        type: "Formula Sheet",
        desc: "Complex numbers rotation, binomial expansion coefficients, probability, and matrices determinants.",
        size: "PDF (980 KB)",
        url: "https://drive.google.com/file/d/1Ma-algebra-matrices/view"
    },
    {
        id: "math-pyq-all",
        subject: "Mathematics",
        title: "JEE Main + Advanced Mathematics PYQ (2020-2026)",
        category: "PYQ Papers",
        type: "Past Papers",
        desc: "Curated collection of challenging Mathematics problems with detailed trigonometric and coordinate methods.",
        size: "PDF (4.8 MB)",
        url: "https://drive.google.com/file/d/1Wm-math-pyq-bundle/view"
    },
    {
        id: "res-jee-syllabus",
        subject: "Resources",
        title: "JEE Main & Advanced Official Syllabus Tracker",
        category: "Syllabus Tracker",
        type: "Official PDF",
        desc: "Chapter-wise list of syllabus boundaries for JEE aspirants to audit their preparation progress.",
        size: "PDF (680 KB)",
        url: "https://drive.google.com/file/d/1Sy-official-syllabus/view"
    },
    {
        id: "res-jee-prep-tips",
        subject: "Resources",
        title: "IITians Strategic Study Planner & Books List",
        category: "Exam Strategy",
        type: "Strategy Guide",
        desc: "Recommended books (HC Verma, Irodov, Solomon, MS Chouhan) and weekly subject-balancing schedules.",
        size: "PDF (1.1 MB)",
        url: "https://drive.google.com/file/d/1St-strategy-guide/view"
    }
];

// --- STATIC MOCK TESTS DATABASE ---
const MOCK_TESTS = [
    {
        id: "phy-mock-1",
        subject: "Physics",
        title: "Kinematics & Laws of Motion (JEE Main Level)",
        duration: 15, // in minutes
        questions: [
            {
                q: "A projectile is thrown with an initial velocity of u at an angle θ with the horizontal. If the range of the projectile is double the maximum height, then tan θ is:",
                options: ["2", "4", "1", "0.5"],
                correct: 0,
                solution: "Maximum height H = (u² sin²θ) / (2g). Range R = (u² sin 2θ) / g = (2u² sinθ cosθ) / g. Given that R = 2H, so: (2u² sinθ cosθ) / g = 2 * (u² sin²θ) / (2g). Simplifying gives: 2 sinθ cosθ = sin²θ, which means 2 cosθ = sinθ, or tan θ = 2."
            },
            {
                q: "A block of mass 5 kg is sliding down an inclined plane of angle 30° with a constant acceleration of 1 m/s². The friction force acting on the block is (take g = 10 m/s²):",
                options: ["20 N", "25 N", "15 N", "10 N"],
                correct: 0,
                solution: "The equation of motion sliding down the incline is: mg sin 30° - f = ma. Substituting values: (5 * 10 * 0.5) - f = 5 * 1. 25 - f = 5. Therefore, friction f = 25 - 5 = 20 N."
            },
            {
                q: "A particle of mass m moves in a circle of radius r with a uniform speed v. What is the average force acting on the particle during a half revolution?",
                options: ["mv² / (π r)", "2mv² / (π r)", "mv² / r", "Zero"],
                correct: 1,
                solution: "Change in momentum Δp = mv - (-mv) = 2mv. Time taken for half circle t = πr / v. Average force F = Δp / t = 2mv / (πr / v) = 2mv² / (π r)."
            },
            {
                q: "A constant force F = 2i + 3j - k acts on a body of mass 10 kg, shifting it from position r₁ = i + 2j to r₂ = 3i - j + 2k. The work done by the force is:",
                options: ["10 J", "4 J", "-7 J", "-3 J"],
                correct: 2,
                solution: "Displacement vector d = r₂ - r₁ = (3-1)i + (-1-2)j + (2-0)k = 2i - 3j + 2k. Work done W = F · d = (2)(2) + (3)(-3) + (-1)(2) = 4 - 9 - 2 = -7 J. Correct index is 2 (option -7 J)."
            },
            {
                q: "If the linear momentum of a body increases by 50%, then its kinetic energy increases by:",
                options: ["50%", "100%", "125%", "225%"],
                correct: 2,
                solution: "Kinetic energy K = p² / (2m). Let initial p₁ = 1, then K₁ = 1 / 2m. If p increases by 50%, p₂ = 1.5. Then K₂ = (1.5)² / 2m = 2.25 / 2m. Percentage increase in kinetic energy is ((2.25 - 1) / 1) * 100% = 125%."
            }
        ]
    },
    {
        id: "chem-mock-1",
        subject: "Chemistry",
        title: "Organic Reagents & Carbonyl Compounds",
        duration: 15,
        questions: [
            {
                q: "Which of the following organic reagents is used to convert an aldehyde directly to an alkane in basic medium?",
                options: ["Clemmensen (Zn-Hg / HCl)", "Wolff-Kishner (N₂H₄ / KOH)", "LiAlH₄ in Ether", "NaBH₄ in Ethanol"],
                correct: 1,
                solution: "Wolff-Kishner reduction uses Hydrazine (N₂H₄) and a strong base (KOH) in high-boiling solvent like ethylene glycol to reduce carbonyls to hydrocarbons under alkaline/basic conditions. Clemmensen operates under strongly acidic conditions."
            },
            {
                q: "An organic compound (A) with molecular formula C₃H₆O does not reduce Tollens reagent but forms a yellow precipitate with iodine and sodium hydroxide. (A) is:",
                options: ["Propanal", "Propanone (Acetone)", "Allyl alcohol", "Ethyl methyl ether"],
                correct: 1,
                solution: "C₃H₆O has 1 degree of unsaturation. It doesn't reduce Tollens, so it is a ketone, not an aldehyde. It yields a positive iodoform test (yellow precipitate of CHI₃ with I₂/NaOH), which means it must contain a methyl ketone group (-COCH₃). Propanone (CH₃COCH₃) satisfies both conditions."
            },
            {
                q: "The acid strength order of halogen-substituted carboxylic acids is correctly represented by:",
                options: [
                    "CF₃COOH > CCl₃COOH > CHCl₂COOH > CH₃COOH",
                    "CCl₃COOH > CF₃COOH > CHCl₂COOH > CH₃COOH",
                    "CH₃COOH > CHCl₂COOH > CCl₃COOH > CF₃COOH",
                    "CF₃COOH > CHCl₂COOH > CCl₃COOH > CH₃COOH"
                ],
                correct: 0,
                solution: "Fluorine is more electronegative than Chlorine, meaning -CF₃ has a stronger electron-withdrawing inductive effect (-I) than -CCl₃, which is stronger than -CHCl₂. Stronger electron-withdrawing groups stabilize the carboxylate anion, increasing acid strength. Hence, CF₃COOH > CCl₃COOH > CHCl₂COOH > CH₃COOH."
            },
            {
                q: "Benzene reacts with CH₃Cl in the presence of anhydrous AlCl₃ to form toluene. This reaction is an example of:",
                options: ["Nucleophilic substitution", "Electrophilic substitution", "Electrophilic addition", "Free radical substitution"],
                correct: 1,
                solution: "This is the Friedel-Crafts Alkylation reaction. Anhydrous AlCl₃ acts as a Lewis acid catalyst generating the electrophile CH₃⁺, which attacks the aromatic ring in an Electrophilic Aromatic Substitution mechanism."
            },
            {
                q: "Which of the following undergoes nucleophilic addition reaction most readily?",
                options: ["HCHO (Formaldehyde)", "CH₃CHO (Acetaldehyde)", "CH₃COCH₃ (Acetone)", "C₆H$_5$COCH₃ (Acetophenone)"],
                correct: 0,
                solution: "Formaldehyde (HCHO) lacks electron-donating alkyl groups (which would reduce the partial positive charge on the carbonyl carbon) and has the least steric hindrance, making it the most reactive towards nucleophiles."
            }
        ]
    },
    {
        id: "math-mock-1",
        subject: "Mathematics",
        title: "Limits & Integral Calculus (JEE Main Level)",
        duration: 15,
        questions: [
            {
                q: "Find the value of lim (x -> 0) [sin(5x) / tan(2x)]:",
                options: ["5/2", "2/5", "1", "0"],
                correct: 0,
                solution: "Multiply numerator and denominator: lim (x -> 0) [ (sin(5x)/(5x) * 5x) / (tan(2x)/(2x) * 2x) ]. Since lim (u->0) sin(u)/u = 1 and lim (v->0) tan(v)/v = 1, the limit simplifies to (1 * 5x) / (1 * 2x) = 5/2."
            },
            {
                q: "The integral ∫ (e^x)(1 + x) / cos²(x e^x) dx is equal to (where C is constant of integration):",
                options: ["tan(x e^x) + C", "cot(x e^x) + C", "sec(x e^x) + C", "tan(e^x) + C"],
                correct: 0,
                solution: "Let t = x e^x. Differentiating both sides: dt = (x e^x + 1 e^x) dx = e^x (1+x) dx. The integral becomes ∫ 1/cos²(t) dt = ∫ sec²(t) dt = tan(t) + C = tan(x e^x) + C."
            },
            {
                q: "If f(x) = |x - 1| + |x - 2|, then the derivative f'(x) at x = 1.5 is:",
                options: ["0", "1", "-1", "Does not exist"],
                correct: 0,
                solution: "In the interval (1, 2), x - 1 > 0 so |x - 1| = x - 1. Also x - 2 < 0 so |x - 2| = -(x - 2) = 2 - x. Thus, in this neighborhood, f(x) = (x - 1) + (2 - x) = 1. The derivative of a constant function (1) is 0. So f'(1.5) = 0."
            },
            {
                q: "The area bounded by the curve y² = 4x and the line y = 2x is:",
                options: ["1/3 sq. units", "1/6 sq. units", "1/2 sq. units", "2/3 sq. units"],
                correct: 0,
                solution: "Intersection points: (2x)² = 4x => 4x² = 4x => x = 0 and x = 1. Area = ∫ (from 0 to 1) [2x^(1/2) - 2x] dx = [ (4/3) x^(3/2) - x² ] from 0 to 1 = 4/3 - 1 = 1/3 sq. units."
            },
            {
                q: "The value of ∫ (from -π/2 to π/2) sin⁵(x) cos⁴(x) dx is:",
                options: ["1", "0", "π/4", "32/315"],
                correct: 1,
                solution: "Let f(x) = sin⁵(x) cos⁴(x). Since f(-x) = -f(x), f(x) is an odd function. Hence, its integral over a symmetric interval [-a, a] is zero."
            }
        ]
    }
];

// --- 1. STUDY DASHBOARD CONTROLLER ---
function renderStudyDashboard() {
    const container = document.getElementById('content-container');
    
    // Time of day greeting
    const hours = new Date().getHours();
    let greeting = "Good Evening";
    if (hours < 12) greeting = "Good Morning";
    else if (hours < 17) greeting = "Good Afternoon";
    
    const userName = currentUser ? currentUser.name : "Future IITian";
    
    // Rotating Quotes
    const quotes = [
        { q: "The only way to predict the future is to create it.", a: "Abraham Lincoln" },
        { q: "Success is not final, failure is not fatal: it is the courage to continue that counts.", a: "Winston Churchill" },
        { q: "Believe you can and you're halfway there.", a: "Theodore Roosevelt" },
        { q: "The secret of getting ahead is getting started.", a: "Mark Twain" },
        { q: "It always seems impossible until it's done.", a: "Nelson Mandela" },
        { q: "Success is the sum of small efforts, repeated day in and day out.", a: "Robert Collier" },
        { q: "Focus on the progress, not the perfection.", a: "Bill Gates" }
    ];
    const quote = quotes[new Date().getDay() % quotes.length];

    // Load Stats from localStorage
    const focusTime = Number(localStorage.getItem('study_focus_minutes_today')) || 0;
    const completedSessions = Number(localStorage.getItem('study_sessions_completed_today')) || 0;
    const testsCount = Number(localStorage.getItem('study_mock_tests_taken')) || 0;
    
    // Syllabus trackers (0-100)
    const phyProg = Number(localStorage.getItem('study_syllabus_physics')) || 0;
    const chemProg = Number(localStorage.getItem('study_syllabus_chemistry')) || 0;
    const mathProg = Number(localStorage.getItem('study_syllabus_math')) || 0;

    // Load Planner tasks
    let plannerTasks = [];
    try {
        plannerTasks = JSON.parse(localStorage.getItem('study_planner_tasks')) || [];
    } catch(e) {
        plannerTasks = [];
    }
    const completedTasks = plannerTasks.filter(t => t.completed).length;
    const totalTasks = plannerTasks.length;
    const taskPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    let html = `
        <div class="studies-hero">
            <div class="studies-hero-inner">
                <div class="hero-left">
                    <span class="studies-badge">✦ Focus Dashboard</span>
                    <h1 class="page-title" style="margin-bottom: 8px;">${greeting}, ${userName}!</h1>
                    <p style="color: #64748b; font-size: 16px;">Step closer to your IIT goals today. Track focus, materials, and mocks in one unified space.</p>
                </div>
                <div class="quote-card">
                    <div class="quote-text">"${quote.q}"</div>
                    <div class="quote-author">— ${quote.a}</div>
                </div>
            </div>
        </div>

        <div class="dashboard-stats-grid">
            <div class="stat-box glow-purple">
                <div class="stat-icon">🕒</div>
                <div class="stat-info">
                    <div class="stat-label">Focus Time Today</div>
                    <div class="stat-number">${focusTime} <span class="stat-unit">mins</span></div>
                </div>
            </div>
            <div class="stat-box glow-blue">
                <div class="stat-icon">🔥</div>
                <div class="stat-info">
                    <div class="stat-label">Sessions Completed</div>
                    <div class="stat-number">${completedSessions}</div>
                </div>
            </div>
            <div class="stat-box glow-green">
                <div class="stat-icon">📝</div>
                <div class="stat-info">
                    <div class="stat-label">Mock Tests Submitted</div>
                    <div class="stat-number">${testsCount}</div>
                </div>
            </div>
            <div class="stat-box glow-pink">
                <div class="stat-icon">🎯</div>
                <div class="stat-info">
                    <div class="stat-label">Planner Tasks</div>
                    <div class="stat-number">${completedTasks}/${totalTasks} <span class="stat-unit">(${taskPercent}%)</span></div>
                </div>
            </div>
        </div>

        <div class="dashboard-two-col">
            <!-- Col 1: Syllabus Prep Tracker -->
            <div class="dashboard-pane syllabus-pane">
                <h3 class="pane-title">IIT JEE Syllabus Completion Tracker</h3>
                <p style="font-size: 13px; color: #64748b; margin-bottom: 20px;">Use the sliders below to visual audit your subject readiness. Click on percentage badges to type values directly.</p>
                
                <div class="syllabus-progress-container">
                    <div class="subject-progress-item">
                        <div class="subject-header">
                            <span class="subj-name">Physics</span>
                            <span class="subj-percent" id="physicsVal" style="cursor: pointer;" onclick="promptSyllabus('physics')" title="Click to edit">${phyProg}%</span>
                        </div>
                        <input type="range" class="subj-slider slider-physics" min="0" max="100" value="${phyProg}" oninput="updateSyllabus('physics', this.value)">
                    </div>

                    <div class="subject-progress-item">
                        <div class="subject-header">
                            <span class="subj-name">Chemistry</span>
                            <span class="subj-percent" id="chemistryVal" style="cursor: pointer;" onclick="promptSyllabus('chemistry')" title="Click to edit">${chemProg}%</span>
                        </div>
                        <input type="range" class="subj-slider slider-chemistry" min="0" max="100" value="${chemProg}" oninput="updateSyllabus('chemistry', this.value)">
                    </div>

                    <div class="subject-progress-item">
                        <div class="subject-header">
                            <span class="subj-name">Mathematics</span>
                            <span class="subj-percent" id="mathVal" style="cursor: pointer;" onclick="promptSyllabus('math')" title="Click to edit">${mathProg}%</span>
                        </div>
                        <input type="range" class="subj-slider slider-math" min="0" max="100" value="${mathProg}" oninput="updateSyllabus('math', this.value)">
                    </div>
                </div>

                <div class="dashboard-quick-actions" style="margin-top: 30px;">
                    <button class="btn btn-primary" onclick="window.location.hash='#pomodoro'">Start Study Timer</button>
                    <button class="btn btn-outline" onclick="window.location.hash='#study-materials'">Browse Materials</button>
                    <button class="btn btn-outline" onclick="window.location.hash='#mock-tests'">Take Mock Test</button>
                </div>
            </div>

            <!-- Col 2: Daily Focus Planner -->
            <div class="dashboard-pane planner-pane">
                <h3 class="pane-title">Daily Focus Planner</h3>
                
                <div class="planner-add-row">
                    <input type="text" id="plannerTaskInput" placeholder="Add study target (e.g. Solve Electrostatics PYQs)..." onkeydown="if(event.key==='Enter') addPlannerTask()">
                    <select id="plannerSubjectTag">
                        <option value="General">General</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Maths">Maths</option>
                    </select>
                    <button class="planner-add-btn" onclick="addPlannerTask()">+</button>
                </div>

                <div class="planner-list" id="plannerListContainer">
                    <!-- Loaded dynamically -->
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
    renderPlannerList();
}

function updateSyllabus(subj, val) {
    localStorage.setItem(`study_syllabus_${subj}`, val);
    const valSpan = document.getElementById(`${subj}Val`);
    if (valSpan) valSpan.textContent = val + '%';
}

function promptSyllabus(subj) {
    const currentVal = localStorage.getItem(`study_syllabus_${subj}`) || 0;
    showCustomPrompt(
        `Update ${subj.charAt(0).toUpperCase() + subj.slice(1)} Progress`,
        "Enter syllabus completion percentage (0-100):",
        currentVal,
        (val) => {
            let num = parseInt(val);
            if (isNaN(num)) num = 0;
            num = Math.max(0, Math.min(100, num));
            
            // Update slider value in UI
            const slider = document.querySelector(`.slider-${subj}`);
            if (slider) slider.value = num;
            
            updateSyllabus(subj, num);
        }
    );
}

function renderPlannerList() {
    const listContainer = document.getElementById('plannerListContainer');
    if (!listContainer) return;

    let tasks = [];
    try {
        tasks = JSON.parse(localStorage.getItem('study_planner_tasks')) || [];
    } catch(e) {
        tasks = [];
    }

    if (tasks.length === 0) {
        listContainer.innerHTML = `
            <div class="planner-empty">
                <p>Your planner is empty. Add goals for today!</p>
            </div>
        `;
        return;
    }

    listContainer.innerHTML = tasks.map((t, idx) => `
        <div class="planner-item ${t.completed ? 'completed' : ''}">
            <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="togglePlannerTask(${idx})">
            <span class="planner-item-text">${t.text.replace(/</g, '&lt;')}</span>
            <span class="planner-item-tag tag-${t.subject.toLowerCase()}">${t.subject}</span>
            <button class="planner-delete-btn" onclick="deletePlannerTask(${idx})">&times;</button>
        </div>
    `).join('');
}

function addPlannerTask() {
    const input = document.getElementById('plannerTaskInput');
    const tag = document.getElementById('plannerSubjectTag');
    if (!input || !input.value.trim()) return;

    let tasks = [];
    try {
        tasks = JSON.parse(localStorage.getItem('study_planner_tasks')) || [];
    } catch(e) {
        tasks = [];
    }

    tasks.push({
        text: input.value.trim(),
        subject: tag.value,
        completed: false,
        createdAt: new Date().toISOString()
    });

    localStorage.setItem('study_planner_tasks', JSON.stringify(tasks));
    input.value = '';
    renderPlannerList();
    
    // Quick reload dashboard stats header silently
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    const box = document.querySelectorAll('.stat-box .stat-info');
    if (box.length >= 4) {
        box[3].querySelector('.stat-number').innerHTML = `${completed}/${total} <span class="stat-unit">(${percent}%)</span>`;
    }
}

function togglePlannerTask(idx) {
    let tasks = JSON.parse(localStorage.getItem('study_planner_tasks')) || [];
    if (tasks[idx]) {
        tasks[idx].completed = !tasks[idx].completed;
        localStorage.setItem('study_planner_tasks', JSON.stringify(tasks));
        renderPlannerList();

        const completed = tasks.filter(t => t.completed).length;
        const total = tasks.length;
        const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
        const box = document.querySelectorAll('.stat-box .stat-info');
        if (box.length >= 4) {
            box[3].querySelector('.stat-number').innerHTML = `${completed}/${total} <span class="stat-unit">(${percent}%)</span>`;
        }
    }
}

function deletePlannerTask(idx) {
    let tasks = JSON.parse(localStorage.getItem('study_planner_tasks')) || [];
    tasks.splice(idx, 1);
    localStorage.setItem('study_planner_tasks', JSON.stringify(tasks));
    renderPlannerList();

    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    const box = document.querySelectorAll('.stat-box .stat-info');
    if (box.length >= 4) {
        box[3].querySelector('.stat-number').innerHTML = `${completed}/${total} <span class="stat-unit">(${percent}%)</span>`;
    }
}


// --- 2. IITIANS MATERIALS HUB CONTROLLER ---
let activeMaterialTab = "All";

function renderStudyMaterials() {
    const container = document.getElementById('content-container');
    const tabs = ["All", "Physics", "Chemistry", "Mathematics", "Resources"];

    let html = `
        <div class="materials-header">
            <div>
                <span class="studies-badge">✦ Study Materials</span>
                <h1 class="page-title" style="margin-top: 8px; margin-bottom: 8px;">IITians Study Library</h1>
                <p style="color: #64748b;">Curated booklets, reaction maps, formula grids, and chapter summaries. Star items to save to your bookmarks folder.</p>
            </div>
        </div>

        <div class="materials-controls">
            <div class="materials-tabs">
                ${tabs.map(t => `
                    <button class="mat-tab-btn ${activeMaterialTab === t ? 'active' : ''}" onclick="filterMaterialsTab('${t}')">${t}</button>
                `).join('')}
            </div>
            <div class="materials-search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <input type="text" id="materialsSearchInput" placeholder="Search formulas, notes, past papers..." oninput="searchMaterialsList(this.value)">
            </div>
        </div>

        <div class="materials-grid stagger-in" id="materialsGrid">
            <!-- Injected via helper -->
        </div>
    `;

    container.innerHTML = html;
    populateMaterialsGrid();
}

function filterMaterialsTab(tab) {
    activeMaterialTab = tab;
    document.querySelectorAll('.mat-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.trim() === tab);
    });
    populateMaterialsGrid();
    const searchVal = document.getElementById('materialsSearchInput').value;
    if (searchVal) searchMaterialsList(searchVal);
}

function getActiveMaterialsList() {
    let customMaterials = [];
    try {
        customMaterials = JSON.parse(localStorage.getItem('study_custom_materials')) || [];
    } catch (e) {
        customMaterials = [];
    }
    return [...STUDY_MATERIALS, ...customMaterials];
}

function populateMaterialsGrid() {
    const grid = document.getElementById('materialsGrid');
    if (!grid) return;

    const materialsList = getActiveMaterialsList();

    const filtered = activeMaterialTab === "All" 
        ? materialsList 
        : materialsList.filter(m => m.subject === activeMaterialTab);

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="planner-empty" style="grid-column: 1/-1;">No study materials found in this category.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(m => {
        const bookmarked = isBookmarked(m.title, m.url);
        return `
            <div class="material-card subj-${m.subject.toLowerCase()}">
                <div class="mat-card-header">
                    <span class="mat-tag subj-${m.subject.toLowerCase()}">${m.subject}</span>
                    <span class="mat-category">${m.category}</span>
                </div>
                <h3 class="mat-title">${m.title}</h3>
                <p class="mat-desc">${m.desc}</p>
                <div class="mat-card-footer">
                    <span class="mat-info-pill">${m.type} • ${m.size}</span>
                    <div class="mat-actions">
                        <button class="mat-bookmark-btn ${bookmarked ? 'bookmarked' : ''}" onclick="toggleMaterialBookmark(event, '${m.title.replace(/'/g, "\\'")}', '${m.url}', this)" title="Add to Bookmarks">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="${bookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                        </button>
                        <a href="${m.url}" target="_blank" class="mat-download-btn">Open Link</a>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function searchMaterialsList(query) {
    const q = query.toLowerCase().trim();
    const cards = document.querySelectorAll('.material-card');
    cards.forEach(card => {
        const title = card.querySelector('.mat-title').textContent.toLowerCase();
        const desc = card.querySelector('.mat-desc').textContent.toLowerCase();
        const cat = card.querySelector('.mat-category').textContent.toLowerCase();
        const matches = !q || title.includes(q) || desc.includes(q) || cat.includes(q);
        card.style.display = matches ? '' : 'none';
    });
}

async function toggleMaterialBookmark(e, title, url, btn) {
    e.preventDefault();
    e.stopPropagation();
    await toggleBookmarkItem('download', 'study-materials', title, url, btn);
    btn.classList.toggle('bookmarked', isBookmarked(title, url));
}


// --- 3. MOCK TEST PLATFORM ENGINE ---
let currentMockTest = null;
let currentQuestionIndex = 0;
let userAnswers = []; // holds index of selected options
let flaggedForReview = []; // boolean array
let mockTestSecondsLeft = 0;
let mockTimerInterval = null;

// Mock test generator settings state
let selectedClass = "11";
let selectedSubject = "Physics";
let selectedChapter = "All Chapters";
let selectedLevel = "Mains";
let selectedLength = 30;

let globalQuestionsDatabase = [];

// Full official JEE chapters list
const JEE_CHAPTERS = {
    "11": {
        "Physics": [
            "Units & Dimensions",
            "Vector and Calculus",
            "Motion in a Straight Line",
            "Motion in a Plane",
            "Circular Motion",
            "Kinematics",
            "Laws of Motion & Friction",
            "Work, Energy & Power",
            "Centre of Mass & Collisions",
            "Rotational Motion",
            "Gravitation",
            "Properties of Solids",
            "Fluid Mechanics",
            "Thermal Properties of Matter",
            "Thermodynamics & Gases",
            "Oscillations & Waves"
        ],
        "Chemistry": [
            "Mole Concept & Gas Laws",
            "Atomic Structure",
            "Classification of Elements",
            "Chemical Bonding",
            "States of Matter",
            "Chemical Thermodynamics",
            "Chemical & Ionic Equilibrium",
            "Redox Reactions",
            "s-Block Elements",
            "p-Block Elements (Group 13 & 14)",
            "General Organic Chemistry (GOC)",
            "Hydrocarbons",
            "Environmental Chemistry"
        ],
        "Mathematics": [
            "Sets, Relations & Functions",
            "Trigonometry",
            "Complex Numbers & Quadratic Equations",
            "Linear Inequalities",
            "Permutations & Combinations",
            "Binomial Theorem",
            "Sequences & Series",
            "Straight Lines",
            "Circles & Conic Sections",
            "Mathematical Reasoning",
            "Statistics & Probability"
        ]
    },
    "12": {
        "Physics": [
            "Electrostatics",
            "Current Electricity",
            "Magnetism & EMI",
            "Alternating Current (AC)",
            "Electromagnetic Waves",
            "Ray & Wave Optics",
            "Modern Physics",
            "Semiconductor Electronics"
        ],
        "Chemistry": [
            "Solid State",
            "Solutions",
            "Electrochemistry & Kinetics",
            "Surface Chemistry",
            "Metallurgy & Isolation of Metals",
            "p-Block Elements (Group 15-18)",
            "d & f Block Elements",
            "Coordination Compounds",
            "Haloalkanes & Haloarenes",
            "Alcohols, Phenols & Ethers",
            "Carbonyl Compounds",
            "Amines & Nitrogen Compounds",
            "Biomolecules & Polymers",
            "Chemistry in Everyday Life"
        ],
        "Mathematics": [
            "Relations & Functions & ITF",
            "Matrices & Determinants",
            "Limits & Derivatives",
            "Application of Derivatives",
            "Integration & Areas",
            "Differential Equations",
            "Vector & 3D Geometry",
            "Probability",
            "Linear Programming"
        ]
    }
};

// Helper to load local questions.json database or fallback to static questions
async function loadQuestionsDatabase() {
    if (globalQuestionsDatabase.length > 0) return;
    let jsonQuestions = [];
    try {
        const res = await fetch('questions.json');
        jsonQuestions = await res.json();
    } catch (err) {
        console.error("Failed to load questions database, using fallback:", err);
        jsonQuestions = convertStaticMockTestsToDb();
    }

    let customQuestions = [];
    try {
        customQuestions = JSON.parse(localStorage.getItem('study_custom_questions')) || [];
    } catch (e) {
        customQuestions = [];
    }

    globalQuestionsDatabase = [...jsonQuestions, ...customQuestions];
}

function convertStaticMockTestsToDb() {
    let db = [];
    if (typeof MOCK_TESTS !== 'undefined') {
        MOCK_TESTS.forEach(test => {
            test.questions.forEach((q, idx) => {
                db.push({
                    id: `${test.id}-${idx}`,
                    class: "11",
                    subject: test.subject,
                    chapter: test.title.split('&')[0].split('(')[0].trim(),
                    level: "Mains",
                    q: q.q,
                    options: q.options,
                    correct: q.correct,
                    solution: q.solution
                });
            });
        });
    }
    return db;
}

async function renderMockTests() {
    const container = document.getElementById('content-container');
    container.innerHTML = `
        <div class="mock-header">
            <div>
                <span class="studies-badge">✦ Chapter CBT Generator</span>
                <h1 class="page-title" style="margin-top: 8px; margin-bottom: 8px;">IIT JEE Practice Mock Tests</h1>
                <p style="color: #64748b;">Simulate real exam pressures. Select class, subject, chapter, and exam type to generate a personalized Computer Based Test (CBT).</p>
            </div>
        </div>
        <div style="display: flex; justify-content: center; padding: 40px 0;" id="mockLoader">
            <div style="font-size: 16px; font-weight: 600; color: #6622ba;">Loading question bank...</div>
        </div>
        <div id="mockGeneratorSection" style="display: none;"></div>
        <div id="mockHistorySection" style="display: none;"></div>
    `;

    // Ensure database is loaded
    await loadQuestionsDatabase();
    
    const loader = document.getElementById('mockLoader');
    if (loader) loader.style.display = 'none';

    renderMockGenerator();
    renderMockHistory();
}

function renderMockGenerator() {
    const container = document.getElementById('mockGeneratorSection');
    if (!container) return;
    container.style.display = 'block';

    const activeSubjClass = selectedSubject.toLowerCase();

    // Get the list of all official chapters for this class and subject
    const officialChapters = JEE_CHAPTERS[selectedClass][selectedSubject] || [];

    // Reset selected chapter if not in official list and not "All Chapters"
    if (selectedChapter !== "All Chapters" && !officialChapters.includes(selectedChapter)) {
        selectedChapter = "All Chapters";
    }

    // Filter matching questions for the summary
    const matchingQuestions = globalQuestionsDatabase.filter(q => {
        const matchClass = q.class === selectedClass;
        const matchSubj = q.subject === selectedSubject;
        const matchLevel = q.level === selectedLevel;
        const matchChap = selectedChapter === "All Chapters" || q.chapter === selectedChapter;
        return matchClass && matchSubj && matchLevel && matchChap;
    });

    const qCount = matchingQuestions.length;
    const duration = selectedLength === 5 ? 15 : (selectedLength === 10 ? 30 : 60);
    
    const disableBtn = qCount === 0;

    let html = `
        <div class="mock-generator-container">
            <!-- Left Panel: Configurations -->
            <div class="mock-generator-card">
                <!-- Class Selection -->
                <div class="generator-section-title">Select Class</div>
                <div class="selector-pills-row">
                    <button class="selector-pill ${selectedClass === '11' ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockClass('11')">Class 11 Syllabus</button>
                    <button class="selector-pill ${selectedClass === '12' ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockClass('12')">Class 12 Syllabus</button>
                </div>

                <!-- Subject Selection -->
                <div class="generator-section-title">Select Subject</div>
                <div class="selector-pills-row">
                    <button class="selector-pill ${selectedSubject === 'Physics' ? 'active subj-physics' : ''}" onclick="selectMockSubject('Physics')">Physics</button>
                    <button class="selector-pill ${selectedSubject === 'Chemistry' ? 'active subj-chemistry' : ''}" onclick="selectMockSubject('Chemistry')">Chemistry</button>
                    <button class="selector-pill ${selectedSubject === 'Mathematics' ? 'active subj-mathematics' : ''}" onclick="selectMockSubject('Mathematics')">Mathematics</button>
                </div>

                <!-- Chapter Selection -->
                <div class="generator-section-title">Select Chapter</div>
                <div class="chapter-selector-grid">
                    <button class="chapter-pill ${selectedChapter === 'All Chapters' ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockChapter('All Chapters')">All Chapters (Mixed Test)</button>
                    ${officialChapters.map(chap => {
                        // Count questions available for this specific chapter and level
                        const count = globalQuestionsDatabase.filter(q => 
                            q.class === selectedClass && 
                            q.subject === selectedSubject && 
                            q.level === selectedLevel &&
                            q.chapter === chap
                        ).length;

                        return `
                            <button class="chapter-pill ${selectedChapter === chap ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockChapter('${chap.replace(/'/g, "\\'")}')">
                                ${chap} <span style="font-size: 10px; opacity: 0.8; margin-left: 4px;">(${count} Qs)</span>
                            </button>
                        `;
                    }).join('')}
                </div>

                <!-- Exam Level Selection -->
                <div class="generator-section-title">Exam Level</div>
                <div class="selector-pills-row">
                    <button class="selector-pill ${selectedLevel === 'Mains' ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockLevel('Mains')">JEE Mains (+4, -1)</button>
                    <button class="selector-pill ${selectedLevel === 'Advanced' ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockLevel('Advanced')">JEE Advanced (+4, -1, Complex)</button>
                </div>

                <!-- Test Length Selection -->
                <div class="generator-section-title">Test Duration & Size</div>
                <div class="selector-pills-row">
                    <button class="selector-pill ${selectedLength === 5 ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockLength(5)">Quick Test (5 Qs, 15 Mins)</button>
                    <button class="selector-pill ${selectedLength === 10 ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockLength(10)">Standard Mock (10 Qs, 30 Mins)</button>
                    <button class="selector-pill ${selectedLength === 30 ? 'active subj-' + activeSubjClass : ''}" onclick="selectMockLength(30)">Full Mock (30 Qs, 1 Hour)</button>
                </div>
            </div>

            <!-- Right Panel: Summary Box -->
            <div>
                <div class="test-summary-card subj-${activeSubjClass}">
                    <div class="summary-details">
                        <h3 class="summary-title">CBT Test Blueprint</h3>
                        
                        <div class="summary-stat-row" style="margin-bottom: 12px;">
                            <span>Topic:</span>
                            <span class="summary-stat-val">${selectedChapter === "All Chapters" ? "Full Syllabus Mixed" : selectedChapter}</span>
                        </div>
                        <div class="summary-stat-row" style="margin-bottom: 12px;">
                            <span>Subject:</span>
                            <span class="summary-stat-val">${selectedSubject} (Class ${selectedClass})</span>
                        </div>
                        <div class="summary-stat-row" style="margin-bottom: 12px;">
                            <span>Target Level:</span>
                            <span class="summary-stat-val" style="color: ${selectedLevel === 'Mains' ? '#3b82f6' : '#d97706'}">${selectedLevel}</span>
                        </div>
                        <div class="summary-stat-row" style="margin-bottom: 12px;">
                            <span>Available Questions:</span>
                            <span class="summary-stat-val">${qCount} Qs in bank</span>
                        </div>
                        <div class="summary-stat-row" style="margin-bottom: 12px;">
                            <span>Questions in Test:</span>
                            <span class="summary-stat-val">${disableBtn ? 0 : Math.min(selectedLength, qCount)} Qs</span>
                        </div>
                        <div class="summary-stat-row" style="margin-bottom: 12px;">
                            <span>Test Duration:</span>
                            <span class="summary-stat-val">${duration} Mins</span>
                        </div>
                        <div class="summary-stat-row" style="margin-bottom: 12px;">
                            <span>Max Points:</span>
                            <span class="summary-stat-val">${disableBtn ? 0 : Math.min(selectedLength, qCount) * 4} Marks</span>
                        </div>
                    </div>
                    
                    ${disableBtn ? `
                        <div style="text-align: center; font-size: 12.5px; color: #475569; line-height: 1.5; margin-bottom: 10px;">
                            No questions matching this chapter & level yet. Would you like to create a custom practice question to add to this bank?
                        </div>
                        <button class="generate-btn" onclick="openAddQuestionModal()" style="background: white; border: 1.5px dashed ${selectedSubject === 'Physics' ? '#6622ba' : selectedSubject === 'Chemistry' ? '#3b82f6' : '#ec4899'}; color: ${selectedSubject === 'Physics' ? '#6622ba' : selectedSubject === 'Chemistry' ? '#3b82f6' : '#ec4899'}; font-weight: 700; box-shadow: none;">
                            + Add Practice Question
                        </button>
                    ` : `
                        <button class="generate-btn subj-${activeSubjClass}" onclick="generateCustomMockExam()">
                            Start Computer Based Test
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
    container.innerHTML = html;
}

function openAddQuestionModal() {
    const activeSubjClass = selectedSubject.toLowerCase();
    const overlay = document.createElement('div');
    overlay.className = 'custom-dialog-overlay';
    
    let optionsHtml = '';
    if (selectedChapter === "All Chapters") {
        const list = JEE_CHAPTERS[selectedClass][selectedSubject] || [];
        optionsHtml = list.map(c => `<option value="${c}">${c}</option>`).join('');
    }

    overlay.innerHTML = `
        <div class="custom-dialog-card" style="max-width: 500px; padding: 24px; text-align: left; transform: scale(0.9) translateY(20px);">
            <h3 class="custom-dialog-title" style="margin-bottom: 16px;">Add Practice Question</h3>
            <p style="font-size: 12.5px; color: #64748b; margin-bottom: 16px; line-height: 1.5;">
                Create a custom multiple-choice question for ${selectedChapter === "All Chapters" ? "a specific chapter" : `the chapter: <strong>${selectedChapter}</strong>`} (${selectedSubject}, Class ${selectedClass}).
            </p>
            
            ${selectedChapter === "All Chapters" ? `
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 11px; font-weight: 700; color: #475569;">Target Chapter</label>
                    <select id="customQChapter" class="form-control" style="font-size: 12px; height: 32px; padding: 0 8px; width: 100%;">
                        ${optionsHtml}
                    </select>
                </div>
            ` : ''}

            <div class="form-group" style="margin-bottom: 12px;">
                <label style="font-size: 11px; font-weight: 700; color: #475569;">Question Prompt</label>
                <textarea id="customQPrompt" class="form-control" placeholder="Type the question prompt (LaTeX & unicode characters are supported)..." style="height: 70px; font-size: 13px; width: 100%; box-sizing: border-box;"></textarea>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 11px; font-weight: 700; color: #475569;">Option A</label>
                    <input type="text" id="customQOptA" class="form-control" placeholder="Option A" style="font-size: 12px; padding: 8px; width: 100%; box-sizing: border-box;">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 11px; font-weight: 700; color: #475569;">Option B</label>
                    <input type="text" id="customQOptB" class="form-control" placeholder="Option B" style="font-size: 12px; padding: 8px; width: 100%; box-sizing: border-box;">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 11px; font-weight: 700; color: #475569;">Option C</label>
                    <input type="text" id="customQOptC" class="form-control" placeholder="Option C" style="font-size: 12px; padding: 8px; width: 100%; box-sizing: border-box;">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 11px; font-weight: 700; color: #475569;">Option D</label>
                    <input type="text" id="customQOptD" class="form-control" placeholder="Option D" style="font-size: 12px; padding: 8px; width: 100%; box-sizing: border-box;">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 11px; font-weight: 700; color: #475569;">Correct Option</label>
                    <select id="customQCorrect" class="form-control" style="font-size: 12px; height: 32px; padding: 0 8px; width: 100%;">
                        <option value="0">Option A</option>
                        <option value="1">Option B</option>
                        <option value="2">Option C</option>
                        <option value="3">Option D</option>
                    </select>
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 11px; font-weight: 700; color: #475569;">Target Level</label>
                    <select id="customQLevel" class="form-control" style="font-size: 12px; height: 32px; padding: 0 8px; width: 100%;">
                        <option value="Mains" ${selectedLevel === 'Mains' ? 'selected' : ''}>JEE Mains</option>
                        <option value="Advanced" ${selectedLevel === 'Advanced' ? 'selected' : ''}>JEE Advanced</option>
                    </select>
                </div>
            </div>
            
            <div class="form-group" style="margin-bottom: 20px;">
                <label style="font-size: 11px; font-weight: 700; color: #475569;">Step-by-Step Solution Explanation</label>
                <textarea id="customQSolution" class="form-control" placeholder="Explain the solution reasoning..." style="height: 60px; font-size: 13px; width: 100%; box-sizing: border-box;"></textarea>
            </div>
            
            <div class="custom-dialog-actions" style="justify-content: flex-end; gap: 10px;">
                <button class="btn btn-outline" id="customQCancelBtn" style="padding: 8px 16px;">Cancel</button>
                <button class="btn btn-primary" id="customQSaveBtn" style="background: #6622ba; padding: 8px 16px;">Save Question</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.classList.add('active'), 10);

    overlay.querySelector('#customQCancelBtn').onclick = () => {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    };

    overlay.querySelector('#customQSaveBtn').onclick = () => {
        const qPrompt = overlay.querySelector('#customQPrompt').value.trim();
        const optA = overlay.querySelector('#customQOptA').value.trim();
        const optB = overlay.querySelector('#customQOptB').value.trim();
        const optC = overlay.querySelector('#customQOptC').value.trim();
        const optD = overlay.querySelector('#customQOptD').value.trim();
        const correct = parseInt(overlay.querySelector('#customQCorrect').value);
        const level = overlay.querySelector('#customQLevel').value;
        const solution = overlay.querySelector('#customQSolution').value.trim();
        const targetChapter = selectedChapter === "All Chapters" 
            ? overlay.querySelector('#customQChapter').value 
            : selectedChapter;

        if (!qPrompt || !optA || !optB || !optC || !optD || !solution) {
            showCustomAlert("Error", "Please fill in all details.");
            return;
        }

        const newQ = {
            id: `custom-q-${Date.now()}`,
            class: selectedClass,
            subject: selectedSubject,
            chapter: targetChapter,
            level: level,
            q: qPrompt,
            options: [optA, optB, optC, optD],
            correct: correct,
            solution: solution
        };

        let customQs = [];
        try {
            customQs = JSON.parse(localStorage.getItem('study_custom_questions')) || [];
        } catch(e) {
            customQs = [];
        }
        customQs.push(newQ);
        localStorage.setItem('study_custom_questions', JSON.stringify(customQs));

        globalQuestionsDatabase.push(newQ);

        overlay.classList.remove('active');
        setTimeout(() => {
            overlay.remove();
            showCustomAlert("Saved", "Custom practice question added successfully!");
            renderMockGenerator();
        }, 300);
    };
}


function selectMockClass(cVal) {
    selectedClass = cVal;
    renderMockGenerator();
}

function selectMockSubject(sVal) {
    selectedSubject = sVal;
    renderMockGenerator();
}

function selectMockChapter(cName) {
    selectedChapter = cName;
    renderMockGenerator();
}

function selectMockLevel(lVal) {
    selectedLevel = lVal;
    renderMockGenerator();
}

function selectMockLength(lenVal) {
    selectedLength = lenVal;
    renderMockGenerator();
}

function generateCustomMockExam() {
    // Filter matching questions
    const matchingQuestions = globalQuestionsDatabase.filter(q => {
        const matchClass = q.class === selectedClass;
        const matchSubj = q.subject === selectedSubject;
        const matchLevel = q.level === selectedLevel;
        const matchChap = selectedChapter === "All Chapters" || q.chapter === selectedChapter;
        return matchClass && matchSubj && matchLevel && matchChap;
    });

    if (matchingQuestions.length === 0) return;

    // Shuffle questions
    const shuffled = [...matchingQuestions].sort(() => 0.5 - Math.random());
    // Select questions
    const selectedQuestions = shuffled.slice(0, Math.min(selectedLength, matchingQuestions.length));

    // Construct test object
    currentMockTest = {
        id: `custom-test-${Date.now()}`,
        subject: selectedSubject,
        title: selectedChapter === "All Chapters" 
            ? `Class ${selectedClass} ${selectedSubject} Full Mock`
            : `${selectedChapter} - Class ${selectedClass}`,
        duration: selectedLength === 5 ? 15 : (selectedLength === 10 ? 30 : 60),
        questions: selectedQuestions,
        level: selectedLevel
    };

    currentQuestionIndex = 0;
    userAnswers = new Array(currentMockTest.questions.length).fill(null);
    flaggedForReview = new Array(currentMockTest.questions.length).fill(false);
    mockTestSecondsLeft = currentMockTest.duration * 60;

    // Enforce CBT fullscreen
    document.querySelector('.sidebar').classList.add('collapsed-exam');
    document.querySelector('.main-content').classList.add('fullscreen-exam');
    document.querySelector('.top-auth-nav').style.display = 'none';

    renderMockExamUI();

    if (mockTimerInterval) clearInterval(mockTimerInterval);
    mockTimerInterval = setInterval(() => {
        mockTestSecondsLeft--;
        updateMockExamTimerDisplay();
        if (mockTestSecondsLeft <= 0) {
            clearInterval(mockTimerInterval);
            submitMockExam(true);
        }
    }, 1000);
}

function renderMockHistory() {
    const container = document.getElementById('mockHistorySection');
    if (!container) return;
    container.style.display = 'block';

    let history = [];
    try {
        history = JSON.parse(localStorage.getItem('study_mock_test_history')) || [];
    } catch(e) {
        history = [];
    }

    let html = `
        <div class="history-section">
            <h3 class="pane-title" style="margin-bottom: 10px;">Recent CBT Mock Test History</h3>
            <p style="font-size: 13px; color: #64748b; margin-bottom: 20px;">Review your score cards, time spent, and detailed answer explanations of your previous attempts.</p>
    `;

    if (history.length === 0) {
        html += `
            <div class="planner-empty">
                <p>No mock tests taken yet. Generate your first practice test above!</p>
            </div>
        </div>
        `;
        container.innerHTML = html;
        return;
    }

    html += `
        <div class="history-table-wrapper">
            <table class="history-table">
                <thead>
                    <tr>
                        <th>Date Taken</th>
                        <th>Test Title</th>
                        <th>Level</th>
                        <th>Score Obtained</th>
                        <th>Accuracy</th>
                        <th>Time Taken</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${history.reverse().map(item => `
                        <tr>
                            <td>${item.date}</td>
                            <td><strong>${item.title.replace(/</g, '&lt;')}</strong></td>
                            <td><span class="history-badge level-${item.level.toLowerCase()}">${item.level}</span></td>
                            <td><span class="history-score">${item.score}</span> / ${item.maxScore}</td>
                            <td style="font-weight: 700; color: ${item.accuracy >= 70 ? '#059669' : item.accuracy >= 45 ? '#d97706' : '#ef4444'}">${item.accuracy}%</td>
                            <td>${item.timeTaken}</td>
                            <td>
                                <button class="review-btn" onclick="reviewPastMockExam('${item.id}')">Review Solutions</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>
    `;
    container.innerHTML = html;
}

function reviewPastMockExam(attemptId) {
    let history = [];
    try {
        history = JSON.parse(localStorage.getItem('study_mock_test_history')) || [];
    } catch(e) {
        history = [];
    }

    const item = history.find(h => h.id === attemptId);
    if (!item) {
        showCustomAlert("Error", "Could not load exam data.");
        return;
    }

    // Set currentMockTest state so renderMockResult can review it
    currentMockTest = {
        title: item.title,
        subject: item.subject,
        duration: 0,
        questions: item.questions,
        level: item.level
    };

    userAnswers = item.userAnswers;

    // Reactivate standard navigation UI elements
    document.querySelector('.sidebar').classList.remove('collapsed-exam');
    document.querySelector('.main-content').classList.remove('fullscreen-exam');
    document.querySelector('.top-auth-nav').style.display = 'flex';

    renderMockResult(item.correct, item.incorrect, item.unattempted, item.score, item.maxScore, item.accuracy, item.timeTaken, true);
}

function updateMockExamTimerDisplay() {
    const display = document.getElementById('examTimerDisplay');
    if (!display) return;
    
    const m = Math.floor(mockTestSecondsLeft / 60);
    const s = mockTestSecondsLeft % 60;
    const mStr = String(m).padStart(2, '0');
    const sStr = String(s).padStart(2, '0');
    display.textContent = `${mStr}:${sStr}`;

    if (mockTestSecondsLeft < 120) {
        display.classList.add('timer-warning');
    }
}

function renderMockExamUI() {
    const container = document.getElementById('content-container');
    const qCount = currentMockTest.questions.length;
    const qObj = currentMockTest.questions[currentQuestionIndex];

    const m = Math.floor(mockTestSecondsLeft / 60);
    const s = mockTestSecondsLeft % 60;
    const timeStr = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    let html = `
        <div class="exam-workspace-header">
            <div class="exam-meta">
                <span class="exam-title-pill">JEE ONLINE TESTING</span>
                <h2>${currentMockTest.title}</h2>
            </div>
            <div class="exam-timer-box">
                <span class="timer-icon">⏱️</span>
                <span class="timer-val" id="examTimerDisplay">${timeStr}</span>
            </div>
        </div>

        <div class="exam-workspace-grid">
            <!-- Main Question Desk -->
            <div class="exam-question-desk">
                <div class="q-card-header">
                    <span class="q-number-label">Question ${currentQuestionIndex + 1} of ${qCount}</span>
                    <span class="q-marking-scheme">Marks: Correct +4 | Incorrect -1</span>
                </div>
                
                <div class="q-text-area">
                    <p class="q-prompt">${qObj.q.replace(/</g, '&lt;')}</p>
                </div>

                <div class="q-options-area">
                    ${qObj.options.map((opt, oIdx) => {
                        const checked = userAnswers[currentQuestionIndex] === oIdx;
                        return `
                            <div class="q-option-row ${checked ? 'selected' : ''}" onclick="selectMockOption(${oIdx})">
                                <span class="option-letter">${String.fromCharCode(65 + oIdx)}</span>
                                <span class="option-text">${opt.replace(/</g, '&lt;')}</span>
                            </div>
                        `;
                    }).join('')}
                </div>

                <div class="q-desk-footer">
                    <div class="footer-left">
                        <button class="btn btn-outline" style="border-color: #d1d5db;" onclick="prevMockQuestion()" ${currentQuestionIndex === 0 ? 'disabled' : ''}>Previous</button>
                        <button class="btn btn-outline" style="border-color: #ef4444; color: #ef4444;" onclick="clearMockResponse()">Clear Option</button>
                    </div>
                    <div class="footer-right">
                        <button class="btn btn-outline" style="border-color: #8b5cf6; color: #8b5cf6;" onclick="markMockForReview()">Mark & Next</button>
                        <button class="btn btn-primary" onclick="nextMockQuestionOrSave()">Save & Next</button>
                    </div>
                </div>
            </div>

            <!-- Sidebar Navigation Palette -->
            <div class="exam-sidebar-palette">
                <h3 class="palette-title">Question Palette</h3>
                
                <div class="palette-grid">
                    ${Array.from({ length: qCount }).map((_, idx) => {
                        let statusClass = 'unvisited';
                        if (userAnswers[idx] !== null) {
                            statusClass = 'answered';
                        }
                        if (flaggedForReview[idx]) {
                            statusClass = 'review';
                        }
                        if (idx === currentQuestionIndex) {
                            statusClass += ' active';
                        }

                        return `
                            <button class="palette-dot ${statusClass}" onclick="jumpToMockQuestion(${idx})">${idx + 1}</button>
                        `;
                    }).join('')}
                </div>

                <div class="palette-legend">
                    <div class="legend-item"><span class="legend-dot answered"></span> Answered</div>
                    <div class="legend-item"><span class="legend-dot review"></span> Marked for Review</div>
                    <div class="legend-item"><span class="legend-dot unvisited"></span> Unanswered</div>
                </div>

                <button class="submit-exam-btn" onclick="submitMockExam(false)">Submit Complete Exam</button>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function selectMockOption(oIdx) {
    userAnswers[currentQuestionIndex] = oIdx;
    flaggedForReview[currentQuestionIndex] = false;
    renderMockExamUI();
}

function clearMockResponse() {
    userAnswers[currentQuestionIndex] = null;
    flaggedForReview[currentQuestionIndex] = false;
    renderMockExamUI();
}

function markMockForReview() {
    flaggedForReview[currentQuestionIndex] = true;
    nextMockQuestionOrSave();
}

function nextMockQuestionOrSave() {
    if (currentQuestionIndex < currentMockTest.questions.length - 1) {
        currentQuestionIndex++;
        renderMockExamUI();
    } else {
        showCustomAlert("End of Test", "You've reached the last question. Review your answers or click 'Submit Complete Exam' to submit.");
    }
}

function prevMockQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderMockExamUI();
    }
}

function jumpToMockQuestion(idx) {
    currentQuestionIndex = idx;
    renderMockExamUI();
}

function submitMockExam(autoSubmit = false) {
    if (mockTimerInterval) clearInterval(mockTimerInterval);

    // Calculate score
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    
    currentMockTest.questions.forEach((q, idx) => {
        const uAns = userAnswers[idx];
        if (uAns === null) {
            unattempted++;
        } else if (uAns === q.correct) {
            correct++;
        } else {
            incorrect++;
        }
    });

    const totalScore = (correct * 4) - (incorrect * 1);
    const maxScore = currentMockTest.questions.length * 4;
    const accuracy = correct + incorrect > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;
    const timeTaken = (currentMockTest.duration * 60) - mockTestSecondsLeft;
    const timeStr = `${Math.floor(timeTaken / 60)}m ${timeTaken % 60}s`;

    const performSubmit = () => {
        document.querySelector('.sidebar').classList.remove('collapsed-exam');
        document.querySelector('.main-content').classList.remove('fullscreen-exam');
        document.querySelector('.top-auth-nav').style.display = 'flex';

        // Increment test count
        let allTestCount = Number(localStorage.getItem('study_mock_tests_taken')) || 0;
        localStorage.setItem('study_mock_tests_taken', allTestCount + 1);

        // Save to Local Mock Test History
        let history = [];
        try {
            history = JSON.parse(localStorage.getItem('study_mock_test_history')) || [];
        } catch(e) {
            history = [];
        }

        const attempt = {
            id: `attempt-${Date.now()}`,
            title: currentMockTest.title,
            level: currentMockTest.level || "Mains",
            subject: currentMockTest.subject,
            date: new Date().toLocaleString([], { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            score: totalScore,
            maxScore: maxScore,
            correct: correct,
            incorrect: incorrect,
            unattempted: unattempted,
            accuracy: accuracy,
            timeTaken: timeStr,
            questions: currentMockTest.questions,
            userAnswers: [...userAnswers]
        };
        history.push(attempt);
        localStorage.setItem('study_mock_test_history', JSON.stringify(history));

        renderMockResult(correct, incorrect, unattempted, totalScore, maxScore, accuracy, timeStr, false);
    };

    if (!autoSubmit) {
        const unanswered = userAnswers.filter(a => a === null).length;
        showCustomConfirm(
            "Submit Exam?",
            unanswered > 0 
                ? `You have ${unanswered} unanswered questions. Are you sure you want to submit?`
                : "Are you sure you want to submit and complete your exam?",
            performSubmit,
            () => {
                mockTimerInterval = setInterval(() => {
                    mockTestSecondsLeft--;
                    updateMockExamTimerDisplay();
                    if (mockTestSecondsLeft <= 0) {
                        clearInterval(mockTimerInterval);
                        submitMockExam(true);
                    }
                }, 1000);
            }
        );
    } else {
        performSubmit();
    }
}

function renderMockResult(correct, incorrect, unattempted, totalScore, maxScore, accuracy, timeStr, isReviewOnly = false) {
    const container = document.getElementById('content-container');

    let html = `
        <div class="result-header">
            <span class="studies-badge bg-green">✦ Score sheet Analysis</span>
            <h1 class="page-title" style="margin-top: 8px;">${isReviewOnly ? "Reviewed Exam Results" : "Mock Exam Results"}</h1>
            <p style="color: #64748b;">${isReviewOnly ? "Viewing saved score card analysis." : "Test submitted successfully. Study your detailed analytics and solve errors with step-by-step key sheets."}</p>
        </div>

        <div class="result-card-container">
            <div class="score-summary-circle">
                <div class="inner-circle">
                    <span class="score-obtained">${totalScore}</span>
                    <span class="score-divider">/</span>
                    <span class="score-total">${maxScore}</span>
                    <span class="score-label">Points</span>
                </div>
            </div>

            <div class="score-details-grid">
                <div class="score-detail-box">
                    <div class="val text-green">${correct}</div>
                    <div class="lbl">Correct Answers</div>
                </div>
                <div class="score-detail-box">
                    <div class="val text-red">${incorrect}</div>
                    <div class="lbl">Incorrect Answers</div>
                </div>
                <div class="score-detail-box">
                    <div class="val text-grey">${unattempted}</div>
                    <div class="lbl">Unattempted</div>
                </div>
                <div class="score-detail-box">
                    <div class="val text-purple">${accuracy}%</div>
                    <div class="lbl">Accuracy Rate</div>
                </div>
                <div class="score-detail-box">
                    <div class="val">${timeStr}</div>
                    <div class="lbl">Time Taken</div>
                </div>
                <div class="score-detail-box">
                    <div class="val text-green">+4 / -1</div>
                    <div class="lbl">JEE Marking</div>
                </div>
            </div>
        </div>

        <h3 class="pane-title" style="margin-top: 40px; margin-bottom: 20px;">Question-by-Question Detailed Review</h3>
        
        <div class="result-question-review-list">
            ${currentMockTest.questions.map((q, idx) => {
                const uAns = userAnswers[idx];
                const isCorrect = uAns === q.correct;
                let cardClass = 'unattempted';
                let headerText = 'Unattempted';
                if (uAns !== null) {
                    cardClass = isCorrect ? 'correct' : 'incorrect';
                    headerText = isCorrect ? 'Correct' : 'Incorrect';
                }

                return `
                    <div class="review-question-card status-${cardClass}">
                        <div class="review-q-header">
                            <span class="badge status-${cardClass}">Question ${idx + 1} — ${headerText}</span>
                        </div>
                        <p class="review-q-prompt">${q.q.replace(/</g, '&lt;')}</p>
                        
                        <div class="review-q-options">
                            ${q.options.map((opt, oIdx) => {
                                let stateClass = '';
                                if (oIdx === q.correct) {
                                    stateClass = 'correct-opt';
                                } else if (oIdx === uAns) {
                                    stateClass = 'incorrect-opt';
                                }
                                return `
                                    <div class="review-option-row ${stateClass}">
                                        <span class="letter">${String.fromCharCode(65 + oIdx)}</span>
                                        <span>${opt.replace(/</g, '&lt;')}</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>

                        <div class="review-solution-accordion">
                            <div class="solution-header" onclick="this.parentElement.classList.toggle('open')">
                                <span>📖 View Step-by-Step Explanation</span>
                                <span class="arrow">▼</span>
                            </div>
                            <div class="solution-body">
                                <p>${q.solution.replace(/</g, '&lt;')}</p>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        <div style="margin-top: 40px; display: flex; gap: 16px;">
            <button class="btn btn-primary" onclick="window.location.hash='#mock-tests'">
                ${isReviewOnly ? "Back to Mock Tests" : "Take Another Test"}
            </button>
            ${isReviewOnly ? '' : `<button class="btn btn-outline" onclick="window.location.hash='#study-dashboard'">Back to Dashboard</button>`}
        </div>
    `;

    container.innerHTML = html;
}


// --- 4. POMODORO TIMER CONTROLLER ---
let pomodoroTimer = null;
let pomodoroSecondsLeft = 25 * 60;
let pomodoroActiveMode = 'focus';
let pomodoroIsRunning = false;

let pomodoroFocusMins = 25;
let pomodoroShortBreakMins = 5;
let pomodoroLongBreakMins = 15;

let ambientAudio = null;
let currentAmbientTrack = 'none';

function renderPomodoro() {
    const container = document.getElementById('content-container');

    let logs = [];
    try {
        logs = JSON.parse(localStorage.getItem('study_pomodoro_logs')) || [];
    } catch(e) {
        logs = [];
    }

    const m = Math.floor(pomodoroSecondsLeft / 60);
    const s = pomodoroSecondsLeft % 60;
    const timeStr = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference;

    let html = `
        <div class="pomo-header">
            <div>
                <span class="studies-badge">✦ Focus Timer</span>
                <h1 class="page-title" style="margin-top: 8px; margin-bottom: 8px;">Pomodoro Focus Space</h1>
                <p style="color: #64748b;">Block out distractions, play studying soundscapes, and keep records of focus hours completed.</p>
            </div>
        </div>

        <div class="pomodoro-layout-grid">
            <!-- Col 1: Visual Timer Deck -->
            <div class="pomodoro-visual-deck">
                <div class="pomodoro-modes">
                    <button class="mode-btn ${pomodoroActiveMode === 'focus' ? 'active' : ''}" onclick="setPomoMode('focus')">Focus</button>
                    <button class="mode-btn ${pomodoroActiveMode === 'short' ? 'active' : ''}" onclick="setPomoMode('short')">Short Break</button>
                    <button class="mode-btn ${pomodoroActiveMode === 'long' ? 'active' : ''}" onclick="setPomoMode('long')">Long Break</button>
                </div>

                <div class="timer-radial-wrapper">
                    <svg class="timer-svg" viewBox="0 0 200 200">
                        <circle class="timer-bg-circle" cx="100" cy="100" r="${radius}"></circle>
                        <circle class="timer-progress-circle" cx="100" cy="100" r="${radius}" 
                            stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"></circle>
                    </svg>
                    <div class="timer-digital-display" id="pomoTimerDisplay">${timeStr}</div>
                    <div class="timer-status-sub" id="pomoStatusDisplay">FOCUSING</div>
                </div>

                <div class="timer-control-buttons">
                    <button class="pomo-btn-ctrl start" id="pomoBtnStart" onclick="togglePomodoroTimer()">Start</button>
                    <button class="pomo-btn-ctrl reset" onclick="resetPomodoroTimer()">Reset</button>
                    <button class="pomo-btn-ctrl skip" onclick="skipPomodoroTimer()">Skip</button>
                </div>
            </div>

            <!-- Col 2: Settings, Ambient Soundscapes, Logs -->
            <div class="pomodoro-control-deck">
                <!-- Music Deck -->
                <div class="control-box soundscape-box">
                    <h3 class="control-title">Ambient Study Soundscapes</h3>
                    <p style="font-size: 12px; color: #64748b; margin-bottom: 12px;">Listen to high-quality focus sound loops to block distractions.</p>
                    
                    <div class="soundscapes-buttons">
                        <button class="sound-track-btn active" id="track-none" onclick="playAmbientTrack('none')">🔇 Mute</button>
                        <button class="sound-track-btn" id="track-lofi" onclick="playAmbientTrack('lofi')">🎵 Lofi Beats</button>
                        <button class="sound-track-btn" id="track-rain" onclick="playAmbientTrack('rain')">🌧️ Heavy Rain</button>
                        <button class="sound-track-btn" id="track-cafe" onclick="playAmbientTrack('cafe')">☕ Cafe Murmur</button>
                        <button class="sound-track-btn" id="track-nature" onclick="playAmbientTrack('nature')">🌲 Forest Nature</button>
                    </div>

                    <div class="soundscape-volume" style="margin-top: 16px; display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 13px;">Volume:</span>
                        <input type="range" min="0" max="1" step="0.05" value="0.5" id="ambientVolSlider" oninput="adjustAmbientVolume(this.value)">
                    </div>
                </div>

                <!-- Custom Configurations -->
                <div class="control-box config-box">
                    <h3 class="control-title">Timer Preferences (minutes)</h3>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                        <div class="form-group" style="margin-bottom: 0;">
                            <label style="font-size: 11px;">Focus</label>
                            <input type="number" id="pomoCfgFocus" class="form-control" value="${pomodoroFocusMins}" min="1" max="120" onchange="applyPomoConfigs()">
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label style="font-size: 11px;">Short Break</label>
                            <input type="number" id="pomoCfgShort" class="form-control" value="${pomodoroShortBreakMins}" min="1" max="60" onchange="applyPomoConfigs()">
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label style="font-size: 11px;">Long Break</label>
                            <input type="number" id="pomoCfgLong" class="form-control" value="${pomodoroLongBreakMins}" min="1" max="120" onchange="applyPomoConfigs()">
                        </div>
                    </div>
                </div>

                <!-- Focus Logs -->
                <div class="control-box logs-box">
                    <h3 class="control-title">Completed Study Sessions</h3>
                    <div class="pomo-logs-list" id="pomoLogsList">
                        ${logs.length === 0 ? '<p style="color: #64748b; font-size: 13px; text-align: center; padding: 10px 0;">No sessions recorded today.</p>' : 
                            logs.map(log => `
                                <div class="pomo-log-row">
                                    <span class="pomo-log-time">🕒 ${log.time}</span>
                                    <span class="pomo-log-desc">${log.mode === 'focus' ? '🎯 Focus Session' : '☕ Break'} (${log.duration}m)</span>
                                </div>
                            `).reverse().slice(0, 5).join('')
                        }
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
    updatePomoRadialProgress();
}

function applyPomoConfigs() {
    pomodoroFocusMins = Number(document.getElementById('pomoCfgFocus').value) || 25;
    pomodoroShortBreakMins = Number(document.getElementById('pomoCfgShort').value) || 5;
    pomodoroLongBreakMins = Number(document.getElementById('pomoCfgLong').value) || 15;

    if (!pomodoroIsRunning) {
        setPomoMode(pomodoroActiveMode);
    }
}

function setPomoMode(mode) {
    if (pomodoroTimer) clearInterval(pomodoroTimer);
    pomodoroIsRunning = false;
    pomodoroActiveMode = mode;

    let mins = pomodoroFocusMins;
    if (mode === 'short') mins = pomodoroShortBreakMins;
    if (mode === 'long') mins = pomodoroLongBreakMins;

    pomodoroSecondsLeft = mins * 60;
    
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.toLowerCase().replace(' ', '') === mode.toLowerCase() || (mode==='short' && btn.textContent==='Short Break') || (mode==='long' && btn.textContent==='Long Break'));
    });

    const statusDisplay = document.getElementById('pomoStatusDisplay');
    if (statusDisplay) {
        statusDisplay.textContent = mode === 'focus' ? 'FOCUS TIME' : 'BREAK TIME';
    }

    const startBtn = document.getElementById('pomoBtnStart');
    if (startBtn) {
        startBtn.textContent = 'Start';
        startBtn.className = 'pomo-btn-ctrl start';
    }

    updatePomoDisplay();
    updatePomoRadialProgress();
}

function updatePomoDisplay() {
    const display = document.getElementById('pomoTimerDisplay');
    if (!display) return;
    const m = Math.floor(pomodoroSecondsLeft / 60);
    const s = pomodoroSecondsLeft % 60;
    display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updatePomoRadialProgress() {
    const progressCircle = document.querySelector('.timer-progress-circle');
    if (!progressCircle) return;

    let totalSecs = pomodoroFocusMins * 60;
    if (pomodoroActiveMode === 'short') totalSecs = pomodoroShortBreakMins * 60;
    if (pomodoroActiveMode === 'long') totalSecs = pomodoroLongBreakMins * 60;

    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    const pct = pomodoroSecondsLeft / totalSecs;
    const offset = circumference * (1 - pct);

    progressCircle.style.strokeDashoffset = offset;
}

function togglePomodoroTimer() {
    const startBtn = document.getElementById('pomoBtnStart');
    if (pomodoroIsRunning) {
        clearInterval(pomodoroTimer);
        pomodoroIsRunning = false;
        startBtn.textContent = 'Resume';
        startBtn.className = 'pomo-btn-ctrl start resume';
    } else {
        pomodoroIsRunning = true;
        startBtn.textContent = 'Pause';
        startBtn.className = 'pomo-btn-ctrl start pause';

        pomodoroTimer = setInterval(() => {
            pomodoroSecondsLeft--;
            updatePomoDisplay();
            updatePomoRadialProgress();

            if (pomodoroSecondsLeft <= 0) {
                clearInterval(pomodoroTimer);
                pomodoroIsRunning = false;
                handlePomoSessionCompletion();
            }
        }, 1000);
    }
}

function resetPomodoroTimer() {
    setPomoMode(pomodoroActiveMode);
}

function skipPomodoroTimer() {
    showCustomConfirm(
        "Skip Session?",
        "Are you sure you want to skip the current timer? No progress log will be recorded.",
        () => {
            if (pomodoroActiveMode === 'focus') {
                setPomoMode('short');
            } else {
                setPomoMode('focus');
            }
        }
    );
}

function handlePomoSessionCompletion() {
    triggerAlarmSynth();

    let duration = pomodoroFocusMins;
    if (pomodoroActiveMode === 'short') duration = pomodoroShortBreakMins;
    if (pomodoroActiveMode === 'long') duration = pomodoroLongBreakMins;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let logs = [];
    try {
        logs = JSON.parse(localStorage.getItem('study_pomodoro_logs')) || [];
    } catch(e) {
        logs = [];
    }

    logs.push({
        time: timeStr,
        mode: pomodoroActiveMode,
        duration: duration
    });
    localStorage.setItem('study_pomodoro_logs', JSON.stringify(logs));

    if (pomodoroActiveMode === 'focus') {
        let dailyFocus = Number(localStorage.getItem('study_focus_minutes_today')) || 0;
        let sessions = Number(localStorage.getItem('study_sessions_completed_today')) || 0;
        localStorage.setItem('study_focus_minutes_today', dailyFocus + duration);
        localStorage.setItem('study_sessions_completed_today', sessions + 1);
    }

    renderPomodoro();

    // Custom alerts
    const title = pomodoroActiveMode === 'focus' ? "Focus Block Complete!" : "Break Complete!";
    const msg = pomodoroActiveMode === 'focus' 
        ? "Excellent work! Take a short break to recover." 
        : "Hope you had a nice break. Let's start focusing again!";
    
    showCustomAlert(title, msg, () => {
        if (pomodoroActiveMode === 'focus') {
            setPomoMode('short');
        } else {
            setPomoMode('focus');
        }
    });
}

function triggerAlarmSynth() {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContextClass();
        const now = ctx.currentTime;

        const playTone = (freq, start, duration) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = freq;
            osc.type = 'sine';
            gain.gain.setValueAtTime(0, start);
            gain.gain.linearRampToValueAtTime(0.3, start + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, start + duration - 0.05);
            osc.start(start);
            osc.stop(start + duration);
        };

        playTone(523.25, now, 0.4);       // C5
        playTone(659.25, now + 0.2, 0.4); // E5
        playTone(783.99, now + 0.4, 0.4); // G5
        playTone(1046.50, now + 0.6, 0.8); // C6
    } catch(e) {
        console.warn('Synth failed:', e);
    }
}

function playAmbientTrack(trackType) {
    if (ambientAudio) {
        ambientAudio.pause();
        ambientAudio = null;
    }

    currentAmbientTrack = trackType;
    document.querySelectorAll('.sound-track-btn').forEach(btn => {
        btn.classList.toggle('active', btn.id === `track-${trackType}`);
    });

    if (trackType === 'none') {
        return;
    }

    let trackUrl = '';
    if (trackType === 'lofi') {
        trackUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';
    } else if (trackType === 'rain') {
        trackUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3';
    } else if (trackType === 'cafe') {
        trackUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3';
    } else if (trackType === 'nature') {
        trackUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3';
    }

    if (trackUrl) {
        try {
            ambientAudio = new Audio(trackUrl);
            ambientAudio.loop = true;
            const vol = Number(document.getElementById('ambientVolSlider').value) || 0.5;
            ambientAudio.volume = vol;
            ambientAudio.play();
        } catch(e) {
            console.error('Ambient track failed:', e);
        }
    }
}

function adjustAmbientVolume(val) {
    if (ambientAudio) {
        ambientAudio.volume = Number(val);
    }
    document.getElementById('adminMatDesc').value = "";
}
