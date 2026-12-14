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
exports.NATIVE_TOOL_CONTRACTS = exports.swiftSymbolsSchema = void 0;
var zod_1 = require("zod");
var nativeCallObservation_js_1 = require("../../domain/native/nativeCallObservation.js");
var nativeUiObservation_js_1 = require("../../domain/native/nativeUiObservation.js");
var toolOutputSchemaGroups_js_1 = require("../toolOutputSchemaGroups.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var localPath_js_1 = require("../../domain/localPath.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
var analysisDetail_js_1 = require("../analysisDetail.js");
var examples = {
    inspect_macho: {},
    inspect_signature: {},
    inspect_plist: { path: "/Applications/Example.app/Contents/Info.plist" },
    list_architectures: {},
    observe_native_ui: { pid: 123, window_id: 456 },
    capture_native_ui_scenario: {
        pid: 123,
        window_id: 456,
        steps: [{ kind: "wait", milliseconds: 100 }],
    },
    demangle_swift: { symbols: ["$s4Test3fooyyF"] },
    observe_native_calls: {
        breakpoints: [
            {
                kind: "objc-method",
                class_name: "NSURLSession",
                selector: "dataTaskWithRequest:completionHandler:",
            },
            { kind: "function", name: "open", module: "libsystem_kernel.dylib" },
        ],
        arguments: ["--help"],
        duration_ms: 5000,
        backtrace_frames: 4,
    },
};
var native = function (name, description, inputSchema) {
    var _a;
    var outputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.nativeOutputSchemas, name);
    var strictInputSchema = inputSchema.strict();
    return __assign(__assign({ name: name }, (0, toolEffects_js_1.toolContractMetadata)(name)), { description: description, kind: "native-provider", inputSchema: strictInputSchema, outputSchema: outputSchema, examples: [
            {
                title: "Example ".concat(name.replaceAll("_", " "), " request"),
                input: zod_1.z
                    .record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema)
                    .parse((_a = examples[name]) !== null && _a !== void 0 ? _a : {}),
            },
        ] });
};
/** Ordered single-line symbols; `swift-demangle` ends each result with LF. */
exports.swiftSymbolsSchema = zod_1.z.array(zod_1.z
    .string()
    .min(1)
    .regex(/^[^\n]*$/u, "Each Swift symbol must be one line.")
    .regex(/^[^\x00]*$/u, "Swift symbols cannot contain NUL."));
/** Provider-neutral semantic operations backed initially by macOS utilities. */
exports.NATIVE_TOOL_CONTRACTS = [
    native("observe_native_ui", "Observe an already-running native app by PID and window ID, bound to the active Mach-O target. Captures a bounded accessibility tree and selected-window screenshot; OS permission denial fails without broad capture or target launch.", nativeUiObservation_js_1.nativeUiObservationInputSchema),
    native("capture_native_ui_scenario", "Run selected-element press, increment/decrement scroll, AXValue text entry and bounded wait steps in one exact native app window. Returns ordered before/after captures and action/capture failures. Actions can change app data, network activity and persistent state; application state is left as-is and restoration is not attempted.", nativeUiObservation_js_1.nativeUiScenarioInputSchema),
    native("observe_native_calls", "Launch the active Mach-O as an owned process under LLDB and record each entry into caller-selected functions or Objective-C methods: thread, module, symbol, load and file address, raw argument registers, selector, receiver class and optional caller frames. Every hit auto-continues. No expression is evaluated and no other process is attached. The process is killed when max_events or duration_ms is reached; exit status, captured stdout/stderr, unresolved breakpoints and limitations are returned inline. The process runs with the current user's permissions and may change files, show UI or use the network. A hardened-runtime target needs the get-task-allow entitlement.", nativeCallObservation_js_1.nativeCallObservationInputSchema),
    native("inspect_macho", "Inspect Mach-O slices, load commands, imports, exports, dependencies, build metadata, segments, sections, permissions, and exact command provenance without launching Hopper. Large frameworks return megabytes of symbols; detail summary retains the complete Evidence and returns slice identity with per-collection counts, then page rows with inspect_analysis_view kind macho.", zod_1.z.object({
        detail: analysisDetail_js_1.analysisDetailSchema
            .unwrap()
            .optional()
            .describe("Omitted or complete returns the complete inspection Evidence. summary retains that complete Evidence in this session and returns its inspect_analysis_view summary; use normalized_result.parent_evidence_id for macho pages."),
    })),
    native("inspect_signature", "Inspect the active Mach-O executable's code-signing identity, hashes, authorities, requirements, entitlements, hardened-runtime state, and exact command provenance.", zod_1.z.object({})),
    native("inspect_plist", "Parse Info.plist from the active artifact by default, or pass any local plist path. Returns normalized JSON rather than plutil text.", zod_1.z.object({
        path: localPath_js_1.localPathStringSchema.optional(),
    })),
    native("list_architectures", "List thin or universal Mach-O slices with offsets, sizes, alignment, explicit coverage, and native-tool provenance.", zod_1.z.object({})),
    native("demangle_swift", "Demangle an ordered list of single-line Swift symbols without requiring Hopper. Each input returns demangled, unchanged, or invalid status.", zod_1.z.object({
        symbols: exports.swiftSymbolsSchema,
    })),
];
