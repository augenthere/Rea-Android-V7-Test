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
exports.COMPARE_WASM_INTERFACES_CONTRACT = exports.wasmInterfaceComparisonSchema = exports.compareWasmInterfacesInputSchema = void 0;
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var zod_1 = require("zod");
var evidenceInputContracts_js_1 = require("../evidenceInputContracts.js");
var wasmInterface_js_1 = require("../../domain/wasm/wasmInterface.js");
var toolEffects_js_1 = require("../toolEffects.js");
exports.compareWasmInterfacesInputSchema = zod_1.z.strictObject({
    left: evidenceInputContracts_js_1.evidenceInputSchema.describe("Exact complete inspect_wasm_artifact Evidence or retained session reference"),
    right: evidenceInputContracts_js_1.evidenceInputSchema.describe("Exact complete inspect_wasm_artifact Evidence or retained session reference"),
    scope: zod_1.z
        .enum(["imports", "exports", "both"])
        .describe("Explicit interface selection; static equality does not establish runtime compatibility"),
});
var identity = zod_1.z.object({
    evidence_id: zod_1.z.string(),
    artifact: zod_1.z.object({
        path: zod_1.z.string(),
        sha256: zod_1.z.string(),
        bytes: zod_1.z.number().int().nonnegative(),
    }),
});
exports.wasmInterfaceComparisonSchema = zod_1.z.object({
    left: identity,
    right: identity,
    scope: zod_1.z.enum(["imports", "exports", "both"]),
    coverage: zod_1.z.enum(["complete-within-inputs", "partial", "unknown"]),
    changes: zod_1.z.array(zod_1.z.object({
        direction: zod_1.z.enum(["import", "export"]),
        module: zod_1.z.string().nullable(),
        name: zod_1.z.string(),
        state: zod_1.z.enum(["added", "removed", "changed", "unchanged", "unknown"]),
        left: wasmInterface_js_1.wasmInterfaceSchema.shape.entries,
        right: wasmInterface_js_1.wasmInterfaceSchema.shape.entries,
        reason: zod_1.z.string().nullable(),
    })),
    summary: zod_1.z.object({
        added: zod_1.z.number(),
        removed: zod_1.z.number(),
        changed: zod_1.z.number(),
        unchanged: zod_1.z.number(),
        unknown: zod_1.z.number(),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
exports.COMPARE_WASM_INTERFACES_CONTRACT = __assign(__assign({ name: "compare_wasm_interfaces" }, (0, toolEffects_js_1.toolContractMetadata)("compare_wasm_interfaces")), { kind: "application", description: "Compare typed core WASM import/export names, kinds and exact signatures from two authenticated inspect_wasm_artifact Evidence records. Select imports, exports or both explicitly. Retained references resolve only in the current session; CLI accepts portable inline Evidence. Duplicate names, unsupported types and missing historical interface facets remain unknown. Preserve original module digests and every occurrence; no source acquisition, module execution or runtime-compatibility inference.", inputSchema: exports.compareWasmInterfacesInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(exports.wasmInterfaceComparisonSchema), examples: [] });
