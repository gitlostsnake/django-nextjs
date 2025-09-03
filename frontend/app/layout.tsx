import './globals.css'
import type { Metadata } from 'next'
export const metadata: Metadata = {
title: 'Dunamai — Software R&D',
description: 'Powering innovation through software R&D.'
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-white text-slate-800">
{children}
</body>
</html>
)
}