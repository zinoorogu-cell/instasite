# InstaSite by OGR

Professional website-as-a-service for Nigerian businesses.
**Built in 24 hours. Demo first. Pay only after you approve.**

---

## Tech Stack

- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **Email**: Nodemailer (works with Verpex cPanel SMTP)
- **Hosting**: Vercel (primary) or Verpex cPanel (alternative)
- **Payments**: Paystack (manual link sent after approval)

---

## Project Structure

```
instasite/
├── pages/
│   ├── index.js          # Main landing page (hero, how it works, pricing, FAQ, form)
│   ├── demo.js           # Client demo preview + approval/revision flow
│   ├── _app.js
│   ├── _document.js
│   └── api/
│       ├── submit.js     # Handles intake form → sends emails to you + client
│       └── approve.js    # Handles demo approval / revision requests
├── components/
│   ├── Navbar.js
│   └── Footer.js
├── styles/
│   └── globals.css
├── .env.example          # Template for environment variables
├── vercel.json           # Vercel deployment config
└── README.md
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env.local
# Then edit .env.local with your actual SMTP and email values

# 3. Run development server
npm run dev

# Open http://localhost:3000
```

---

## Environment Variables

Create a `.env.local` file (copy from `.env.example`):

| Variable | Description |
|---|---|
| `SMTP_HOST` | Your mail server (e.g. `mail.instasiteogr.com.ng`) |
| `SMTP_PORT` | Usually `465` for SSL |
| `SMTP_USER` | Your email address |
| `SMTP_PASS` | Your email password |
| `ADMIN_EMAIL` | Where to receive new order notifications |
| `NEXT_PUBLIC_SITE_URL` | Your live domain |
| `NEXT_PUBLIC_WHATSAPP` | Your WhatsApp number (no + prefix) |

---

## Deployment — Vercel (Recommended)

Vercel is the easiest deployment option and works perfectly with Next.js.

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/instasite-ogr.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — no config needed
5. **Add environment variables** in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add each variable from your `.env.example`
6. Click **Deploy**
7. Your site is live at `https://instasite-ogr.vercel.app`

### Step 3 — Connect your custom domain
1. In Vercel dashboard → Project → Settings → Domains
2. Add `instasiteogr.com.ng`
3. Vercel gives you DNS records to add in your domain registrar
4. SSL is automatic ✓

---

## Deployment — cPanel (Verpex)

Use this when you want to host on your Verpex reseller account directly.

### Option A — Node.js App (Recommended for cPanel)

1. **Build the app locally:**
```bash
npm run build
```

2. **Upload to cPanel** via File Manager or FTP:
   - Upload the entire project folder to `~/instasite/` (NOT inside `public_html`)
   - Upload: `package.json`, `.next/`, `pages/`, `components/`, `styles/`, `node_modules/` (or run npm install on server)

3. **In cPanel → Setup Node.js App:**
   - Node.js version: 18+
   - Application root: `/home/yourusername/instasite`
   - Application URL: your domain
   - Application startup file: `node_modules/.bin/next`
   - Start command: `next start`

4. **Set environment variables** in cPanel Node.js app config

5. **Point domain** to the Node.js app port via cPanel

### Option B — Static Export (Limited — no API routes)

> ⚠️ This disables the email API. Use only if you add a third-party form service like Formspree or EmailJS instead.

```bash
# In next.config.js, uncomment:
# output: 'export'
# trailingSlash: true

npm run build
# Uploads the /out folder to public_html
```

---

## Client Flow (How It Works)

```
Client fills form
       ↓
You receive email notification (with WhatsApp quick-link to client)
       ↓
You build demo on Vercel preview URL
       ↓
You share demo link with client:
  https://instasiteogr.com.ng/demo?client=ID&name=BusinessName&pkg=business
       ↓
Client reviews demo
  ├── Approves → You get email alert → Send Paystack link on WhatsApp
  └── Requests changes → You get email with feedback → Update demo
       ↓
Client pays via Paystack
       ↓
You pick domain on Verpex → Site goes live
```

---

## Updating WhatsApp Number

Search and replace `2348000000000` in:
- `pages/index.js` (float button)
- `components/Footer.js`
- `pages/api/submit.js` (client confirmation email)

Or better — use the `NEXT_PUBLIC_WHATSAPP` env variable everywhere.

---

## Adding New Packages / Prices

Edit the `PLANS` array in `pages/index.js`. Each plan has:
- `id`, `name`, `price`, `desc`, `features[]`, `featured`, `custom`

---

## Support

Built by OGR for InstaSite.
Contact: hello@instasiteogr.com.ng
