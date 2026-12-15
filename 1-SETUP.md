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
│   └── account-system.js      # Login, Google OAuth, profile, dashboard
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
  `https://ahmedgamal122333hfgnc-jpg.github.io/Free.Courses.4.U/`
- Add the same URL to Redirect URLs.
  (The site sends confirmation and OAuth redirects back to whatever page it was opened from, so the Site URL and Redirect URLs above are what Supabase needs to accept.)
- In Authentication → Providers → Email, choose whether email confirmation is required.
  If confirmation is enabled, a new user must click the confirmation email before signing in.

## 4. Configure Google sign-in

1. In Supabase → Authentication → Providers → Google, enable Google.
2. Create OAuth credentials in Google Cloud Console.
3. Add the Google Client ID and Client Secret in Supabase (not in this repository).
4. Add the Supabase callback URL shown on that provider page to the authorized redirect URIs in Google Cloud.
5. Save and test Google sign-in.

Do not put the Google Client Secret in JavaScript or GitHub.

## 5. Run locally

Because the site uses browser modules/CDN services, serve the folder with a local web server rather than opening `index.html` as a `file://` URL.

Examples:
- VS Code: install/use Live Server, then right-click `index.html` → Open with Live Server.
- Python: from this folder run `python -m http.server 5500`, then open `http://localhost:5500`.

Add `http://localhost:5500` to Supabase Redirect URLs for local OAuth testing.

## 6. Publish with GitHub Pages

Upload the contents of this folder to the root of the repository (not the enclosing folder). Keep the published entry point named `index.html`.

Recommended safe workflow:
1. Download/keep a copy of the current repository first.
2. Test this folder locally with Supabase configured.
3. Upload the files to a new Git branch and check the GitHub Pages preview if available.
4. Merge to `main` only after testing.

## Current behavior

- Public visitors can continue browsing the existing course catalog.
- Signed-in users can start courses, save favorites, mark courses completed, edit display name/avatar URL, and select interests.
- Dashboard recommendations combine manually selected interests with recorded activity.
- The course provider's external website is not integrated with this site, so completion is self-reported with the “Mark completed” button.
- Profile picture is currently stored as an image URL. An upload bucket can be added later if you want direct photo uploads.

## Important implementation note

This first account-system package is a working foundation, not a fully audited production deployment. Before public launch, test email confirmation, Google OAuth, RLS, and account deletion in a separate test account. Never share your Supabase service-role key.

## Current status (checked 15 Dec 2026)

Verified against the live project at `qmkjkgnhlnajxllhyzcs.supabase.co`:

- Project reachable, auth service healthy (GoTrue v2.199.0).
- All five tables exist and Row Level Security is on, with no anonymous access. The schema has been run.
- Email sign-up is enabled and email confirmation is required, so a new account must click the link in the confirmation email before it can sign in.
- Google sign-in is **not** enabled on the project yet. The "Continue with Google" button on the site will fail until the Google provider is switched on.

Still to do in the Supabase dashboard:
1. Authentication → URL Configuration: set Site URL and Redirect URLs to `https://ahmedgamal122333hfgnc-jpg.github.io/Free.Courses.4.U/`.
2. Authentication → Providers → Google: enable it and add the Google client ID and secret (kept in Supabase, never in this repository).
3. Optional: Authentication → Providers → Email, turn off "Confirm email" if you would rather new accounts sign in immediately.
