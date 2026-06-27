"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { getCampaignWithProducts } from '@/lib/actions/campaigns';
import { UserProduct } from '@/types/products';
import { CampaignWithProducts } from "@/types";
import {
    Calendar,
    ShoppingBag,
    CheckCircle,
    XCircle,
    TrendingUp,
    Clock,
} from 'lucide-react';

import {
    Card,
    CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import ProductItem from "@/components/Products/product-item";

const CampaignProducts = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [campaignData, setCampaignData] = useState<CampaignWithProducts | null>(null);

    const campaignSlug = params.slug as string;

    useEffect(() => {
        fetchCampaignProducts();
    }, [campaignSlug, searchParams]);

    const fetchCampaignProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const query: Record<string, string> = {};
            const page = searchParams.get('page');
            if (page) {
                query.page = page;
            }
            const search = searchParams.get('search');
            if (search) {
                query.search = search;
            }

            const response = await getCampaignWithProducts(campaignSlug, query);
            console.log(response)
            if (response.status === 'success' && response.data) {
                setCampaignData(response.data);
            } else {
                setError(response.message || 'Failed to load campaign products');
            }
        } catch (err) {
            setError('An unexpected error occurred');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', page.toString());
        window.history.pushState(null, '', `?${params.toString()}`);
    };

    // Format date
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="space-y-8">
                    {/* Campaign Header Skeleton */}
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                        <div className="flex gap-4">
                            <Skeleton className="h-6 w-24" />
                            <Skeleton className="h-6 w-32" />
                        </div>
                    </div>

                    {/* Products Grid Skeleton */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <Card key={i} className="overflow-hidden">
                                <Skeleton className="h-48 w-full" />
                                <CardContent className="pt-4 space-y-3">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-3/4" />
                                    <div className="flex items-center justify-between">
                                        <Skeleton className="h-6 w-20" />
                                        <Skeleton className="h-6 w-16" />
                                    </div>
                                    <Skeleton className="h-10 w-full" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <Alert variant="destructive">
                    <XCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </div>
        );
    }

    if (!campaignData) {
        return (
            <div className="container mx-auto px-4 py-8">
                <Alert>
                    <AlertTitle>Campaign not found</AlertTitle>
                    <AlertDescription>
                        {`The campaign you're looking for doesn't exist or has been removed.`}
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    const { campaign, products, pagination } = campaignData;
    const isCampaignActive = campaign?.is_active;
    const totalPages = pagination?.last_page || 1;
    const currentPage = pagination?.current_page || 1;


    return (
        <div className="container mx-auto px-4 py-8">
            {/* Campaign Header */}
            <div className="mb-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                            {campaign?.name}
                        </h1>
                        <p className="text-muted-foreground mt-2">
                            {campaign?.description}
                        </p>
                    </div>
                    <Badge variant={isCampaignActive ? "default" : "secondary"} className="text-sm px-3 py-1">
                        {isCampaignActive ? (
                            <CheckCircle className="mr-2 h-3 w-3" />
                        ) : (
                            <XCircle className="mr-2 h-3 w-3" />
                        )}
                        {isCampaignActive ? 'Active Campaign' : 'Ended Campaign'}
                    </Badge>
                </div>

                {/* Campaign Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Products</p>
                                    <p className="text-2xl font-bold">{campaign?.products_count}</p>
                                </div>
                                <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                                    <p className="text-sm font-semibold">{formatDate(campaign?.starts_at)}</p>
                                </div>
                                <Calendar className="h-8 w-8 text-muted-foreground" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">End Date</p>
                                    <p className="text-sm font-semibold">{formatDate(campaign?.ends_at)}</p>
                                </div>
                                <Clock className="h-8 w-8 text-muted-foreground" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                                    <p className={`text-sm font-semibold ${isCampaignActive ? 'text-green-600' : 'text-red-600'}`}>
                                        {isCampaignActive ? 'Live Now' : 'Expired'}
                                    </p>
                                </div>
                                <TrendingUp className="h-8 w-8 text-muted-foreground" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Separator className="my-8" />

            {/* Products Section */}
            <div className="mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl font-bold">Campaign Products</h2>
                        <p className="text-muted-foreground">
                            Showing {products?.length} of {pagination?.total} products
                        </p>
                    </div>

                    {/*<div className="flex items-center gap-2">*/}
                    {/*    <Input*/}
                    {/*        placeholder="Search products..."*/}
                    {/*        className="w-full sm:w-64"*/}
                    {/*        defaultValue={searchParams.get('search') || ''}*/}
                    {/*        onKeyDown={(e) => {*/}
                    {/*            if (e.key === 'Enter') {*/}
                    {/*                const value = (e.target as HTMLInputElement).value;*/}
                    {/*                const params = new URLSearchParams(searchParams.toString());*/}
                    {/*                if (value) {*/}
                    {/*                    params.set('search', value);*/}
                    {/*                    params.set('page', '1');*/}
                    {/*                } else {*/}
                    {/*                    params.delete('search');*/}
                    {/*                }*/}
                    {/*                window.history.pushState(null, '', `?${params.toString()}`);*/}
                    {/*            }*/}
                    {/*        }}*/}
                    {/*    />*/}
                    {/*</div>*/}
                </div>

                {products?.length > 0 ? (
                    <>
                        {/* Products Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product: UserProduct) => (
                                <ProductItem key={product.id} product={product} />
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="mt-8">
                                <Pagination>
                                    <PaginationContent>
                                        <PaginationItem>
                                            <PaginationPrevious
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    if (currentPage > 1) handlePageChange(currentPage - 1);
                                                }}
                                                className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                                            />
                                        </PaginationItem>

                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            let pageNum;
                                            if (totalPages <= 5) {
                                                pageNum = i + 1;
                                            } else if (currentPage <= 3) {
                                                pageNum = i + 1;
                                            } else if (currentPage >= totalPages - 2) {
                                                pageNum = totalPages - 4 + i;
                                            } else {
                                                pageNum = currentPage - 2 + i;
                                            }

                                            return (
                                                <PaginationItem key={pageNum}>
                                                    <PaginationLink
                                                        href="#"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            handlePageChange(pageNum);
                                                        }}
                                                        isActive={currentPage === pageNum}
                                                    >
                                                        {pageNum}
                                                    </PaginationLink>
                                                </PaginationItem>
                                            );
                                        })}

                                        {totalPages > 5 && currentPage < totalPages - 2 && (
                                            <PaginationItem>
                                                <PaginationEllipsis />
                                            </PaginationItem>
                                        )}

                                        <PaginationItem>
                                            <PaginationNext
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    if (currentPage < totalPages) handlePageChange(currentPage + 1);
                                                }}
                                                className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                                            />
                                        </PaginationItem>
                                    </PaginationContent>
                                </Pagination>
                            </div>
                        )}
                    </>
                ) : (
                    <Alert>
                        <ShoppingBag className="h-4 w-4" />
                        <AlertTitle>No products found</AlertTitle>
                        <AlertDescription>
                            {`This campaign doesn't have any products yet. Check back later!`}
                        </AlertDescription>
                    </Alert>
                )}
            </div>
        </div>
    );
};


export default CampaignProducts;