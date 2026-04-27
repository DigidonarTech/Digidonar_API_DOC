import { DocsLayout } from "@/components/DocsLayout";
import { errorCodes } from "@/data/apis";
import { cn } from "@/lib/utils";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

const toneStyle = {
  success: "bg-success/15 text-success border-success/30",
  warning: "bg-warning/15 text-[oklch(0.5_0.16_75)] dark:text-warning border-warning/40",
  destructive: "bg-destructive/15 text-destructive border-destructive/30",
} as const;

export default function ErrorsPage() {
  useDocumentMeta({
    title: "Error Codes — Digidonar API Docs",
    description: "HTTP status codes returned by Digidonar APIs and how to handle them.",
  });

  return (
    <DocsLayout toc={[{ id: "codes", label: "Status Codes" }]}>
      <h1 className="text-3xl font-bold tracking-tight">Error Codes</h1>
      <p className="mt-2 text-muted-foreground">
        Digidonar APIs follow standard HTTP semantics. Always inspect both the status code and the
        JSON body for human-readable details.
      </p>

      <section id="codes" className="mt-8 scroll-mt-24">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">Code</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {errorCodes.map((e) => (
                <tr key={e.code}>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-bold",
                        toneStyle[e.tone],
                      )}
                    >
                      {e.code}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">{e.label}</td>
                  <td className="px-4 py-3 text-muted-foreground">{e.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DocsLayout>
  );
}
