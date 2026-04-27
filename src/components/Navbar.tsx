import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, Github } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { apis } from "@/data/apis";
import { MethodBadge } from "./MethodBadge";
import { cn } from "@/lib/utils";

type SearchResult = {
  label: string;
  sub: string;
  to: string;
  hash?: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
};

const allSearchable: SearchResult[] = [
  { label: "Overview", sub: "Introduction", to: "/" },
  { label: "Authentication", sub: "Guides", to: "/authentication" },
  { label: "Error Codes", sub: "Reference", to: "/errors" },
  ...apis.flatMap((api) => [
    { label: api.title, sub: "API", to: `/api/${api.slug}` },
    ...api.endpoints.map((e) => ({
      label: e.summary,
      sub: api.title,
      to: `/api/${api.slug}`,
      hash: e.id,
      method: e.method,
    })),
  ]),
];

export function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return allSearchable
      .filter((r) => r.label.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (r: SearchResult) => {
    setOpen(false);
    setQuery("");
    navigate(r.hash ? `${r.to}#${r.hash}` : r.to);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border glass">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground hover:bg-accent lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>

        <Link to="/" className="flex items-center gap-2.5">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-glow text-primary-foreground shadow-glow">
            <span className="font-mono text-sm font-bold">{"{ }"}</span>
          </div>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold tracking-tight">Digidonar</span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              API Docs
            </span>
          </div>
        </Link>

        <div className="relative ml-auto w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIdx(0);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onKeyDown={(e) => {
              if (!results.length) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((i) => Math.min(i + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(results[activeIdx]);
              }
            }}
            placeholder="Search docs…"
            className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-12 text-sm text-foreground outline-none ring-ring/30 transition focus:border-primary/50 focus:ring-2"
          />
          <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:flex">
            ⌘K
          </kbd>

          {open && results.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-elevated">
              <ul className="max-h-80 overflow-y-auto py-1">
                {results.map((r, i) => (
                  <li key={`${r.to}-${r.hash ?? ""}-${i}`}>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => go(r)}
                      onMouseEnter={() => setActiveIdx(i)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition",
                        i === activeIdx
                          ? "bg-accent text-accent-foreground"
                          : "text-foreground hover:bg-accent/60",
                      )}
                    >
                      <span className="flex items-center gap-2 truncate">
                        {r.method && <MethodBadge method={r.method} />}
                        <span className="truncate font-medium">{r.label}</span>
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">{r.sub}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <select
            defaultValue="v1"
            className="h-9 rounded-lg border border-border bg-card px-2 text-xs font-medium text-foreground outline-none focus:border-primary/50"
            aria-label="API version"
          >
            <option value="v1">v1</option>
            <option value="v2">v2 (preview)</option>
          </select>
          <a
            href="#"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground hover:bg-accent"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
