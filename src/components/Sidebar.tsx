import { Link, useLocation } from "react-router-dom";
import { useMemo, useState } from "react";
import { ChevronDown, BookOpen, KeyRound, AlertTriangle, Sparkles } from "lucide-react";
import { apis } from "@/data/apis";
import { MethodBadge } from "./MethodBadge";
import { cn } from "@/lib/utils";

type NavGroup = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  items: { label: string; to: string; hash?: string }[];
};

const staticGroups: NavGroup[] = [
  {
    label: "Introduction",
    icon: BookOpen,
    items: [
      { label: "Overview", to: "/" },
      { label: "Getting Started", to: "/", hash: "getting-started" },
      { label: "Base URLs", to: "/", hash: "base-urls" },
    ],
  },
  {
    label: "Authentication",
    icon: KeyRound,
    items: [{ label: "Tokens & Keys", to: "/authentication" }],
  },
  {
    label: "Errors",
    icon: AlertTriangle,
    items: [{ label: "Error Codes", to: "/errors" }],
  },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();

  const apiGroups: NavGroup[] = useMemo(
    () =>
      apis.map((api) => ({
        label: api.title,
        icon: Sparkles,
        items: [
          { label: "Overview", to: `/api/${api.slug}` },
          ...api.endpoints.map((e) => ({
            label: e.summary,
            to: `/api/${api.slug}`,
            hash: e.id,
          })),
        ],
      })),
    [],
  );

  const allGroups = [...staticGroups, ...apiGroups];

  return (
    <nav className="scrollbar-thin h-full overflow-y-auto px-3 py-6">
      <div className="space-y-6">
        {allGroups.map((group) => (
          <NavSection
            key={group.label}
            group={group}
            currentPath={location.pathname}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </nav>
  );
}

function NavSection({
  group,
  currentPath,
  onNavigate,
}: {
  group: NavGroup;
  currentPath: string;
  onNavigate?: () => void;
}) {
  const containsActive = group.items.some((i) => i.to === currentPath);
  const [open, setOpen] = useState(containsActive || group.label === "Introduction");
  const Icon = group.icon;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition hover:text-foreground"
      >
        <span className="inline-flex items-center gap-2">
          <Icon className="h-3.5 w-3.5" />
          {group.label}
        </span>
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform", !open && "-rotate-90")}
        />
      </button>
      {open && (
        <ul className="mt-1 space-y-0.5 border-l border-sidebar-border pl-3">
          {group.items.map((item) => {
            const isActive = item.to === currentPath && !item.hash;
            const apiSlug = item.to.startsWith("/api/") ? item.to.split("/")[2] : null;
            const endpoint = apiSlug
              ? apis.find((a) => a.slug === apiSlug)?.endpoints.find((e) => e.id === item.hash)
              : null;
            const fullTo = item.hash ? `${item.to}#${item.hash}` : item.to;
            return (
              <li key={`${item.to}-${item.hash ?? ""}`}>
                <Link
                  to={fullTo}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                    isActive
                      ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                  )}
                >
                  {endpoint && <MethodBadge method={endpoint.method} className="shrink-0" />}
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
