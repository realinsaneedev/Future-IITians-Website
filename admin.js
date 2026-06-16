/* ==========================================================================
   Admin Dashboard Script - Isolated Management Flow
   ========================================================================== */

let currentUser = null;
let adminExtractedQuestions = [];
let selectedAdminPDFFile = null;

// --- USER STATE & AUTHENTICATION SYNC ---
function checkAuthStatus() {
    const savedUser = localStorage.getItem('studies_currentUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
        } catch(e) {
            currentUser = null;
        }
    } else {
        currentUser = null;
    }
    updateAuthUI();
}

function updateAuthUI() {
    const unauthSection = document.getElementById('unauthSection');
    const authSection = document.getElementById('authSection');

    if (currentUser) {
        if (unauthSection) unauthSection.style.display = 'none';
        if (authSection) {
            authSection.style.display = 'flex';
            document.getElementById('navUserName').textContent = currentUser.username;
            document.getElementById('navProfilePic').src = 'https://api.dicebear.com/6.x/initials/svg?seed=' + currentUser.name;
        }

        // Populate profile fields
        const profName = document.getElementById('profName');
        const profUsername = document.getElementById('profUsername');
        const profEmail = document.getElementById('profEmail');
        if (profName) profName.value = currentUser.name || '';
        if (profUsername) profUsername.value = currentUser.username || '';
        if (profEmail) profEmail.value = currentUser.email || '';
    } else {
        if (unauthSection) unauthSection.style.display = 'block';
        if (authSection) authSection.style.display = 'none';
    }
}

function handleProfileUpdate() {
    if (!currentUser) return;
    const name = document.getElementById('profName').value.trim();
    const u = document.getElementById('profUsername').value.trim();
    const e = document.getElementById('profEmail').value.trim();
    const err = document.getElementById('profError');

    if (!name || !u || !e) {
        if (err) {
            err.textContent = 'All fields are required';
            err.style.display = 'block';
        }
        return;
    }

    let users = JSON.parse(localStorage.getItem('studies_users')) || [];
    const idx = users.findIndex(user => user.username === currentUser.username);

    if (users.some((user, uIdx) => user.username === u && uIdx !== idx)) {
        if (err) {
            err.textContent = 'Username is already taken';
            err.style.display = 'block';
        }
        return;
    }

    currentUser.name = name;
    currentUser.username = u;
    currentUser.email = e;

    if (idx !== -1) {
        users[idx] = currentUser;
        localStorage.setItem('studies_users', JSON.stringify(users));
    }
    localStorage.setItem('studies_currentUser', JSON.stringify(currentUser));

    closeModals();
    updateAuthUI();
    showCustomAlert("Saved", "Profile details updated.");
}

function handleLogin() {
    const u = document.getElementById('loginUsername').value.trim();
    const p = document.getElementById('loginPassword').value.trim();
    const err = document.getElementById('loginError');

    if (!u || !p) {
        if (err) {
            err.textContent = 'All fields are required';
            err.style.display = 'block';
        }
        return;
    }

    let users = [];
    try {
        users = JSON.parse(localStorage.getItem('studies_users')) || [];
    } catch(e) {
        users = [];
    }

    const found = users.find(user => user.username === u && user.password === p);
    if (found) {
        currentUser = found;
        localStorage.setItem('studies_currentUser', JSON.stringify(currentUser));
        closeModals();
        updateAuthUI();
        showCustomAlert("Welcome!", `Logged in successfully as ${currentUser.name}`);
    } else {
        if (err) {
            err.textContent = 'Invalid username or password';
            err.style.display = 'block';
        }
    }
}

