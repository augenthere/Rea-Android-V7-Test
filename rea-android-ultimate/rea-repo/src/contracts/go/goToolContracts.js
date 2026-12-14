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
exports.GO_TOOL_CONTRACTS = void 0;
var goBinary_js_1 = require("../../domain/go/goBinary.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
/** Static Go metadata is independent of active native-analysis providers and host toolchains. */
exports.GO_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_go_binary" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_go_binary")), { kind: "artifact-provider", description: "Inspect embedded Go compiler version, main module, dependency/replacement versions and build settings in an explicit local ELF, PE or thin Mach-O image. Returns original artifact SHA-256, exact build-info source ranges, raw framed module bytes and unparsed module-text lines inline as observed Evidence. Supports inline and historical pointer encodings without installing Go, opening a disassembler, executing the target, writing temporary files or accessing the network. Missing metadata is reported as unknown, not proof that an image is not Go. Does not recover functions, source mappings, types or runtime behavior. Resource guards bound files to 256 MiB, aggregate embedded strings to 1 MiB, structural table decoding to 16 MiB and complete inline metadata to 8 MiB; malformed, unsupported and oversized inputs receive typed failures rather than partial success.", inputSchema: goBinary_js_1.inspectGoBinaryInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(goBinary_js_1.goBinarySchema), examples: [
            {
                title: "Inspect embedded build provenance",
                input: { path: "/artifacts/application" },
            },
        ] }),
];
