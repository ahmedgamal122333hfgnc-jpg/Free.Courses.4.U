# FREE COURSES 4 U — Version 2.0

This package keeps the existing vanilla HTML/CSS/JavaScript course directory and adds an optional account system.

## Folder structure

```text
FREE-COURSES-4-U-v2/
├── index.html
├── robots.txt
├── css/
│   └── styles.css
├── js/
│   ├── app.js                 # Existing course catalog logic
│   ├── supabase-config.js     # Your public Supabase URL + anon key
│   └── account-system.js      # Login, profile, dashboard
├── database/
│   └── schema.sql             # Tables, trigger, and Row Level Security
└── SETUP.md
```

## 1. Create Supabase project

1. Open https://supabase.com/ and create a project.
2. In Project Settings → API, copy:
   - Project URL
   - anon / publishable public key
3. `js/supabase-config.js` in this repository is already filled in with the project URL and the publishable key. If you ever move to a different Supabase project, replace those two values there.
4. Never put the `service_role` key in frontend files. The anon/public key is designed for browser use when RLS is correctly enabled.

## 2. Create the database

1. In Supabase, open SQL Editor → New query.
2. Paste the full contents of `database/schema.sql`.
3. Run it.
4. Check Table Editor and confirm these tables exist:
   `profiles`, `user_interests`, `enrollments`, `favorites`, `activity_logs`.

The SQL enables Row Level Security and policies so authenticated users can only access rows whose `user_id` (or profile `id`) matches their own auth UID.

## 3. Configure email authentication

In Supabase → Authentication → URL Configuration:
- Set Site URL to the published GitHub Pages URL:
  `https://ahmedgamal122333hfgnc-jpg.github.io/ardisce/`
- Add the same URL to Redirect URLs.
  (The site sends confirmation links back to whatever page it was opened from, so the Site URL and Redirect URLs above are what Supabase needs to accept.)
- In Authentication → Providers → Email, choose whether email confirmation is required.
  If confirmation is enabled, a new user confirms the account from the confirmation email before signing in.
  The site accepts both the link and a numeric code, so either template works.

## 4. Run locally

Because the site uses browser modules/CDN services, serve the folder with a local web server rather than opening `index.html` as a `file://` URL.

Examples:
- VS Code: install/use Live Server, then right-click `index.html` → Open with Live Server.
- Python: from this folder run `python -m http.server 5500`, then open `http://localhost:5500`.

Add `http://localhost:5500` to Supabase Redirect URLs for local OAuth testing.

## 5. Publish with GitHub Pages

Upload the contents of this folder to the root of the repository (not the enclosing folder). Keep the published entry point named `index.html`.

Recommended safe workflow:
1. Download/keep a copy of the current repository first.
2. Test this folder locally with Supabase configured.
3. Upload the files to a new Git branch and check the GitHub Pages preview if available.
4. Merge to `main` only after testing.

## Current behavior

- Public visitors can continue browsing the existing course catalog.
- Signed-in users can start courses, save favorites, mark courses completed, edit their display name and upload a profile photo, and select interests.
- Dashboard recommendations combine manually selected interests with recorded activity.
- The course provider's external website is not integrated with this site, so completion is self-reported with the “Mark completed” button.
- Profile picture is chosen from the user's device (the Upload button, the avatar itself, or drag and drop).
  The browser centre-crops it to a square, scales it to 512 px and compresses it, then uploads it to the
  public `avatars` storage bucket inside the user's own folder (`<user id>/avatar-<timestamp>.webp`).
  Only that file's public address is saved in `profiles.avatar_url`, which the site already renders.
  Accepted files are images up to 8 MB; the uploaded copy is kept under 600 KB.

  Storage setup, once per project: create a bucket named `avatars`, mark it public, set a 2 MB file
  size limit and the MIME type `image/*`. Then add a policy to that bucket from the template
  "Give users access to only their own top level folder named as uid" and apply it to the
  `authenticated` role for SELECT, INSERT, UPDATE and DELETE. Without those policies the upload
  is refused by row level security and the site tells the user the photo could not be uploaded.

## Important implementation note

This first account-system package is a working foundation, not a fully audited production deployment. Before public launch, test email confirmation, RLS, and account deletion in a separate test account. Never share your Supabase service-role key.

## Current status (checked 15 Dec 2026)

Verified against the live project at `qmkjkgnhlnajxllhyzcs.supabase.co`:

- Project reachable, auth service healthy. All five tables exist and Row Level Security is on, with no anonymous access.
- Sign-up is enabled, email confirmation is required, and sign-in is email and password only.
- Site URL and Redirect URLs are both `https://ahmedgamal122333hfgnc-jpg.github.io/ardisce/`.
- Email OTP length on the project is 8 digits (Authentication → Providers → Email), so the site accepts any 6-10 digit code.
- Password reset: the site now shows a "Set a new password" step when the reset link lands back on it. Before this, the link only signed the visitor in with no way to choose a password.
- Sign-up code entry is built and ready (`js/account-system.js`, "Confirm your email" step). It stays secondary until the confirmation email actually contains a code.

## Confirmation code vs. confirmation link

