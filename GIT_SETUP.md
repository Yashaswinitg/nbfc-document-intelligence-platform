# Git Setup Guide - Document Intelligence Platform

## Step-by-Step Git Setup Instructions

### Prerequisites
- Git installed on your system (Download from: https://git-scm.com/download/win)
- GitHub account (Create at: https://github.com)

---

## Step 1: Initialize Git Repository

Open a terminal in your project directory and run:

```bash
# Navigate to project root
cd "C:\Users\Yashaswini.TG\Documents\AI Project\doc_summarizer_langchain"

# Initialize Git repository
git init
```

---

## Step 2: Configure Git (First Time Only)

If this is your first time using Git, set your name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Or set it only for this repository:

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

---

## Step 3: Check Git Status

Verify what files will be tracked:

```bash
git status
```

You should see all your project files listed as "untracked files".

---

## Step 4: Add Files to Git

Add all project files to Git staging:

```bash
# Add all files
git add .
```

Or add specific files/directories:

```bash
# Add specific files
git add backend/
git add frontend/
git add .gitignore
git add README.md
git add *.md
```

**Note**: The `.gitignore` file will automatically exclude:
- `venv/` (virtual environment)
- `node_modules/` (Node.js dependencies)
- `__pycache__/` (Python cache)
- `.env` (environment variables with API keys)
- Other unnecessary files

---

## Step 5: Create Initial Commit

Commit your files with a descriptive message:

```bash
git commit -m "Initial commit: AI-Powered Document Intelligence Platform for NBFC"
```

---

## Step 6: Create GitHub Repository

1. **Go to GitHub**: https://github.com
2. **Click the "+" icon** in the top right corner
3. **Select "New repository"**
4. **Repository settings:**
   - **Name**: `nbfc-document-intelligence-platform` (or your preferred name)
   - **Description**: "AI-powered document summarization and Q&A system for NBFC operations"
   - **Visibility**: 
     - **Private** (recommended for internal projects)
     - **Public** (if you want to share)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. **Click "Create repository"**

---

## Step 7: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/nbfc-document-intelligence-platform.git

# Verify remote was added
git remote -v
```

**Alternative**: If you prefer SSH (requires SSH key setup):
```bash
git remote add origin git@github.com:YOUR_USERNAME/nbfc-document-intelligence-platform.git
```

---

## Step 8: Push Code to GitHub

Push your code to the main branch:

```bash
# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

You'll be prompted for your GitHub username and password (or personal access token).

**Note**: If you use two-factor authentication, you'll need to create a Personal Access Token:
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token with `repo` permissions
3. Use the token as your password

---

## Step 9: Verify Upload

1. **Refresh your GitHub repository page**
2. **You should see all your files** uploaded
3. **Check the repository URL**: `https://github.com/YOUR_USERNAME/nbfc-document-intelligence-platform`

---

## Future Updates

After making changes to your code:

```bash
# Check what changed
git status

# Add changed files
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push
```

---

## Quick Reference Commands

```bash
# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes (if working from multiple locations)
git pull

# View commit history
git log

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch
git merge feature-name
```

---

## Troubleshooting

### Issue: "fatal: not a git repository"
**Solution**: Make sure you're in the project directory and run `git init`

### Issue: "Permission denied" when pushing
**Solution**: 
- Check your GitHub credentials
- Use Personal Access Token instead of password
- Verify remote URL is correct: `git remote -v`

### Issue: "Updates were rejected"
**Solution**: 
```bash
# Pull latest changes first
git pull origin main --rebase

# Then push
git push
```

### Issue: Want to exclude more files
**Solution**: Edit `.gitignore` file and add patterns:
```
# Example additions
*.log
.DS_Store
.env.local
```

---

## Repository Structure After Setup

Your GitHub repository should contain:
```
nbfc-document-intelligence-platform/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── .env (should be in .gitignore - NOT uploaded)
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
├── .gitignore
├── README.md
├── MANAGEMENT_PRESENTATION.md
├── DEMO_REQUIREMENTS.md
└── ... (other documentation files)
```

**Important**: The `.env` file with your API keys should NOT be uploaded to GitHub (it's in .gitignore).

---

## Next Steps

1. ✅ Initialize Git
2. ✅ Create GitHub repository
3. ✅ Push code
4. ✅ Share repository link in your management presentation
5. ✅ Continue development with version control

---

**Your GitHub repository link will be:**
```
https://github.com/YOUR_USERNAME/nbfc-document-intelligence-platform
```

Replace `YOUR_USERNAME` with your actual GitHub username.

