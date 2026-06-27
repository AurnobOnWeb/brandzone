export const dynamic = 'force-dynamic';
import {getBrands} from "@/lib/actions/brands";
import {getCategories} from "@/lib/actions/categories";
import {getCampaigns} from "@/lib/actions/campaigns";
import {getAuthToken} from "@/lib/actions/auth";
import {Suspense} from "react";
import {getFormStateFromCookie} from "@/app/(pages)/(vandor)/brands/products/_lib/actions";
import MultiStepProductForm from "@/app/(pages)/(vandor)/brands/products/create/_components/form";
import {getAdminBrands} from "@/lib/actions/admin/vendors";

export default async function ProductCreatePage() {
    const query: Record<string, string> = {
        is_active: "1",
        per_page: "100",
    };


    // Fetch all data in parallel for better performance
    const [token, brandData, vendors, categoryData, campaignData, savedFormData] =
        await Promise.all([
            getAuthToken(),
            getBrands(query),
            getAdminBrands(query),
            getCategories(query),
            getCampaigns(query),
            getFormStateFromCookie(),
        ]);
    return (
        <div className="max-w-7xl mx-auto p-6 space-y-6">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold">Create Product</h1>
                <p className="text-muted-foreground mt-1">
                    Add a new product to your catalog. Your progress is saved when you
                    click Next.
                </p>
            </div>

            <Suspense fallback="Loading...">
                <MultiStepProductForm
                    categories={categoryData.data || []}
                    brands={brandData.data || []}
                    campaigns={campaignData.data || []}
                    vendors={vendors.data || []}
                    token={token || ""}
                    savedFormData={savedFormData}
                />
            </Suspense>
        </div>
    );
}
