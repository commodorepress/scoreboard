# 🚀 Vercel Deployment Instructions

## 📁 Required Files Structure

Create a folder called `vmix-scoreboard-server` with these files:

```
vmix-scoreboard-server/
├── package.json
├── vercel.json
├── DEPLOYMENT_INSTRUCTIONS.md
└── api/
    ├── index.js
    ├── shared.js
    ├── scoreboard.js
    ├── update.js
    ├── status.js
    └── health.js
```

## 🌐 Deploy to Vercel (Easy Method)

### Option 1: Drag & Drop (Easiest)
1. Go to [vercel.com](https://vercel.com) and create account
2. Click "New Project"
3. Drag and drop your `vmix-scoreboard-server` folder
4. Click "Deploy"
5. Get your URL (like `https://your-project-abc123.vercel.app`)

### Option 2: GitHub (Recommended)
1. Create GitHub account if needed
2. Create new repository called `vmix-scoreboard-server`
3. Upload all your files to the repository
4. Go to [vercel.com](https://vercel.com) and connect to GitHub
5. Import your repository
6. Deploy automatically

### Option 3: Vercel CLI (Advanced)
1. Install Vercel CLI: `npm i -g vercel`
2. In your folder, run: `vercel`
3. Follow the prompts
4. Deploy with: `vercel --prod`

## ✅ After Deployment

### 1. Test Your Server
Visit your Vercel URL to see the info page with all endpoints.

### 2. Update Your Google Sites Code
In your scoreboard, change this line:
```javascript
const SERVER_URL = 'https://your-actual-vercel-url.vercel.app';
```

### 3. Configure vMix
- Add HTTP Data Source
- URL: `https://your-vercel-url.vercel.app/scoreboard.xml`
- Refresh Rate: 1-2 seconds

## 🔗 Your URLs Will Be:
- **Main Page**: `https://your-app.vercel.app/`
- **vMix XML**: `https://your-app.vercel.app/scoreboard.xml`
- **Status**: `https://your-app.vercel.app/status`
- **Health**: `https://your-app.vercel.app/health`

## 🎯 Testing Checklist
- [ ] Visit main page - should show server info
- [ ] Test `/status` - should return JSON
- [ ] Test `/scoreboard.xml` - should return XML
- [ ] Update SERVER_URL in Google Sites
- [ ] Test connection from Google Sites
- [ ] Enable Auto-POST in scoreboard
- [ ] Configure vMix data source
- [ ] Test live updates

## 🆘 Troubleshooting

### If deployment fails:
- Make sure all files are in correct folders
- Check that `package.json` is valid JSON
- Ensure `api/` folder contains all required files

### If XML doesn't update:
- Check Google Sites has correct SERVER_URL
- Enable Auto-POST in scoreboard
- Check browser console for errors
- Visit `/status` to see if updates are received

### If vMix can't connect:
- Use full HTTPS URL: `https://your-app.vercel.app/scoreboard.xml`
- Set refresh rate to 1-2 seconds
- Check vMix data source logs

## 🌟 Benefits
- ✅ **Global CDN**: Fast worldwide access
- ✅ **HTTPS**: Secure connections
- ✅ **Auto-scaling**: Handles traffic spikes
- ✅ **Free tier**: No cost for basic usage
- ✅ **Custom domains**: Add your own domain later

## 📞 Support
If you need help:
1. Check Vercel deployment logs
2. Use browser developer tools to check network requests
3. Test each endpoint individually
4. Verify CORS headers are working

Ready to deploy! 🚀