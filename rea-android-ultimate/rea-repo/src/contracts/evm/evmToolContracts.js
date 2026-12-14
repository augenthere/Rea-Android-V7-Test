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
exports.EVM_TOOL_CONTRACTS = exports.INSPECT_EVM_INTERFACE_CONTRACT = void 0;
var evmInterface_js_1 = require("../../domain/evm/evmInterface.js");
var toolEffects_js_1 = require("../toolEffects.js");
var analysisDetail_js_1 = require("../analysisDetail.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
/** Delivery selection leaves the existing provider input and original Evidence unchanged. */
var evmInterfaceInspectionInputSchema = evmInterface_js_1.inspectEvmInterfaceInputSchema.extend({
    detail: analysisDetail_js_1.analysisDetailSchema.unwrap().optional(),
});
/** Target-free EVM capabilities are independent of archive/Apple artifact providers. */
exports.INSPECT_EVM_INTERFACE_CONTRACT = __assign(__assign({ name: "inspect_evm_interface" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_evm_interface")), { kind: "artifact-provider", description: 'Inspect explicit local flat EVM bytecode without target execution or chain/RPC access. Select raw or hex encoding explicitly. Omitted or complete detail returns original carrier and decoded identities, full bytecode and all inferred interface candidates inline. For all inferred selectors/offsets/arguments/mutability and identities without bytecode hex or duplicated stdout, select detail: "summary" on this first call: it retains unchanged complete Evidence and returns a distinct linked inspect_analysis_view summary. Read original function rows or bytecode_hex/stdout/stderr text pages using view kind evm and normalized_result.parent_evidence_id; original complete Evidence remains accessible. Bytecode kind, hardfork, deployed authenticity and discovery completeness stay unknown; summary coverage covers only producer-returned candidates. Unchanged bundled EVMole 0.9.3/WASM in an owned bounded worker is initially real-verified on Linux x64; EOF-style EF00 containers are unsupported. No signature lookup, wallet action or transaction broadcast.', inputSchema: evmInterfaceInspectionInputSchema, outputSchema: (0, analysisDetail_js_1.analysisDetailOutputSchemaOf)(evmInterface_js_1.evmInterfaceSchema, analysisView_js_1.evmInterfaceSummaryViewResultSchema), examples: [
        {
            title: "Inspect a local runtime bytecode hex carrier",
            input: { path: "/artifacts/runtime.hex", encoding: "hex" },
        },
        {
            title: "Read every inferred interface candidate without bytecode text",
            input: {
                path: "/artifacts/runtime.hex",
                encoding: "hex",
                detail: "summary",
            },
        },
    ] });
/** Preserve the default catalog's exact operation and ordering. */
exports.EVM_TOOL_CONTRACTS = [
    exports.INSPECT_EVM_INTERFACE_CONTRACT,
];
