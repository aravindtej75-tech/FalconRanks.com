# Falcon Ranks (falconranks.com)

> **Nagpur-Based Local SEO & Web Development Agency**  
> Based in Nagpur, Maharashtra, India. Serving clients across India and worldwide.

---

## 🛠️ Technology Stack

- **Framework**: [Astro 5+](https://astro.build) (Static Output) + TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`
- **Typography**: Google Font *Bricolage Grotesque* (Weights 400-800, Bold 700 for headings & CTAs)
- **Content Collections**: Astro Content Layer for `blog` and `testimonials`
- **SEO & Structured Data**: `@astrojs/sitemap`, OpenGraph, Twitter Cards, `LocalBusiness`, `FAQPage`, `BreadcrumbList`, and `Service` JSON-LD schemas.

---

## 📬 Contact Form & Mini Audit Submission

The contact form ([`/contact`](file:///c:/Users/aravi/OneDrive/Documents/falconranks.com(2)/src/pages/contact.astro)) and the footer mini audit form use **Web3Forms** for zero-maintenance, serverless email delivery directly to `spidy@falconranks.com`.

### Setting up Form Deliverability

1. Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```
2. Get your free access key from [Web3Forms](https://web3forms.com) (register with `spidy@falconranks.com`).
3. Set your key in `.env`:
   ```ini
   PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here
   ```
4. Features implemented:
   - ✅ Client-side validation
   - ✅ Phone format check — Indian 10-digit (`/^(\+91)?[6789]\d{9}$/`) or international (optional `+`, 7–15 digits)
   - ✅ Optional **City / Country** field, validated at 2–100 characters and included in the email body
   - ✅ Honeypot anti-spam protection (`botcheck`)
   - ✅ Accessible loading and feedback states
   - ✅ Linked Privacy Policy consent checkbox

---

## 📝 Blog Categories

The `blog` collection is configured in [`src/content.config.ts`](file:///c:/Users/aravi/OneDrive/Documents/falconranks.com(2)/src/content.config.ts). Valid `category` values:

| Category | URL |
|---|---|
| `Local SEO` | `/blog/category/local-seo` |
| `Google Maps` | `/blog/category/google-maps` |
| `SEO` | `/blog/category/seo` |
| `Web Development` | `/blog/category/web-development` |
| `Local Business` | `/blog/category/local-business` |

> **Renamed:** the category `Nagpur Business` is now `Local Business`. The legacy URL `/blog/category/nagpur-business` still resolves and meta-redirects to `/blog/category/local-business`.

---

## 📅 Calendar Scheduling Embed

To embed your interactive booking calendar on the `/contact` page:
1. Open [`src/components/common/BookingEmbed.astro`](file:///c:/Users/aravi/OneDrive/Documents/falconranks.com(2)/src/components/common/BookingEmbed.astro).
2. Replace `bookingUrl` default value with your live Calendly or Cal.com URL.

---

## 🚀 Development & Build Commands

```bash
# Start background dev server
astro dev --background

# Run production build
npm run build

# Preview production build locally
npm run preview
```
