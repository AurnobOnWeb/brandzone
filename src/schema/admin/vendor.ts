
import { z } from "zod";

export const brandFormSchema = z.object({
    shop_name: z.string().min(2, "Shop name must be at least 2 characters"),
    logo: z.string().optional(),
    business_email: z.email("Invalid email address").optional().or(z.literal("")),
    business_phone: z.string().optional(),
    business_type: z.enum(["sole_proprietorship", "partnership", "corporation", "llc"]).optional(),
    password: z.string().min(8, "Password must be at least 8 characters").optional(),
    password_confirmation: z.string().optional(),
}).refine((data) => {
    if (data.password || data.password_confirmation) {
        return data.password === data.password_confirmation;
    }
    return true;
}, {
    message: "Passwords don't match",
    path: ["password_confirmation"],
});

export type BrandFormData = z.infer<typeof brandFormSchema>;

// schema/admin/vendor.ts - Add update schema
export const updateBrandSchema = z.object({
    shop_name: z
        .string()
        .min(2, "Shop name must be at least 2 characters")
        .max(255, "Shop name cannot exceed 255 characters")
        .optional(),
    business_email: z.email("Invalid email address")
        .optional()
        .or(z.literal("")),
    business_phone: z
        .string()
        .regex(/^[+]?[0-9\s\-()]{10,20}$/, "Invalid phone number format")
        .optional()
        .or(z.literal("")),
    business_type: z
        .enum(["sole_proprietorship", "partnership", "corporation", "llc"])
        .optional(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .optional()
        .or(z.literal("")),
    password_confirmation: z.string().optional().or(z.literal("")),
}).refine((data) => {
    // Only validate password match if password is provided
    if (data.password && data.password.trim() !== "") {
        return data.password === data.password_confirmation;
    }
    return true;
}, {
    message: "Passwords don't match",
    path: ["password_confirmation"],
});

export type UpdateBrandData = z.infer<typeof updateBrandSchema>;