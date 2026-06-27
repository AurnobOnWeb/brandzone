"use server";

import { serverEnv } from "@/data/env";
import { getAuthToken } from "@/lib/actions/auth";
import {BrandFormData, brandFormSchema} from "@/schema/admin/vendor";

// Configuration
const API_BASE_URL = serverEnv.API_BASE_URL;

export interface AdminBrand {
  id: string;
  shop_name: string;
  logo?: string;
  business_email?: string;
  business_phone?: string;
  status: string;
  business_type?: string;
  created_at: string;
}

export interface PaginatedBrands {
  data: AdminBrand[];
  status: string;
  statusCode: number;
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    from: number;
    to: number;
    total: number;
  };
}

export async function getAdminBrands(
    query: {
      page?: string;
      limit?: string;
      search?: string;
    } = {}
): Promise<PaginatedBrands> {
  const { page = "1", limit = "15", search = "" } = query;

  const searchParams = new URLSearchParams();
  if (page) searchParams.set("page", page);
  if (limit) searchParams.set("limit", limit);
  if (search.trim()) searchParams.set("search", search.trim()); // Fixed: trim search

  const queryString = searchParams.toString();
  const url = `${API_BASE_URL}/admin/vendors${queryString ? "?" + queryString : ""}`;

  try {
    const token = await getAuthToken();
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { tags: ["vendors"] }, // Add cache tag
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (e) {
    console.error("Error fetching brands:", e);
    return {
      data: [],
      status: "error",
      statusCode: 500,
      pagination: {
        current_page: 1,
        last_page: 1,
        per_page: parseInt(limit.toString()),
        from: 0,
        to: 0,
        total: 0,
      },
    };
  }
}

export async function createBrand(data: BrandFormData): Promise<{
  status: string;
  message: string;
  data?: {
    errors?: Record<string, string[]>;
    vendor?: any;
  };
}> {
  const validatedData = brandFormSchema.parse(data);

  try {
    const token = await getAuthToken();

    // Create FormData
    const formData = new FormData();
    Object.entries(validatedData).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        formData.append(key, value.toString());
      }
    });

    const response = await fetch(`${API_BASE_URL}/admin/vendors`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      // Return the error response without throwing
      return {
        status: result.status || "error",
        message: result.message || "Failed to create brand",
        data: { errors: result.data?.errors }
      };
    }

    return result;
  } catch (error) {
    console.error("Error creating brand:", error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Failed to create brand",
      data: { errors: undefined }
    };
  }
}

export async function deleteBrand(id: string) {
  try {
    const token = await getAuthToken();
    const response = await fetch(`${API_BASE_URL}/admin/vendors/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to delete brand");
    }

    return await response.json();
  } catch (error) {
    console.error("Error deleting brand:", error);
    throw error;
  }
}

export async function suspendBrand(id: string, reason: string) {
  try {
    const token = await getAuthToken();

    const response = await fetch(`${API_BASE_URL}/admin/vendors/${id}/suspend`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ reason }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to suspend brand");
    }

    return await response.json();
  } catch (error) {
    console.error("Error suspending brand:", error);
    throw error;
  }
}

export async function updateBrand(id: string, data: Partial<BrandFormData>) {
  try {
    const token = await getAuthToken();

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        formData.append(key, value.toString());
      }
    });
formData.append('_method', 'PUT');
    const response = await fetch(`${API_BASE_URL}/admin/vendors/${id}/update`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();
    console.log(result);
    if (!response.ok) {
      return {
        status: result.status || "error",
        message: result.message || "Failed to update brand",
        data: { errors: result.data?.errors }
      };
    }

    return result;
  } catch (error) {
    console.error("Error updating brand:", error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Failed to update brand",
      data: { errors: undefined }
    };
  }
}


export async function getBrandById(id: string) {
  try {
    const token = await getAuthToken();
    const response = await fetch(`${API_BASE_URL}/admin/vendors/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (error) {
    console.error("Error fetching brand:", error);
    throw error;
  }
}
