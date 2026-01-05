# Turso Database Setup Guide

Turso is a free SQLite-compatible database that works perfectly with Vercel and other serverless platforms.

## Why Turso?

✅ **Free tier**: 500 databases, 9GB storage, 1 billion row reads/month  
✅ **SQLite compatible**: Minimal code changes needed  
✅ **Works with Vercel**: Perfect for serverless deployments  
✅ **Auto-scaling**: Handles traffic spikes automatically  
✅ **Global edge network**: Fast worldwide access  

## Setup Steps

### 1. Install Turso CLI

**macOS/Linux:**
```bash
curl -sSfL https://get.tur.so/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm get.tur.so/install.ps1 | iex
```

### 2. Sign Up / Login

```bash
turso auth signup
# or if you already have an account
turso auth login
```

### 3. Create Database

```bash
turso db create seazon-studio
```

### 4. Get Database URL

```bash
turso db show seazon-studio --url
```

Copy the URL (looks like: `libsql://seazon-studio-yourname.turso.io`)

### 5. Create Auth Token

```bash
turso db tokens create seazon-studio
```

Copy the token (long string starting with `eyJ...`)

### 6. Add to Environment Variables

**For Local Development (.env file):**
```env
TURSO_DATABASE_URL=libsql://seazon-studio-yourname.turso.io
TURSO_AUTH_TOKEN=eyJhbGc...your-token-here
```

**For Vercel:**
1. Go to your Vercel project
2. Settings → Environment Variables
3. Add:
   - `TURSO_DATABASE_URL` = `libsql://seazon-studio-yourname.turso.io`
   - `TURSO_AUTH_TOKEN` = `eyJhbGc...your-token-here`
4. Redeploy your app

### 7. Test Connection

```bash
npm run dev
```

You should see: `🌐 Using Turso (cloud database)`

## Managing Your Database

### View Database Info
```bash
turso db show seazon-studio
```

### Access Database Shell
```bash
turso db shell seazon-studio
```

### List All Tables
```sql
.tables
```

### View Data
```sql
SELECT * FROM plugins;
SELECT * FROM users;
```

### Backup Database
```bash
turso db dump seazon-studio > backup.sql
```

### Restore from Backup
```bash
turso db shell seazon-studio < backup.sql
```

## Turso Dashboard

Access the web dashboard at: https://turso.tech/app

From the dashboard you can:
- View database statistics
- Monitor queries
- Manage databases
- View usage limits

## Migration from Local SQLite

If you already have data in your local SQLite database:

### Option 1: Export and Import

```bash
# Export from local SQLite
sqlite3 server/seazon.db .dump > data.sql

# Import to Turso
turso db shell seazon-studio < data.sql
```

### Option 2: Use Turso CLI

```bash
# Upload your local database
turso db upload seazon-studio server/seazon.db
```

## Troubleshooting

### Error: "Database not found"
- Check your `TURSO_DATABASE_URL` is correct
- Verify the database exists: `turso db list`

### Error: "Authentication failed"
- Regenerate token: `turso db tokens create seazon-studio`
- Update `TURSO_AUTH_TOKEN` in your environment variables

### Error: "Connection timeout"
- Check your internet connection
- Verify Turso service status: https://status.turso.tech

### Database is empty after deployment
- Make sure environment variables are set in Vercel
- Redeploy after adding environment variables
- Check Vercel deployment logs for errors

## Free Tier Limits

- **Databases**: 500
- **Storage**: 9 GB total
- **Row reads**: 1 billion/month
- **Row writes**: 25 million/month
- **Locations**: 3 (primary + 2 replicas)

For most small to medium projects, this is more than enough!

## Upgrading to Paid Plan

If you need more:
- Unlimited databases
- More storage
- Higher read/write limits
- More locations

Visit: https://turso.tech/pricing

## Support

- Documentation: https://docs.turso.tech
- Discord: https://discord.gg/turso
- GitHub: https://github.com/tursodatabase

---

**Note**: The app automatically detects Turso credentials. If not found, it falls back to local SQLite for development.