Supabase sends whatever the "Confirm sign up" email template contains. On this project the template still sends a link, and it cannot be changed yet:

- Free plan projects cannot edit email templates while they use Supabase's built-in email service. The dashboard shows "Set up custom SMTP to edit templates" and the template body is read-only. Setting up custom SMTP, turning on the Send Email hook, or moving to a paid plan unlocks it.
- The built-in email service only delivers to addresses on the project's team and is capped at 2 emails per hour, so confirmation and password-reset mail to ordinary visitors does not arrive at all today.

To switch new sign-ups to a code, in this order:

1. Set up custom SMTP (Authentication → Emails → SMTP Settings). Any provider works; the Free plan allows it.
2. Edit Authentication → Emails → Templates → "Confirm sign up" so the body includes the code, for example:
   `<h2>Confirm your email</h2><p>Your code is {{ .Token }}</p><p>Enter it on the site to finish signing up.</p>`
3. Set `window.FCU_SIGNUP_CODE_PRIMARY = true` in `js/supabase-config.js` so the site asks for the code as the main step.

Until all three are done, new accounts keep confirming with the link, and the site tells them so.

## Project owner badge

The dashboard shows an "OWNER" pill (with a gold crown) next to the display name in Account details, and under the greeting on the dashboard, for accounts listed in `public.site_owners`. Customers never see it.

- The table is `public.site_owners (user_id uuid primary key references auth.users, title text default 'Owner', added_at timestamptz)`. `title` is the word shown on the pill, so it can read "Owner", "Founder", or anything else.
- It has Row Level Security on with a read-only policy for everyone, and `insert`, `update` and `delete` are revoked from `anon` and `authenticated`. Only the Supabase dashboard or SQL editor can add or remove an owner, so a signed-in visitor cannot make themselves an owner.
- To add or remove the badge, in SQL Editor:
  `insert into public.site_owners (user_id, title) select id, 'Owner' from auth.users where email = '<email>';`
  `delete from public.site_owners where user_id = (select id from auth.users where email = '<email>');`
- The client reads the row in `loadProfile` (`loadOwnerRecord` in `js/account-system.js`). If the table is missing or the read fails, the badge is simply hidden; the dashboard keeps working.

## Security hardening (16 Dec 2026)

Live penetration test on the site and the Supabase project: no path lets a visitor or a signed-in user read another account's rows. Anonymous requests to the five tables are refused before RLS is even consulted, and a signed-in account sees only its own profile, favorites, enrollments, interests and activity. Two hardening items were applied to the repository:

**1. `index.html` now sends a Content-Security-Policy** (a `<meta http-equiv="Content-Security-Policy">` line right after `<meta charset>`). It allows only:
- scripts from the site itself, `https://cdn.jsdelivr.net` and `https://challenges.cloudflare.com` (the Cloudflare Turnstile human check)
- styles from the site, `https://fonts.googleapis.com`, plus inline style attributes (the dashboard builds some)
- fonts from `https://fonts.gstatic.com`
- images from the site, `data:`, `blob:` (photo preview) and the Supabase project host
- connections to the site, `https://qmkjkgnhlnajxllhyzcs.supabase.co` (plus its `wss://` form) and `https://challenges.cloudflare.com`
- frames from YouTube and from `https://challenges.cloudflare.com` (Turnstile draws its widget in one)

If a future feature adds another outside service (a new CDN, an analytics script, an image host), add that host to the matching directive, or the browser blocks it.

**Turnstile and the CSP (21 Dec 2026).** The human check was added on 19 Dec but the CSP was not updated, so every browser blocked `challenges.cloudflare.com` (`script-src-elem`), the widget never rendered, no token was issued, and every sign-up answered "The human check has not finished yet" while Supabase captcha protection was on. `script-src`, `connect-src` and `frame-src` now list `https://challenges.cloudflare.com`. If the human check ever stops appearing again, check this first.

**2. The Supabase library is pinned and verified.** `js/supabase-config.js` still holds the public key, but `index.html` now loads `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js` with `integrity="sha384-..."` and `crossorigin="anonymous"` instead of the floating `@2`. To upgrade the library later, both values must change together:

```bash
curl -sS https://cdn.jsdelivr.net/npm/@supabase/supabase-js@<version>/dist/umd/supabase.js -o supabase.js
openssl dgst -sha384 -binary supabase.js | openssl base64 -A
```

Put the new version in the `src` and the printed hash in `integrity`. A hash that does not match the file makes the browser refuse to run the script, and sign-in stops working with no visible reason, so change them in one commit.

**Database privileges.** Two SECURITY DEFINER functions were reachable through the public API. Both are now closed to everyone except the owner (the trigger still fires normally, because triggers run as the function owner):

```sql
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
```

Note that `revoke ... from anon, authenticated` alone is not enough: Postgres grants EXECUTE to `PUBLIC` by default, so the revoke must name `public`.

**Leaked-password protection stays off.** Supabase's HaveIBeenPwned check is a Pro-plan feature; the dashboard answers "available on Pro Plans and up". On the Free plan the equivalent is a longer minimum password length in Authentication settings, or a length check in the sign-up form.
