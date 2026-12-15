# B2P International website

Marketing site for B2P International (www.b2pinternational.com): LED van advertising, LED wall rental, Lookwalker, vehicle branding and WhatsApp bulk messaging across Kerala.

## Stack

- React 19 + Vite 7, Tailwind CSS 4, React Router 7, Framer Motion
- Pages are prerendered to static HTML at build time (`scripts/prerender.mjs`) for SEO
- Hosted on Vercel (project `b2pantigrvity`); `vercel.json` holds redirects, security headers and the rewrites that proxy `/billing`, `/doc` and `/api/*` to the document-gen app
- The contact form writes to the `contact_messages` table in the Supabase project `generator` (schema in `supabase/contact_messages.sql`)

## Local development

```bash
cp .env.example .env.local   # add the publishable key
npm install
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build + prerender all routes into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm test` | Node test runner (`tests/*.test.mjs`) |

## Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Vercel (all environments) | Supabase API URL for the contact form |
| `VITE_SUPABASE_ANON_KEY` | Vercel (all environments) | Supabase publishable key (browser-safe) |

If either is missing at build time, the contact form shows an unavailable message and offers phone and WhatsApp alternatives.

## Adding a page

1. Add the component under `src/components/` and register it in `src/pageLoaders.js` and the routes in `src/App.jsx`.
2. Add the URL to `public/sitemap.xml` — the prerender step builds every URL listed there.

### Inquiry measurement

The public site sends GA4 `generate_lead` only once the database accepts a contact form submission. `whatsapp_click` and `phone_click` measure contact-link intent separately, not messages sent or calls completed. The custom events include the current page path, not the form data or contact-link destination. A successful form submission means the record was saved; it does not indicate that an email or other notification reached staff.
