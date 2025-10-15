import { useState } from "react";
import {
    useListItemsQuery,
    useCreateItemMutation,
    useDeleteItemMutation,
} from "../items.api";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const ItemSchema = z.object({
    name: z.string().min(2),
    sku: z.string().min(1),
    uom: z.string().min(1),
    taxClass: z.string().optional(),
    active: z.boolean(),
});
type ItemForm = z.infer<typeof ItemSchema>;

export default function ItemsList() {
    const [open, setOpen] = useState(false);
    const { data } = useListItemsQuery();
    const [createItem, { isLoading: creating }] = useCreateItemMutation();
    const [deleteItem] = useDeleteItemMutation();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ItemForm>({
        resolver: zodResolver(ItemSchema),
        defaultValues: {
            name: "",
            sku: "",
            uom: "pcs",
            taxClass: "",
            active: true,
        },
    });

    const onSubmit = async (values: ItemForm) => {
        await createItem(values).unwrap();
        reset();
        setOpen(false);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Items</h1>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button>Add Item</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                            <DialogTitle>New Item</DialogTitle>
                        </DialogHeader>
                        <form
                            className="space-y-3"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <input
                                className="w-full border rounded px-3 py-2"
                                placeholder="Name"
                                {...register("name")}
                            />
                            {errors.name && (
                                <p className="text-sm text-red-600">
                                    {errors.name.message}
                                </p>
                            )}
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    className="border rounded px-3 py-2"
                                    placeholder="SKU"
                                    {...register("sku")}
                                />
                                <input
                                    className="border rounded px-3 py-2"
                                    placeholder="UOM (e.g. pcs)"
                                    {...register("uom")}
                                />
                            </div>
                            <input
                                className="w-full border rounded px-3 py-2"
                                placeholder="Tax Class (optional)"
                                {...register("taxClass")}
                            />
                            <div className="flex gap-2 justify-end">
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => setOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={creating}>
                                    Save
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="rounded border">
                <div className="grid grid-cols-6 font-medium bg-neutral-50 px-3 py-2 border-b">
                    <div>Name</div>
                    <div>SKU</div>
                    <div>UOM</div>
                    <div>Tax</div>
                    <div>Status</div>
                    <div>Actions</div>
                </div>
                {(data?.items ?? []).map((it) => (
                    <div
                        key={it.id}
                        className="grid grid-cols-6 px-3 py-2 border-b last:border-b-0"
                    >
                        <div>{it.name}</div>
                        <div>{it.sku}</div>
                        <div>{it.uom}</div>
                        <div>{it.taxClass ?? "-"}</div>
                        <div>{it.active ? "Active" : "Inactive"}</div>
                        <div className="flex gap-2">
                            {/* Edit can be added similarly using the same form */}
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => deleteItem({ id: it.id })}
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                ))}
                {!data?.items?.length && (
                    <div className="p-4 text-sm opacity-70">No items yet.</div>
                )}
            </div>
        </div>
    );
}
