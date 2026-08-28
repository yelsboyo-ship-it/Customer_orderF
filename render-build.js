const fs = require('node:fs');
const path = require('node:path');

const supabaseUrl = process.env.SUPABASE_PROJECT_URL || process.env.SUPABASE_URL || '';
const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('SUPABASE_PROJECT_URL and SUPABASE_PUBLISHABLE_KEY must be set in the Render environment.');
}

if (/service_role/i.test(supabasePublishableKey)) {
  throw new Error('SUPABASE_PUBLISHABLE_KEY must not contain a Supabase service-role key.');
}

const config = `window.__SUPABASE_ENV__ = ${JSON.stringify({
  SUPA_URL: supabaseUrl,
  SUPA_KEY: supabasePublishableKey
})};\n`;

fs.writeFileSync(path.join(__dirname, 'Onestop_Veggies', 'config.js'), config, 'utf8');