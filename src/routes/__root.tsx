import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { reportVibeError } from "../lib/vibe-error-reporting";

function NotFoundComponent() {
  return (
    <div>
      <header
        style={{
          background: "#0a2a52",
          color: "#fff",
          padding: "16px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a href="/" style={{ color: "#fff", fontWeight: 700, textDecoration: "none" }}>
          DRA Tax & Financial Solutions
        </a>
        <nav style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          <a href="/" style={{ color: "#fff" }}>
            Home
          </a>
          <a href="/credit-repair" style={{ color: "#fff" }}>
            Credit Repair
          </a>
          <a href="/tax-preparation" style={{ color: "#fff" }}>
            Tax Preparation
          </a>
          <a href="/tax-mentorship" style={{ color: "#fff" }}>
            Tax Mentorship
          </a>
          <a href="/about" style={{ color: "#fff" }}>
            About
          </a>
          <a href="/contact" style={{ color: "#fff" }}>
            Contact
          </a>
        </nav>
      </header>
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <h1 className="text-7xl font-bold text-foreground">404</h1>
          <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Go home
            </Link>
          </div>
        </div>
      </div>
      <footer
        style={{ background: "#0a2a52", color: "#fff", padding: "24px", textAlign: "center" }}
      >
        <nav
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            justifyContent: "center",
            marginBottom: "12px",
          }}
        >
          <a href="/#services" style={{ color: "#fff" }}>
            Services
          </a>
          <a href="/resources" style={{ color: "#fff" }}>
            Resources
          </a>
          <a href="/testimonials" style={{ color: "#fff" }}>
            Testimonials
          </a>
          <a href="/faq" style={{ color: "#fff" }}>
            FAQ
          </a>
          <a href="/contact" style={{ color: "#fff" }}>
            Contact
          </a>
          <a href="/book-a-consultation" style={{ color: "#fff" }}>
            Book a Consultation
          </a>
        </nav>
        <p>Down Right Ausome Wealth</p>
      </footer>
    </div>
  );
}
function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportVibeError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DRA Tax & Financial Solutions" },
      { name: "author", content: "DRA Tax & Financial Solutions" },
      { property: "og:site_name", content: "DRA Tax & Financial Solutions" },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://downrightausomewealth.com/assets/deneshia-hero-scene.webp",
      },
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:width", content: "1500" },
      { property: "og:image:height", content: "500" },
      {
        property: "og:image:alt",
        content:
          "Deneshia Renee | DRA Tax & Financial Solutions | Tax Prep, Credit Restoration and Financial Education",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://downrightausomewealth.com/assets/deneshia-hero-scene.webp",
      },
      {
        name: "twitter:image:alt",
        content:
          "Deneshia Renee | DRA Tax & Financial Solutions | Tax Prep, Credit Restoration and Financial Education",
      },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=dra-logo" },
      { rel: "apple-touch-icon", href: "/favicon.svg?v=dra-logo" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Montserrat:wght@400;600;700&family=Noto+Serif+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
