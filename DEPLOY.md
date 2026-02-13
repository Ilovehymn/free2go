# Deploying Free2Go to Render.com

This project is configured for deployment on [Render](https://render.com).

## Prerequisites

1.  **Git**: Ensure you have Git installed.
    -   Download: [git-scm.com](https://git-scm.com/downloads)
2.  **GitHub Account**: You need a GitHub account to host the repository.
3.  **Render Account**: Sign up at [render.com](https://render.com).

## Step 1: Push Code to GitHub

Since you are running this locally, you need to push the code to a new GitHub repository.

1.  Open your terminal/command prompt in this project folder.
2.  Initialize Git:
    ```bash
    git init
    git add .
    git commit -m "Initial commit of Free2Go app"
    ```
3.  Create a new repository on GitHub (e.g., `free2go-app`).
4.  Link your local repo to GitHub:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/free2go-app.git
    git branch -M main
    git push -u origin main
    ```

## Step 2: Deploy on Render

1.  Log in to your Render dashboard.
2.  Click **New +** and select **Static Site**.
3.  Connect your GitHub account if you haven't already.
4.  Search for your `free2go-app` repository and select it.
5.  Render will automatically detect the settings from `render.yaml` (if supported for Static Sites) or you can manually enter:
    -   **Name**: `free2go`
    -   **Build Command**: `npm install && npm run build`
    -   **Publish Directory**: `dist`
6.  Click **Create Static Site**.

## Specific Configuration

The project includes a `render.yaml` file which defines the service as a Static Site.
If you use the **Blueprints** feature in Render:
1.  Click **New +** -> **Blueprint**.
2.  Connect your repo.
3.  Render will read `render.yaml` and deploy automatically.

## Environment Variables

If you are using Firebase or Gemini API, you must add these in the Render Dashboard under **Environment**:
-   `VITE_FIREBASE_API_KEY`: Your Firebase API Key
-   `VITE_GEMINI_API_KEY`: Your Gemini API Key
