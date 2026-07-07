import { clsx } from "clsx";

export function Badge({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <span className={clsx("inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800 dark:bg-orange-500/10 dark:text-orange-200", className)}>
            {children}
        </span>
    );
}
