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
exports.BINARY_DIAGNOSTICS_TOOL_CONTRACTS = exports.inspectBinaryLayoutRequestSchema = void 0;
var recordedCrash_js_1 = require("../../domain/native/recordedCrash.js");
var binaryLayout_js_1 = require("../../domain/native/binaryLayout.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
var analysisDetail_js_1 = require("../analysisDetail.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var peResources_js_1 = require("../../domain/native/peResources.js");
/** Caller-selected delivery of completed binary layout Evidence. */
exports.inspectBinaryLayoutRequestSchema = binaryLayout_js_1.inspectBinaryLayoutInputSchema.extend({ detail: analysisDetail_js_1.analysisDetailSchema });
/** Offline binary diagnostics are independent of macOS process/UI providers. */
exports.BINARY_DIAGNOSTICS_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_pe_resources" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_pe_resources")), { kind: "native-provider", description: "Inspect one explicit local PE32/PE32+ image's complete bounded type/name/language resource tree without executing it or opening a disassembler. Returns numeric IDs versus original UTF-16 names, directory/data-entry file locations, payload RVA/file ranges, complete SHA-256 hashes and static RT_GROUP_ICON image-resource candidates. Language fallback, image decoding and actual shell/window loading remain unobserved. Reads a stable regular file; malformed or ambiguous mappings, non-identical overlapping ranges and exhausted budgets return no partial success. Portable on supported Node hosts; no Windows SDK or engine installation required.", inputSchema: peResources_js_1.inspectPeResourcesInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(peResources_js_1.peResourcesSchema), examples: [
            {
                title: "Inspect PE resource identities and icon relationships",
                input: { path: "/artifacts/application.exe" },
            },
        ] }),
    __assign(__assign({ name: "inspect_binary_layout" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_binary_layout")), { kind: "native-provider", description: "Inspect an explicit local binary without launching it as a host process. Returns file-backed section/segment ranges, linked addresses, original symbol/REL/RELA table identities, complete encoded RELR tables and upstream-derived offsets with unknown per-word locations/addends, raw name bytes, dependency/interpreter names and static mitigation inferences inline with artifact SHA-256 Evidence. Initial profile: ELF64 x86-64 little-endian EXEC/DYN/REL on Linux x64 via caller-supplied Python with unchanged pwntools 4.15.0, pyelftools 0.33 and Unicorn 2.1.2. Runtime addresses/library paths, overall relocation inventory completeness and complete derived GOT/PLT coverage remain unknown. Zero executable entry values mean absence; relocatable entries are not applicable. Upstream can emulate PLT instructions with Unicorn for derived static maps. Uses bounded complete output and owned temporary files/processes; malformed, unsupported or oversized objects return no partial success. Select detail summary to retain the complete layout Evidence in this session and receive only its summary view, then inspect sections, symbols, mitigations or linkage with inspect_analysis_view.", inputSchema: exports.inspectBinaryLayoutRequestSchema, outputSchema: (0, analysisDetail_js_1.analysisDetailOutputSchemaOf)(binaryLayout_js_1.binaryLayoutSchema, analysisView_js_1.binaryLayoutSummaryViewResultSchema), examples: [
            {
                title: "Inspect ELF linked and file layout",
                input: { path: "/artifacts/application.elf" },
            },
            {
                title: "Retain the complete layout and return its summary view",
                input: { path: "/artifacts/application.elf", detail: "summary" },
            },
        ] }),
    __assign(__assign({ name: "inspect_recorded_crash" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_recorded_crash")), { kind: "native-provider", description: "Inspect a supplied Linux ELF64 amd64 or AArch64 little-endian core without launching its target or attaching to any live PID. Returns all recorded segments, raw note owners/descriptors and source ranges, every Linux CORE PRSTATUS thread/register and SIGINFO fields inline with SHA-256 Evidence. Historical PID is recorded metadata; current process/file identity, note coverage and signal-thread associations stay unknown. Optionally add derived core-only GDB/pwndbg mapping candidates through explicit BYO configuration; zero map flags mean unknown permissions. Uses the same stable snapshot for both stages, bounded complete output and owned cleanup. Linux x64 host profile: unchanged pwntools 4.15.0/pyelftools 0.33/Unicorn 2.1.2; optional unchanged pwndbg 2026.09.15. No implicit executable/library pairing, GDB command language, host configuration changes or dependency installation.", inputSchema: recordedCrash_js_1.inspectRecordedCrashInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(recordedCrash_js_1.recordedCrashSchema), examples: [
            {
                title: "Inspect recorded registers and signal evidence",
                input: { path: "/artifacts/crash.core" },
            },
            {
                title: "Add core-only debugger mapping candidates",
                input: {
                    path: "/artifacts/crash.core",
                    include_debugger_context: true,
                },
            },
        ] }),
];
