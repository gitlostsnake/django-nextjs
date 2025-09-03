import React from "react";


export function CaseCard({ title, desc, tag }: { title: string; desc: string; tag: string }) {
return (
<article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white/70 backdrop-blur hover:shadow-lg transition-all">
    <div className="h-36 bg-gradient-to-br from-indigo-600 to-teal-500 opacity-80 group-hover:opacity-100" />
        <div className="p-6">
            <div className="text-xs uppercase tracking-wider text-slate-500">{tag}</div>
            <h4 className="text-slate-900 font-semibold text-lg mt-1">{title}</h4>
            <p className="text-slate-600 mt-1">{desc}</p>
            <a href="#" className="inline-flex items-center gap-2 mt-3 text-indigo-700 hover:text-indigo-900">Read case study →</a>
    </div>
</article>
);
}