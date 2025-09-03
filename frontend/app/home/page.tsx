// app/home/page.tsx
export const metadata = { title: "website — Home" };

export default async function HomePage() {
  // Example SSR fetch to Django (health) — see section B for details
  const base = process.env.INTERNAL_API_BASE ?? "http://django:8000";
  const res = await fetch(`${base}/api/health/`, { cache: "no-store" });
  const data = res.ok ? await res.json() : { ok: false };

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 text-white">
      <h1 className="text-4xl font-bold">Welcome to THE WEBSITE</h1>
      <p className="mt-2 opacity-80">Backend status: {String(data.ok)}</p>
      <p className="mt-6">This page is rendered on the server (SSR).</p>
    </main>
  );
}
