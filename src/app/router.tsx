import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "@/core/layout/AppLayout/AppLayout";
import { getRoutes } from "@/core/plugin/registry";
import type { JSX } from "react";

export function AppRouter(): JSX.Element {
    const routes = [
        { path: "/", element: <AppLayout />, children: [...getRoutes()] },
    ];
    const router = createBrowserRouter(routes);
    return <RouterProvider router={router} />;
}
