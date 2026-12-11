import { createFileRoute } from "@tanstack/react-router";

/**
 * Better Auth HTTP entry. Every `/api/auth/*` request (session, sign-in, and
 * both the current and older OAuth callback paths) is handled here.
 */
async function handleAuth({ request }: { request: Request }) {
  const { auth } = await import("@/lib/auth/server");
  return auth.handler(request);
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: handleAuth,
      POST: handleAuth,
    },
  },
});
