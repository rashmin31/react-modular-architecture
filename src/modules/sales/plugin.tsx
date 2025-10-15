import { registerPlugin } from "@/core/plugin/registry";
import SalesList from "./pages/SalesList";

registerPlugin({
    name: "sales",
    routes: [
        {
            path: "/",
            element: (
                <div className="p-4">
                    Welcome! Go to{" "}
                    <a className="underline" href="/sales">
                        Sales
                    </a>
                    .
                </div>
            ),
        },
        { path: "/sales", element: <SalesList /> },
    ],
    menu: [{ key: "sales", label: "Sales", to: "/sales" }],
});
