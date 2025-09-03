import React from "react";


type Props = {
icon?: React.ReactNode;
title: string;
desc: string;
};


export function PillarCard({ icon, title, desc }: Props) {
return (
<div className="bg-white/60 backdrop-blur border border-slate-200 shadow-sm hover:shadow-md transition-shadow rounded-2xl p-6">
<div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-4">
{icon ?? <span className="text-lg">★</span>}
</div>
<h3 className="text-slate-900 font-semibold text-lg">{title}</h3>
<p className="text-slate-600 mt-1">{desc}</p>
</div>
);
}