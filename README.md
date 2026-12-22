# Waste management company website

Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
cp .env.example .env.local   # fill in company details
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where to edit

| What | Where |
| --- | --- |
| Company name, contacts, domain | `.env.local` (rebuild after changing) |
| Services, industries, FAQs, vision, mission | `src/lib/content.ts` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Pictures (illustrations are placeholders) | `public/images/` |
| Home hero background | `public/images/hero-bg.jpg`, a [stock photo from Unsplash](https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9) of the Nine Arch Bridge, used under the [Unsplash License](https://unsplash.com/license) |
| Logo (placeholder) | `src/components/Logo.tsx`, `src/app/icon.svg` |

## Before launch

- Replace the placeholder logo and illustrations with approved company photos, and update their alt text.
- Add verified licences to `src/app/compliance-safety/page.tsx`.
- Get the Privacy Policy, Terms and all service claims approved.
- Set the SMTP variables and `ENQUIRY_TO`, then send a test enquiry. Enquiries are emailed, not stored.
- Set `NEXT_PUBLIC_SITE_URL`, then `NEXT_PUBLIC_SITE_INDEXABLE=true` and rebuild. Until then search engines are blocked.
- Submit `/sitemap.xml` in Google Search Console and create a Google Business Profile.

## Not built yet

A content management system (planned: Payload CMS, pending company agreement) with stored enquiries.
