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
3. Open `js/supabase-config.js` and replace:
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_PUBLIC_KEY`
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
- Set Site URL to your published GitHub Pages URL:
  `https://ahmedgamal122333hfgnc-jpg.github.io/Free-Courses-4-U/`
- Add the same URL to Redirect URLs.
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
