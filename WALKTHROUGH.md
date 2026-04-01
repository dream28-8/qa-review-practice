# QA PR Review Practice - Step by Step Walkthrough

This walkthrough takes you through the ENTIRE process: setting up a repo, creating branches, pushing code, opening PRs, and reviewing them on GitHub.

---

## PHASE 1: Set Up Your GitHub Repo

### Step 1: Create the repo on GitHub
1. Go to https://github.com/new
2. Name it: `qa-review-practice`
3. Set it to **Public** (so you can practice PR reviews without needing a paid plan)
4. Do NOT check "Add a README" - we already have files
5. Click **Create repository**

### Step 2: Initialize and push the base project

Open your terminal and run these commands one at a time:

```bash
# Navigate to the project folder
cd "C:/Users/user/OneDrive/Documents/Glitchy Library/qa-review-practice"

# Initialize a git repository
git init

# Add all the base files (NOT the exercises folder yet)
git add index.html styles.css app.js

# Create your first commit
git commit -m "Initial commit: BugBoard base project"

# Connect to your GitHub repo (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/qa-review-practice.git

# Push to GitHub
git branch -M main
git push -u origin main
```

You should now see your files on GitHub!

---

## PHASE 2: Create Feature Branches and PRs

This is what the devs at Glitchy do - they create branches, push code, and open PRs for you to review.

### Exercise 1: The Search Feature PR

```bash
# Create a new branch (like a dev would)
git checkout -b feature/search-bugs

# Copy the exercise file into the project as if a dev wrote it
cp exercises/exercise-1-search-feature.js search.js

# Add the new file to the index.html (add this line before </body>)
# You can do this manually in your text editor - add this line right before </body>:
#   <script src="search.js"></script>

# Stage all changes
git add search.js index.html

# Commit
git commit -m "feat: add search functionality to filter bugs by keyword"

# Push the branch to GitHub
git push -u origin feature/search-bugs
```

Now open the PR on GitHub:
```bash
# This opens your browser to create the PR
# (or you can do it manually on github.com)
```

1. Go to your repo on GitHub
2. You'll see a yellow banner saying "feature/search-bugs had recent pushes" with a **Compare & pull request** button
3. Click it
4. Set the base branch to `main` and compare branch to `feature/search-bugs`
5. Title: "feat: add search functionality to filter bugs by keyword"
6. Click **Create pull request**

**Now go back to main before creating the next branch:**
```bash
git checkout main
```

---

### Exercise 2: The Email Notifications PR

```bash
# Create another feature branch
git checkout -b feature/email-notify

# Copy exercise file
cp exercises/exercise-2-email-notifications.js email-notify.js

# Stage and commit
git add email-notify.js
git commit -m "feat: send email notifications when bugs are assigned"

# Push
git push -u origin feature/email-notify
```

Create the PR on GitHub the same way (click the yellow banner or go to Pull Requests > New).

```bash
git checkout main
```

---

### Exercise 3: The Dark Mode PR

```bash
# Create the branch
git checkout -b feature/dark-mode

# Copy exercise file
cp exercises/exercise-3-dark-mode.css dark-mode.css

# Stage and commit
git add dark-mode.css
git commit -m "feat: add dark/light mode toggle with system preference detection"

# Push
git push -u origin feature/dark-mode
```

Create the PR on GitHub.

```bash
git checkout main
```

---

## PHASE 3: Review the PRs (This Is Your Actual Job)

Now you have 3 open PRs on GitHub. Time to review them like you would for Glitchy.

### How to Review PR #1 (Search Feature)

1. Go to your repo on GitHub
2. Click the **Pull requests** tab
3. Click on "feat: add search functionality to filter bugs by keyword"
4. Click the **Files changed** tab

Now look through the code. Here's what to look for:

**Ask yourself these questions for every PR:**
- Are there any passwords, API keys, or secrets in the code?
- Are there console.log statements that should be removed?
- Is user input being handled safely?
- Does the code make logical sense?

**When you find an issue:**
1. Hover over the line number where the issue is
2. Click the blue **+** that appears
3. Write your comment explaining the problem
4. Click **Start a review** (first comment) or **Add review comment** (subsequent comments)

**When you've commented on everything:**
1. Click the green **Review changes** button (top right)
2. Write a summary like:
   "Found X issues that need to be fixed before merge. See inline comments."
3. Select **Request changes**
4. Click **Submit review**

### How to Review PR #2 (Email Notifications)

Same process. Go to Pull requests > click the email PR > Files changed.

Focus on security for this one.

### How to Review PR #3 (Dark Mode)

Same process. This one is clean - practice writing an approval:
1. Review the files
2. Click **Review changes**
3. Write: "Reviewed - clean implementation, no issues found."
4. Select **Approve**
5. Click **Submit review**

---

## PHASE 4: After the Review (What Happens Next)

In real life at Glitchy:

1. **If you Request Changes:** The dev sees your comments, fixes the issues, and pushes new commits. The PR updates automatically. You re-review.

2. **If you Approve:** The dev (or lead) clicks the green **Merge pull request** button to merge into dev.

3. **You can practice merging** on your own repo:
   - Go to PR #3 (the clean one you approved)
   - Click **Merge pull request**
   - Click **Confirm merge**
   - The branch gets merged into main!

---

## Quick Reference: Git Commands You'll Use

| Command | What it does |
|---------|-------------|
| `git clone <url>` | Download a repo to your computer |
| `git checkout <branch>` | Switch to a branch |
| `git checkout -b <name>` | Create a new branch and switch to it |
| `git fetch origin` | Download latest branch info from GitHub |
| `git pull` | Download and apply latest changes |
| `git add <file>` | Stage a file for commit |
| `git commit -m "message"` | Save your staged changes with a message |
| `git push` | Upload your commits to GitHub |
| `git status` | See what files changed |
| `git diff` | See what code changed |
| `git log --oneline` | See recent commits |

---

## Quick Reference: PR Review Actions

| Action | When to use it |
|--------|---------------|
| **Comment** | Just leaving thoughts, no approval or rejection |
| **Approve** | Code looks good, no bugs found, safe to merge |
| **Request Changes** | Found bugs or issues that MUST be fixed first |
