# Next steps

Running list of what's still needed before/around launch. Add to this as new
open items come up — it's not meant to be a static document.

## Waiting on client (info requested by email)

- [ ] Full legal name, street address, and city/postal code for
      **Impressum** and **Datenschutz** — fill in `legal` in `data/site.ts`
      (currently `[PLACEHOLDER]`; both pages read from it).
- [ ] Umsatzsteuer-ID (if any) and Handelsregister details (if registered):
      fill in `legal.vatId` / `legal.commercialRegister` in `data/site.ts`, or
      set them to `null` to hide the section.
- [ ] Confirm the responsible data-protection supervisory authority for
      **Datenschutzerklärung** (`app/(site)/datenschutz/page.tsx`) — likely
      the Hamburgische Beauftragte für Datenschutz und Informationsfreiheit,
      needs confirming. Drafted with that authority, assuming a Hamburg seat.
- [ ] Confirm display name "HIM - Schneider" is correct/final.
- [ ] All site copy in `data/site.ts` is AI-written placeholder text based on
      the client's LinkedIn profile, so none of it is a confirmed fact. It must
      come from or be approved by the client: tagline, about text, services, service area,
      strengths, FAQ, the "seit März 2024" dates and the hero metrics.
- [ ] Real phone number — `+49 40 12345678` in `data/site.ts` is a placeholder
      (shown in the contact section and Impressum, and in the JSON-LD).
- [ ] Legal form (Einzelunternehmen, GmbH, ...) — decides what the Impressum
      must state, and whether "Geschäftsführer" in `data/site.ts` is correct.
- [ ] Real project/business photos to replace the Unsplash stock imagery in
      `data/images.ts`, if the client has any (also used as the Open Graph
      share image via `app/layout.tsx` until a branded one exists).
      The gallery copy is now neutral and labels them as Symbolbilder; with
      real photos, it can go back to presenting them as references.
- [ ] Full postal address, once confirmed, should be added to the
      `LocalBusiness` JSON-LD in `app/layout.tsx` (currently omits `address`
      since it's not confirmed yet — search engines weight this).

## Launch checklist (technical)

- [x] Domain confirmed by client: he owns `him-schneider.de` and pays
      Google monthly for it (most likely Google Workspace, which also runs
      `t.schneider@him-schneider.de`).
- [ ] Find out where the DNS is managed: Google Workspace admin console, or
      Squarespace (Google Domains moved there in 2023). Get access or do it
      together on a call (the one planned for Sat 12 Dec did not happen; a new
      date still needs to be set).
- [ ] Add `him-schneider.de` + `www` in Vercel (Project → Domains) and set the
      records Vercel shows (usually A `@` → `76.76.21.21`, CNAME `www` →
      `cname.vercel-dns.com`). **Do not touch the MX records** — they carry
      the client's email.
- [ ] Verify `him-schneider.de` as a sending domain in
      [resend.com/domains](https://resend.com/domains) (add the DNS records
      Resend provides).
- [ ] Once verified, set `RESEND_FROM_EMAIL` (e.g.
      `HIM - Schneider Kontaktformular <kontakt@him-schneider.de>`) in
      Vercel production env vars.
- [ ] Add `RESEND_API_KEY` to Vercel (Production, and Preview if previews
      should send real emails).
- [ ] Remove/unset `CONTACT_TO_EMAIL` in both `.env.local` and Vercel
      before go-live, so real submissions go to
      `t.schneider@him-schneider.de` instead of the personal test inbox.
- [ ] **Turn off noindex**: set `allowIndexing = true` in `data/site.ts`
      (the site is `noindex` until then; robots.txt is deliberately open so
      crawlers can see it). Then check the page source no longer has
      `<meta name="robots" content="noindex">`.
- [ ] Fill in Impressum/Datenschutz placeholders once client data arrives
      (see above). The `launch-ready` CI job stays red until they're gone.
- [ ] Have a lawyer or legal text generator review the drafted
      Datenschutzerklärung (hosting, contact form, analytics), and check the
      data-processing agreements with Vercel and Resend. Confirm both are
      still listed at dataprivacyframework.gov.
- [x] Add a `Sitemap` directive to `app/robots.ts` and generate
      `app/sitemap.ts` (both read `siteUrl`, so they follow the domain).
- [ ] Remove the "Diese Seite ist ein Platzhalter" footnote from both legal
      pages once they're complete.
- [ ] Make `launch-ready` a required check in the "Protect main" ruleset.
- [ ] Check the Vercel plan: Hobby is non-commercial only; a client site needs Pro.
- [ ] After go-live, test the form on production end to end (delivery to the
      client inbox, reply-to, auto-reply not in spam).
- [ ] Confirm `siteUrl` in `data/site.ts` (`https://him-schneider.de`, used
      for `metadataBase`, Open Graph, and JSON-LD in `app/layout.tsx`) matches
      the real production domain once deployed.
- [ ] Enable Web Analytics for the project in the Vercel dashboard
      (Project → Analytics) — the `@vercel/analytics` package is wired up
      in `app/layout.tsx` but won't collect data until this is turned on.

## Client action items (outside the codebase)

- [ ] Set up a **Google Business Profile** listing (business.google.com) —
      free, and the main driver of local-search visibility (Google Maps,
      the local 3-pack for searches like "Industrieservice Hamburg"). No
      amount of on-page SEO substitutes for this. Needs the confirmed
      business name/address/phone above, so best done once those land.

## Nice-to-haves / not blocking

- [ ] Consider a CAPTCHA (e.g. Cloudflare Turnstile) on the contact form if
      spam becomes an issue — the current honeypot field is a lightweight
      first line of defense only.
