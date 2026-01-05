# Quick Start Guide - Seazon Studio

## ✅ All Issues Fixed!

1. **Data Persistence** - Data no longer resets on restart
2. **File Extensions** - Plugins (.jar), Texture Packs (.zip) work correctly
3. **Vercel Compatible** - Ready to deploy

## Local Development (Works Now!)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit: http://localhost:3000

**Login**: admin / admin123

## Deploy to Vercel (5 Minutes)

### Step 1: Setup Turso (Free Database)

```bash
# Install Turso CLI
curl -sSfL https://get.tur.so/install.sh | bash

# Windows: irm get.tur.so/install.ps1 | iex

# Create account and database
turso auth signup
turso db create seazon-studio

# Get credentials (save these!)
turso db show seazon-studio --url
turso db tokens create seazon-studio
```

### Step 2: Setup Cloudinary (Optional - for file uploads)

1. Sign up at [cloudinary.com](https://cloudinary.com) (free)
2. Get credentials from dashboard

### Step 3: Deploy

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Deploy to Vercel"
   git push
   ```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repo
   - Deploy (will fail - that's OK!)

3. **Add Environment Variables in Vercel:**
   ```env
   JWT_SECRET=your-secret-key-min-32-chars
   SITE_URL=https://your-app.vercel.app
   TURSO_DATABASE_URL=libsql://your-db.turso.io
   TURSO_AUTH_TOKEN=your-token
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=YourSecurePassword123
   ```

4. **Redeploy** - Done! 🎉

## What's Fixed

### Before ❌
- Data reset on every restart
- All files downloaded as .jar
- Didn't work on Vercel
- Files stored locally (lost on restart)

### After ✅
- Data persists forever (Turso cloud database)
- Correct extensions: Plugins (.jar), Texture Packs (.zip)
- Works perfectly on Vercel
- Files stored in Cloudinary (permanent)
- Automatic fallback to local SQLite for development

## File Extensions Now Work

| Type | Extension | Status |
|------|-----------|--------|
| Plugin | `.jar` | ✅ Fixed |
| Mod | `.jar` | ✅ Fixed |
| Texture Pack | `.zip` | ✅ Fixed |

## Database Options

### Option 1: Turso (Recommended for Vercel)
- ✅ Free tier: 9GB storage, 1B reads/month
- ✅ Works with Vercel
- ✅ Global edge network
- ✅ Zero maintenance

### Option 2: Local SQLite (Development)
- ✅ No setup needed
- ✅ Works offline
- ✅ Automatic fallback
- ❌ Doesn't work on Vercel

## Testing

### Test Data Persistence
1. Create a plugin
2. Restart server
3. Plugin still exists ✅

### Test File Extensions
1. Upload plugin → Downloads as `.jar` ✅
2. Upload texture pack → Downloads as `.zip` ✅

## Troubleshooting

### "Data still resets"
- Make sure `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` are set
- Check Vercel environment variables
- Redeploy after adding variables

### "Wrong file extension"
- Check plugin `type` field is set correctly:
  - `plugin` → .jar
  - `mod` → .jar
  - `texturepack` → .zip

### "File upload fails"
- Add Cloudinary credentials
- Check file size (max 10MB)
- Verify file format (.jar, .zip, .rar, .7z)

## Documentation

- **VERCEL_DEPLOYMENT.md** - Complete Vercel guide
- **TURSO_SETUP.md** - Turso database setup
- **CLOUDINARY_SETUP.md** - File upload setup
- **FIXES_APPLIED.md** - Technical details

## Free Tier Limits

**Turso:**
- 9 GB storage
- 1 billion reads/month
- 25 million writes/month

**Cloudinary:**
- 25 GB storage
- 25 GB bandwidth/month

**Vercel:**
- Unlimited deployments
- 100 GB bandwidth/month

**Total Cost: $0/month** for most projects! 🎉

## Support

Need help? Check the documentation files above or:
- Turso: https://docs.turso.tech
- Vercel: https://vercel.com/docs
- Cloudinary: https://cloudinary.com/documentation

---

**Ready to go!** Your app now has persistent data and correct file extensions. Deploy to Vercel and you're live! 🚀
