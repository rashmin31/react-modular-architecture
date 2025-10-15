import type { JSX } from "react";

export default function Topbar(): JSX.Element {
    return (
        <header className="h-12 border-b flex items-center justify-between px-4">
            <div className="text-sm opacity-70">Modular Architecture POC</div>
            <div className="text-sm">User ▾</div>
        </header>
    );
}
