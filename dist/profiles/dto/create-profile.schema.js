"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProfileSchema = void 0;
const zod_1 = require("zod");
exports.CreateProfileSchema = zod_1.z.object({
    name: zod_1.z.string().min(3).max(100),
    description: zod_1.z.string().min(3).max(256),
});
//# sourceMappingURL=create-profile.schema.js.map