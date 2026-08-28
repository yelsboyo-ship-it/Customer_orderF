# Onestop Veggies

This is a static storefront. Product, gallery, bank-account, and order data are
loaded from Supabase in the browser through the queries and RPCs in `script.js`.

## Render deployment

1. Create a Supabase project and apply the database schema and RLS policies for
   `produce`, `gallery`, and the public RPCs used by `script.js`.
2. In Render, choose **New > Blueprint** and select this repository. Render
   will use the root `render.yaml` file.
3. Optionally add these environment variables to the `onestop-veggies` service
   if you want to override the configured Supabase project:
   - `SUPABASE_PROJECT_URL`: the Supabase project URL
   - `SUPABASE_PUBLISHABLE_KEY`: the Supabase publishable/anon key
4. Deploy. The build creates `Onestop_Veggies/config.js` from those variables,
   or uses the configured public project defaults, and the static service
   publishes that directory.

Never use a Supabase service-role key in either variable. Browser code is
public; enforce access with Supabase Row Level Security and tightly scoped RPC
permissions. After deployment, verify that products load, the gallery loads
when scrolled into view, and a test order reaches the expected table through
`submit_public_customer_order`.

For a manual Render Static Site:

- Build command: `node render-build.js`
- Publish directory: `Onestop_Veggies`