import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "gorandom.grok.me  -  chaos router for X",
      },
      {
        name: "description",
        content:
          "One click. A completely random post from a completely random stranger on X. Pure serendipity, cinematic chaos.",
      },
      { name: "theme-color", content: "#030308" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { property: "og:title", content: "gorandom.grok.me" },
      {
        property: "og:description",
        content: "Chaos router for X  -  lock onto a stranger, teleport to their post.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gorandom.grok.me/" },
      { property: "og:site_name", content: "gorandom" },
      { property: "og:image", content: "https://gorandom.grok.me/icon-512.png" },
      { property: "og:image:alt", content: "GoRandom mark, cyan rings on a black square" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "gorandom.grok.me" },
      {
        name: "twitter:description",
        content: "A completely random tweet from a completely random person.",
      },
      { name: "twitter:image", content: "https://gorandom.grok.me/icon-512.png" },
      { name: "twitter:image:alt", content: "GoRandom mark, cyan rings on a black square" },
    ],
    links: [
      { rel: "canonical", href: "https://gorandom.grok.me/" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/icon-192.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
