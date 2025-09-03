import React from "react";


export default function Footer() {
return (
<footer className="bg-slate-950 text-slate-300">
<div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-6 items-center">
<div className="flex items-center gap-2">
<div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500" />
<span className="text-white font-semibold">COMPANY Name</span>
</div>
<div className="text-sm text-slate-400">© {new Date().getFullYear()} COMPANY NAME. A lovely little statement.</div>
<div className="flex items-center justify-start md:justify-end gap-3">
<a className="hover:text-white" href="#">GitHub</a>
<a className="hover:text-white" href="#">LinkedIn</a>
</div>
</div>
</footer>
);
}