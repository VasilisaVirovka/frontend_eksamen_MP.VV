import { z } from "zod";

// === COMMENT VALIDATION ===
export const commentSchema = z.object({

  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters"),


  content: z
    .string()
    .trim()
    .min(5, "Comment must be at least 5 characters")
    .max(500, "Comment cannot exceed 500 characters"),
});