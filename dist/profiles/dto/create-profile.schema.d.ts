import { z } from 'zod';
export declare const CreateProfileSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
}, z.core.$strip>;
