import { registerPlugin } from "@/core/plugin/registry";
import type { FormSlotProps } from "@/core/plugin/types";
import type { JSX } from "react";

export function DeviceScanPage(): JSX.Element {
    return <div className="rounded border p-3">Device Scan (POC)</div>;
}

export function SalesIMEIExtra(
    props: FormSlotProps["SalesLineExtra"]
): JSX.Element {
    const { onChange } = props;
    return (
        <div className="grid grid-cols-2 gap-3">
            <input
                className="border rounded px-3 py-2"
                placeholder="IMEI 1"
                onChange={(e) => onChange({ imei1: e.target.value })}
            />
            <input
                className="border rounded px-3 py-2"
                placeholder="IMEI 2"
                onChange={(e) => onChange({ imei2: e.target.value })}
            />
        </div>
    );
}

registerPlugin({
    name: "vertical-mobile-retail",
    routes: [{ path: "/devices/scan", element: <DeviceScanPage /> }],
    menu: [{ key: "devices-scan", label: "Scan Device", to: "/devices/scan" }],
    forms: { SalesLineExtra: SalesIMEIExtra },
});
