# Deploying to GitHub Pages

Follow these steps to publish your Rent vs Buy Calculator on GitHub Pages:

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in (or create an account)
2. Click the **"+"** icon in the top right → **"New repository"**
3. Name your repository (e.g., `rent-vs-buy-calculator`)
4. Make it **Public** (required for free GitHub Pages)
5. **Don't** initialize with README, .gitignore, or license (we already have files)
6. Click **"Create repository"**

## Step 2: Upload Your Files

### Option A: Using GitHub Web Interface (Easiest)

1. On your new repository page, click **"uploading an existing file"**
2. Drag and drop these files:
   - `index.html`
   - `styles.css`
   - `calculator.js`
   - `README.md`
3. Scroll down, add a commit message like "Initial commit"
4. Click **"Commit changes"**

### Option B: Using Git Command Line

If you have Git installed, open PowerShell in your project folder and run:

```powershell
cd "C:\Users\andre\Cursor\Rent v Buy"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

(Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name)

## Step 3: Enable GitHub Pages

1. In your repository, go to **Settings** (top menu)
2. Click **Pages** in the left sidebar
3. Under **"Build and deployment"** section, find the **"Source"** dropdown
4. Click the **Source** dropdown (it might currently say "None" or "GitHub Actions")
5. Select **"Deploy from a branch"** from the dropdown
6. Once selected, you'll see:
   - **Branch** dropdown: Select **"main"** (or "master" if that's your branch name)
   - **Folder** dropdown: Select **"/ (root)"**
7. Click **Save** button
8. Wait a minute or two for GitHub to build your site

**Note:** If you don't see these options, make sure:
- Your repository has files uploaded (from Step 2)
- Your repository is set to **Public** (free GitHub Pages requires public repos)
- You're looking at the **Pages** section in Settings (not Actions or other sections)

## Step 4: Access Your Live Site

1. GitHub will show you the URL (usually: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`)
2. It may take a few minutes to go live
3. Share this URL with your friend!

## Updating Your Site

Whenever you make changes:
- **Web Interface**: Edit files directly on GitHub, or upload new versions
- **Command Line**: 
  ```powershell
  git add .
  git commit -m "Update calculator"
  git push
  ```

Your site will automatically update within a few minutes!

