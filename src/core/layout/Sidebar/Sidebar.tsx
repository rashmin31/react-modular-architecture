import { Link, useLocation } from "react-router-dom";
import { getMenu } from "@/core/plugin/registry";
import type { JSX } from "react";

export default function Sidebar(): JSX.Element {
    const menu = getMenu();
    const loc = useLocation();
    return (
        <aside className="w-60 border-r p-3">
            <div className="text-xl font-semibold mb-4">Billing POC</div>
            <nav className="space-y-1">
                {menu.map((m) => (
                    <Link
                        key={m.key}
                        to={m.to}
                        className={`block rounded px-3 py-2 hover:bg-neutral-100 ${
                            loc.pathname === m.to
                                ? "bg-neutral-100 font-medium"
                                : ""
                        }`}
                    >
                        {m.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
