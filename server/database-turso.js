const { createClient } = require('@libsql/client');
const bcrypt = require('bcryptjs');

let db = null;

// Initialize Turso client
async function getDb() {
  if (db) return db;
  
  // Check if Turso credentials are provided
  if (process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN) {
    console.log('📂 Connecting to Turso database...');
    db = createClient({
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
    console.log('✅ Connected to Turso database');
  } else {
    // Fallback to local SQLite for development
    console.log('📂 Using local SQLite database (set TURSO_DATABASE_URL for production)');
    db = createClient({
      url: 'file:./server/seazon.db'
    });
  }
  
  return db;
}

async function initialize() {
  const database = await getDb();
  
  // Users table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      google_id TEXT,
      avatar TEXT,
      reset_token TEXT,
      reset_expires INTEGER,
      is_admin INTEGER DEFAULT 0,
      display_name TEXT,
      bio TEXT,
      website TEXT,
      location TEXT,
      last_login DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Plugins table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS plugins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      short_description TEXT,
      category TEXT DEFAULT 'general',
      type TEXT DEFAULT 'plugin',
      price REAL DEFAULT 0,
      is_free INTEGER DEFAULT 1,
      current_version TEXT DEFAULT '1.0.0',
      mc_versions TEXT,
      downloads INTEGER DEFAULT 0,
      views INTEGER DEFAULT 0,
      images TEXT,
      logo TEXT,
      logo_public_id TEXT,
      images_public_ids TEXT,
      tags TEXT,
      open_source INTEGER DEFAULT 0,
      drm_free INTEGER DEFAULT 1,
      unobfuscated INTEGER DEFAULT 1,
      plugin_type TEXT,
      game_modes TEXT,
      supported_software TEXT,
      supported_languages TEXT,
      file_size INTEGER,
      like_count INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Plugin versions table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS plugin_versions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plugin_id INTEGER NOT NULL,
      version TEXT NOT NULL,
      changelog TEXT,
      update_type TEXT DEFAULT 'patch',
      download_url TEXT,
      file_path TEXT,
      file_name TEXT,
      file_public_id TEXT,
      has_file INTEGER DEFAULT 0,
      file_size INTEGER,
      downloads INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (plugin_id) REFERENCES plugins(id)
    )
  `);

  // Downloads tracking
  await database.execute(`
    CREATE TABLE IF NOT EXISTS downloads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plugin_id INTEGER NOT NULL,
      version_id INTEGER,
      user_id INTEGER NOT NULL,
      ip_address TEXT,
      downloaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (plugin_id) REFERENCES plugins(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // IP-based download tracking
  await database.execute(`
    CREATE TABLE IF NOT EXISTS plugin_downloads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plugin_id INTEGER NOT NULL,
      ip_address TEXT NOT NULL,
      downloaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (plugin_id) REFERENCES plugins(id),
      UNIQUE(plugin_id, ip_address)
    )
  `);

  // Settings table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT
    )
  `);

  // Categories table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL,
      icon TEXT DEFAULT '◈',
      type TEXT DEFAULT 'plugin',
      sort_order INTEGER DEFAULT 0
    )
  `);

  // Reviews table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plugin_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      comment TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (plugin_id) REFERENCES plugins(id),
      FOREIGN KEY (user_id) REFERENCES users(id),
      UNIQUE(plugin_id, user_id)
    )
  `);

  // Likes table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plugin_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (plugin_id) REFERENCES plugins(id),
      FOREIGN KEY (user_id) REFERENCES users(id),
      UNIQUE(plugin_id, user_id)
    )
  `);

  // View tracking table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS plugin_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plugin_id INTEGER NOT NULL,
      ip_address TEXT NOT NULL,
      viewed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (plugin_id) REFERENCES plugins(id),
      UNIQUE(plugin_id, ip_address)
    )
  `);

  // Webhooks table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS webhooks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      webhook_url TEXT NOT NULL,
      enabled INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Plugin dependencies table
  await database.execute(`
    CREATE TABLE IF NOT EXISTS plugin_dependencies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plugin_id INTEGER NOT NULL,
      dependency_name TEXT NOT NULL,
      dependency_type TEXT DEFAULT 'plugin',
      required INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (plugin_id) REFERENCES plugins(id)
    )
  `);

  // Insert default categories if none exist
  const catCheck = await database.execute('SELECT id FROM categories LIMIT 1');
  if (catCheck.rows.length === 0) {
    const defaultCategories = [
      // Plugin categories
      { name: 'General', slug: 'general', icon: '⬡', type: 'plugin', sort: 0 },
      { name: 'Economy', slug: 'economy', icon: '◆', type: 'plugin', sort: 1 },
      { name: 'Minigames', slug: 'minigames', icon: '▣', type: 'plugin', sort: 2 },
      { name: 'Admin Tools', slug: 'admin', icon: '⛊', type: 'plugin', sort: 3 },
      { name: 'Chat', slug: 'chat', icon: '◉', type: 'plugin', sort: 4 },
      { name: 'World', slug: 'world', icon: '⬢', type: 'plugin', sort: 5 },
      { name: 'Mechanics', slug: 'mechanics', icon: '⚙', type: 'plugin', sort: 6 },
      { name: 'Configs', slug: 'config', icon: '⚡', type: 'plugin', sort: 7 },
      { name: 'Fun', slug: 'fun', icon: '✦', type: 'plugin', sort: 8 },
      // Mod categories
      { name: 'Adventure', slug: 'adventure', icon: '⬡', type: 'mod', sort: 0 },
      { name: 'Technology', slug: 'technology', icon: '⚙', type: 'mod', sort: 1 },
      { name: 'Magic', slug: 'magic', icon: '✦', type: 'mod', sort: 2 },
      { name: 'Utility', slug: 'utility', icon: '◆', type: 'mod', sort: 3 },
      { name: 'World Gen', slug: 'worldgen', icon: '⬢', type: 'mod', sort: 4 },
      { name: 'Optimization', slug: 'optimization', icon: '⚡', type: 'mod', sort: 5 },
      { name: 'Library', slug: 'library', icon: '◉', type: 'mod', sort: 6 },
      // Texture pack categories
      { name: 'Realistic', slug: 'realistic', icon: '⬡', type: 'texturepack', sort: 0 },
      { name: 'Cartoon', slug: 'cartoon', icon: '✦', type: 'texturepack', sort: 1 },
      { name: 'Medieval', slug: 'medieval', icon: '⛊', type: 'texturepack', sort: 2 },
      { name: 'Modern', slug: 'modern', icon: '◆', type: 'texturepack', sort: 3 },
      { name: 'PvP', slug: 'pvp', icon: '⚔', type: 'texturepack', sort: 4 },
      { name: 'Faithful', slug: 'faithful', icon: '◉', type: 'texturepack', sort: 5 },
      { name: 'Other', slug: 'other', icon: '⬢', type: 'texturepack', sort: 6 }
    ];
    
    for (const cat of defaultCategories) {
      await database.execute({
        sql: 'INSERT INTO categories (name, slug, icon, type, sort_order) VALUES (?, ?, ?, ?, ?)',
        args: [cat.name, cat.slug, cat.icon, cat.type, cat.sort]
      });
    }
    console.log('✅ Default categories created');
  }

  // Create admin user if not exists
  const adminCheck = await database.execute('SELECT id FROM users WHERE is_admin = 1');
  if (adminCheck.rows.length === 0) {
    const hashedPassword = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10);
    await database.execute({
      sql: 'INSERT INTO users (username, email, password, is_admin) VALUES (?, ?, ?, 1)',
      args: [process.env.ADMIN_USERNAME || 'admin', 'admin@seazonstudio.com', hashedPassword]
    });
    console.log('✅ Admin user created');
  }

  console.log('✅ Database initialized');
}

// Helper functions for queries
async function get(sql, params = []) {
  const database = await getDb();
  const result = await database.execute({ sql, args: params });
  return result.rows.length > 0 ? result.rows[0] : null;
}

async function all(sql, params = []) {
  const database = await getDb();
  const result = await database.execute({ sql, args: params });
  return result.rows;
}

async function run(sql, params = []) {
  const database = await getDb();
  const result = await database.execute({ sql, args: params });
  return { lastInsertRowid: result.lastInsertRowid };
}

// No-op functions for compatibility (Turso auto-saves)
function saveDb() {
  // Turso automatically persists data
}

function saveDbImmediate() {
  // Turso automatically persists data
}

module.exports = { initialize, getDb, get, all, run, saveDb, saveDbImmediate };
