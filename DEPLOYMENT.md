# 🚀 Deployment Guide for LoveChat AI

This guide will help you deploy LoveChat AI to Vercel with proper environment variable configuration.

## 📋 Prerequisites

- GitHub account
- Vercel account
- Convex account (free tier available)

## 🔧 Step-by-Step Deployment

### 1. Fork the Repository

1. Click the "Fork" button on the GitHub repository
2. Clone your forked repository locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/lovechat-ai.git
   cd lovechat-ai
   ```

### 2. Set Up Convex Backend

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Initialize Convex:**
   ```bash
   npx convex dev
   ```
   - Follow the prompts to create a new Convex project
   - This will create a `.env.local` file with your deployment details

3. **Note your environment variables:**
   After running `npx convex dev`, check your `.env.local` file for:
   ```
   CONVEX_DEPLOYMENT=your-deployment-name
   VITE_CONVEX_URL=https://your-deployment.convex.cloud
   ```

### 3. Deploy to Vercel

1. **Go to Vercel Dashboard:**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with your GitHub account

2. **Import Project:**
   - Click "New Project"
   - Import your forked repository
   - Select the repository and click "Import"

3. **Configure Environment Variables:**
   In the Vercel deployment settings, add these environment variables:
   
   | Name | Value |
   |------|-------|
   | `CONVEX_DEPLOYMENT` | Your deployment name from `.env.local` |
   | `VITE_CONVEX_URL` | Your Convex URL from `.env.local` |

4. **Deploy:**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at `https://your-app-name.vercel.app`

## 🔍 Finding Your Environment Variables

### Method 1: From .env.local (Recommended)
After running `npx convex dev`, check your `.env.local` file:
```bash
cat .env.local
```

### Method 2: From Convex Dashboard
1. Go to [dashboard.convex.dev](https://dashboard.convex.dev)
2. Select your project
3. Go to "Settings" → "URL & Deploy Key"
4. Copy the deployment URL

### Method 3: From Terminal Output
When you run `npx convex dev`, the terminal shows:
```
View the Convex dashboard at https://dashboard.convex.dev/d/YOUR-DEPLOYMENT-NAME
```

## 📝 Environment Variables Explained

- **CONVEX_DEPLOYMENT**: Your unique Convex deployment identifier
  - Example: `careful-ladybug-633`
  - Found in: Dashboard URL, .env.local file

- **VITE_CONVEX_URL**: Your Convex backend URL
  - Example: `https://careful-ladybug-633.convex.cloud`
  - Found in: .env.local file, Convex dashboard

## 🔄 Updating Your Deployment

### For Code Changes:
1. Push changes to your GitHub repository
2. Vercel will automatically redeploy

### For Environment Variables:
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Update the values
3. Redeploy the project

## 🐛 Troubleshooting

### Build Fails
- Check that all environment variables are set correctly
- Ensure your Convex deployment is active
- Verify the VITE_CONVEX_URL format is correct

### App Loads but Chat Doesn't Work
- Verify CONVEX_DEPLOYMENT matches your actual deployment
- Check Convex dashboard for any errors
- Ensure your Convex functions are deployed

### Authentication Issues
- Confirm your Convex auth is properly configured
- Check browser console for error messages

## 📞 Support

If you encounter issues:
1. Check the [Convex documentation](https://docs.convex.dev)
2. Review the [Vercel documentation](https://vercel.com/docs)
3. Open an issue on the GitHub repository

## 🎉 Success!

Once deployed, your LoveChat AI will be live and ready to spread love! 💕

Share your deployment URL and let others enjoy the romantic AI experience!

---

**Made with 💖 by FUNMAKERZ**
