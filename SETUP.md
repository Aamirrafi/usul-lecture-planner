# Putting Usul Lecture Planner online

The site is plain HTML, CSS and JavaScript, hosted free on **GitHub Pages**.

**There is no sign-in by default** (`requireSignIn: false` in `config.js`): anyone with the link can use the site, and each student's planner is saved in their own browser. You only need **section 2** below. Skip sections 1, 3 and 4.

- Planners don't follow students between devices. They can move one with **Settings → Download a backup**, then **Bring in a backup** on the other device.
- Clearing browsing data deletes the planner. Safari can also clear it if the site isn't used for a while, so suggest Chrome, Edge or Firefox, or regular backups.
- Students still use their own Usul sign-in on SharePoint, because that's where the lectures are.

To use accounts instead, set `requireSignIn: true` and follow every section.

## 1. Supabase (only if you turn accounts on)

1. Sign up at [supabase.com](https://supabase.com) and create a **New project**. Pick a region near your students and save the database password somewhere safe (you won't need it here).
2. Open **SQL Editor → New query**, paste everything from [`supabase/schema.sql`](supabase/schema.sql), and click **Run**. It creates the `planner` table and the rules that let each student read and change only their own planner.
3. Open **Project Settings → API**. Copy the **Project URL** and the **anon public** key into [`config.js`](config.js).
   The anon key is designed to be public. Never put the **service_role** key in the site.
4. Open **Authentication → URL Configuration**:
   - **Site URL:** your GitHub Pages address, e.g. `https://YOUR-NAME.github.io/usul-lecture-planner/`
   - **Redirect URLs:** add the same address.
5. **Emails:** Supabase's built-in email sender only sends a few sign-in emails an hour, which is fine for testing but not for a whole school.
   Before inviting everyone, connect a free email service under **Authentication → Emails → SMTP Settings** (for example Resend or Brevo).

## 2. GitHub Pages (the website)

1. Create a GitHub repository, e.g. `usul-lecture-planner` (public; Pages is free for public repositories).
2. Upload everything in this `web` folder to the repository's main branch (drag the files into **Add file → Upload files**, or push with git).
3. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and **Save**.
4. After a minute the site is at `https://YOUR-NAME.github.io/usul-lecture-planner/`.

To update the site later, upload the changed files again. Updates never touch students' planners. Keep the same site address, though: planners saved in the browser belong to that address.

## 3. Sign in with Google (only if you turn accounts on)

Students click **Sign in with Google** and are in, so Supabase's email limit doesn't matter for them. It asks Google only for their name and email.

1. Open [console.cloud.google.com](https://console.cloud.google.com) with any Google account and create a project, e.g. "Usul Lecture Planner".
2. **APIs & Services → OAuth consent screen** (shown as **Google Auth Platform**):
   - App name: *Usul Lecture Planner*; support email: your address.
   - Audience: **External**.
   - Under **Branding → Authorized domains**, add `supabase.co` and `github.io`.
   - Under **Audience**, click **Publish app** so it's **In production**. While it's in "Testing", only test users you add by hand can sign in. With only the basic name/email scopes, Google doesn't need to review the app.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**.
   - Authorized JavaScript origins: `https://YOUR-NAME.github.io`
   - Authorized redirect URIs: `https://YOUR-PROJECT.supabase.co/auth/v1/callback` (Supabase shows this exact address on its Google provider page).
   - Click **Create** and copy the **Client ID** and **Client secret**.
4. In Supabase, open **Authentication → Sign In / Providers → Google**, turn it on, paste the Client ID and secret, and **Save**.
5. Make sure your site's address is in **Authentication → URL Configuration → Redirect URLs** (step 1.4 above).
6. `googleSignIn: true` is already set in `config.js`. Set it to `false` to hide the button.

A student who signs in with Google and later uses an email link with the same address gets the same planner.

## 4. Sign in with Microsoft (only if you turn accounts on)

Email sign-in works for everyone. To add a **Sign in with Microsoft** button:

1. In the [Azure portal](https://portal.azure.com) (a free account works), open **Microsoft Entra ID → App registrations → New registration**.
   - Supported account types: **Accounts in any organizational directory and personal Microsoft accounts**.
   - Redirect URI (Web): `https://YOUR-PROJECT.supabase.co/auth/v1/callback`
2. Under **Certificates & secrets**, create a client secret and copy its **Value**.
3. In Supabase, open **Authentication → Providers → Azure**, turn it on, and paste the **Application (client) ID** and the secret. Leave the tenant URL as `https://login.microsoftonline.com/common`.
4. In `config.js`, set `microsoftSignIn: true` and upload it again.

This asks Microsoft only for the student's name and email, which schools normally allow without admin approval. If Usul blocks it, students use the email link instead.

## How students use it

1. Open the site (and sign in, if accounts are on).
2. **+ Add from Teams**: paste the course's Teams link, drag the bookmark to the bookmarks bar the first time, then click it on the SharePoint page that opens.
3. **▶ Watch**: the first time in each study session, click **Open SharePoint** and click the bookmark there. Lectures then play inside the planner and the minutes fill in by themselves. Lectures Usul has blocked from downloading open in SharePoint instead.
4. **Download transcript** (open a week, bottom right): saves one Word file for that week, with a heading for each part. It uses the transcripts Teams made for the lectures, so a lecture without one gets a note under its heading. It needs the bookmark from 30 December 2026 or later; students with an older one drag the new bookmark once.

Students with a planner from the Mac version can bring it across in **Settings → Bring in a backup or Mac planner file** (the Mac version's `data/data.json`).
After that, click **⟳ Sync** on each course once, so lectures with long names play reliably.

## Testing on your Mac before publishing

```bash
cd web
python3 -m http.server 8790
```
Open http://127.0.0.1:8790/. With `requireSignIn: false` it opens straight into the planner.
To test real sign-in locally, add `http://127.0.0.1:8790/` to Supabase's Redirect URLs.
