import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import Topbar from "../Topbar/Topbar";
import type { JSX } from "react";

export default function AppLayout(): JSX.Element {
    return (
        <div className="min-h-screen flex">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Topbar />
                <main className="p-4">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