function handleRegister() {
    const name = document.getElementById('regName').value.trim();
    const u = document.getElementById('regUsername').value.trim();
    const e = document.getElementById('regEmail').value.trim();
    const p = document.getElementById('regPassword').value.trim();
    const err = document.getElementById('regError');

    if (!name || !u || !e || !p) {
        if (err) {
            err.textContent = 'All fields are required';
            err.style.display = 'block';
        }
        return;
    }

    let users = [];
    try {
        users = JSON.parse(localStorage.getItem('studies_users')) || [];
    } catch(errVal) {
        users = [];
    }

    if (users.some(user => user.username === u)) {
        if (err) {
            err.textContent = 'Username already exists';
            err.style.display = 'block';
        }
        return;
    }

    const newUser = {
        name,
        username: u,
        email: e,
        password: p,
        bookmarks: []
    };

    users.push(newUser);
    localStorage.setItem('studies_users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('studies_currentUser', JSON.stringify(currentUser));

    closeModals();
    updateAuthUI();
    showCustomAlert("Success!", "Account created successfully.");
}

function handleLogout() {
    localStorage.removeItem('studies_currentUser');
    currentUser = null;
    closeModals();
    updateAuthUI();
    showCustomAlert("Goodbye!", "You have logged out.");
}

// --- SIDEBAR NAVIGATION TRIGGERS ---
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebarClose = document.getElementById('sidebarCloseBtn');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const sidebar = document.querySelector('.sidebar');

    function openSidebar() {
        if (sidebar) sidebar.classList.add('active');
        if (sidebarOverlay) sidebarOverlay.classList.add('active');
        document.body.classList.add('sidebar-open');
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove('active');
        if (sidebarOverlay) sidebarOverlay.classList.remove('active');
        document.body.classList.remove('sidebar-open');
    }

    if (menuToggle) menuToggle.addEventListener('click', openSidebar);
    if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

    const sidebarNav = document.querySelector('.sidebar-nav');
    if (sidebarNav) {
        sidebarNav.addEventListener('click', (e) => {
            const link = e.target.closest('.nav-link');
            if (link && window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    }
}

function openModal(id) {
    closeModals();
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
}

function closeModals() {
    document.querySelectorAll('.modal-overlay').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.error-msg').forEach(el => { el.style.display = 'none'; el.textContent = ''; });
}

// --- ADMIN FEATURES LOGIC ---
function saveGeminiApiKey() {
    const key = document.getElementById('geminiApiKeyInput').value.trim();
    const statusDiv = document.getElementById('apiKeyStatus');
    const simulateCheckbox = document.getElementById('adminQSimulate');
    
    if (!key) {
        localStorage.removeItem('studies_gemini_api_key');
        if (statusDiv) {
            statusDiv.innerHTML = '<span style="color: #d97706; font-weight: 600;">⚠ No API key configured. Live AI generation will require Simulated Mode.</span>';
        }
        if (simulateCheckbox) simulateCheckbox.checked = true;
        showCustomAlert("Saved", "API key cleared. Simulated mode will be active by default.");
    } else {
        localStorage.setItem('studies_gemini_api_key', key);
        if (statusDiv) {
            statusDiv.innerHTML = '<span style="color: #059669; font-weight: 600;">✓ Gemini API key is configured and active.</span>';
        }
        if (simulateCheckbox) simulateCheckbox.checked = false;
        showCustomAlert("Saved", "Gemini Developer API Key saved successfully!");
    }
}

function handlePDFSelected(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (file.type !== 'application/pdf') {
        showCustomAlert("Error", "Please select a valid PDF document.");
        return;
    }
    
    selectedAdminPDFFile = file;
    document.getElementById('pdfDropZoneLabel').innerHTML = `<strong>Selected:</strong> ${file.name} (${Math.round(file.size / 1024)} KB)`;
    document.getElementById('pdfDropZone').style.borderColor = '#7c3aed';
}

function updatePDFProgressBar(statusText, percent) {
    const box = document.getElementById('pdfProgressBox');
    const label = document.getElementById('pdfProgressStatus');
    const pctLabel = document.getElementById('pdfProgressPercent');
    const bar = document.getElementById('pdfProgressBarFill');
    
    if (box) box.style.display = 'block';
    if (label) label.textContent = statusText;
    if (pctLabel) pctLabel.textContent = `${percent}%`;
    if (bar) bar.style.width = `${percent}%`;
}

function updateAdminChapterDropdown() {
    const classVal = document.getElementById('adminQClass').value;
    const subjVal = document.getElementById('adminQSubject').value;
    const chapSelect = document.getElementById('adminQChapter');
    if (!chapSelect) return;
    
    // Read from JEE_CHAPTERS defined globally in studies.js
    const chapters = typeof JEE_CHAPTERS !== 'undefined' ? (JEE_CHAPTERS[classVal][subjVal] || []) : [];
    chapSelect.innerHTML = chapters.map(c => `<option value="${c}">${c}</option>`).join('');
}

async function extractTextFromPDF(file) {
    const arrayBuffer = await file.arrayBuffer();
    
    if (typeof pdfjsLib === 'undefined') {
        throw new Error('PDF.js library is not loaded yet. Please wait a moment or reload the page.');
    }
    
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
    
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let text = '';
    
    const maxPages = Math.min(pdf.numPages, 10);
    for (let i = 1; i <= maxPages; i++) {
        updatePDFProgressBar("Extracting text from PDF...", Math.round((i / maxPages) * 40));
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        text += pageText + '\n';
    }
    return text.trim();
}

const SIMULATED_QUESTIONS_DB = {
    "Physics": [
        {
            q: "A particle of mass m is projected with velocity v at an angle of 45° with the horizontal. The magnitude of angular momentum of the particle about the point of projection when the particle is at its maximum height is:",
            options: ["m v³ / (4√2 g)", "m v³ / (2√2 g)", "m v³ / (g)", "Zero"],
            correct: 0,
            solution: "At maximum height, velocity is vx = v cos 45 = v / √2. Height is H = v² sin² 45 / (2g) = v² / (4g). Angular momentum L = m * v_horizontal * H = m * (v / √2) * (v² / (4g)) = m v³ / (4√2 g)."
        },
        {
            q: "A block of mass M is connected to a light spring of constant k and placed on a smooth horizontal surface. If the spring is compressed by x and released, the maximum power delivered by the spring is:",
            options: ["x² √(k M)", "0.5 * x² * k * √(k/M)", "x² * k * √(k/M)", "0.5 * x² * √(k M)"],
            correct: 1,
            solution: "Position is x(t) = A cos(wt), velocity is v(t) = -Aw sin(wt). Force is F(t) = -kx = -k A cos(wt). Power P(t) = F * v = k A² w cos(wt) sin(wt) = 0.5 * k * A² * w * sin(2wt). Maximum power is P_max = 0.5 * k * A² * w. Since w = √(k/M) and Amplitude A = x, P_max = 0.5 * x² * k * √(k/M)."
        },
        {
            q: "The escape velocity of a body from the Earth's surface is ve. If a body is projected with a velocity equal to 3 times the escape velocity, then its velocity in interstellar space will be:",
            options: ["2 * ve", "√8 * ve", "3 * ve", "√2 * ve"],
            correct: 1,
            solution: "By conservation of energy: E_initial = E_final => 0.5 m v_proj² - G M m / R = 0.5 m v_space² + 0. Since ve² = 2 G M / R, we have 0.5 m v_proj² - 0.5 m ve² = 0.5 m v_space² => v_space² = v_proj² - ve². Given v_proj = 3 ve, we get v_space² = 9 ve² - ve² = 8 ve² => v_space = √8 * ve."
        },
        {
            q: "A uniform thin bar of mass M and length L is bent at its midpoint to form a 90° angle. The moment of inertia of this bent bar about an axis passing through the vertex and perpendicular to the plane of the bar is:",
            options: ["M L² / 12", "M L² / 3", "M L² / 6", "M L² / 24"],
            correct: 0,
            solution: "The bent bar consists of two parts, each of mass M/2 and length L/2. For each part, the moment of inertia about the axis passing through one of its ends is I_end = (1/3) * (Mass) * (Length)² = (1/3) * (M/2) * (L/2)² = (1/3) * (M/2) * (L²/4) = M L² / 24. Since both parts have the same moment of inertia about the axis through the vertex, the total moment of inertia is I = 2 * (M L² / 24) = M L² / 12."
        },
        {
            q: "An ideal gas expands from volume V1 to V2. The work done by the gas is maximum when the expansion is:",
            options: ["Isothermal", "Adiabatic", "Isobaric", "All have same work"],
            correct: 2,
            solution: "Work done is the area under the P-V curve. On a P-V diagram, the pressure is constant for Isobaric expansion, meaning it forms a rectangle of maximum height. For isothermal and adiabatic processes, pressure decreases, forming smaller areas. Hence, work done is maximum in Isobaric expansion."
        }
    ],
    "Chemistry": [
        {
            q: "The standard electrode potentials of four elements A, B, C, D are -3.05 V, -1.66 V, -0.40 V, and +0.80 V respectively. The highest reducing power is possessed by:",
            options: ["A", "B", "C", "D"],
            correct: 0,
            solution: "Reducing power is directly related to the tendency to lose electrons (oxidation), which corresponds to a lower (more negative) standard reduction potential. Since A has the lowest standard reduction potential of -3.05 V, it is oxidized most easily and has the highest reducing power."
        },
        {
            q: "Which of the following coordination complexes displays geometrical isomerism?",
            options: ["cis-[Pt(NH3)2Cl2]", "trans-[Co(NH3)4Cl2]+", "[Co(NH3)5Cl]2+", "[Pt(NH3)3Cl]"],
            correct: 1,
            solution: "[Co(NH3)4Cl2]+ is an octahedral complex of type [MA4B2]. It can exist in cis and trans forms depending on whether the chlorine ligands are 90° or 180° apart."
        },
        {
            q: "For a first order reaction, the ratio of time taken to complete 99.9% of the reaction to its half-life (t1/2) is approximately:",
            options: ["10", "5", "3", "20"],
            correct: 0,
            solution: "For first order: t = (2.303/k) * log(100/(100 - %)). For 99.9%: t_99.9 = (2.303/k) * log(100/0.1) = (2.303/k) * log(1000) = (2.303/k) * 3. For 50%: t_50 = (2.303/k) * log(100/50) = (2.303/k) * 0.3. Ratio = 3 / 0.3 = 10."
        },
        {
            q: "Which of the following molecules has a non-zero dipole moment?",
            options: ["NF3", "BF3", "CO2", "CCl4"],
            correct: 0,
            solution: "BF3 (trigonal planar), CO2 (linear), and CCl4 (tetrahedral) are highly symmetrical, so their individual bond dipoles cancel out, resulting in a net dipole moment of zero. NF3 has a trigonal pyramidal shape with a lone pair, making it unsymmetrical and giving it a net dipole moment."
        },
        {
            q: "Among the following, the strongest acid is:",
            options: ["p-Nitrophenol", "o-Nitrophenol", "m-Nitrophenol", "Phenol"],
            correct: 0,
            solution: "Nitro group (-NO2) is a strong electron-withdrawing group via resonance and induction. Its presence stabilizes the phenoxide ion. The resonance stabilization is most effective at ortho and para positions. o-Nitrophenol exhibits intramolecular hydrogen bonding which slightly decreases its acidity compared to p-nitrophenol. Thus, p-nitrophenol is the strongest acid."
        }
    ],
    "Mathematics": [
        {
            q: "Let f(x) = x³ - 3x + 2. The number of real roots of the equation f(x) = 0 is:",
            options: ["2", "1", "3", "Zero"],
            correct: 0,
            solution: "f(x) = x³ - 3x + 2. We factorize: f(1) = 1 - 3 + 2 = 0, so (x-1) is a root. Division gives x³ - 3x + 2 = (x-1)(x² + x - 2) = (x-1)(x-1)(x+2) = (x-1)²(x+2). The roots are x = 1 (repeated) and x = -2. The number of distinct real roots is 2."
        },
        {
            q: "If the lines x - y = 1 and 2x + y = 3 intersect at the center of a circle which passes through (1, 1), the radius of the circle is:",
            options: ["√5 / 3", "2/3", "1/3", "√2 / 3"],
            correct: 0,
            solution: "Solving center lines: adding them gives 3x = 4 => x = 4/3. Then y = x - 1 = 1/3. Center is (4/3, 1/3). Radius is distance to (1,1): R² = (4/3 - 1)² + (1/3 - 1)² = (1/3)² + (-2/3)² = 1/9 + 4/9 = 5/9. Hence, R = √5 / 3."
        },
        {
            q: "The probability of getting a sum of 9 when two fair dice are thrown simultaneously is:",
            options: ["1/9", "1/12", "1/6", "1/4"],
            correct: 0,
            solution: "Total outcomes when throwing two dice = 6 * 6 = 36. Favorable outcomes for sum = 9 are: (3,6), (4,5), (5,4), (6,3) — 4 outcomes. Probability = 4/36 = 1/9."
        },
        {
            q: "The value of the limit as x goes to 0 of [ (1 - cos 2x) / x² ] is:",
            options: ["2", "1", "0.5", "4"],
            correct: 0,
            solution: "Using L'Hopital's rule or trigonometric identity: 1 - cos 2x = 2 sin² x. Limit = lim (x->0) [ 2 sin² x / x² ] = 2 * [ lim (x->0) sin x / x ]² = 2 * 1 = 2."
        },
        {
            q: "The value of the definite integral of log(tan x) from 0 to pi/2 is:",
            options: ["Zero", "pi * log 2", "-pi * log 2", "1"],
            correct: 0,
            solution: "Let I = ∫(0 to pi/2) log(tan x) dx. Using property ∫(0 to a) f(x) dx = ∫(0 to a) f(a-x) dx: I = ∫(0 to pi/2) log(tan(pi/2 - x)) dx = ∫(0 to pi/2) log(cot x) dx = ∫(0 to pi/2) log(1/tan x) dx = -∫(0 to pi/2) log(tan x) dx = -I. Thus, 2I = 0 => I = 0."
        }
    ]
};

async function processAdminPDF() {
    const classVal = document.getElementById('adminQClass').value;
    const subjVal = document.getElementById('adminQSubject').value;
    const chapVal = document.getElementById('adminQChapter').value;
    const levelVal = document.getElementById('adminQLevel').value;
    const simulate = document.getElementById('adminQSimulate').checked;
    
    if (!selectedAdminPDFFile) {
        showCustomAlert("Error", "Please select a PDF syllabus document first.");
        return;
    }
    
    const genBtn = document.getElementById('generateQsBtn');
    genBtn.disabled = true;
    genBtn.textContent = "Processing PDF...";
    
    try {
        updatePDFProgressBar("Extracting text from PDF...", 10);
        const text = await extractTextFromPDF(selectedAdminPDFFile);
        
        updatePDFProgressBar("Contacting AI generator engine...", 50);
        
        let questions = [];
        if (simulate) {
            await new Promise(resolve => setTimeout(resolve, 1500));
            updatePDFProgressBar("Structuring final JEE mock questions...", 85);
            await new Promise(resolve => setTimeout(resolve, 800));
            questions = SIMULATED_QUESTIONS_DB[subjVal] || SIMULATED_QUESTIONS_DB["Physics"];
        } else {
            const apiKey = localStorage.getItem('studies_gemini_api_key');
            if (!apiKey) {
                throw new Error("No Gemini API Key saved. Please save a key or use Simulated Mode.");
            }
            questions = await generateQuestionsFromGemini(text, apiKey, classVal, subjVal, chapVal, levelVal);
        }
        
        updatePDFProgressBar("Mock questions generated!", 100);
        adminExtractedQuestions = questions.map((q, idx) => ({
            id: `ai-q-${Date.now()}-${idx}`,
            class: classVal,
            subject: subjVal,
            chapter: chapVal,
            level: levelVal,
            q: q.q,
            options: q.options,
            correct: q.correct,
            solution: q.solution
        }));
        
        setTimeout(() => {
            document.getElementById('pdfProgressBox').style.display = 'none';
            renderPreviewList();
        }, 1000);
        
    } catch(err) {
        console.error(err);
        showCustomAlert("Generation Failed", err.message);
        document.getElementById('pdfProgressBox').style.display = 'none';
    } finally {
        genBtn.disabled = false;
        genBtn.textContent = "Generate Mock Questions (5 Qs)";
    }
}

async function generateQuestionsFromGemini(text, apiKey, classVal, subjectVal, chapterVal, levelVal) {
    const prompt = `You are an expert IIT JEE professor. Analyze the following text extracted from a study material PDF.
Generate exactly 5 high-quality, conceptual, multiple-choice questions (conceptual and numerical) suitable for IIT JEE ${levelVal} preparation on the topic "${chapterVal}" (${subjectVal}, Class ${classVal}).
The output MUST be a JSON array of question objects matching this schema exactly. Do not wrap it in anything else, just return the raw JSON array.
JSON Schema:
[
  {
    "q": "The question text, including mathematical expressions or formulas in clean unicode text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0, // 0-based index of correct option (0, 1, 2, or 3)
    "solution": "Step-by-step detailed explanation of the solution."
  }
]

Text from PDF:
${text.slice(0, 8000)}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        {
                            text: prompt
                        }
                    ]
                }
            ],
            generationConfig: {
                responseMimeType: "application/json"
            }
        })
    });

    if (!response.ok) {
        throw new Error(`Gemini API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const resultText = data.candidates[0].content.parts[0].text;
    return JSON.parse(resultText.trim());
}

function renderPreviewList() {
    const placeholder = document.getElementById('previewListPlaceholder');
    const scrollBox = document.getElementById('previewQuestionsScroll');
    const actionsRow = document.getElementById('previewActionsRow');
    const countBadge = document.getElementById('previewCountBadge');
    
    if (!placeholder || !scrollBox || !actionsRow) return;
    
    if (adminExtractedQuestions.length === 0) {
        placeholder.style.display = 'flex';
        scrollBox.style.display = 'none';
        actionsRow.style.display = 'none';
        countBadge.textContent = '0 Qs loaded';
        return;
    }
    
    placeholder.style.display = 'none';
    scrollBox.style.display = 'block';
    actionsRow.style.display = 'block';
    countBadge.textContent = `${adminExtractedQuestions.length} Qs loaded`;
    
    scrollBox.innerHTML = adminExtractedQuestions.map((q, idx) => `
        <div class="review-question-card status-unattempted" style="margin-bottom: 16px; border-left-color: #7c3aed;">
            <div class="review-q-header" style="display: flex; justify-content: space-between; align-items: center;">
                <span class="badge" style="background: rgba(124, 58, 237, 0.08); color: #7c3aed; font-weight: 800;">Question ${idx + 1}</span>
                <button class="review-btn" onclick="removePreviewQuestion(${idx})" style="padding: 4px 8px; border-color: rgba(239,68,68,0.2); color: #ef4444; font-size: 11px;">Remove</button>
            </div>
            <p class="review-q-prompt" style="font-size: 14px; margin-top: 8px;">${q.q.replace(/</g, '&lt;')}</p>
            
            <div class="review-q-options" style="gap: 6px;">
                ${q.options.map((opt, oIdx) => `
                    <div class="review-option-row ${oIdx === q.correct ? 'correct-opt' : ''}" style="padding: 6px 12px; font-size: 12.5px;">
                        <span class="letter" style="width: 18px; height: 18px; font-size: 10px;">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${opt.replace(/</g, '&lt;')}</span>
                    </div>
                `).join('')}
            </div>
            
            <div style="font-size: 12px; color: #475569; padding: 10px; background: #fffbeb; border: 1px solid #fef08a; border-radius: 6px; font-weight: 500;">
                <strong>Explanation:</strong> ${q.solution.replace(/</g, '&lt;')}
            </div>
        </div>
    `).join('');
}

function removePreviewQuestion(index) {
    adminExtractedQuestions.splice(index, 1);
    renderPreviewList();
}

function saveExtractedQuestions() {
    if (adminExtractedQuestions.length === 0) return;
    
    let customQuestions = [];
    try {
        customQuestions = JSON.parse(localStorage.getItem('study_custom_questions')) || [];
    } catch(e) {
        customQuestions = [];
    }
    
    customQuestions.push(...adminExtractedQuestions);
    localStorage.setItem('study_custom_questions', JSON.stringify(customQuestions));
    
    showCustomAlert("Import Successful", `Successfully added ${adminExtractedQuestions.length} practice questions to the active question bank!`);
    
    adminExtractedQuestions = [];
    selectedAdminPDFFile = null;
    document.getElementById('pdfDropZoneLabel').textContent = "Choose a PDF file or drag it here";
    document.getElementById('pdfFileInput').value = "";
    
    renderPreviewList();
}

function saveAdminStudyMaterial() {
    const title = document.getElementById('adminMatTitle').value.trim();
    const subject = document.getElementById('adminMatSubject').value;
    const category = document.getElementById('adminMatCategory').value.trim();
    const type = document.getElementById('adminMatType').value;
    const size = document.getElementById('adminMatSize').value.trim();
    const desc = document.getElementById('adminMatDesc').value.trim();
    const url = document.getElementById('adminMatUrl').value.trim();
    
    if (!title || !category || !desc || !url) {
        showCustomAlert("Error", "Please fill in all details for the study material.");
        return;
    }
    
    const newMaterial = {
        id: `custom-mat-${Date.now()}`,
        subject: subject,
        title: title,
        category: category,
        type: type,
        desc: desc,
        size: size,
        url: url,
        uploadedAt: new Date().toISOString()
    };
    
    let customMaterials = [];
    try {
        customMaterials = JSON.parse(localStorage.getItem('study_custom_materials')) || [];
    } catch(e) {
        customMaterials = [];
    }
    
    customMaterials.push(newMaterial);
    localStorage.setItem('study_custom_materials', JSON.stringify(customMaterials));
    
    showCustomAlert("Material Added", `"${title}" has been successfully added to the study library!`);
    
    document.getElementById('adminMatTitle').value = "";
    document.getElementById('adminMatCategory').value = "";
    document.getElementById('adminMatDesc').value = "";
}

// --- SHARED CUSTOM DIALOG SYSTEM FALLBACK ---
function showCustomAlert(title, message, onOk = null) {
    const overlay = document.createElement('div');
    overlay.className = 'custom-dialog-overlay';
    overlay.innerHTML = `
        <div class="custom-dialog-card">
            <h3 class="custom-dialog-title">${title}</h3>
            <p class="custom-dialog-msg">${message}</p>
            <div class="custom-dialog-actions" style="justify-content: center;">
                <button class="btn btn-primary" id="dialogOkBtn" style="background: #7c3aed; min-width: 100px;">OK</button>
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

// --- ADMIN SESSION MANAGEMENT ---
function checkAdminAuth() {
    const isAuthed = sessionStorage.getItem('studies_admin_authenticated');
    const lockScreen = document.getElementById('adminLockScreen');
    const appContainer = document.getElementById('app');
    
    if (isAuthed === 'true') {
        if (lockScreen) lockScreen.style.display = 'none';
        if (appContainer) appContainer.style.display = 'flex';
    } else {
        if (lockScreen) lockScreen.style.display = 'flex';
        if (appContainer) appContainer.style.display = 'none';
    }
}

function verifyAdminCredentials() {
    const userField = document.getElementById('adminUserField').value.trim();
    const passField = document.getElementById('adminPassField').value;
    const errorDiv = document.getElementById('adminLockError');
    
    if (userField === 'admin' && passField === 'admin123') {
        sessionStorage.setItem('studies_admin_authenticated', 'true');
        if (errorDiv) errorDiv.style.display = 'none';
        checkAdminAuth();
        showCustomAlert("Authenticated", "Welcome back, Admin!");
    } else {
        if (errorDiv) {
            errorDiv.textContent = "Invalid admin username or password.";
            errorDiv.style.display = 'block';
        }
    }
}

function logoutAdmin() {
    sessionStorage.removeItem('studies_admin_authenticated');
    const userField = document.getElementById('adminUserField');
    const passField = document.getElementById('adminPassField');
    if (userField) userField.value = '';
    if (passField) passField.value = '';
    checkAdminAuth();
    showCustomAlert("Locked", "Admin panel locked successfully.");
}

// --- DOM INIT ---
window.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
    checkAuthStatus();
    initMobileMenu();
    
    // Drag and Drop Event Listeners for PDF Dropzone
    const dropZone = document.getElementById('pdfDropZone');
    if (dropZone) {
        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropZone.style.borderColor = '#7c3aed';
                dropZone.style.background = 'rgba(124, 58, 237, 0.04)';
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropZone.style.borderColor = 'rgba(124, 58, 237, 0.2)';
                dropZone.style.background = 'transparent';
            }, false);
        });

        dropZone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const file = dt.files[0];
            if (file) {
                if (file.type !== 'application/pdf') {
                    showCustomAlert("Error", "Please select a valid PDF document.");
                    return;
                }
                selectedAdminPDFFile = file;
                const label = document.getElementById('pdfDropZoneLabel');
                if (label) {
                    label.innerHTML = `<strong>Selected:</strong> ${file.name} (${Math.round(file.size / 1024)} KB)`;
                }
                dropZone.style.borderColor = '#7c3aed';
            }
        }, false);
    }
    
    // Prepopulate API Key input
    const savedApiKey = localStorage.getItem('studies_gemini_api_key') || '';
    const apiInput = document.getElementById('geminiApiKeyInput');
    if (apiInput) apiInput.value = savedApiKey;
    
    // Prepopulate API status label
    const statusDiv = document.getElementById('apiKeyStatus');
    if (statusDiv) {
        statusDiv.innerHTML = savedApiKey 
            ? '<span style="color: #059669; font-weight: 600;">✓ Gemini API key is configured and active.</span>' 
            : '<span style="color: #d97706; font-weight: 600;">⚠ No API key configured. Live AI generation will require Simulated Mode.</span>';
    }
    
    const simulateCheckbox = document.getElementById('adminQSimulate');
    if (simulateCheckbox) {
        simulateCheckbox.checked = !savedApiKey;
    }
    
    // Load chapters dropdown
    updateAdminChapterDropdown();
});

document.addEventListener('click', (e) => {
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(m => {
        if (e.target === m) closeModals();
    });
});
