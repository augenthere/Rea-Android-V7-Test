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
exports.ANDROID_TOOL_CONTRACTS = void 0;
var zod_1 = require("zod");
var androidAnalysis_js_1 = require("../../domain/android/androidAnalysis.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("../toolEffects.js");
/** Static APK operations backed by a separately supplied headless engine. */
exports.ANDROID_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_android_package" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_android_package")), { description: 'Inspect a local APK\'s package, SDK and permission declarations, decoded manifest and class/resource counts. Omitted or complete detail preserves the complete result. Select detail: "summary" for all declarations, engine identity and counts without decoded manifest text or duplicate raw calls; retains the complete source and returns a distinct linked inspect_analysis_view summary. Read the exact retained manifest with view kind android, facet manifest, offset and limit (UTF-16 code units), using normalized_result.parent_evidence_id. Does not execute the APK or verify signatures. Requires a caller-supplied JADX MCP JAR and JDK; uses one worker in an isolated temporary workspace.', kind: "android-provider", inputSchema: androidAnalysis_js_1.androidPackageInspectionInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.union([
            androidAnalysis_js_1.androidResultSchemas.inspect_android_package,
            analysisView_js_1.androidPackageSummaryViewResultSchema,
        ])), examples: [
            { title: "Inspect an APK", input: { path: "/tmp/Example.apk" } },
            {
                title: "Inspect APK declarations with retained manifest",
                input: { path: "/tmp/Example.apk", detail: "summary" },
            },
        ] }),
    __assign(__assign({ name: "search_android_classes" }, (0, toolEffects_js_1.toolContractMetadata)("search_android_classes")), { description: "Search complete decompiler class-name rows in an explicit local APK by case-sensitive substring. Empty query inventories all rows. Repeated names remain repeated and appear in duplicate_names; the provider accepts only class names for lookup, so these rows do not identify which same-name class node a later lookup selects. Retains artifact and engine identity; no APK execution.", kind: "android-provider", inputSchema: androidAnalysis_js_1.androidInputSchemas.search_android_classes, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(androidAnalysis_js_1.androidResultSchemas.search_android_classes), examples: [
            {
                title: "Find activity classes",
                input: { path: "/tmp/Example.apk", query: "Activity" },
            },
        ] }),
    __assign(__assign({ name: "inspect_android_class" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_android_class")), { description: "Inspect one exact Android class's parsed methods, fields and inner classes, including synthetic members. Returns display signatures and exact DEX prototypes without generating source. A prototype is not a complete raw method ID; overload indices remain consistent within the artifact and engine session.", kind: "android-provider", inputSchema: androidAnalysis_js_1.androidInputSchemas.inspect_android_class, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(androidAnalysis_js_1.androidResultSchemas.inspect_android_class), examples: [
            {
                title: "Inspect a class",
                input: { path: "/tmp/Example.apk", class_name: "example.MainActivity" },
            },
        ] }),
    __assign(__assign({ name: "inspect_android_method" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_android_method")), { description: "Decompile one Android method with smali fallback. Requires explicit overload_index when multiple methods share a name. Reports its DEX prototype, representation, fallback markers and source truncation; display signatures may be aliases.", kind: "android-provider", inputSchema: androidAnalysis_js_1.androidInputSchemas.inspect_android_method, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(androidAnalysis_js_1.androidResultSchemas.inspect_android_method), examples: [
            {
                title: "Decompile a method",
                input: {
                    path: "/tmp/Example.apk",
                    class_name: "example.MainActivity",
                    method_name: "onCreate",
                },
            },
        ] }),
    __assign(__assign({ name: "trace_android_references" }, (0, toolEffects_js_1.toolContractMetadata)("trace_android_references")), { description: "Trace incoming static using nodes to an exact Android class or selected method overload. The total counts containing nodes, not individual invoke instructions. Use inspect_android_class to choose an overload_index when names collide. Source lines and the containing node dex_offset remain unknown. direct_invokes carries exact DEX code-unit instruction offsets when available; direct_invokes_exhaustive false marks byte-bounded partial instruction evidence, and null means coverage is unknown. Using-node coverage remains separate; no runtime calls are inferred.", kind: "android-provider", inputSchema: androidAnalysis_js_1.androidInputSchemas.trace_android_references, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(androidAnalysis_js_1.androidResultSchemas.trace_android_references), examples: [
            {
                title: "Find references to a class",
                input: { path: "/tmp/Example.apk", class_name: "example.MainActivity" },
            },
        ] }),
];
