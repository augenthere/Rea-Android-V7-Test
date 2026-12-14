"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOPPER_MEMORY_TOOL_DEFINITIONS = void 0;
var zod_1 = require("zod");
var toolContractHelpers_js_1 = require("./toolContractHelpers.js");
var bytePattern_js_1 = require("../domain/native/bytePattern.js");
/** Hopper memory and file-mapping contracts. */
exports.HOPPER_MEMORY_TOOL_DEFINITIONS = [
    {
        name: "search_bytes",
        description: "Find masked byte signatures in initialized analyzed memory. Hex byte pairs and ?? wildcards are supported; an optional equal-length hex mask selects bits. Bounds are inclusive. Matches are ordered by provider address and never span blocks. Coverage describes this page; reuse the same query with next_cursor to continue. Uninitialized blocks are listed separately. Ghidra only; Hopper is unavailable.",
        inputSchema: zod_1.z
            .strictObject(__assign(__assign({}, bytePattern_js_1.bytePatternFields), { document: toolContractHelpers_js_1.document, start: toolContractHelpers_js_1.address.optional(), end: toolContractHelpers_js_1.address.optional(), limit: zod_1.z.number().int().min(1).max(1000).default(100), cursor: zod_1.z.string().min(1).optional() }))
            .superRefine(bytePattern_js_1.validateBytePattern),
    },
    {
        name: "read_bytes",
        description: "Read analyzed bytes from one provider-normalized virtual address. The hexadecimal payload reports the exact returned length; incomplete reads remain explicit and unsupported provider APIs return typed capability unavailability.",
        inputSchema: zod_1.z.object({
            address: toolContractHelpers_js_1.address,
            length: zod_1.z.number().int().min(1).default(256),
            document: toolContractHelpers_js_1.document,
        }),
    },
    {
        name: "address_to_file_offset",
        description: "Map one provider-normalized virtual address to its original nonnegative file offset. Hopper verifies the original bytes against the selected executable digest and translates FAT image-relative offsets using the loaded header. Results preserve the provider coordinate, image base, and source path. Unmapped addresses fail explicitly; changed or unavailable sources return typed errors retaining native mapping facts as partial evidence.",
        inputSchema: zod_1.z.object({ address: toolContractHelpers_js_1.address, document: toolContractHelpers_js_1.document }),
    },
];
