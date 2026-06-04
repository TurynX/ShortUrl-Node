import z from "zod";

export const authSchema = z.object({
  email: z.email(),
  password: z.string().min(6).max(100),
});

export const urlSchema = z.object({
  userId: z.string(),
  url: z.url(),
});

export const deleteUrlSchema = z.object({
  userId: z.string(),
});
