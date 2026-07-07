import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function buttonVariants({
    variant,
}: {
    variant?: "default" | "secondary" | "outline" | "ghost";
}) {
    const base = "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
    const variants = {
        default: "bg-orange-500 text-white hover:bg-orange-600",
        secondary: "bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200",
        outline: "border border-slate-200 bg-white text-slate-950 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-900",
        ghost: "bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
    };
    return clsx(base, variants[variant || "default"]);
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "secondary" | "outline" | "ghost";
}

export function Button({ className, variant, ...props }: ButtonProps) {
    return <button className={twMerge(buttonVariants({ variant }), className)} {...props} />;
}
