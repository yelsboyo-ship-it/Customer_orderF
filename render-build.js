const fs = require('node:fs');
const path = require('node:path');

const supabaseUrl = process.env.SUPABASE_URL || 'https://pxwbmrxxjaynyoapwyxx.supabase.co';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'sb_publishable_4vHVfVbZsa1qpKLbLzLmkw_YnVah1uQ';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('SUPABASE_URL and SUPABASE_ANON_KEY must be set in the Render environment.');
}

const config = `window.__SUPABASE_ENV__ = ${JSON.stringify({
  SUPA_URL: supabaseUrl,
  SUPA_KEY: supabaseAnonKey
})};\n`;

fs.writeFileSync(path.join(__dirname, 'Onestop_Veggies', 'config.js'), config, 'utf8');