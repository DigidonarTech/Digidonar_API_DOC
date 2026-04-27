import type { Param } from "@/data/apis";

export function ParamTable({ title, params }: { title: string; params: Param[] }) {
  if (!params.length) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="border-b border-border bg-muted/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </div>
      <div className="divide-y divide-border">
        {params.map((p) => (
          <div key={p.name} className="grid grid-cols-1 gap-2 px-4 py-3 md:grid-cols-[200px_1fr]">
            <div className="flex flex-col gap-1">
              <code className="font-mono text-sm font-semibold text-foreground">{p.name}</code>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[11px] text-muted-foreground">{p.type}</span>
                {p.required && (
                  <span className="rounded-sm bg-destructive/10 px-1.5 py-px font-mono text-[10px] font-medium uppercase text-destructive">
                    required
                  </span>
                )}
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>{p.description}</p>
              {p.example && (
                <p className="mt-1 font-mono text-xs text-foreground/70">
                  e.g. <span className="rounded bg-muted px-1.5 py-0.5">{p.example}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
