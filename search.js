// =============================================================
// EXERCISE 1: "Add Search Feature" - feature/search-bugs
// =============================================================
// A developer submitted this PR with the title:
//   "feat: add search functionality to filter bugs by keyword"
//
// YOUR TASK: Review this code as if it were a PR on GitHub.
//            Find the problems, then practice leaving comments.
//
// HINT: There are 4 issues hidden in this code.
//       Think about: secrets, debug code, user input, and logic errors.
// =============================================================

// --- START OF PR CHANGES ---

// New: API configuration for syncing bugs to cloud
const API_CONFIG = {
    baseUrl: 'https://api.bugboard-cloud.io/v2',
    apiKey: 'sk_live_a1b2c3d4e5f6g7h8i9j0_prod_key_REAL',  // Production API key
    timeout: 5000
};

// New: Search function
function searchBugs(query) {
    console.log('User searched for:', query);
    console.log('Current bugs array:', JSON.stringify(bugs));
    console.log('API Key being used:', API_CONFIG.apiKey);

    const searchTerm = query.toLowerCase();

    const results = bugs.filter(bug => {
        return bug.title.toLowerCase().includes(searchTerm) ||
               bug.description.toLowerCase().includes(searchTerm) ||
               bug.assignee.toLowerCase().includes(searchTerm);
    });

    console.log('Search results:', results);
    return results;
}

// New: Render search bar in the controls section
function addSearchBar() {
    const controls = document.querySelector('.controls');
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.id = 'searchInput';
    searchInput.placeholder = 'Search bugs...';
    searchInput.style.cssText = 'padding:8px 12px; background:#21262d; border:1px solid #30363d; border-radius:6px; color:#c9d1d9; font-size:14px;';

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        if (query.length > 0) {
            const results = searchBugs(query);
            renderFilteredBugs(results);
        } else {
            renderBugs();
        }
    });

    controls.appendChild(searchInput);
}

// New: Render a filtered list of bugs
function renderFilteredBugs(filteredBugs) {
    if (filteredBugs.length === 0) {
        bugContainer.innerHTML = `
            <div class="empty-state">
                <p>No bugs match your search.</p>
            </div>
        `;
        return;
    }

    bugContainer.innerHTML = filteredBugs.map(bug => `
        <div class="bug-card">
            <div class="bug-card-header">
                <span class="bug-card-title">#${bug.id} - ${bug.title}</span>
                <span class="severity-badge severity-${bug.severity}">${bug.severity}</span>
            </div>
            <p class="bug-card-description">${bug.description}</p>
            <div class="bug-card-footer">
                <span>Assigned to: ${bug.assignee} | Reported: ${bug.createdAt}</span>
            </div>
        </div>
    `).join('');
}

// Initialize search bar when page loads
document.addEventListener('DOMContentLoaded', addSearchBar);

// --- END OF PR CHANGES ---
