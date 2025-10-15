import SalesLineForm from "../components/SalesLineForm";

export default function SalesList(): JSX.Element {
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-semibold">Sales</h1>
            <div className="rounded border p-3 space-y-3">
                <div className="text-sm opacity-70">
                    Create a line item (POC)
                </div>
                <SalesLineForm />
            </div>
        </div>
    );
}
