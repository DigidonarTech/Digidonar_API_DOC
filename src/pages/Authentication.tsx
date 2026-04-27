import { DocsLayout } from "@/components/DocsLayout";
import { CodeBlock } from "@/components/CodeBlock";
import { apis } from "@/data/apis";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

const toc = [
  { id: "overview", label: "Overview" },
  { id: "bearer", label: "Bearer Tokens" },
  { id: "basic", label: "Basic Auth" },
  { id: "query", label: "Query Keys" },
  { id: "summary", label: "Per-API summary" },
];

export default function AuthenticationPage() {
  useDocumentMeta({
    title: "Authentication — Digidonar API Docs",
    description:
      "Learn how to authenticate against Digidonar APIs using bearer tokens, basic auth and query keys.",
  });

  return (
    <DocsLayout toc={toc}>
      <h1 className="text-3xl font-bold tracking-tight">Authentication</h1>
      <p className="mt-2 text-muted-foreground">
        Three authentication schemes are used across the platform — each API uses one.
      </p>

      <section id="overview" className="mt-10 scroll-mt-24 space-y-3">
        <h2 className="text-2xl font-semibold">Overview</h2>
        <p className="text-sm text-muted-foreground">
          Tokens are issued per account. Treat them as secrets — never embed them in client-side
          code or commit them to source control.
        </p>
      </section>

      <section id="bearer" className="mt-10 scroll-mt-24 space-y-3">
        <h2 className="text-2xl font-semibold">Bearer Tokens</h2>
        <p className="text-sm text-muted-foreground">
          Used by WhatsApp, RCS and Email APIs. Pass your token in the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">Authorization</code> header.
        </p>
        <CodeBlock
          language="http"
          filename="header"
          code={`Authorization: Bearer <access_token>
Content-Type: application/json`}
        />
      </section>

      <section id="basic" className="mt-10 scroll-mt-24 space-y-3">
        <h2 className="text-2xl font-semibold">Basic Auth</h2>
        <p className="text-sm text-muted-foreground">
          Used by the IVR Panel API. Generate the basic auth token from the panel and send it as-is.
        </p>
        <CodeBlock
          language="http"
          filename="header"
          code={`Accept: application/json
Authorization: Basic YWRhYmZmLTQ4MTBkZC1hNDJkNWUtNTU4YTU2LWE3MTFiNDozMDZhMWMtMTJiZjliLTE3OWYzNS05OTVjNWItMDM4Y2Ri`}
        />
      </section>

      <section id="query" className="mt-10 scroll-mt-24 space-y-3">
        <h2 className="text-2xl font-semibold">Query Keys</h2>
        <p className="text-sm text-muted-foreground">
          Used by the SMS API. The <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">key</code>{" "}
          parameter is passed as part of the URL.
        </p>
        <CodeBlock
          language="bash"
          filename="curl"
          code={`curl "https://sms.digidonar.com/app/smsapi/index.php?key=35CF902E7A3449&campaign=7306&routeid=101753&type=text&contacts=9580296071&senderid=DGDONR&msg=Hello&template_id=1107177442467613816&pe_id=1701158074325647715"`}
        />
      </section>

      <section id="summary" className="mt-10 scroll-mt-24 space-y-3">
        <h2 className="text-2xl font-semibold">Per-API summary</h2>
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5">API</th>
                <th className="px-4 py-2.5">Auth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {apis.map((api) => (
                <tr key={api.slug}>
                  <td className="px-4 py-2.5 font-medium text-foreground">{api.title}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{api.authType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DocsLayout>
  );
}
