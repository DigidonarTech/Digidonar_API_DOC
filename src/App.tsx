import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ThemeProvider } from "@/lib/theme";
import IndexPage from "@/pages/Index";
import AuthenticationPage from "@/pages/Authentication";
import ErrorsPage from "@/pages/Errors";
import ApiPage from "@/pages/Api";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold gradient-text">404</h1>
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
  );
}

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // Defer to next paint so the target node is mounted.
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/authentication" element={<AuthenticationPage />} />
        <Route path="/errors" element={<ErrorsPage />} />
        <Route path="/api/:slug" element={<ApiPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
}
