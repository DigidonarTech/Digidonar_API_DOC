import { CodeBlock } from "./CodeBlock";
import { MethodBadge } from "./MethodBadge";
import { ParamTable } from "./ParamTable";
import type { Endpoint } from "@/data/apis";
import { Info } from "lucide-react";

export function EndpointCard({ endpoint }: { endpoint: Endpoint }) {
  return (
    <article id={endpoint.id} className="scroll-mt-24 space-y-5">
      <header className="space-y-3">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {endpoint.summary}
        </h3>
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 shadow-card">
          <MethodBadge method={endpoint.method} />
          <code className="break-all font-mono text-sm text-foreground">{endpoint.path}</code>
        </div>
        {endpoint.description && (
          <p className="text-sm leading-relaxed text-muted-foreground">{endpoint.description}</p>
        )}
        {endpoint.fullUrl && (
          <div className="text-xs text-muted-foreground">
            Full URL:{" "}
            <code className="break-all rounded bg-muted px-1.5 py-0.5 font-mono">
              {endpoint.fullUrl}
            </code>
          </div>
        )}
      </header>

      {endpoint.headers && <ParamTable title="Headers" params={endpoint.headers} />}
      {endpoint.queryParams && <ParamTable title="Query Parameters" params={endpoint.queryParams} />}

      {endpoint.bodyExample && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground">Request Body</h4>
          <CodeBlock code={endpoint.bodyExample} filename="request.json" />
        </div>
      )}

      {endpoint.responseExample && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground">Example Response</h4>
          <CodeBlock code={endpoint.responseExample} filename="response.json" />
        </div>
      )}

      {endpoint.notes && endpoint.notes.length > 0 && (
        <div className="rounded-xl border border-border bg-accent/40 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-accent-foreground">
            <Info className="h-4 w-4" /> Notes
          </div>
          <ul className="space-y-1.5 pl-1 text-sm text-muted-foreground">
            {endpoint.notes.map((n, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
