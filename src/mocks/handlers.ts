import { http, HttpResponse } from "msw";

let items = [
    {
        id: "1",
        name: "iPhone 14",
        sku: "IP14",
        uom: "pcs",
        taxClass: "GST18",
        active: true,
    },
    {
        id: "2",
        name: "Charger 20W",
        sku: "CH20",
        uom: "pcs",
        taxClass: "GST18",
        active: true,
    },
];

export const handlers = [
    http.get("/api/items", () => {
        return HttpResponse.json({ items });
    }),
    http.post("/api/items", async ({ request }) => {
        const body = (await request.json()) as Record<string, any>;
        const id = String(Date.now());
        items.unshift({
            ...body,
            id,
            name: "",
            sku: "",
            uom: "",
            taxClass: "",
            active: false,
        });
        return HttpResponse.json(items[0], { status: 201 });
    }),
    http.patch("/api/items/:id", async ({ params, request }) => {
        const patch = await request.json();
        const idx = items.findIndex((i) => i.id === params.id);
        if (
            idx >= 0 &&
            typeof items[idx] === "object" &&
            items[idx] !== null &&
            typeof patch === "object" &&
            patch !== null
        ) {
            items[idx] = { ...items[idx], ...patch };
        }
        return HttpResponse.json(items[idx]);
    }),
    http.delete("/api/items/:id", ({ params }) => {
        items = items.filter((i) => i.id !== params.id);
        return HttpResponse.json({ ok: true });
    }),
];
