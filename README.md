# AONE COURTS Landing (React + Tailwind)

Run locally:

```bash
npm install
npm run dev
```

This is a lightweight Vite + React scaffold using Tailwind CSS. Language switching and a simple login (localStorage) are implemented.

Google Sign-In setup:

1. Create a Google OAuth Client ID (type: Web application) in Google Cloud Console.
2. Add your local dev origin (e.g. http://localhost:5173) to allowed origins.
3. Add the client id to an env file named `.env` at project root:

```bash
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

4. Restart dev server. Use the "Sign in with Google" button in the navbar to authenticate.

If you don't configure a client id, the app will fall back to the simple local login modal.

Backend integration (optional):

If you want server-side authentication (recommended for production), implement endpoints under your API:
- `POST /auth/google` — accept Google credential (JWT) and verify it server-side, create a session or JWT for the client, and respond with user data.
- `POST /auth/login` — email/password login
- `POST /auth/logout` — invalidate session

Set `VITE_API_BASE` in `.env` to point to your API base URL. Example:

```
VITE_API_BASE=https://api.yoursite.com
```

The client contains a small stub at `src/api/auth.js` which you can replace to call your real API.

