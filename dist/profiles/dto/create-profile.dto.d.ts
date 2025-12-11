declare const CreateProfileDto_base: import("nestjs-zod").ZodDto<import("zod").ZodObject<{
    name: import("zod").ZodString;
    description: import("zod").ZodString;
}, import("zod/v4/core").$strip>> & {
    io: "input";
};
export declare class CreateProfileDto extends CreateProfileDto_base {
    name: string;
    description: string;
}
export {};
