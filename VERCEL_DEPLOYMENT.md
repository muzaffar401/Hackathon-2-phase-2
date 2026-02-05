# Vercel Deployment Guide

This guide will help you deploy both the frontend and backend to Vercel.

## Prerequisites

1. A Vercel account (sign up at https://vercel.com)
2. A PostgreSQL database (Vercel Postgres, Supabase, Neon, or any PostgreSQL provider)
3. Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Steps

### 1. Deploy Backend

1. **Push your code to a Git repository** (GitHub, GitLab, or Bitbucket)

2. **Import the backend project in Vercel:**
   - Go to https://vercel.com/new
   - Import your Git repository
   - Select the `backend` folder as the root directory
   - Framework Preset: **Other**
   - Root Directory: `backend`

3. **Configure Environment Variables:**
   - Go to Project Settings → Environment Variables
   - Add the following variables:
     ```
     DATABASE_URL=your-postgresql-connection-string
     SECRET_KEY=your-secret-key-generate-a-strong-one
     ALGORITHM=HS256
     ACCESS_TOKEN_EXPIRE_MINUTES=30
     FRONTEND_URL=https://your-frontend.vercel.app
     ```
   - **Note:** You'll need to update `FRONTEND_URL` after deploying the frontend

4. **Deploy:**
   - Click "Deploy"
   - Wait for the deployment to complete
   - Copy the deployment URL (e.g., `https://your-backend.vercel.app`)

### 2. Deploy Frontend

1. **Import the frontend project in Vercel:**
   - Go to https://vercel.com/new
   - Import your Git repository (same repo or different)
   - Select the `frontend` folder as the root directory
   - Framework Preset: **Next.js** (should be auto-detected)
   - Root Directory: `frontend`

2. **Configure Environment Variables:**
   - Go to Project Settings → Environment Variables
   - Add the following variable:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend.vercel.app
     ```
   - Replace `your-backend.vercel.app` with your actual backend URL from step 1

3. **Deploy:**
   - Click "Deploy"
   - Wait for the deployment to complete
   - Copy the deployment URL (e.g., `https://your-frontend.vercel.app`)

### 3. Update Backend CORS

After deploying the frontend, update the backend's `FRONTEND_URL` environment variable:

1. Go to your backend project in Vercel
2. Settings → Environment Variables
3. Update `FRONTEND_URL` to your frontend URL: `https://your-frontend.vercel.app`
4. Redeploy the backend (or it will auto-redeploy on next push)

## Database Setup

### Option 1: Vercel Postgres (Recommended)

1. In your Vercel project dashboard, go to the "Storage" tab
2. Click "Create Database" → "Postgres"
3. Copy the connection string and use it as `DATABASE_URL`

### Option 2: External PostgreSQL Provider

Use any PostgreSQL provider:
- **Supabase**: https://supabase.com
- **Neon**: https://neon.tech
- **Railway**: https://railway.app
- **Render**: https://render.com

Copy the connection string and set it as `DATABASE_URL` in Vercel environment variables.

## Project Structure

```
phase-2/
├── backend/
│   ├── vercel.json          # Backend Vercel configuration
│   ├── requirements.txt     # Python dependencies
│   └── app/
│       └── main.py          # FastAPI entry point
└── frontend/
    ├── vercel.json          # Frontend Vercel configuration
    └── ...                  # Next.js app
```

## Important Notes

1. **Separate Projects**: Deploy backend and frontend as **separate Vercel projects** for better isolation and scaling.

2. **Environment Variables**: 
   - Backend needs: `DATABASE_URL`, `SECRET_KEY`, `FRONTEND_URL`
   - Frontend needs: `NEXT_PUBLIC_API_URL`

3. **CORS**: The backend is configured to allow:
   - Localhost (for development)
   - Your Vercel frontend URL
   - All Vercel preview deployments (*.vercel.app)

4. **Database Initialization**: The database tables will be created automatically on first startup via the `init_db()` function.

5. **Secret Key**: Generate a strong secret key for production:
   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(32))"
   ```

## Troubleshooting

### Backend Issues

- **Module not found**: Ensure `requirements.txt` includes all dependencies
- **Database connection**: Verify `DATABASE_URL` is correct and accessible
- **CORS errors**: Check that `FRONTEND_URL` matches your frontend deployment URL

### Frontend Issues

- **API calls failing**: Verify `NEXT_PUBLIC_API_URL` is set correctly
- **Build errors**: Check that all dependencies are in `package.json`
- **Environment variables**: Remember that Next.js only exposes variables prefixed with `NEXT_PUBLIC_`

## Testing Deployment

1. **Backend Health Check**: Visit `https://your-backend.vercel.app/health`
2. **Backend Docs**: Visit `https://your-backend.vercel.app/docs`
3. **Frontend**: Visit `https://your-frontend.vercel.app`

## Continuous Deployment

Vercel automatically deploys on every push to your main branch. For preview deployments, Vercel creates a unique URL for each pull request.

## Support

- Vercel Docs: https://vercel.com/docs
- FastAPI Docs: https://fastapi.tiangolo.com
- Next.js Docs: https://nextjs.org/docs

