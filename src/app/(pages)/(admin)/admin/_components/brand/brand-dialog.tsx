// components/brand-dialog.tsx - Updated version for both create and update
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Plus, Edit, Eye } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {brandFormSchema, type BrandFormData, updateBrandSchema, type UpdateBrandData} from "@/schema/admin/vendor";
import { createBrand, updateBrand, getBrandById } from "@/lib/actions/admin/vendors";
import { toast } from "sonner";

interface BrandDialogProps {
    mode?: "create" | "update" | "view";
    brandId?: string;
    onSuccess?: () => void;
    children?: React.ReactNode;
    trigger?: React.ReactNode;
    title?: string;
    description?: string;
}

export function BrandDialog({
                                mode = "create",
                                brandId,
                                onSuccess,
                                children,
                                trigger,
                                title,
                                description
                            }: BrandDialogProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [serverErrors, setServerErrors] = useState<Record<string, string[]>>({});
    const [isViewMode, setIsViewMode] = useState(false);

    const form = useForm<BrandFormData |UpdateBrandData>({
        resolver: zodResolver(brandId ? updateBrandSchema :brandFormSchema),
        defaultValues: {
            shop_name: "",
            business_email: "",
            business_phone: "",
            business_type: undefined,
            password: "",
            password_confirmation: "",
        },
    });

    // Determine if we're in view mode
    useEffect(() => {
        setIsViewMode(mode === "view");
    }, [mode]);

    // Fetch brand data when dialog opens for update/view mode
    useEffect(() => {
        if (open && brandId && (mode === "update" || mode === "view")) {
            fetchBrandData();
        }
    }, [open, brandId, mode]);

    const fetchBrandData = async () => {
        if (!brandId) return;

        setFetching(true);
        try {
            const result = await getBrandById(brandId);
            if (result.status === "success" && result.data) {
                const brand = result.data;

                form.reset({
                    shop_name: brand.shop_name || "",
                    business_email: brand.business_email || "",
                    business_phone: brand.business_phone || "",
                    business_type: brand.business_type || undefined,
                    password: "", // Don't pre-fill password for security
                    password_confirmation: "",
                });
            } else {
                toast.error("Failed to fetch brand data");
                setOpen(false);
            }
        } catch (error) {
            console.error("Error fetching brand:", error);
            toast.error("Failed to fetch brand data");
            setOpen(false);
        } finally {
            setFetching(false);
        }
    };

    // Clear server errors when form values change
    useEffect(() => {
        const subscription = form.watch(() => {
            setServerErrors({});
        });
        return () => subscription.unsubscribe();
    }, [form.watch]);

    const onSubmit = async (data: BrandFormData) => {
        if (isViewMode) {
            setOpen(false);
            return;
        }

        setLoading(true);
        setServerErrors({});

        try {
            let result;

            if (mode === "create") {
                result = await createBrand(data);
            } else if (mode === "update" && brandId) {
                // Remove password fields if they're empty (don't update password)
                const updateData: Partial<BrandFormData> = { ...data };
                if (!data.password || data.password.trim() === "") {
                    delete updateData.password;
                    delete updateData.password_confirmation;
                }
                result = await updateBrand(brandId, updateData);
                console.log(result)
            } else {
                throw new Error("Invalid mode or missing brand ID");
            }

            if (result.status === "success") {
                toast.success(
                    mode === "create"
                        ? "Brand created successfully"
                        : "Brand updated successfully"
                );
                setOpen(false);
                form.reset();
                onSuccess?.();
            } else {
                // Handle server validation errors
                if (result.data?.errors) {
                    setServerErrors(result.data.errors);

                    // Set errors for each field
                    Object.entries(result.data.errors).forEach(([field, messages]) => {
                        if (messages) {
                            form.setError(field as keyof BrandFormData, {
                                type: "server",
                                message: messages[0],
                            });
                        }
                    });

                    toast.error(result.message || "Validation failed");
                } else {
                    toast.error(result.message || `Failed to ${mode} brand`);
                }
            }
        } catch (error) {
            console.error("Unexpected error:", error);
            toast.error("An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    // Helper function to get server error for a field
    const getServerError = (fieldName: string) => {
        return serverErrors[fieldName]?.[0];
    };

    const dialogTitle = title || (mode === "create"
            ? "Add New Vendor"
            : mode === "update"
                ? "Update Vendor"
                : "View Vendor Details"
    );

    const dialogDescription = description || (mode === "create"
            ? "Add a new vendor to your store. Fill in the details below."
            : mode === "update"
                ? "Update vendor information. Leave password fields blank to keep current password."
                : "View detailed information about the vendor."
    );

    // Get trigger button based on mode
    const getTriggerButton = () => {
        if (trigger) return trigger;

        if (mode === "create") {
            return (
                <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Vendor
                </Button>
            );
        } else if (mode === "update") {
            return (
                <Button variant="ghost" size="sm" className="flex items-center gap-1">
                    <Edit className="h-4 w-4" />
                    Edit
                </Button>
            );
        } else if (mode === "view") {
            return (
                <Button variant="ghost" size="sm" className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    View
                </Button>
            );
        }
    };

    return (
        <Dialog open={open} onOpenChange={(newOpen) => {
            if (!newOpen) {
                form.reset();
                setServerErrors({});
            }
            setOpen(newOpen);
        }}>
            <DialogTrigger asChild>
                {children || getTriggerButton()}
            </DialogTrigger>

            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{dialogTitle}</DialogTitle>
                    <DialogDescription>{dialogDescription}</DialogDescription>
                </DialogHeader>

                {fetching ? (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
                            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
                            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
                            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                    </div>
                ) : (
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="shop_name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Shop Name *</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter shop name"
                                                {...field}
                                                className={serverErrors.shop_name ? "border-red-500" : ""}
                                                readOnly={isViewMode}
                                                disabled={isViewMode}
                                            />
                                        </FormControl>
                                        <FormMessage>
                                            {form.formState.errors.shop_name?.message || getServerError("shop_name")}
                                        </FormMessage>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="business_email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Business Email</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter business email"
                                                type="email"
                                                {...field}
                                                className={serverErrors.business_email ? "border-red-500" : ""}
                                                readOnly={isViewMode}
                                                disabled={isViewMode}
                                            />
                                        </FormControl>
                                        <FormMessage>
                                            {form.formState.errors.business_email?.message || getServerError("business_email")}
                                        </FormMessage>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="business_phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Business Phone</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter business phone"
                                                {...field}
                                                className={serverErrors.business_phone ? "border-red-500" : ""}
                                                readOnly={isViewMode}
                                                disabled={isViewMode}
                                            />
                                        </FormControl>
                                        <FormMessage>
                                            {form.formState.errors.business_phone?.message || getServerError("business_phone")}
                                        </FormMessage>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="business_type"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Business Type</FormLabel>
                                        <Select
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                            value={field.value}
                                            disabled={isViewMode}
                                        >
                                            <FormControl className={'w-full'}>
                                                <SelectTrigger className={serverErrors.business_type ? "border-red-500" : ""}>
                                                    <SelectValue placeholder="Select business type" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="sole_proprietorship">Sole Proprietorship</SelectItem>
                                                <SelectItem value="partnership">Partnership</SelectItem>
                                                <SelectItem value="corporation">Corporation</SelectItem>
                                                <SelectItem value="llc">LLC</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage>
                                            {form.formState.errors.business_type?.message || getServerError("business_type")}
                                        </FormMessage>
                                    </FormItem>
                                )}
                            />

                            {(mode === "create" || mode === "update") && (
                                <div className="border-t pt-4">
                                    {mode === "update" && (
                                        <>
                                            <h3 className="text-sm font-medium mb-3 text-gray-700">Change Password (Optional)</h3>
                                            <p className="text-xs text-gray-500 mb-4">
                                                Only fill these fields if you want to change the password
                                            </p>
                                        </>
                                    )}

                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="password"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        {mode === "create" ? "Password *" : "New Password"}
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder={mode === "create" ? "Enter password" : "Enter new password"}
                                                            type="password"
                                                            {...field}
                                                            className={serverErrors.password ? "border-red-500" : ""}
                                                            readOnly={isViewMode}
                                                            disabled={isViewMode}
                                                        />
                                                    </FormControl>
                                                    <FormMessage>
                                                        {form.formState.errors.password?.message || getServerError("password")}
                                                    </FormMessage>
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="password_confirmation"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        {mode === "create" ? "Confirm Password *" : "Confirm New Password"}
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder={mode === "create" ? "Confirm password" : "Confirm new password"}
                                                            type="password"
                                                            {...field}
                                                            className={serverErrors.password_confirmation ? "border-red-500" : ""}
                                                            readOnly={isViewMode}
                                                            disabled={isViewMode}
                                                        />
                                                    </FormControl>
                                                    <FormMessage>
                                                        {form.formState.errors.password_confirmation?.message || getServerError("password_confirmation")}
                                                    </FormMessage>
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Display general form errors */}
                            {serverErrors.form && (
                                <div className="text-sm text-red-500 bg-red-50 p-3 rounded-md">
                                    {serverErrors.form[0]}
                                </div>
                            )}

                            <DialogFooter className="pt-4">
                                {!isViewMode ? (
                                    <>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => {
                                                setOpen(false);
                                                form.reset();
                                                setServerErrors({});
                                            }}
                                            disabled={loading}
                                        >
                                            Cancel
                                        </Button>
                                        <Button type="submit" disabled={loading}>
                                            {loading
                                                ? (mode === "create" ? "Creating..." : "Updating...")
                                                : (mode === "create" ? "Create Vendor" : "Update Vendor")
                                            }
                                        </Button>
                                    </>
                                ) : (
                                    <Button
                                        type="button"
                                        onClick={() => setOpen(false)}
                                    >
                                        Close
                                    </Button>
                                )}
                            </DialogFooter>
                        </form>
                    </Form>
                )}
            </DialogContent>
        </Dialog>
    );
}