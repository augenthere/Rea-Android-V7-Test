"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.functionInstructionInputSchema = void 0;
var zod_1 = require("zod");
/** Provider-neutral input for a function's complete raw instruction list. */
exports.functionInstructionInputSchema = zod_1.z.object({
    procedure: zod_1.z.string().describe("The procedure name or address"),
    document: zod_1.z.string().optional().describe("The document name"),
});
