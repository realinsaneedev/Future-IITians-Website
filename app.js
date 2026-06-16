/* ==========================================================================
   Standalone Studies Website Client Logic
   ========================================================================== */

// --- USER STATE & AUTHENTICATION (PURE LOCALSTORAGE BACKEND) ---
let currentUser = null;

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
        unauthSection.style.display = 'none';
        authSection.style.display = 'flex';
        document.getElementById('navUserName').textContent = currentUser.username;
        document.getElementById('navProfilePic').src = 'https://api.dicebear.com/6.x/initials/svg?seed=' + currentUser.name;

        // Populate profile form values
        document.getElementById('profName').value = currentUser.name || '';
        document.getElementById('profUsername').value = currentUser.username || '';
        document.getElementById('profEmail').value = currentUser.email || '';
    } else {
        unauthSection.style.display = 'block';
        authSection.style.display = 'none';
    }
    
    // Inject bookmark stars if study materials are currently loaded
    injectBookmarkStars();

    // Re-render bookmarks page if that is the active view
    const hash = window.location.hash.substring(1) || 'study-dashboard';
    if (hash === 'bookmarks') {
        renderBookmarks();
    }
}

// User Actions
function handleLogin() {
    const u = document.getElementById('loginUsername').value.trim();
    const p = document.getElementById('loginPassword').value.trim();
    const err = document.getElementById('loginError');

    if (!u || !p) {
        err.textContent = 'All fields are required';
        err.style.display = 'block';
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
        
        // Reload dashboard to show correct user name
        if (window.location.hash === '#study-dashboard' || !window.location.hash) {
            renderStudyDashboard();
        }
    } else {
        err.textContent = 'Invalid username or password';
        err.style.display = 'block';
    }
}

function handleRegister() {
    const name = document.getElementById('regName').value.trim();
    const u = document.getElementById('regUsername').value.trim();
    const e = document.getElementById('regEmail').value.trim();
    const p = document.getElementById('regPassword').value.trim();
    const err = document.getElementById('regError');

    if (!name || !u || !e || !p) {
        err.textContent = 'All fields are required';
        err.style.display = 'block';
        return;
    }

    let users = [];
    try {
        users = JSON.parse(localStorage.getItem('studies_users')) || [];
    } catch(err) {
        users = [];
    }

    if (users.some(user => user.username === u)) {
        err.textContent = 'Username already exists';
        err.style.display = 'block';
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
    
    if (window.location.hash === '#study-dashboard' || !window.location.hash) {
        renderStudyDashboard();
    }
}

function handleProfileUpdate() {
    if (!currentUser) return;
    const name = document.getElementById('profName').value.trim();
    const u = document.getElementById('profUsername').value.trim();
    const e = document.getElementById('profEmail').value.trim();
    const err = document.getElementById('profError');

    if (!name || !u || !e) {
        err.textContent = 'All fields are required';
        err.style.display = 'block';
        return;
    }

    let users = JSON.parse(localStorage.getItem('studies_users')) || [];
    const idx = users.findIndex(user => user.username === currentUser.username);

    // Check if new username conflicts with others
    if (users.some((user, uIdx) => user.username === u && uIdx !== idx)) {
        err.textContent = 'Username is already taken';
        err.style.display = 'block';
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
    
    if (window.location.hash === '#study-dashboard' || !window.location.hash) {
        renderStudyDashboard();
    }
}

function handleLogout() {
    localStorage.removeItem('studies_currentUser');
    currentUser = null;
    closeModals();
    updateAuthUI();
    showCustomAlert("Goodbye!", "You have logged out.");
    
    if (window.location.hash === '#study-dashboard' || !window.location.hash) {
        renderStudyDashboard();
    }
}


// --- DOM NAVIGATION & ROUTING ---
function renderPage() {
    const hash = window.location.hash.substring(1) || 'study-dashboard';
    const container = document.getElementById('content-container');

    // Trigger smooth fade transition
    container.classList.remove('fade-in-content');
    void container.offsetWidth; // trigger reflow
    container.classList.add('fade-in-content');

    // Manage sidebar active class highlight
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-path') === hash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Check routing
    if (hash === 'study-dashboard') {
        if (typeof renderStudyDashboard === 'function') renderStudyDashboard();
        return;
    }
    if (hash === 'study-materials') {
        if (typeof renderStudyMaterials === 'function') renderStudyMaterials();
        return;
    }
    if (hash === 'mock-tests') {
        if (typeof renderMockTests === 'function') renderMockTests();
        return;
    }
    if (hash === 'pomodoro') {
        if (typeof renderPomodoro === 'function') renderPomodoro();
        return;
    }
    if (hash === 'bookmarks') {
        renderBookmarks();
        return;
    }

    // Fallback redirect to dashboard
    window.location.hash = '#study-dashboard';
}

// Modal popups triggers
function openModal(id) {
    closeModals();
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
}

function closeModals() {
    document.querySelectorAll('.modal-overlay').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.error-msg').forEach(el => { el.style.display = 'none'; el.textContent = ''; });
}

// Mobile sidebar menus triggers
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

// Window Event Listeners
window.addEventListener('hashchange', renderPage);
window.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    initMobileMenu();
    renderPage();
});

// Close dialogs on clicking outside modal frames
document.addEventListener('click', (e) => {
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(m => {
        if (e.target === m) closeModals();
    });
});


