"use client";

import Link from "next/link";
import { ShoppingCart, Home, LayoutGrid, ListChecks } from "lucide-react";
import { useStore } from "@/lib/store";

const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/cart", label: "Cart", icon: ShoppingCart },
    { href: "/admin", label: "Admin", icon: LayoutGrid },
];

export function NavBar() {
    const itemCount = useStore((state) => state.itemCount());

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
                <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-slate-950 dark:text-white">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-sm">
                        🍕
                    </span>
                    Pizza Market
                </Link>

                <nav className="flex items-center gap-3">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <Link key={link.href} href={link.href} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white">
                                <Icon className="h-4 w-4" />
                                {link.label}
                                {link.href === "/cart" && itemCount > 0 ? (
                                    <span className="ml-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-orange-500 px-2 text-[0.65rem] font-semibold text-white">
                                        {itemCount}
                                    </span>
                                ) : null}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
