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
exports.FIRMWARE_TOOL_CONTRACTS = void 0;
var firmwareAnalysis_js_1 = require("../../domain/firmware/firmwareAnalysis.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("../toolEffects.js");
/** Explicit local firmware observations and extraction, backed by caller-supplied tools. */
exports.FIRMWARE_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_firmware_regions" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_firmware_regions")), { kind: "firmware-provider", description: "Inspect signature candidates in a local firmware file with Binwalk 3.1.x (verified with 3.1.0). Returns offsets, reported lengths, descriptions and raw confidence values. Length validation and runtime addresses remain unknown. No extraction or target execution. Linux, caller-supplied tool and util-linux prlimit required; 128 MiB input limit, one worker and 120-second deadline.", inputSchema: firmwareAnalysis_js_1.firmwareInputSchemas.inspect_firmware_regions, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(firmwareAnalysis_js_1.firmwareResultSchemas.inspect_firmware_regions), examples: [
            {
                title: "Inspect firmware regions",
                input: { path: "/tmp/firmware.bin" },
            },
        ] }),
    __assign(__assign({ name: "extract_firmware" }, (0, toolEffects_js_1.toolContractMetadata)("extract_firmware")), { kind: "firmware-provider", description: "Extract caller-selected firmware bytes with Unblob 26.6.x (verified with 26.6.4) into an absent output directory. Returns verified child paths/digests, task derivations, unknown chunks, extraction diagnostics and explicit extraction_gaps rows naming unextracted regions, missing extractor dependencies and a continuation_id referencing shared extraction_continuations recovery instructions. Preserves the default sandbox; publishes regular files only. Linux, caller-supplied tool, format-specific extractors and util-linux prlimit required. No mounts or extracted-code execution. Select a returned native file with open_binary for Ghidra analysis; decompressed offsets are not original-file addresses.", inputSchema: firmwareAnalysis_js_1.firmwareInputSchemas.extract_firmware, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(firmwareAnalysis_js_1.firmwareResultSchemas.extract_firmware), examples: [
            {
                title: "Extract selected firmware",
                input: {
                    path: "/tmp/firmware.bin",
                    output_directory: "/tmp/firmware-output",
                    range: { offset: 64, length: 4096 },
                },
            },
        ] }),
];
