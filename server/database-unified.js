// Unified database adapter - automatically uses Turso in production or local SQLite in development
const useTurso = !!(process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN);

if (useTurso) {
  console.log('🌐 Using Turso (cloud database)');
  module.exports = require('./database-turso');
} else {
  console.log('💾 Using local SQLite database');
  module.exports = require('./database');
}
