// app/brands/suppliers/[id]/edit/page.tsx
import { getSupplier } from "@/lib/actions/supplier";
import { notFound } from "next/navigation";
import {SupplierForm} from "@/app/(pages)/(vandor)/brands/suppliers/create/_components/form";

export default async function EditSupplierPage({
                                                   params,
                                               }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const result = await getSupplier(id);

    if (result?.status !== "success") {
        notFound();
    }

    return (
        <div className="bg-slate-50 p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Edit Supplier</h1>
                    <p className="text-slate-500 mt-1">
                        Update supplier information
                    </p>
                </div>
                <SupplierForm
                    mode="update"
                    supplier={result.data?.supplier}
                />
            </div>
        </div>
    );
}