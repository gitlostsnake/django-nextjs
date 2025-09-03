// app/contact/us/page.tsx
"use client";

import { useEffect, useState } from "react";

function getCookie(name: string) {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp(`(^|; )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : "";
}

export default function ContactUsPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  // 1) Ensure CSRF cookie is set by Django (once on mount)
  useEffect(() => {
    fetch("/api/csrf/", { method: "GET", cache: "no-store" }).catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const csrftoken = getCookie("csrftoken");

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrftoken, // Django expects this header
        },
        // cookies are included by default for same-origin; this is explicit:
        credentials: "same-origin",
        body: JSON.stringify({ email, message }),
      });

      if (res.ok) {
        setStatus("ok");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-16 text-white">
      <h1 className="text-3xl font-bold">Contact The website</h1>
      <p className="mt-2 opacity-80">We’ll get back to you within one business day.</p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-3">
        <input
          className="rounded-xl bg-white/85 text-slate-900 px-4 py-2"
          placeholder="your.email@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          className="rounded-xl bg-white/85 text-slate-900 px-4 py-2 min-h-[120px]"
          placeholder="Tell us about your project…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button className="rounded-xl bg-indigo-500 hover:bg-indigo-600 px-4 py-2 font-medium">
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        {status === "ok" && <p className="text-green-300">Thanks! We’ll be in touch.</p>}
        {status === "error" && <p className="text-red-300">Something went wrong — try again.</p>}
      </form>
    </main>
  );
}