// --- SHARED BOOKMARK UTILITIES (MATCHES ORIGINAL SIGNATURE) ---
function getBookmarks() {
    if (currentUser) {
        return currentUser.bookmarks || [];
    } else {
        try {
            return JSON.parse(localStorage.getItem('studies_guest_bookmarks')) || [];
        } catch (e) {
            return [];
        }
    }
}

function isBookmarked(title, url) {
    const list = getBookmarks();
    return list.some(item => (item.url === url && url !== '#') || item.title === title);
}

function injectBookmarkStars() {
    const container = document.getElementById('content-container');
    if (!container) return;

    // Check cards in the study library viewport
    const materialCards = container.querySelectorAll('.material-card');
    materialCards.forEach(card => {
        const titleEl = card.querySelector('.mat-title');
        const title = titleEl ? titleEl.textContent.trim() : 'Resource';
        const linkEl = card.querySelector('.mat-download-btn');
        const url = linkEl ? linkEl.getAttribute('href') : '#';

        const starBtn = card.querySelector('.mat-bookmark-btn');
        if (starBtn) {
            starBtn.classList.toggle('bookmarked', isBookmarked(title, url));
            const svg = starBtn.querySelector('svg');
            if (svg) svg.setAttribute('fill', isBookmarked(title, url) ? 'currentColor' : 'none');
        }
    });
}

async function toggleBookmarkItem(type, key, title, url, starBtn) {
    if (currentUser) {
        let bookmarks = currentUser.bookmarks || [];
        const index = bookmarks.findIndex(item => (item.url === url && url !== '#') || item.title === title);
        if (index === -1) {
            bookmarks.push({ type, key, title, url, bookmarkedAt: new Date().toISOString() });
        } else {
            bookmarks.splice(index, 1);
        }
        
        currentUser.bookmarks = bookmarks;
        localStorage.setItem('studies_currentUser', JSON.stringify(currentUser));
        
        // Sync to saved users database too
        let users = JSON.parse(localStorage.getItem('studies_users')) || [];
        const uIdx = users.findIndex(u => u.username === currentUser.username);
        if (uIdx !== -1) {
            users[uIdx].bookmarks = bookmarks;
            localStorage.setItem('studies_users', JSON.stringify(users));
        }

        if (starBtn) {
            starBtn.classList.toggle('bookmarked', isBookmarked(title, url));
        }
    } else {
        try {
            let bookmarks = JSON.parse(localStorage.getItem('studies_guest_bookmarks')) || [];
            const index = bookmarks.findIndex(item => (item.url === url && url !== '#') || item.title === title);
            if (index === -1) {
                bookmarks.push({ type, key, title, url, bookmarkedAt: new Date().toISOString() });
            } else {
                bookmarks.splice(index, 1);
            }
            localStorage.setItem('studies_guest_bookmarks', JSON.stringify(bookmarks));
            if (starBtn) {
                starBtn.classList.toggle('bookmarked', isBookmarked(title, url));
            }
        } catch (e) {
            console.error("Error toggling guest bookmark:", e);
        }
    }
}

// --- RENDER BOOKMARKS PAGE ---
function renderBookmarks() {
    const container = document.getElementById('content-container');
    const bookmarks = getBookmarks();

    let html = `
        <h1 class="page-title">My Starred Study Resources</h1>
        <p style="color: #64748b; margin-bottom: 30px;">Quick-access folder of notes, formulas, and cheat sheets you've bookmarked.</p>
    `;

    if (bookmarks.length === 0) {
        html += `
            <div class="bookmarks-empty">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color: #6622ba; margin-bottom: 16px;">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <h3 style="font-size: 18px; font-weight: 700; color: #111; margin-bottom: 8px;">No Starred Items</h3>
                <p>Click the star icon next to any notes, formulas, or past papers to save it here.</p>
            </div>
        `;
        container.innerHTML = html;
        return;
    }

    html += `<div class="materials-grid stagger-in">`;
    bookmarks.forEach((b, idx) => {
        // Derive subject from title or code
        let subj = "Physics";
        if (b.title.toLowerCase().includes("reaction") || b.title.toLowerCase().includes("chemistry")) subj = "Chemistry";
        else if (b.title.toLowerCase().includes("calculus") || b.title.toLowerCase().includes("geometry") || b.title.toLowerCase().includes("algebra") || b.title.toLowerCase().includes("math")) subj = "Mathematics";
        else if (b.title.toLowerCase().includes("syllabus") || b.title.toLowerCase().includes("planner")) subj = "Resources";

        html += `
            <div class="material-card subj-${subj.toLowerCase()}">
                <div class="mat-card-header">
                    <span class="mat-tag subj-${subj.toLowerCase()}">${subj}</span>
                </div>
                <h3 class="mat-title">${b.title}</h3>
                <p class="mat-desc">Bookmarked on ${new Date(b.bookmarkedAt).toLocaleDateString()}</p>
                <div class="mat-card-footer">
                    <span class="mat-info-pill">${b.type || 'Study Guide'}</span>
                    <div class="mat-actions">
                        <button class="preset-filter-btn" style="padding: 6px 12px; font-size: 11px; margin-right: 6px;" onclick="unbookmarkItemAndReload('${b.title.replace(/'/g, "\\'")}', '${b.url}')">Remove</button>
                        <a href="${b.url}" target="_blank" class="mat-download-btn">Open Link</a>
                    </div>
                </div>
            </div>
        `;
    });
    html += `</div>`;
    container.innerHTML = html;
}

function unbookmarkItemAndReload(title, url) {
    toggleBookmarkItem(null, null, title, url, null);
    renderBookmarks();
}
