import React from "react";


type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
variant?: "primary" | "ghost";
};


export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
const base = "inline-flex items-center gap-2 rounded-xl px-4 py-2 font-medium transition";
const styles = {
primary: "bg-indigo-500 text-white hover:bg-indigo-600",
ghost: "bg-white/10 text-white hover:bg-white/20",
} as const;
return (
<a className={`${base} ${styles[variant]} ${className}`} {...props}>
{children}
</a>
);
}