import { api } from "@/shared/api/baseApi";
export type Item = {
    id: string;
    name: string;
    sku: string;
    uom: string;
    taxClass?: string;
    active: boolean;
};

export const itemsApi = api.injectEndpoints({
    endpoints: (b) => ({
        listItems: b.query<
            { items: Item[] },
            { q?: string; page?: number } | void
        >({
            query: (params) => ({ url: "/items", params: params ?? {} }),
            providesTags: (res) =>
                res?.items
                    ? [
                          ...res.items.map((i) => ({
                              type: "Item" as const,
                              id: i.id,
                          })),
                          { type: "Item" as const, id: "LIST" },
                      ]
                    : [{ type: "Item" as const, id: "LIST" }],
        }),
        createItem: b.mutation<Item, Partial<Item>>({
            query: (body) => ({ url: "/items", method: "POST", body }),
            invalidatesTags: [{ type: "Item", id: "LIST" }],
        }),
        updateItem: b.mutation<Item, { id: string; patch: Partial<Item> }>({
            query: ({ id, patch }) => ({
                url: `/items/${id}`,
                method: "PATCH",
                body: patch,
            }),
            invalidatesTags: (_r, _e, arg) => [
                { type: "Item", id: arg.id },
                { type: "Item", id: "LIST" },
            ],
        }),
        deleteItem: b.mutation<{ ok: true }, { id: string }>({
            query: ({ id }) => ({ url: `/items/${id}`, method: "DELETE" }),
            invalidatesTags: [{ type: "Item", id: "LIST" }],
        }),
    }),
});

export const {
    useListItemsQuery,
    useCreateItemMutation,
    useUpdateItemMutation,
    useDeleteItemMutation,
} = itemsApi;
