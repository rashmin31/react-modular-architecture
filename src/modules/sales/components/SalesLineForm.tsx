import { useState, type JSX } from "react";
import { getForm } from "@/core/plugin/registry";

export default function SalesLineForm(): JSX.Element {
    const [itemId, setItemId] = useState<string | null>(null);
    const Extra = getForm("SalesLineExtra"); // will be null unless vertical registered

    return (
        <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
                <input
                    className="border rounded px-3 py-2"
                    placeholder="Item / SKU"
                    onChange={(e) => setItemId(e.target.value || null)}
                />
                <input className="border rounded px-3 py-2" placeholder="Qty" />
                <input
                    className="border rounded px-3 py-2"
                    placeholder="Price"
                />
            </div>

            {/* This section appears only when a vertical plugin provides it */}
            {Extra ? (
                <div className="rounded border p-3 bg-neutral-50">
                    <div className="font-medium mb-2">Vertical Fields</div>
                    <Extra
                        itemId={itemId}
                        onChange={(data) => {
                            // in a real app, lift this into form state
                            console.log("Vertical extra data:", data);
                        }}
                    />
                </div>
            ) : (
                <div className="text-sm opacity-60">
                    No vertical plugin active — add{" "}
                    <code>?vertical=mobileRetail</code> to see IMEI fields.
                </div>
            )}
        </div>
    );
}
