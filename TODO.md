# Next steps

Running list of what's still needed before/around launch. Add to this as new
open items come up — it's not meant to be a static document.

## Go-live in short

Everything below can be done before the client data arrives, except where noted.

**Before the meeting (us)**

Hosting moves from Vercel to Netlify Free (decided: no monthly cost for the
client; Vercel Hobby is non-commercial only). Do this first, because the DNS
records depend on the host.

- [ ] Netlify: create a separate account/team for this client (the 300 monthly
      credits are per team, and running out pauses every site in it) and
      connect the GitHub repo.
- [ ] Netlify env: set `RESEND_API_KEY`. Make sure `CONTACT_TO_EMAIL` is unset.
- [ ] Netlify: add `him-schneider.de` and `www` under Domain management and
      note the records it shows.
- [ ] Resend: add `him-schneider.de` at
      [resend.com/domains](https://resend.com/domains) and note the DNS records,
      so all records can be entered in one go.
- [ ] Check the Netlify deploy: pages, images, contact form, and the security
      headers including `Strict-Transport-Security`.
- [ ] Merge the migration PR, then delete the Vercel project.
- [ ] Tell the client hosting is free, but that the site pauses until the next
      month if the credits run out (upgrading restores it).

**In the meeting (client)**

- [ ] DNS access. The nameservers are `ns-cloud-b*.googledomains.com`, so look
      first at Squarespace Domains (took over Google Domains), signing in with
      the client's Google account, otherwise the Google Workspace admin console.
- [ ] Enter the Netlify and Resend records. **Do not touch the existing MX and
      SPF records on the root domain**, they carry the client's email.
- [ ] Collect the data listed under "Waiting on client".
- [ ] Discuss the points under "Commercial improvements".

**Go-live (one PR, only `data/site.ts`)**

- [ ] Fill in `site.phone` and `legal`.
- [ ] Set `allowIndexing = true`.
- [ ] Check that the `launch-ready` job is green, then merge.
- [ ] Set `RESEND_FROM_EMAIL` in Netlify (once Resend shows the domain as
      verified), e.g.
      `HIM - Schneider Kontaktformular <kontakt@him-schneider.de>`, and redeploy.

**After go-live**

- [ ] Check the page source has no `noindex` meta tag.
- [ ] Test the form end to end (arrives in the client inbox, reply-to works,
      auto-reply not in spam).
- [ ] Check favicon and link preview.
- [ ] Make `launch-ready` a required check in the "Protect main" ruleset.

## Waiting on client

Impressum and Datenschutz read from `legal` in `data/site.ts`.

- [ ] Full legal name, street, postal code and city.
- [ ] Real phone number (`+49 40 12345678` is a placeholder; shown in the contact
      section, Impressum, Datenschutz and JSON-LD).
- [ ] Legal form (Einzelunternehmen, GmbH, ...): decides what the Impressum must
      state, and whether "Geschäftsführer" in the copy is correct.
- [ ] Umsatzsteuer-ID and Handelsregister, or "none" (set to `null` to hide).
- [ ] Confirm the contact email `t.schneider@him-schneider.de` receives mail.
- [ ] Confirm the business seat is in Hamburg (the Datenschutz text names the
      Hamburg supervisory authority).
- [ ] Display name: the logo says "HIM Schneider", titles and copy say
      "HIM - Schneider".
- [ ] Approve or replace the site copy in `data/site.ts`. It is AI-written from
      the LinkedIn profile: tagline, about text, services, service area,
      strengths, FAQ, "seit März 2024" and hero metrics.
- [ ] Own photos for gallery and banner, if any (now Unsplash, labelled as
      Symbolbilder).
- [ ] May the postal address also go into the `LocalBusiness` JSON-LD in
      `app/layout.tsx`? Helps local search.

## Commercial improvements (needs client input)

- [ ] Photo of the owner with name and a short line on experience.
- [ ] Photos of real work to replace the stock images.
- [ ] Proof for buyers, only what is true and may be published:
      Betriebshaftpflicht, certificates (e.g. SCC), qualifications, references.
- [ ] One-tap call button on mobile.
- [ ] WhatsApp button, if wanted (then also cover it in the
      Datenschutzerklärung).
- [ ] Response-time promise (e.g. within 24 hours), if the client can keep it.
- [ ] Use "Angebot anfragen" for both "Jetzt Kontakt aufnehmen" and the CTA
      section button.

## Other open items (not blocking go-live)

- [ ] Have a lawyer or legal text generator review the Datenschutzerklärung and
      check the data-processing agreements with Netlify and Resend (both still
      listed at dataprivacyframework.gov).
- [ ] Bump `packageManager` to pnpm 12.10.0 or later: `pnpm audit` reports a
      critical advisory for the pinned 12.8.1.
- [ ] No DMARC record on the domain yet; consider adding one with the other DNS
      records.

## Done

- [x] Domain confirmed: the client owns `him-schneider.de`; mail runs on Google
      (MX records point to Google). The domain has no website records yet.
- [x] `Sitemap` directive in `app/robots.ts` and `app/sitemap.ts`.
- [x] Logo, favicons, social preview image and hero skyline.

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
