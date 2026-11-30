import { z } from "zod";

// === COMMENT VALIDATION ===

export const commentSchema = z.object({

  // === NAME VALIDATION ===

  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters"),

  // === EMAIL VALIDATION ===

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(254, "Email cannot exceed 254 characters"),

  // === COMMENT VALIDATION ===

  content: z
    .string()
    .trim()
    .min(5, "Comment must be at least 5 characters")
    .max(500, "Comment cannot exceed 500 characters"),
});