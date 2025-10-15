import { registerPlugin } from "@/core/plugin/registry";
import ItemsList from "./pages/ItemList";
import React from "react";

registerPlugin({
    name: "masters-items",
    routes: [
        { path: "/masters/items", element: React.createElement(ItemsList) },
    ],
    menu: [{ key: "masters-items", label: "Items", to: "/masters/items" }],
});
