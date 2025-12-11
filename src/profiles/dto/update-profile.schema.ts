import { z } from 'zod';

export const UpdateProfileSchema = z.object({
  name: z.string().min(3).max(100),
  description: z.string().min(3).max(256),
});
