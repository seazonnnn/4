# Seazon Studio - Minecraft Marketplace

A modern, full-featured marketplace for Minecraft plugins, mods, and texture packs built with Next.js and Express.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)

## ✨ Features

### 🎯 Core Marketplace
- **Multi-Resource Support**: Plugins, Mods, and Texture Packs
- **Advanced Search & Filtering**: Category-based browsing with search functionality
- **User Authentication**: Secure login/register with JWT
- **Reviews & Ratings**: 5-star rating system with detailed reviews
- **Like System**: Heart-based favorites with user tracking
- **Download Tracking**: IP-based view and download counting (1 per IP)
- **Correct File Extensions**: Plugins/Mods (.jar), Texture Packs (.zip)

### 📊 Analytics & Admin
- **Admin Dashboard**: Complete resource management interface
- **User Management**: Admin controls for user accounts
- **Statistics Tracking**: Views, downloads, likes, and ratings
- **Webhook Integration**: Discord notifications for new resources and reviews
- **File Management**: Cloudinary integration for persistent file storage

### 🎨 User Experience
- **Responsive Design**: Modern, mobile-friendly interface
- **Tabbed Navigation**: Overview, Dependencies, Updates, History tabs
- **Image Gallery**: Multiple screenshots/previews per resource
- **Version History**: Complete changelog and update tracking
- **User Profiles**: Editable profiles with activity tracking

### ☁️ Cloud Integration
- **Turso Database**: Free SQLite-compatible cloud database (no data loss!)
- **Cloudinary Storage**: Free cloud storage for images and files
- **Vercel Compatible**: Deploy to Vercel with zero configuration
- **Persistent Data**: Data never resets on restart

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Turso CLI (for production deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/seazon-studio.git
   cd seazon-studio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your settings (defaults work for local dev)

4. **Start Development**
   ```bash
   npm run dev
   ```
   
   - API Server: http://localhost:3001
   - Frontend: http://localhost:3000
   - Default Login: `admin` / `admin123`

### Deploy to Vercel (5 Minutes)

See **[VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md)** for complete guide.

**Quick Steps:**
1. Setup Turso database (free)
2. Push to GitHub
3. Import to Vercel
4. Add environment variables
5. Deploy!

## 📁 Project Structure

```
seazon-studio/
├── app/                          # Next.js App Router
│   ├── components/               # React components
│   │   ├── AuthModal.js         # Login/Register modal
│   │   ├── LikeModal.js         # Like requirement modal
│   │   ├── Navbar.js            # Navigation bar
│   │   └── PluginCard.js        # Resource card
│   ├── context/                 # React Context
│   │   └── AuthContext.js       # Authentication state
│   ├── admin/                   # Admin dashboard
│   ├── plugins/                 # Plugin pages
│   ├── mods/                    # Mod pages
│   ├── texturepacks/            # Texture pack pages
│   ├── profile/                 # User profile
│   └── page.js                  # Homepage
├── server/                      # Express.js backend
│   ├── routes/                  # API routes
│   │   ├── auth.js             # Authentication
│   │   ├── plugins.js          # Resources CRUD
│   │   ├── admin.js            # Admin operations
│   │   ├── webhooks.js         # Discord webhooks
│   │   └── search.js           # Search functionality
│   ├── middleware/              # Express middleware
│   │   └── auth.js             # JWT authentication
│   ├── utils/                   # Utilities
│   │   ├── cloudinary.js       # File upload
│   │   └── discord.js          # Webhook notifications
│   ├── database.js              # Local SQLite adapter
│   ├── database-turso.js        # Turso cloud adapter
│   ├── database-unified.js      # Auto-switching DB layer
│   └── index.js                 # Server entry point
├── public/                      # Static assets
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies
├── QUICK_START.md              # Quick start guide
├── VERCEL_DEPLOYMENT.md        # Vercel deployment guide
├── TURSO_SETUP.md              # Turso database setup
├── CLOUDINARY_SETUP.md         # Cloudinary setup
└── README.md                    # This file
```

## 🔧 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - Modern React with hooks
- **Framer Motion** - Smooth animations
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library

### Backend
- **Express.js** - RESTful API server
- **SQLite / Turso** - Database (local dev / production)
- **@libsql/client** - Turso database client
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **Cloudinary** - Cloud file storage

### DevOps
- **Vercel** - Hosting platform
- **Turso** - Cloud database
- **Cloudinary** - File storage
- **Discord Webhooks** - Notifications

## 🔐 Environment Variables

Required variables for production:

```env
# Required
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
SITE_URL=https://your-domain.com

# Database (Turso - for Vercel)
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your-turso-token

# File Uploads (Cloudinary)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Admin Account
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
```

See `.env.example` for all available options.

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get started in 5 minutes
- **[VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md)** - Deploy to Vercel
- **[TURSO_SETUP.md](TURSO_SETUP.md)** - Setup Turso database
- **[CLOUDINARY_SETUP.md](CLOUDINARY_SETUP.md)** - Setup file uploads
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - General deployment guide
- **[FIXES_APPLIED.md](FIXES_APPLIED.md)** - Recent fixes and improvements

## 🐛 Recent Fixes

### ✅ Data Persistence Issue (Fixed)
- **Problem**: Data reset on every restart
- **Solution**: Integrated Turso cloud database
- **Status**: ✅ Fixed - Data now persists forever

### ✅ File Extension Issue (Fixed)
- **Problem**: All files downloaded as .jar
- **Solution**: Automatic extension based on type
- **Status**: ✅ Fixed - Plugins (.jar), Texture Packs (.zip)

### ✅ Vercel Compatibility (Fixed)
- **Problem**: Didn't work on Vercel hosting
- **Solution**: Turso integration + unified database layer
- **Status**: ✅ Fixed - Fully Vercel compatible

## 🎯 API Endpoints

### Authentication
```
POST   /api/auth/register          - User registration
POST   /api/auth/login             - User login
POST   /api/auth/reset-password    - Password reset
```

### Resources
```
GET    /api/plugins                - List resources
GET    /api/plugins/:slug          - Get single resource
POST   /api/plugins/:slug/review   - Add/update review
POST   /api/plugins/:slug/like     - Toggle like
POST   /api/plugins/:slug/download - Download resource
```

### Admin
```
GET    /api/admin/stats            - Dashboard statistics
POST   /api/admin/plugins          - Create resource
PUT    /api/admin/plugins/:id      - Update resource
DELETE /api/admin/plugins/:id      - Delete resource
POST   /api/admin/upload/image     - Upload image
POST   /api/admin/upload/file      - Upload file
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

Need help? Check these resources:

- **Documentation**: See the docs folder
- **Issues**: [GitHub Issues](https://github.com/yourusername/seazon-studio/issues)
- **Turso Support**: https://docs.turso.tech
- **Vercel Support**: https://vercel.com/docs

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Database by [Turso](https://turso.tech/)
- File storage by [Cloudinary](https://cloudinary.com/)
- Hosted on [Vercel](https://vercel.com/)

## 📊 Free Tier Limits

All services offer generous free tiers:

- **Turso**: 9GB storage, 1B reads/month
- **Cloudinary**: 25GB storage, 25GB bandwidth/month
- **Vercel**: Unlimited deployments, 100GB bandwidth/month

**Total Cost: $0/month** for most projects! 🎉

---

**Made with ❤️ by Seazon**

⭐ Star this repo if you find it helpful!
