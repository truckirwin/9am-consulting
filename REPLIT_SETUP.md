# Replit Deployment Guide for 9AM Consulting Website

This guide explains how to deploy and run this Next.js website on Replit.

## Prerequisites

1. A Replit account (sign up at https://replit.com)
2. Your project files (already in this repository)

## Step 1: Import Your Project to Replit

### Option A: Import from GitHub (Recommended)
1. Push your code to a GitHub repository
2. In Replit, click "Create Repl"
3. Select "Import from GitHub"
4. Enter your repository URL: `https://github.com/yourusername/your-repo`
5. Click "Import"

### Option B: Import via Replit URL
1. In your browser, navigate to: `https://replit.com/github.com/yourusername/your-repo`
2. This will automatically import your repository

### Option C: Manual Upload
1. Create a new Repl in Replit
2. Select "Node.js" as the template
3. Upload your project files using the file uploader

## Step 2: Install Dependencies

Once your project is imported:

1. Open the Replit Shell (terminal)
2. Run:
   ```bash
   npm install
   ```

This will install all dependencies listed in `package.json`.

## Step 3: Configure Replit

The project includes a `.replit` file that configures:
- Run command: `npm run dev` (for development)
- Port mapping: Port 3000 → Port 80
- Language: Node.js

**For Production Deployment:**

If you want to deploy for production (not just development), you'll need to:

1. Update the `.replit` file's run command to:
   ```
   run = "npm run build && npm run start"
   ```

2. Or use Replit's Autoscale deployment feature (see Step 5)

## Step 4: Run Your Application

### Development Mode:
1. Click the "Run" button in Replit
2. Your Next.js app will start on port 3000
3. Replit will automatically provide a public URL

### What to Expect:
- The build process may take 1-2 minutes on first run
- You'll see output in the Replit console
- Once ready, you'll see: "Ready on http://localhost:3000"
- Replit will show a webview with your site

## Step 5: Deploy for Production (Optional)

To create a permanent, publicly accessible deployment:

1. Click the "Publish" button in Replit's header
2. Select "Autoscale deployment"
3. Configure deployment settings:
   - **Machine**: 1vCPU, 2 GiB RAM (default is fine)
   - **Max machines**: 3 (default)
   - **Build command**: `npm run build`
   - **Run command**: `npm run start`
4. Click "Publish"

Your site will be available at a permanent URL like:
`https://your-project-name.your-username.repl.co`

## Important Notes

### Environment Variables
If you need to set environment variables:
1. Go to Replit's "Secrets" tab (lock icon in sidebar)
2. Add your variables (e.g., `NODE_ENV=production`)
3. Access them in your code via `process.env.VARIABLE_NAME`

### Port Configuration
- Next.js runs on port 3000 by default
- Replit automatically maps this to port 80 for external access
- The `.replit` file handles this configuration

### File Structure
Ensure these files are present:
- `.replit` - Replit configuration
- `replit.nix` - Node.js environment configuration
- `package.json` - Project dependencies
- `next.config.js` - Next.js configuration

### Troubleshooting

**Issue: "Module not found" errors**
- Run `npm install` again
- Check that all dependencies are in `package.json`

**Issue: Port already in use**
- Replit should handle this automatically
- If issues persist, check the `.replit` file port configuration

**Issue: Build fails**
- Check the Replit console for error messages
- Ensure all TypeScript/ESLint errors are resolved
- Try running `npm run build` manually in the shell

**Issue: Images not loading**
- Unsplash images should work automatically
- Check browser console for CORS or network errors
- Verify `next.config.js` has the correct image configuration

## Development vs Production

### Development (`npm run dev`)
- Fast refresh enabled
- Detailed error messages
- Slower initial load
- Good for testing and development

### Production (`npm run build && npm run start`)
- Optimized build
- Faster performance
- Better for public deployment
- Use for Replit's Autoscale deployment

## Next Steps

1. **Custom Domain** (Optional): Replit supports custom domains in paid plans
2. **Environment Variables**: Set up any API keys or secrets in Replit's Secrets tab
3. **Monitoring**: Use Replit's built-in analytics to monitor your deployment
4. **Updates**: Push changes to your repo, and Replit will rebuild automatically

## Support

- Replit Docs: https://docs.replit.com
- Next.js Docs: https://nextjs.org/docs
- Replit Community: https://replit.com/talk

