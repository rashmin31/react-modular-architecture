import type { ReactNode, ComponentType } from "react";

export type RouteDef = { path: string; element: ReactNode };
export type MenuItem = { key: string; label: string; to: string };

/** Enumerate allowed slots */
export type FormSlotKey = "SalesLineExtra";

/** Props per slot */
export type FormSlotProps = {
    SalesLineExtra: {
        itemId: string | null;
        onChange: (data: { imei1?: string; imei2?: string }) => void;
    };
};

/** Map slot -> component type with matching props */
export type FormSlotRegistry = {
    [K in FormSlotKey]?: ComponentType<FormSlotProps[K]>;
};

export type FrontendPlugin = {
    name: string;
    routes?: ReadonlyArray<RouteDef>;
    menu?: ReadonlyArray<MenuItem>;
    forms?: FormSlotRegistry;
};
