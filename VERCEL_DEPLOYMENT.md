# Vercel Deployment Guide for Seazon Studio

## ⚠️ Important: Vercel + Database Setup

Vercel is serverless and doesn't support local file storage. You **must** use Turso (free cloud database) for data persistence.

## Quick Setup (5 minutes)

### Step 1: Setup Turso Database

1. **Install Turso CLI:**
   ```bash
   # macOS/Linux
   curl -sSfL https://get.tur.so/install.sh | bash
   
   # Windows PowerShell
   irm get.tur.so/install.ps1 | iex
   ```

2. **Create Account & Database:**
   ```bash
   turso auth signup
   turso db create seazon-studio
   ```

3. **Get Credentials:**
   ```bash
   # Get database URL
   turso db show seazon-studio --url
   
   # Get auth token
   turso db tokens create seazon-studio
   ```

   Save these values - you'll need them for Vercel!

### Step 2: Setup Cloudinary (File Uploads)

1. Go to [cloudinary.com](https://cloudinary.com) and sign up (free)
2. Get your credentials from Dashboard:
   - Cloud Name
   - API Key
   - API Secret

### Step 3: Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push
   ```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Click "Deploy" (it will fail first time - that's OK!)

3. **Add Environment Variables:**
   
   Go to: Project Settings → Environment Variables
   
   Add these variables:

   ```env
   # Required
   JWT_SECRET=your-super-secret-jwt-key-min-32-characters
   SITE_URL=https://your-app.vercel.app
   
   # Turso Database (from Step 1)
   TURSO_DATABASE_URL=libsql://seazon-studio-yourname.turso.io
   TURSO_AUTH_TOKEN=eyJhbGc...your-token-here
   
   # Cloudinary (from Step 2)
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   
   # Admin Account
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=ChangeThisPassword123!
   ```

4. **Redeploy:**
   - Go to Deployments tab
   - Click "..." on latest deployment
   - Click "Redeploy"

### Step 4: Verify Deployment

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Login with admin credentials
3. Try uploading a plugin
4. Check if data persists after redeployment

## File Extensions Fixed

✅ **Plugins** → Download as `.jar`  
✅ **Mods** → Download as `.jar`  
✅ **Texture Packs** → Download as `.zip`

The system now automatically uses the correct extension based on the resource type.

## Troubleshooting

### "Database connection failed"
- Check `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` are set correctly
- Verify database exists: `turso db list`
- Check Vercel deployment logs

### "File upload failed"
- Verify Cloudinary credentials are correct
- Check file size (max 10MB on free plan)
- Ensure file format is allowed (.jar, .zip, .rar, .7z)

### "Data resets after deployment"
- Make sure you're using Turso (not local SQLite)
- Check environment variables are set in Vercel
- Verify Turso database has data: `turso db shell seazon-studio`

### "Admin login not working"
- Check `ADMIN_USERNAME` and `ADMIN_PASSWORD` environment variables
- Try redeploying after setting variables
- Check Vercel function logs for errors

## Vercel Configuration

The app is configured to work with Vercel automatically. Key files:

- `next.config.js` - Next.js configuration
- `server/index.js` - Express server (runs as serverless function)
- `server/database-unified.js` - Auto-detects Turso or local SQLite

## Monitoring

### Check Database Usage
```bash
turso db show seazon-studio
```

### View Database Content
```bash
turso db shell seazon-studio
```

Then run SQL:
```sql
SELECT COUNT(*) FROM plugins;
SELECT COUNT(*) FROM users;
SELECT * FROM plugins LIMIT 5;
```

### Vercel Logs
- Go to your project in Vercel
- Click "Deployments"
- Click on a deployment
- View "Functions" logs

## Cost Breakdown

### Free Tier Includes:
- **Vercel**: Unlimited deployments, 100GB bandwidth/month
- **Turso**: 9GB storage, 1B reads/month, 25M writes/month
- **Cloudinary**: 25GB storage, 25GB bandwidth/month

This is enough for thousands of users!

## Backup Strategy

### Backup Turso Database
```bash
# Export to SQL file
turso db dump seazon-studio > backup-$(date +%Y%m%d).sql

# Or download the database file
turso db download seazon-studio backup.db
```

### Restore from Backup
```bash
turso db shell seazon-studio < backup.sql
```

### Automated Backups
Set up a GitHub Action or cron job to backup daily:

```yaml
# .github/workflows/backup.yml
name: Daily Database Backup
on:
  schedule:
    - cron: '0 0 * * *'  # Daily at midnight
jobs:
  backup:
    runs-on: ubuntu-latest
    steps:
      - name: Install Turso CLI
        run: curl -sSfL https://get.tur.so/install.sh | bash
      - name: Backup Database
        run: |
          turso auth login --token ${{ secrets.TURSO_TOKEN }}
          turso db dump seazon-studio > backup.sql
      - name: Upload to GitHub
        uses: actions/upload-artifact@v3
        with:
          name: database-backup
          path: backup.sql
```

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Setup Turso database
3. ✅ Configure Cloudinary
4. 🔄 Test file uploads
5. 🔄 Test data persistence
6. 🔄 Setup custom domain (optional)
7. 🔄 Configure Discord webhooks (optional)

## Support

- **Turso Issues**: See `TURSO_SETUP.md`
- **Cloudinary Issues**: See `CLOUDINARY_SETUP.md`
- **General Issues**: Check Vercel function logs

---

**Ready to deploy?** Follow the steps above and you'll be live in 5 minutes! 🚀
