import { cn } from "@/lib/utils";
import type { HttpMethod } from "@/data/apis";

const styles: Record<HttpMethod, string> = {
  GET: "bg-[oklch(0.65_0.15_230)]/15 text-[oklch(0.55_0.18_230)] dark:text-[oklch(0.78_0.15_230)] border-[oklch(0.65_0.15_230)]/30",
  POST: "bg-[oklch(0.65_0.16_155)]/15 text-[oklch(0.45_0.16_155)] dark:text-[oklch(0.78_0.16_155)] border-[oklch(0.65_0.16_155)]/30",
  PUT: "bg-[oklch(0.78_0.16_75)]/15 text-[oklch(0.5_0.16_75)] dark:text-[oklch(0.85_0.16_75)] border-[oklch(0.78_0.16_75)]/30",
  PATCH: "bg-[oklch(0.7_0.18_295)]/15 text-[oklch(0.5_0.2_295)] dark:text-[oklch(0.82_0.16_295)] border-[oklch(0.7_0.18_295)]/30",
  DELETE: "bg-[oklch(0.6_0.22_25)]/15 text-[oklch(0.5_0.22_25)] dark:text-[oklch(0.8_0.18_25)] border-[oklch(0.6_0.22_25)]/30",
};

export function MethodBadge({ method, className }: { method: HttpMethod; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider",
        styles[method],
        className,
      )}
    >
      {method}
    </span>
  );
}
