# Changelog

All notable changes to Seazon Studio will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-01-05

### Added
- **Turso Database Integration** - Cloud SQLite database for persistent data storage
- **Unified Database Layer** - Automatic switching between local SQLite and Turso
- **Vercel Compatibility** - Full support for Vercel serverless deployment
- **Graceful Shutdown** - Proper database saving on server shutdown
- **Environment Variable Support** - `DATABASE_PATH` for custom database locations
- **Comprehensive Documentation**:
  - TURSO_SETUP.md - Complete Turso setup guide
  - VERCEL_DEPLOYMENT.md - Step-by-step Vercel deployment
  - QUICK_START.md - 5-minute quick start guide
  - FIXES_APPLIED.md - Technical details of recent fixes
- **GitHub Actions CI** - Automated testing workflow
- **.env.example** - Environment variables template

### Fixed
- **Data Persistence Issue** - Data no longer resets on server restart
- **File Extension Bug** - Downloads now use correct extensions:
  - Plugins → `.jar`
  - Mods → `.jar`
  - Texture Packs → `.zip`
- **Database Save Handling** - Debounced saves to prevent excessive disk writes
- **Cloudinary Connection** - Better error handling for missing credentials

### Changed
- **Database Architecture** - Modular database adapters for flexibility
- **Download Logic** - Automatic file extension based on resource type
- **Environment Configuration** - Simplified setup with better defaults
- **Documentation** - Complete rewrite with better organization

### Technical
- Added `@libsql/client` dependency for Turso support
- Improved database save mechanism with debouncing
- Added SIGINT and SIGTERM handlers for graceful shutdown
- Better logging for database operations

## [1.0.0] - 2024-12-XX

### Added
- Initial release
- Multi-resource marketplace (Plugins, Mods, Texture Packs)
- User authentication with JWT
- Admin dashboard
- Review and rating system
- Like/favorite system
- Download tracking (IP-based)
- Cloudinary integration for file uploads
- Discord webhook notifications
- Category management
- Version history tracking
- User profiles
- Search and filtering
- Responsive design

### Features
- Next.js 14 frontend with App Router
- Express.js REST API backend
- SQLite database with sql.js
- Cloudinary cloud storage
- JWT authentication
- bcrypt password hashing
- IP-based view/download counting
- Multi-category support
- Image gallery for resources
- Changelog tracking
- Dependency management

---

## Upgrade Guide

### From 1.0.0 to 1.1.0

**For Local Development:**
No changes needed - continues to use local SQLite.

**For Production (Vercel):**

1. **Setup Turso:**
   ```bash
   curl -sSfL https://get.tur.so/install.sh | bash
   turso auth signup
   turso db create seazon-studio
   turso db show seazon-studio --url
   turso db tokens create seazon-studio
   ```

2. **Add Environment Variables:**
   ```env
   TURSO_DATABASE_URL=libsql://your-db.turso.io
   TURSO_AUTH_TOKEN=your-token-here
   ```

3. **Migrate Existing Data (Optional):**
   ```bash
   sqlite3 server/seazon.db .dump > backup.sql
   turso db shell seazon-studio < backup.sql
   ```

4. **Deploy:**
   - Add variables to Vercel
   - Redeploy

See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for detailed instructions.

---

## Links

- [GitHub Repository](https://github.com/yourusername/seazon-studio)
- [Documentation](./README.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [License](./LICENSE)
