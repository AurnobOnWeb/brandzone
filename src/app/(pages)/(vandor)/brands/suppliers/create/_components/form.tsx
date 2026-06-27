// components/supplier-form.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Save, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { LoadingSwap } from "@/components/ui/loading-swap";
import React, { useEffect, useState } from "react";
import { create, update } from "@/lib/actions/supplier";
import toast from "react-hot-toast";
import { Supplier } from "@/types/supplier";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { supplierSchema, SupplierFormData } from "../_lib/schemas";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface SupplierFormProps {
    mode?: "create" | "update";
    supplier?: Supplier;
    onSuccess?: () => void;
}

export function SupplierForm({
                                 mode = "create",
                                 supplier,
                                 onSuccess
                             }: SupplierFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [serverErrors, setServerErrors] = useState<Record<string, string[]>>({});

    const form = useForm<SupplierFormData>({
        resolver: zodResolver(supplierSchema),
        defaultValues: {
            company_name: "",
            contact_person: "",
            email: "",
            phone: "",
            address: "",
        },
    });

    // Set form values when supplier data loads (update mode)
    useEffect(() => {
        if (supplier && mode === "update") {
            form.reset({
                company_name: supplier.company_name || "",
                contact_person: supplier.contact_person || "",
                email: supplier.email || "",
                phone: supplier.phone || "",
                address: supplier.address || "",
            });
        }
    }, [supplier, mode, form]);

    // Clear server errors when form values change
    useEffect(() => {
        const subscription = form.watch(() => {
            setServerErrors({});
        });
        return () => subscription.unsubscribe();
    }, [form, form.watch]);

    const onSubmit = async (data: SupplierFormData) => {
        setLoading(true);
        setServerErrors({});

        try {
            const formData = new FormData();
            Object.entries(data).forEach(([key, value]) => {
                formData.append(key, value);
            });
if (supplier?.id && mode==='update'){
    formData.append('_method', 'PUT');
}
            let result;

            if (mode === "update" && supplier?.id) {
                result = await update(supplier.id, formData);
            } else {
                result = await create(null, formData);
            }

            if (result?.status === "success") {
                const message = mode === "create"
                    ? "Supplier created successfully"
                    : "Supplier updated successfully";
                toast.success(message);

                if (onSuccess) {
                    onSuccess();
                } else {
                    router.push("/brands/suppliers");
                }
            } else {
                // Handle server validation errors
                if (result?.data?.errors) {
                    setServerErrors(result.data.errors);

                    // Set errors for each field
                    Object.entries(result.data.errors).forEach(([field, messages]) => {
                        if (messages && messages.length > 0) {
                            form.setError(field as keyof SupplierFormData, {
                                type: "server",
                                message: messages[0],
                            });
                        }
                    });

                    toast.error(result?.message || "Validation failed");
                } else {
                    toast.error(result?.message || `${mode === "create" ? "Create" : "Update"} failed`);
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

    return (
        <div className="space-y-6">
            <Card>
                <CardContent className="space-y-4 pt-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="company_name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Company Name *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="ABC Electronics Supply"
                                                    {...field}
                                                    className={serverErrors.company_name ? "border-red-500" : ""}
                                                />
                                            </FormControl>
                                            <FormMessage>
                                                {form.formState.errors.company_name?.message || getServerError("company_name")}
                                            </FormMessage>
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="contact_person"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Contact Person *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="John Smith"
                                                    {...field}
                                                    className={serverErrors.contact_person ? "border-red-500" : ""}
                                                />
                                            </FormControl>
                                            <FormMessage>
                                                {form.formState.errors.contact_person?.message || getServerError("contact_person")}
                                            </FormMessage>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email Address *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="email"
                                                    placeholder="contact@supplier.com"
                                                    {...field}
                                                    className={serverErrors.email ? "border-red-500" : ""}
                                                />
                                            </FormControl>
                                            <FormMessage>
                                                {form.formState.errors.email?.message || getServerError("email")}
                                            </FormMessage>
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone Number *</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="tel"
                                                    placeholder="+1 (555) 123-4567"
                                                    {...field}
                                                    className={serverErrors.phone ? "border-red-500" : ""}
                                                />
                                            </FormControl>
                                            <FormMessage>
                                                {form.formState.errors.phone?.message || getServerError("phone")}
                                            </FormMessage>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Street Address *</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="123 Industrial Blvd, Suite 100"
                                                {...field}
                                                rows={3}
                                                className={serverErrors.address ? "border-red-500" : ""}
                                            />
                                        </FormControl>
                                        <FormMessage>
                                            {form.formState.errors.address?.message || getServerError("address")}
                                        </FormMessage>
                                    </FormItem>
                                )}
                            />

                            {/* Display general form errors */}
                            {serverErrors.form && (
                                <div className="text-sm text-red-500 bg-red-50 p-3 rounded-md">
                                    {serverErrors.form[0]}
                                </div>
                            )}

                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.back()}
                                    disabled={loading}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={loading}>
                                    <LoadingSwap isLoading={loading}>
                    <span className="inline-flex items-center gap-2">
                      {mode === "create" ? (
                          <>
                              <Plus className="h-4 w-4" />
                              <span>Create Supplier</span>
                          </>
                      ) : (
                          <>
                              <Save className="h-4 w-4" />
                              <span>Update Supplier</span>
                          </>
                      )}
                    </span>
                                    </LoadingSwap>
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}