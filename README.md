# Notes

A note-taking app built with Nuxt and Supabase. Sign in with Google and keep your notes, plain text or Markdown, organised with tags.

![Design of the Notes app: the notes list and a Markdown note on desktop and mobile, split view, and search](docs/design-preview.webp)

_The planned design, made in Figma. See the status below for what's built so far._

> **Work in progress.** Sign-in works. The notes list still shows sample data, and the editor isn't built yet.

## Status

**Working**

- Google sign-in, with protected pages that bring you back to where you were going
- Notes list layout for mobile and desktop, where swiping a note shows its actions (the buttons aren't connected yet)
- Database table for notes, with row level security so people can only access their own

**Planned**

- Load and save notes in the database
- Editor with autosave
- Offline editing and sync between devices
- Sharing notes and editing them together in real time

## Tech stack

- [Nuxt 4](https://nuxt.com), Vue 3 and TypeScript
- [Supabase](https://supabase.com) for the database and sign-in
- [Tailwind CSS 4](https://tailwindcss.com) with [shadcn-vue](https://www.shadcn-vue.com) components
- [Vitest](https://vitest.dev) and [Vue Testing Library](https://testing-library.com/docs/vue-testing-library/intro/)
- ESLint, Prettier and GitHub Actions

## Run it locally

You need:

- Node 24 (with [nvm](https://github.com/nvm-sh/nvm), run `nvm install` in the project folder)
- [Docker](https://www.docker.com/products/docker-desktop/), which runs Supabase on your machine
- A Google account, to create the sign-in keys

### 1. Install the packages

```bash
git clone https://github.com/bartek9105/notes-app-nuxt.git
cd notes-app-nuxt
npm install
cp .env.example .env
```

### 2. Create Google sign-in keys

In the [Google Cloud console](https://console.cloud.google.com/auth/clients), create an OAuth client of type **Web application** with:

| Setting                       | Value                                     |
| ----------------------------- | ----------------------------------------- |
| Authorized JavaScript origins | `http://localhost:3000`                   |
| Authorized redirect URIs      | `http://127.0.0.1:54321/auth/v1/callback` |

In a new Google Cloud project, Google asks you to set up the consent screen first. While the app is in testing mode, add your own account as a test user.

Put the client ID and secret in `.env`:

```bash
SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID=your-client-id
SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET=your-client-secret
```

### 3. Start Supabase

With Docker running:

```bash
npx supabase start
```

The first start downloads several Docker images, so it can take a few minutes. It also creates the database tables. When it's done, copy the project URL and the **publishable** key it prints into `.env`:

```bash
NUXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NUXT_PUBLIC_SUPABASE_KEY=your-publishable-key
```

Never use the secret key here. `NUXT_PUBLIC_` values are sent to the browser.

### 4. Start the app

```bash
npm run dev
```

Open <http://localhost:3000>. Use `localhost` rather than `127.0.0.1`, because sign-in only allows that address.

If you change the Google keys later, restart Supabase with `npx supabase stop` and `npx supabase start`.

## Scripts

| Command                | What it does                              |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the app for development             |
| `npm run build`        | Build for production                      |
| `npm run preview`      | Run the production build locally          |
| `npm test`             | Run the tests and rerun them on changes   |
| `npm run test:run`     | Run the tests once                        |
| `npm run lint`         | Find problems with ESLint                 |
| `npm run lint:fix`     | Fix the problems ESLint can fix by itself |
| `npm run format`       | Format all files with Prettier            |
| `npm run format:check` | Check formatting without changing files   |

GitHub Actions runs the format check, lint, type check, tests and build on every pull request.

## Working with the database

Supabase Studio, the local dashboard, runs at <http://localhost:54323>.

| Command                             | What it does                                     |
| ----------------------------------- | ------------------------------------------------ |
| `npx supabase status`               | Show local addresses and keys                    |
| `npx supabase stop`                 | Stop Supabase and keep the data                  |
| `npx supabase migration new <name>` | Create a migration file                          |
| `npx supabase migration up`         | Apply new migrations                             |
| `npx supabase db reset`             | Rebuild the database. **Deletes all local data** |

After changing the tables, update the TypeScript types:

```bash
npx supabase gen types typescript | npx prettier --parser typescript > app/types/database.types.ts
```

## Project structure

```text
app/
  components/   UI components (ui/ holds the shadcn-vue ones)
  composables/  Shared logic, such as sign-in
  middleware/   Redirects that run before a page opens
  pages/        One file per page
  types/        Database types, generated by Supabase
supabase/       Local Supabase settings and migrations
test/           Test setup (the tests sit next to the code they check)
```
