import React from "react";


export function CTAContact() {
return (
<section id="contact" className="relative overflow-hidden py-16 md:py-24">
<div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(99,102,241,0.25),transparent)]" />
<div className="relative mx-auto max-w-6xl px-4">
<div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur text-white p-8 md:p-10">
<h3 className="text-2xl md:text-3xl font-semibold">Ready to build the future?</h3>
<p className="text-slate-200 mt-2">Tell us about your project and we’ll respond within one business day.</p>
<form className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
<input className="rounded-xl bg-white/85 text-slate-900 px-4 py-2 placeholder-slate-500" placeholder="your.email@company.com" />
<button className="rounded-xl bg-indigo-500 hover:bg-indigo-600 px-4 py-2 font-medium">Get in touch</button>
</form>
</div>
</div>
</section>
);
}