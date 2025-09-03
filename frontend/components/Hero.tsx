import React from "react";
import { Button } from "./Button";


export function Hero() {
return (
<section className="relative overflow-hidden">
<div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_10%,black,transparent)]">
<div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full bg-[conic-gradient(var(--tw-gradient-stops))] from-indigo-600 via-fuchsia-500 to-teal-400 opacity-30 blur-3xl" />
</div>
<div className="mx-auto max-w-6xl px-4 pt-20 pb-28">
<h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
Powering Innovation Through <span className="bg-gradient-to-r from-teal-300 to-indigo-300 bg-clip-text text-transparent">Software R&D</span>
</h1>
<p className="mt-4 max-w-2xl text-lg md:text-xl text-slate-300">
Dunamai specialises in research-driven software development and contract delivery — from prototypes to scalable production systems.
</p>
<div className="mt-8 flex flex-wrap items-center gap-3">
<Button href="#contact">Start a Project →</Button>
<Button href="#work" variant="ghost">See Our Work</Button>
</div>
<div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-slate-400 text-sm">
<div>Applied AI</div>
<div>Cloud Native</div>
<div>Data Platforms</div>
<div>Rapid Prototyping</div>
</div>
</div>
</section>
);
}
