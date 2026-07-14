const fs = require('fs');
const path = require('path');
const pool = require('../backend/config/db');

(async () => {
  try {
    const migrationPath = path.join(__dirname, 'migration_add_preferences.sql');
    const sql = fs.readFileSync(migrationPath, 'utf8');
    
    // Split queries by semicolon (simple split, works for this file)
    const queries = sql
      .split(';')
      .map(q => q.trim())
      .filter(q => q.length > 0 && !q.startsWith('--'));

    console.log(`Executing ${queries.length} queries...`);
    for (const query of queries) {
      if (query.toUpperCase().startsWith('USE ')) {
        continue; // mysql2 pools don't need USE statement since it's connected to db
      }
      console.log('Running:', query);
      await pool.query(query);
    }
    console.log('✅ Migration applied successfully.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  }
})();
