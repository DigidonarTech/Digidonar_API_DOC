import { Link } from "react-router-dom";
import { DocsLayout } from "@/components/DocsLayout";
import { CodeBlock } from "@/components/CodeBlock";
import { apis } from "@/data/apis";
import { ArrowRight, Zap, ShieldCheck, Code2, Globe } from "lucide-react";
import { MethodBadge } from "@/components/MethodBadge";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

const toc = [
  { id: "intro", label: "Introduction" },
  { id: "getting-started", label: "Getting Started" },
  { id: "base-urls", label: "Base URLs" },
  { id: "apis", label: "Available APIs" },
];

export default function Index() {
  useDocumentMeta({
    title: "Digidonar API — Premium messaging APIs for developers",
    description:
      "Send WhatsApp, RCS, SMS, voice and email at scale through one developer-friendly platform.",
  });

  return (
    <DocsLayout toc={toc}>
      <section id="intro" className="relative scroll-mt-24">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-card">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            All systems operational
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Build messaging at <span className="gradient-text">scale</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            One unified platform for WhatsApp, RCS, SMS, voice and email. Crisp REST
            endpoints, predictable JSON, production-grade reliability.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/api/whatsapp"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90"
            >
              Quickstart
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/authentication"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-accent"
            >
              Authentication
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Zap, title: "Low latency", body: "Sub-second message dispatch globally." },
              { icon: ShieldCheck, title: "Secure", body: "Bearer & basic auth, DLT-compliant." },
              { icon: Code2, title: "JSON-first", body: "Predictable, typed responses." },
              { icon: Globe, title: "5 channels", body: "WhatsApp, RCS, SMS, IVR, Email." },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-border bg-card p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <f.icon className="h-5 w-5 text-primary" />
                <p className="mt-2 text-sm font-semibold text-foreground">{f.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="getting-started" className="mt-16 scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Getting Started</h2>
        <p className="text-muted-foreground">
          Most APIs accept a <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">Bearer</code>{" "}
          token in the <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">Authorization</code>{" "}
          header. Here's a minimal example using cURL:
        </p>
        <CodeBlock
          language="bash"
          filename="curl"
          code={`curl -X POST https://crmapi.digidonar.in/api/v1/messages \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer <access_token>" \\
  -d '{
    "to": "919999999999",
    "type": "text",
    "text": { "body": "Hello from Digidonar 👋" }
  }'`}
        />
      </section>

      <section id="base-urls" className="mt-16 scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Base URLs</h2>
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">API</th>
                <th className="px-4 py-2.5">Base URL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {apis.map((api) => (
                <tr key={api.slug}>
                  <td className="px-4 py-2.5 font-medium text-foreground">{api.title}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">
                    {api.baseUrl}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="apis" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl font-semibold tracking-tight">Available APIs</h2>
        <p className="mt-2 text-muted-foreground">Pick a channel to dive into the reference.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {apis.map((api) => (
            <Link
              key={api.slug}
              to={`/api/${api.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-primary/20 to-primary-glow/20 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">{api.title}</h3>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{api.tagline}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {api.endpoints.map((e) => (
                  <span
                    key={e.id}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2 py-1 text-xs"
                  >
                    <MethodBadge method={e.method} />
                    <code className="font-mono text-[11px] text-muted-foreground">{e.path}</code>
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </DocsLayout>
  );
}
