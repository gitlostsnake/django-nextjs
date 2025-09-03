import React from "react";


export default function Header() {
return (
<header className="sticky top-0 z-40 bg-slate-950/70 backdrop-blur border-b border-white/10">
<div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
<a href="#" className="flex items-center gap-2">
<div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500" />
<span className="text-white text-lg font-semibold tracking-wide">COMPANY Name</span>
</a>
<nav className="hidden md:flex items-center gap-6 text-slate-300">
<a className="hover:text-white" href="#services">Services</a>
<a className="hover:text-white" href="#work">Work</a>
<a className="hover:text-white" href="#insights">Insights</a>
<a className="hover:text-white" href="#contact">Contact</a>
</nav>
<a href="#contact" className="hidden md:inline-flex rounded-xl bg-white text-slate-900 hover:bg-slate-100 px-4 py-2 font-medium">Work With Us</a>
</div>
</header>
);
}