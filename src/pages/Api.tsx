import { Link, useParams } from "react-router-dom";
import { DocsLayout } from "@/components/DocsLayout";
import { EndpointCard } from "@/components/EndpointCard";
import { CodeBlock } from "@/components/CodeBlock";
import { apis, type ApiSection } from "@/data/apis";
import { ChevronRight, Send } from "lucide-react";
import { useState } from "react";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export default function ApiPage() {
  const { slug } = useParams<{ slug: string }>();
  const api = apis.find((a) => a.slug === slug);

  useDocumentMeta({
    title: api ? `${api.title} — Digidonar API Docs` : "API — Digidonar Docs",
    description: api?.description ?? "Digidonar API reference.",
  });

  if (!api) {
    return (
      <DocsLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">API not found.</p>
            <Link
              to="/"
              className="mt-4 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Back to docs
            </Link>
          </div>
        </div>
      </DocsLayout>
    );
  }

  const toc = [
    { id: "overview", label: "Overview" },
    ...api.endpoints.map((e) => ({ id: e.id, label: e.summary })),
    { id: "try", label: "Try it" },
  ];

  return (
    <DocsLayout toc={toc}>
      <nav className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Docs</Link>
        <ChevronRight className="h-3 w-3" />
        <span>APIs</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{api.title}</span>
      </nav>

      <section id="overview" className="scroll-mt-24">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{api.title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{api.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{api.description}</p>

        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-4 shadow-card">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Base URL
            </dt>
            <dd className="mt-1 break-all font-mono text-sm text-foreground">{api.baseUrl}</dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-card">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Authentication
            </dt>
            <dd className="mt-1 text-sm text-foreground">{api.authType}</dd>
          </div>
        </dl>
      </section>

      <div className="mt-12 space-y-14">
        {api.endpoints.map((e) => (
          <EndpointCard key={e.id} endpoint={e} />
        ))}
      </div>

      <section id="try" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl font-semibold tracking-tight">Try it</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Compose a sample request. This is a UI mock — nothing is sent.
        </p>
        <TryItPanel api={api} />
      </section>
    </DocsLayout>
  );
}

function TryItPanel({ api }: { api: ApiSection }) {
  const endpoint = api.endpoints[0];
  const [token, setToken] = useState("");
  const [body, setBody] = useState(endpoint.bodyExample ?? "{}");
  const [response, setResponse] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const send = () => {
    setLoading(true);
    setTimeout(() => {
      setResponse(endpoint.responseExample ?? '{ "status": "ok" }');
      setLoading(false);
    }, 700);
  };

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="rounded bg-muted px-2 py-0.5 font-mono text-xs">{endpoint.method}</span>
          <code className="break-all font-mono text-xs text-muted-foreground">{endpoint.path}</code>
        </div>
        <label className="block text-xs font-semibold text-muted-foreground">
          Authorization
          <input
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Bearer <access_token>"
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-primary/50"
          />
        </label>
        {endpoint.bodyExample && (
          <label className="block text-xs font-semibold text-muted-foreground">
            Request Body
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={10}
              className="scrollbar-thin mt-1 w-full rounded-md border border-border bg-background p-3 font-mono text-xs text-foreground outline-none focus:border-primary/50"
            />
          </label>
        )}
        <button
          type="button"
          onClick={send}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {loading ? "Sending…" : "Send request"}
        </button>
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Response
        </p>
        {loading ? (
          <div className="space-y-2 rounded-xl border border-border bg-card p-4">
            <div className="h-3 w-3/5 animate-pulse rounded bg-muted" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
            <div className="h-3 w-2/5 animate-pulse rounded bg-muted" />
          </div>
        ) : response ? (
          <CodeBlock code={response} filename="response.json" />
        ) : (
          <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            Send a request to see the response.
          </div>
        )}
      </div>
    </div>
  );
}
