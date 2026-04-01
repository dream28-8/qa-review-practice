// BugBoard - QA Issue Tracker

let bugs = [];
let nextId = 1;

// DOM Elements
const addBugBtn = document.getElementById('addBugBtn');
const bugForm = document.getElementById('bugForm');
const newBugForm = document.getElementById('newBugForm');
const cancelBtn = document.getElementById('cancelBtn');
const bugContainer = document.getElementById('bugContainer');
const filterStatus = document.getElementById('filterStatus');

// Event Listeners
addBugBtn.addEventListener('click', () => {
    bugForm.classList.toggle('hidden');
});

cancelBtn.addEventListener('click', () => {
    bugForm.classList.add('hidden');
    newBugForm.reset();
});

newBugForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const bug = {
        id: nextId++,
        title: document.getElementById('bugTitle').value,
        description: document.getElementById('bugDescription').value,
        severity: document.getElementById('bugSeverity').value,
        assignee: document.getElementById('bugAssignee').value || 'Unassigned',
        status: 'open',
        createdAt: new Date().toLocaleDateString()
    };

    bugs.push(bug);
    renderBugs();
    bugForm.classList.add('hidden');
    newBugForm.reset();
});

filterStatus.addEventListener('change', renderBugs);

function updateBugStatus(id, newStatus) {
    const bug = bugs.find(b => b.id === id);
    if (bug) {
        bug.status = newStatus;
        renderBugs();
    }
}

function deleteBug(id) {
    bugs = bugs.filter(b => b.id !== id);
    renderBugs();
}

function renderBugs() {
    const filter = filterStatus.value;
    const filtered = filter === 'all' ? bugs : bugs.filter(b => b.status === filter);

    if (filtered.length === 0) {
        bugContainer.innerHTML = `
            <div class="empty-state">
                <p>No bugs reported yet. Click "+ Report Bug" to get started.</p>
            </div>
        `;
        return;
    }

    bugContainer.innerHTML = filtered.map(bug => `
        <div class="bug-card">
            <div class="bug-card-header">
                <span class="bug-card-title">#${bug.id} - ${escapeHtml(bug.title)}</span>
                <span class="severity-badge severity-${bug.severity}">${bug.severity}</span>
            </div>
            <p class="bug-card-description">${escapeHtml(bug.description)}</p>
            <div class="bug-card-footer">
                <span>Assigned to: ${escapeHtml(bug.assignee)} | Reported: ${bug.createdAt}</span>
                <div class="bug-card-actions">
                    <select class="status-select" onchange="updateBugStatus(${bug.id}, this.value)">
                        <option value="open" ${bug.status === 'open' ? 'selected' : ''}>Open</option>
                        <option value="in-progress" ${bug.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                        <option value="resolved" ${bug.status === 'resolved' ? 'selected' : ''}>Resolved</option>
                    </select>
                    <button class="btn btn-danger" onclick="deleteBug(${bug.id})">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initial render
renderBugs();
