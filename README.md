# gorandom

One click. A completely random public post, or a completely random account, from X.

Live site: [gorandom.grok.me](https://gorandom.grok.me)

## Requirements

- Node.js 22 (or Node.js 20.19+)
- npm

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

The app listens on port 8080. Press the button, or the Space key when focus is not on a control, to jump to a random public post. Open `/go` to start a jump immediately.

Chaos modes (pure random, high engagement, media, deep cuts, recent) and the language filter are in the panel under the headline. Saved finds stay in this browser only.

## Sign-in

Sign-in uses Better Auth. The identity provider must allow these redirect URLs for each app origin:

- `{origin}/api/auth/oauth2/callback/grok-google`
- `{origin}/api/auth/oauth2/callback/grok-x`

Better Auth 1.7's own callback route is `/api/auth/callback/<provider>`. This app still sends the older `/oauth2/callback/` URL, and forwards that request to the new route, so existing provider registrations keep working. Each login is stored under the provider account id (`id` when the profile sends one, otherwise `sub`).

## Build

```bash
npm run build
```

This creates the production bundle. Database migrations run only when `DATABASE_URL` is set. Without it, migration is skipped and the app uses a local database at startup.

## Check

```bash
npm test
npm run typecheck
npm run lint
```

## License

MIT. Copyright (c) 2026 Pitchfork-and-Torch.

Questions and bug reports belong on this repository's issue tracker.
