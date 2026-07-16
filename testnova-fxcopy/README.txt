TESTNOVA FXCOPY — STATIC WEBSITE
=================================

This is a front-end-only website: pure HTML5, CSS3 and vanilla JavaScript
(ES6), built with Bootstrap 5, AOS (Animate On Scroll), Font Awesome and
Google Fonts loaded via CDN. There is NO backend, CMS, database or admin
dashboard — it is ready to upload directly to any standard cPanel hosting
account (or any static host).


FOLDER STRUCTURE
-----------------
/testnova-fxcopy
  index.html                     Homepage
  about.html
  plans.html                     Copy-trading plans + VIP bundle
  verified-traders.html
  signal-provider-program.html
  testimonials.html
  blog.html                      Blog index
  blog/                          10 individual blog articles
  faq.html                       Includes FAQPage JSON-LD schema
  contact.html                   Functional contact form (see below)
  thank-you.html                 Non-JS form fallback landing page
  assets/
    css/style.css                Core design system
    css/responsive.css           Breakpoint overrides
    css/animations.css           Keyframes / micro-animations
    js/script.js                 Nav, carousel counters, form handling
    icons/logo.svg                Brand monogram (TF)
    icons/favicon.svg / .png
    icons/apple-touch-icon.png
    images/og-cover.jpg           Social share image
    fonts/, videos/               Reserved for future local assets
  marketing/
    testnova-fxcopy-ad-1080x1080.png   Facebook ad creative
  robots.txt
  sitemap.xml


DEPLOYING TO cPANEL
--------------------
1. Log in to cPanel and open File Manager (or connect via FTP/SFTP).
2. Navigate to public_html (or the subdirectory for your domain/subdomain).
3. Upload the entire contents of this "testnova-fxcopy" folder — NOT the
   folder itself — so that index.html sits directly in public_html.
4. Ensure file permissions are 644 for files and 755 for folders (cPanel
   usually sets this automatically after upload/extraction).
5. Visit your domain to confirm the site loads. No database setup, PHP
   configuration, or environment variables are required.
6. Update the canonical/OG URLs in each page's <head> if your live domain
   differs from https://www.testnovafxcopy.com.


CONTACT FORM (NO BACKEND)
--------------------------
contact.html submits to FormSubmit.co (https://formsubmit.co) via
JavaScript fetch() for an inline success/error message, with a
thank-you.html fallback for users with JavaScript disabled (FormSubmit
redirects there via the hidden "_next" field).

IMPORTANT — before going live:
- The form currently posts to https://formsubmit.co/uwahobed@gmail.com.
  Replace this with your own destination email in contact.html.
- The FIRST submission to a new FormSubmit destination email requires
  a one-time confirmation click sent to that inbox — do this before
  announcing the form as live.
- A hidden honeypot field (_honey) is included to reduce spam; do not
  remove it.
- _captcha is set to "false" for a smoother UX. Set it to "true" if you
  want FormSubmit's built-in CAPTCHA step instead.


BRAND ASSETS
-------------
- Logo: assets/icons/logo.svg — a "TF" monogram (navy T, gradient-blue F
  built from ascending candlestick bars) with a green verified-checkmark
  badge and gradient swoosh underline. Sits inside a white rounded tile
  (.logo-tile) so it reads on both light and dark backgrounds.
- Favicon: assets/icons/favicon.svg (+ generated .png fallbacks).
- Marketing creative: marketing/testnova-fxcopy-ad-1080x1080.png, a
  1080x1080 Facebook ad built from the same design system, ready to use
  as-is or re-export from the source HTML if you need to edit copy.


RISK & COMPLIANCE NOTE
------------------------
This site is written for a forex copy-trading / signal-provider platform.
Every page carries risk-disclosure language (top ticker, footer, and a
dedicated FAQ section) stating that trading involves risk of loss, that
past performance does not guarantee future results, and that the site
does not guarantee profits or availability in any jurisdiction. Please
have this language reviewed by a qualified compliance/legal professional
for your specific target markets before publishing, as requirements vary
by country and regulator.


CUSTOMIZING CONTENT
---------------------
- Contact details (address, phone, WhatsApp, email) appear in the footer
  of every page and on contact.html — update all instances if they change.
- Plan pricing lives in plans.html and is mirrored in index.html's
  "Popular Plans" preview and the contact.html plan dropdown — keep them
  in sync if you change prices.
- Blog posts are static HTML files in /blog; duplicate one of the
  existing files as a template to add new posts, then link it from
  blog.html.
