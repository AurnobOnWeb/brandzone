"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Search,
    MoreVertical,
    Edit,
    Trash2,
    Eye,
    CheckCircle,
    XCircle,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Ban,
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
    getAdminBrands,
    deleteBrand,
    suspendBrand,
    type PaginatedBrands,
    type AdminBrand,
} from "@/lib/actions/admin/vendors";
import Image from "next/image";
import { toast } from "sonner";
import { useDebounce } from "@/hooks/use-debounce";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {BrandDialog} from "@/app/(pages)/(admin)/admin/_components/brand/brand-dialog";

export default function BrandsPage() {
    const [brands, setBrands] = useState<PaginatedBrands | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(15);

    // Delete dialog state
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [brandToDelete, setBrandToDelete] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    // Suspend dialog state
    const [suspendDialogOpen, setSuspendDialogOpen] = useState(false);
    const [brandToSuspend, setBrandToSuspend] = useState<string | null>(null);
    const [suspending, setSuspending] = useState(false);
    const [suspendReason, setSuspendReason] = useState("");

    const debouncedSearch = useDebounce(searchQuery, 300);

    const fetchBrands = useCallback(async () => {
        setLoading(true);
        try {
            const response = await getAdminBrands({
                page: currentPage.toString(),
                limit: limit.toString(),
                search: debouncedSearch, // Use debounced search here
            });

            setBrands(response);

            if (response.status !== "success") {
                toast.error("Failed to fetch brands");
            }
        } catch (error) {
            console.error("Error fetching brands:", error);
            toast.error("Failed to fetch brands");
        } finally {
            setLoading(false);
        }
    }, [currentPage, limit, debouncedSearch]);

    useEffect(() => {
        fetchBrands();
    }, [fetchBrands]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= (brands?.pagination?.last_page || 1)) {
            setCurrentPage(page);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status.toLowerCase()) {
            case "active":
            case "verified":
                return (
                    <Badge
                        variant="default"
                        className="bg-green-100 text-green-800 hover:bg-green-100"
                    >
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Active
                    </Badge>
                );
            case "inactive":
            case "pending":
                return (
                    <Badge
                        variant="secondary"
                        className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                    >
                        <XCircle className="h-3 w-3 mr-1" />
                        Pending
                    </Badge>
                );
            case "suspended":
                return (
                    <Badge
                        variant="destructive"
                        className="bg-red-100 text-red-800 hover:bg-red-100"
                    >
                        <Ban className="h-3 w-3 mr-1" />
                        Suspended
                    </Badge>
                );
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-BD", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const handleDeleteClick = (id: string) => {
        setBrandToDelete(id);
        setDeleteDialogOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!brandToDelete) return;

        setDeleting(true);
        try {
            await deleteBrand(brandToDelete);
            toast.success("Brand deleted successfully");
            fetchBrands();
        } catch (error) {
            toast.error("Failed to delete brand");
        } finally {
            setDeleting(false);
            setDeleteDialogOpen(false);
            setBrandToDelete(null);
        }
    };

    const handleSuspendClick = (id: string) => {
        setBrandToSuspend(id);
        setSuspendDialogOpen(true);
    };

    const handleConfirmSuspend = async () => {
        if (!brandToSuspend || !suspendReason.trim()) {
            toast.error("Please provide a reason for suspension");
            return;
        }

        setSuspending(true);
        try {
            await suspendBrand(brandToSuspend, suspendReason);
            toast.success("Brand suspended successfully");
            fetchBrands();
        } catch (error) {
            toast.error("Failed to suspend brand");
        } finally {
            setSuspending(false);
            setSuspendDialogOpen(false);
            setBrandToSuspend(null);
            setSuspendReason("");
        }
    };

    return (
        <main className="flex-1 bg-slate-50 p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Vendors</h1>
                        <p className="text-slate-500 mt-1">Manage product brands</p>
                    </div>
                    <BrandDialog onSuccess={fetchBrands} />
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <CardTitle>All Vendors</CardTitle>
                            <form onSubmit={handleSearch} className="relative w-full md:w-64">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input
                                    placeholder="Search brands..."
                                    className="pl-10"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            handleSearch(e);
                                        }
                                    }}
                                />
                            </form>
                        </div>
                    </CardHeader>

                    <CardContent>
                        {loading ? (
                            <div className="space-y-4">
                                {[...Array(5)].map((_, i) => (
                                    <Skeleton key={i} className="h-12 w-full" />
                                ))}
                            </div>
                        ) : (
                            <>
                                <div className="rounded-md border">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Vendor</TableHead>
                                                <TableHead>Contact</TableHead>
                                                <TableHead>Business Type</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead>Created Date</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {brands?.data?.length ? (
                                                brands.data.map((brand: AdminBrand) => (
                                                    <TableRow key={brand.id}>
                                                        <TableCell className="font-medium">
                                                            <div className="flex items-center gap-3">
                                                                {brand.logo ? (
                                                                    <div className="relative h-10 w-10 rounded-full overflow-hidden bg-gray-100">
                                                                        <Image
                                                                            src={brand.logo}
                                                                            alt={brand.shop_name}
                                                                            fill
                                                                            className="object-cover"
                                                                            sizes="40px"
                                                                            onError={(e) => {
                                                                                // Fallback if image fails to load
                                                                                const target = e.target as HTMLImageElement;
                                                                                target.style.display = "none";
                                                                                const parent = target.parentElement;
                                                                                if (parent) {
                                                                                    const fallback = document.createElement("div");
                                                                                    fallback.className = "h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center";
                                                                                    fallback.innerHTML = `
                                            <span class="text-lg font-semibold text-gray-600">
                                              ${brand.shop_name?.charAt(0)?.toUpperCase() || "?"}
                                            </span>
                                          `;
                                                                                    parent.appendChild(fallback);
                                                                                }
                                                                            }}
                                                                        />
                                                                    </div>
                                                                ) : (
                                                                    <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                    <span className="text-lg font-semibold text-gray-600">
                                      {brand.shop_name?.charAt(0)?.toUpperCase() || "?"}
                                    </span>
                                                                    </div>
                                                                )}
                                                                <div>
                                                                    <p className="font-medium text-slate-900">
                                                                        {brand.shop_name}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="space-y-1">
                                                                <p className="text-sm">
                                                                    {brand.business_email || "No email"}
                                                                </p>
                                                                <p className="text-sm text-slate-500">
                                                                    {brand.business_phone || "No phone"}
                                                                </p>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            {brand.business_type ? (
                                                                <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">
                                  {brand.business_type
                                      .split("_")
                                      .map(
                                          (word) =>
                                              word.charAt(0).toUpperCase() +
                                              word.slice(1)
                                      )
                                      .join(" ")}
                                </span>
                                                            ) : (
                                                                <span className="text-slate-400">N/A</span>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>{getStatusBadge(brand.status)}</TableCell>
                                                        <TableCell>{formatDate(brand.created_at)}</TableCell>
                                                        <TableCell className="text-right">
                                                            <div className="flex items-center justify-end gap-2">
                                                                {/* View Button */}
                                                                <BrandDialog
                                                                    mode="view"
                                                                    brandId={brand.id}
                                                                    trigger={
                                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                                            <Eye className="h-4 w-4" />
                                                                        </Button>
                                                                    }
                                                                />

                                                                {/* Edit Button */}
                                                                <BrandDialog
                                                                    mode="update"
                                                                    brandId={brand.id}
                                                                    onSuccess={fetchBrands}
                                                                    trigger={
                                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                                            <Edit className="h-4 w-4" />
                                                                        </Button>
                                                                    }
                                                                />

                                                                {/* Dropdown Menu with options */}
                                                                <DropdownMenu>
                                                                    <DropdownMenuTrigger asChild>
                                                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                                                            <span className="sr-only">Open menu</span>
                                                                            <MoreVertical className="h-4 w-4" />
                                                                        </Button>
                                                                    </DropdownMenuTrigger>
                                                                    <DropdownMenuContent align="end">
                                                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>

                                                                        <BrandDialog
                                                                            mode="view"
                                                                            brandId={brand.id}
                                                                            trigger={
                                                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                                                                    <Eye className="h-4 w-4 mr-2" />
                                                                                    View Details
                                                                                </DropdownMenuItem>
                                                                            }
                                                                        />

                                                                        <BrandDialog
                                                                            mode="update"
                                                                            brandId={brand.id}
                                                                            onSuccess={fetchBrands}
                                                                            trigger={
                                                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                                                                    <Edit className="h-4 w-4 mr-2" />
                                                                                    Edit
                                                                                </DropdownMenuItem>
                                                                            }
                                                                        />

                                                                        {brand.status !== "suspended" && (
                                                                            <DropdownMenuItem onClick={() => handleSuspendClick(brand.id)}>
                                                                                <Ban className="h-4 w-4 mr-2" />
                                                                                Suspend
                                                                            </DropdownMenuItem>
                                                                        )}

                                                                        <DropdownMenuSeparator />

                                                                        <DropdownMenuItem
                                                                            className="text-red-600"
                                                                            onClick={() => handleDeleteClick(brand.id)}
                                                                        >
                                                                            <Trash2 className="h-4 w-4 mr-2" />
                                                                            Delete
                                                                        </DropdownMenuItem>
                                                                    </DropdownMenuContent>
                                                                </DropdownMenu>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell
                                                        colSpan={6}
                                                        className="text-center py-8 text-slate-500"
                                                    >
                                                        No brands found
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>
                                    </Table>
                                </div>

                                {/* Pagination */}
                                {brands && brands.pagination?.total > 0 && (
                                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-4">
                                        <div className="text-sm text-slate-500">
                                            Showing {brands.pagination.from} to {brands.pagination.to}{" "}
                                            of {brands.pagination.total} results
                                        </div>
                                        <div className="flex flex-col sm:flex-row items-center gap-4">
                                            <div className="flex items-center space-x-2">
                                                <p className="text-sm font-medium">Rows per page</p>
                                                <Select
                                                    value={limit.toString()}
                                                    onValueChange={(value) => {
                                                        setLimit(Number(value));
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <SelectTrigger className="h-8 w-[70px]">
                                                        <SelectValue placeholder={limit.toString()} />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {[10, 15, 20, 30, 50].map((pageSize) => (
                                                            <SelectItem
                                                                key={pageSize}
                                                                value={pageSize.toString()}
                                                            >
                                                                {pageSize}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="text-sm font-medium">
                                                    Page {brands.pagination.current_page} of{" "}
                                                    {brands.pagination.last_page}
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => handlePageChange(1)}
                                                        disabled={brands.pagination.current_page === 1}
                                                    >
                                                        <ChevronsLeft className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() =>
                                                            handlePageChange(brands.pagination.current_page - 1)
                                                        }
                                                        disabled={brands.pagination.current_page === 1}
                                                    >
                                                        <ChevronLeft className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() =>
                                                            handlePageChange(brands.pagination.current_page + 1)
                                                        }
                                                        disabled={
                                                            brands.pagination.current_page ===
                                                            brands.pagination.last_page
                                                        }
                                                    >
                                                        <ChevronRight className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() =>
                                                            handlePageChange(brands.pagination.last_page)
                                                        }
                                                        disabled={
                                                            brands.pagination.current_page ===
                                                            brands.pagination.last_page
                                                        }
                                                    >
                                                        <ChevronsRight className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the
                            brand and remove all associated data.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmDelete}
                            disabled={deleting}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            {deleting ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Suspend Dialog */}
            <Dialog open={suspendDialogOpen} onOpenChange={setSuspendDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Suspend Brand</DialogTitle>
                        <DialogDescription>
                            Please provide a reason for suspending this brand.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <Label htmlFor="reason">Reason for suspension</Label>
                        <Textarea
                            id="reason"
                            placeholder="Enter reason..."
                            value={suspendReason}
                            onChange={(e) => setSuspendReason(e.target.value)}
                            className="min-h-[100px]"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setSuspendDialogOpen(false)}
                            disabled={suspending}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleConfirmSuspend}
                            disabled={suspending || !suspendReason.trim()}
                        >
                            {suspending ? "Suspending..." : "Suspend Brand"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </main>
    );
}