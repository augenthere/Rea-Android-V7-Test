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
exports.FLUTTER_TOOL_CONTRACTS = void 0;
var zod_1 = require("zod");
var flutterBuildAnalysis_js_1 = require("../../domain/flutter/flutterBuildAnalysis.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("../toolEffects.js");
/** Flutter build identification by pure APK parsing. */
exports.FLUTTER_TOOL_CONTRACTS = [
    __assign(__assign({ name: "identify_flutter_build" }, (0, toolEffects_js_1.toolContractMetadata)("identify_flutter_build")), { description: "Identify a Flutter app's build facts by pure parsing: the Dart VM snapshot hash from every lib/<abi>/libapp.so AOT section (vm and isolate, cross-checked), per-ABI library digests, the engine library's GNU build-id, and any labeled Dart version or toolchain strings libflutter.so carries. The snapshot hash is the artifact that maps to a Dart SDK release through an external dataset; REA performs no lookup. No engine, no execution, no external tools.", kind: "flutter-provider", inputSchema: flutterBuildAnalysis_js_1.flutterInputSchemas.identify_flutter_build, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(flutterBuildAnalysis_js_1.flutterResultSchemas.identify_flutter_build), examples: [
            {
                title: "Identify a Flutter build",
                input: { path: "/targets/Example.apk" },
            },
        ] }),
    __assign(__assign({ name: "inspect_dart_aot" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_dart_aot")), { description: "Inspect one ABI's Dart AOT snapshot inside an APK: the four snapshot symbols located through the ELF dynamic symbol table with their offsets, sizes, and section headers (magic, kind, length), the snapshot hash, and a bounded string-pool projection from the isolate data section (package: source URIs, dart: SDK URIs, identifier-like tokens) exposing the app's dependency structure. String-pool entries are byte-pattern observations, not deserialized cluster semantics; typed class and function recovery needs an SDK-specific parser. Omitted or complete detail returns the full observation. Select detail: \"summary\" for target/ABI/library identity, all snapshot headers, coverage and original lower-bound counts without string lists. The complete source stays retained; read returned strings via inspect_analysis_view with parent_evidence_id and kind dart-aot, collection package_uris/dart_uris/class_like_tokens, offset and limit. Exhausting pages does not imply complete pool coverage. No engine, no execution.", kind: "flutter-provider", inputSchema: flutterBuildAnalysis_js_1.dartAotInspectionInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([
            flutterBuildAnalysis_js_1.flutterResultSchemas.inspect_dart_aot,
            analysisView_js_1.dartAotSummaryViewResultSchema,
        ])), examples: [
            {
                title: "Inspect the preferred ABI's AOT snapshot",
                input: { path: "/targets/Example.apk" },
            },
            {
                title: "Inspect one ABI explicitly",
                input: { path: "/targets/Example.apk", abi: "arm64-v8a" },
            },
            {
                title: "Inspect snapshot identity with retained string lists",
                input: { path: "/targets/Example.apk", detail: "summary" },
            },
        ] }),
];
