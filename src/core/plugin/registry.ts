import type { JSX } from "react";
import type {
    FrontendPlugin,
    RouteDef,
    MenuItem,
    FormSlotKey,
    FormSlotProps,
} from "./types";

const plugins: FrontendPlugin[] = [];

export function registerPlugin(p: FrontendPlugin): void {
    plugins.push(p);
}

export function getRoutes(): RouteDef[] {
    return plugins.flatMap((p) => p.routes ?? []);
}

export function getMenu(): MenuItem[] {
    return plugins.flatMap((p) => p.menu ?? []);
}

export function getForm<K extends FormSlotKey>(
    slot: K
): ((props: FormSlotProps[K]) => JSX.Element) | null {
    for (const p of plugins) {
        const comp = p.forms?.[slot];
        if (comp) return comp as (props: FormSlotProps[K]) => JSX.Element;
    }
    return null;
}
