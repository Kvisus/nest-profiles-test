import { z } from 'zod';
export declare const UpdateProfileSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
}, z.core.$strip>;
