const fs = require('node:fs');
const path = require('node:path');

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('SUPABASE_URL and SUPABASE_ANON_KEY must be set in the Render environment.');
}

const config = `window.__SUPABASE_ENV__ = ${JSON.stringify({
  SUPA_URL: supabaseUrl,
  SUPA_KEY: supabaseAnonKey
})};\n`;

fs.writeFileSync(path.join(__dirname, 'Onestop_Veggies', 'config.js'), config, 'utf8');