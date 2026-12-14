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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.javaScriptWorkerModuleHeaderSchema = exports.javaScriptWorkerModuleRecordSchema = exports.javaScriptWorkerProjectionHeaderSchema = exports.javaScriptWorkerGraphRecordSchema = exports.javaScriptWorkerStaticAnalysisSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../../domain/digests.js");
var javascriptStaticAnalysisTypes_js_1 = require("../../domain/javascript/javascriptStaticAnalysisTypes.js");
var javascriptSemanticGraphSchemas_js_1 = require("../../domain/javascript/javascriptSemanticGraphSchemas.js");
var range = javascriptSemanticGraphSchemas_js_1.javaScriptSemanticNodeSchema.shape.identity.shape.source_range.unwrap();
var count = zod_1.z.number().int().nonnegative();
var strings = zod_1.z.array(zod_1.z.string());
var pathContext = zod_1.z.enum(["module-specifier", "filesystem-expression"]);
var findingContext = {
    module_key: zod_1.z.string().nullable(),
    module_runtime: zod_1.z.string().optional(),
    location: range,
};
var withRuntime = function (value) {
    var module_runtime = value.module_runtime, resolution_basis = value.resolution_basis, rest = __rest(value, ["module_runtime", "resolution_basis"]);
    return __assign(__assign(__assign({}, rest), (module_runtime === undefined ? {} : { module_runtime: module_runtime })), (resolution_basis === undefined ? {} : { resolution_basis: resolution_basis }));
};
var staticValue = zod_1.z.discriminatedUnion("status", [
    zod_1.z.strictObject({
        status: zod_1.z.literal("literal"),
        value: zod_1.z.union([zod_1.z.string(), zod_1.z.number(), zod_1.z.boolean(), zod_1.z.null()]),
        expression: zod_1.z.null(),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("dynamic"),
        value: zod_1.z.null(),
        expression: zod_1.z.string(),
    }),
]);
var nullHandler = { handler_kind: zod_1.z.null(), handler_location: zod_1.z.null() };
var missingHandler = {
    handler_kind: zod_1.z.literal("missing"),
    handler_location: zod_1.z.null(),
};
var locatedHandler = {
    handler_kind: zod_1.z.enum([
        "inline-function",
        "identifier",
        "member-expression",
        "dynamic-expression",
    ]),
    handler_location: range,
};
var ipcChannel = function (shape) {
    return zod_1.z.union([
        zod_1.z.strictObject(__assign(__assign(__assign(__assign({}, findingContext), { invocation_location: range.optional(), resolution_basis: zod_1.z.literal("wrapper-substitution").optional() }), shape), { channel: zod_1.z.string(), channel_expression: zod_1.z.null() })),
        zod_1.z.strictObject(__assign(__assign(__assign(__assign({}, findingContext), { invocation_location: range.optional(), resolution_basis: zod_1.z.literal("wrapper-substitution").optional() }), shape), { channel: zod_1.z.null(), channel_expression: zod_1.z.string() })),
    ]);
};
var ipc = zod_1.z
    .union([
    ipcChannel(__assign({ side: zod_1.z.literal("renderer"), operation: zod_1.z.enum(["send", "send-sync", "post-message", "send-to-host"]), mode: zod_1.z.literal("send") }, nullHandler)),
    ipcChannel(__assign({ side: zod_1.z.literal("renderer"), operation: zod_1.z.literal("invoke"), mode: zod_1.z.literal("invoke") }, nullHandler)),
    ipcChannel(__assign({ side: zod_1.z.enum(["renderer", "main"]), operation: zod_1.z.enum(["on", "once"]), mode: zod_1.z.literal("listen") }, missingHandler)),
    ipcChannel(__assign({ side: zod_1.z.enum(["renderer", "main"]), operation: zod_1.z.enum(["on", "once"]), mode: zod_1.z.literal("listen") }, locatedHandler)),
    ipcChannel(__assign({ side: zod_1.z.literal("main"), operation: zod_1.z.enum(["handle", "handle-once"]), mode: zod_1.z.literal("handle") }, missingHandler)),
    ipcChannel(__assign({ side: zod_1.z.literal("main"), operation: zod_1.z.enum(["handle", "handle-once"]), mode: zod_1.z.literal("handle") }, locatedHandler)),
])
    .transform(function (value) {
    var module_runtime = value.module_runtime, resolution_basis = value.resolution_basis, invocation_location = value.invocation_location, rest = __rest(value, ["module_runtime", "resolution_basis", "invocation_location"]);
    return __assign(__assign(__assign(__assign({}, rest), (module_runtime === undefined ? {} : { module_runtime: module_runtime })), (resolution_basis === undefined ? {} : { resolution_basis: resolution_basis })), (invocation_location === undefined ? {} : { invocation_location: invocation_location }));
});
var windowShape = __assign(__assign({}, findingContext), { options_status: zod_1.z.enum(["object-literal", "dynamic", "missing"]), web_preferences_status: zod_1.z.enum(["object-literal", "dynamic", "missing"]), web_preferences: zod_1.z.array(zod_1.z.strictObject({ name: zod_1.z.string(), value: staticValue })), resolution_sources: zod_1.z.array(range).exactOptional() });
var bridgeShape = __assign(__assign({ resolution_basis: zod_1.z.literal("wrapper-substitution").optional() }, findingContext), { world: zod_1.z.enum(["main", "isolated"]), world_id: staticValue.nullable(), api_status: zod_1.z.enum(["object-literal", "dynamic", "missing"]), members: strings, unknown_members: count });
var utilityShape = __assign(__assign({}, findingContext), { service_name: zod_1.z.string().nullable() });
var electron = zod_1.z
    .strictObject({
    call_paths: zod_1.z
        .array(zod_1.z.strictObject({
        entry_kind: zod_1.z.enum(["bridge-member", "ipc-handler"]),
        entry: zod_1.z.string(),
        entry_path: strings.optional(),
        channel: zod_1.z.string().nullable(),
        terminal: zod_1.z.string(),
        resolution: zod_1.z.literal("candidate"),
        steps: zod_1.z.array(zod_1.z.strictObject({
            kind: zod_1.z.enum([
                "exposure",
                "factory",
                "function",
                "call",
                "ipc",
                "terminal",
            ]),
            label: zod_1.z.string(),
            location: range,
            module_key: zod_1.z.string().nullable(),
            module_runtime: zod_1.z.string().nullable(),
        })),
        conditions: zod_1.z.array(zod_1.z.strictObject({ expression: zod_1.z.string(), location: range })),
    }))
        .transform(function (paths) {
        return paths.map(function (_a) {
            var entry_kind = _a.entry_kind, entry = _a.entry, entry_path = _a.entry_path, rest = __rest(_a, ["entry_kind", "entry", "entry_path"]);
            return entry_path === undefined
                ? __assign({ entry_kind: entry_kind, entry: entry }, rest) : __assign({ entry_kind: entry_kind, entry: entry, entry_path: entry_path }, rest);
        });
    })
        .optional(),
    browser_windows: zod_1.z.array(zod_1.z.union([
        zod_1.z
            .strictObject(__assign(__assign({}, windowShape), { preload_path: zod_1.z.string(), preload_resolution_context: pathContext }))
            .transform(withRuntime),
        zod_1.z
            .strictObject(__assign(__assign({}, windowShape), { preload_path: zod_1.z.null(), preload_resolution_context: zod_1.z.null() }))
            .transform(withRuntime),
    ])),
    context_bridge_apis: zod_1.z.array(zod_1.z.union([
        zod_1.z
            .strictObject(__assign(__assign({}, bridgeShape), { api_key: zod_1.z.string(), api_key_expression: zod_1.z.null() }))
            .transform(withRuntime),
        zod_1.z
            .strictObject(__assign(__assign({}, bridgeShape), { api_key: zod_1.z.null(), api_key_expression: zod_1.z.string() }))
            .transform(withRuntime),
        zod_1.z
            .strictObject(__assign(__assign({}, bridgeShape), { api_key: zod_1.z.null(), api_key_expression: zod_1.z.null() }))
            .transform(withRuntime),
    ])),
    ipc: zod_1.z.array(ipc),
    sender_validations: zod_1.z.array(zod_1.z.strictObject(__assign(__assign({}, findingContext), { subject: zod_1.z.enum([
            "sender-url",
            "sender-origin",
            "sender-frame",
            "sender-id",
            "frame-id",
            "process-id",
        ]), mechanism: zod_1.z.string(), expected: staticValue, enforcement: zod_1.z.literal("unknown") }))),
    utility_processes: zod_1.z.array(zod_1.z.union([
        zod_1.z
            .strictObject(__assign(__assign({}, utilityShape), { module_path: zod_1.z.string(), module_resolution_context: pathContext, module_expression: zod_1.z.null() }))
            .transform(withRuntime),
        zod_1.z
            .strictObject(__assign(__assign({}, utilityShape), { module_path: zod_1.z.null(), module_resolution_context: zod_1.z.null(), module_expression: zod_1.z.string() }))
            .transform(withRuntime),
    ])),
    native_addon_bindings: zod_1.z.array(zod_1.z.strictObject(__assign(__assign({}, findingContext), { specifier: zod_1.z.string(), binding_kind: zod_1.z.enum(["import", "require", "re-export"]), module_kind: zod_1.z.enum(["import", "require"]), members: strings, namespace_access: zod_1.z.boolean().optional(), dynamic_member_access: zod_1.z.boolean().optional() }))),
})
    .transform(function (_a) {
    var call_paths = _a.call_paths, rest = __rest(_a, ["call_paths"]);
    return (__assign(__assign({}, rest), (call_paths === undefined ? {} : { call_paths: call_paths })));
});
var referenceShape = __assign(__assign({}, findingContext), { kind: zod_1.z.enum([
        "static-import",
        "dynamic-import",
        "require",
        "worker",
        "service-worker",
    ]) });
/** Exact producer facts recoverable before a later semantic worker failure. */
exports.javaScriptWorkerStaticAnalysisSchema = zod_1.z
    .strictObject({
    parse_status: zod_1.z.enum(["complete", "partial", "failed"]),
    parse_error_count: count,
    visited_ast_nodes: count,
    references: zod_1.z.array(zod_1.z.union([
        zod_1.z
            .strictObject(__assign(__assign({}, referenceShape), { specifier: zod_1.z.string(), expression: zod_1.z.null() }))
            .transform(withRuntime),
        zod_1.z
            .strictObject(__assign(__assign({}, referenceShape), { specifier: zod_1.z.null(), expression: zod_1.z.string() }))
            .transform(withRuntime),
    ])),
    endpoints: zod_1.z.array(zod_1.z.strictObject(__assign(__assign({}, findingContext), { kind: zod_1.z.enum(["route", "network"]), value: zod_1.z.string(), mechanism: zod_1.z.string(), interpretation: zod_1.z.literal("candidate").exactOptional(), resolution: zod_1.z.literal("partial").exactOptional() }))),
    storage: zod_1.z.array(zod_1.z.strictObject(__assign(__assign({}, findingContext), { kind: zod_1.z.enum([
            "local-storage",
            "session-storage",
            "indexed-db",
            "cache-storage",
            "sqlite",
        ]), name: zod_1.z.string().nullable(), mechanism: zod_1.z.string() }))),
    bundler_registrations: zod_1.z.array(zod_1.z.strictObject({
        bundler: zod_1.z.enum(["webpack", "rspack", "esbuild"]),
        runtime: zod_1.z.string(),
        chunk_keys: strings,
        unknown_chunk_keys: count,
        runtime_require_name: zod_1.z.string().nullable(),
        runtime_module_cache_status: zod_1.z.enum(["observed", "not-observed"]),
        entry_module_keys: strings,
        unknown_entry_module_keys: count,
        async_chunk_keys: strings,
        unknown_async_chunk_keys: count,
        modules: zod_1.z.array(zod_1.z.strictObject({
            module_key: zod_1.z.string(),
            factory_require_name: zod_1.z.string().nullable(),
            source_sha256: digests_js_1.digestSchema,
            exports: strings,
            location: range,
            structural_fingerprint_sha256: digests_js_1.digestSchema,
            structural_fingerprint_algorithm: zod_1.z.literal(javascriptStaticAnalysisTypes_js_1.JAVASCRIPT_AST_FINGERPRINT_ALGORITHM),
        })),
        location: range,
    })),
    role_paths: zod_1.z.array(zod_1.z.strictObject(__assign(__assign({}, findingContext), { role: zod_1.z.enum(["preload", "renderer"]), path: zod_1.z.string(), resolution_context: pathContext, mechanism: zod_1.z.string() }))),
    source_map_urls: zod_1.z.array(zod_1.z.strictObject({ declared_url: zod_1.z.string(), location: range })),
    vendors: strings,
    electron: electron,
    limitations: strings,
})
    .transform(function (analysis) { return (__assign(__assign({}, analysis), { endpoints: analysis.endpoints.map(withRuntime), storage: analysis.storage.map(withRuntime), role_paths: analysis.role_paths.map(withRuntime), electron: __assign(__assign({}, analysis.electron), { sender_validations: analysis.electron.sender_validations.map(withRuntime), native_addon_bindings: analysis.electron.native_addon_bindings.map(function (value) {
            var _a = withRuntime(value), namespace_access = _a.namespace_access, dynamic_member_access = _a.dynamic_member_access, rest = __rest(_a, ["namespace_access", "dynamic_member_access"]);
            return __assign(__assign(__assign({}, rest), (namespace_access === undefined ? {} : { namespace_access: namespace_access })), (dynamic_member_access === undefined
                ? {}
                : { dynamic_member_access: dynamic_member_access }));
        }) }) })); });
var resourceLimit = zod_1.z.enum([
    "primitive-candidates",
    "primitive-bytes",
    "expression-depth",
    "getter-expansion",
]);
var primitive = zod_1.z.union([zod_1.z.string(), zod_1.z.number(), zod_1.z.boolean(), zod_1.z.null()]);
var property = zod_1.z.lazy(function () {
    return zod_1.z.strictObject({
        name: zod_1.z.string(),
        value: semanticValue,
        presence: zod_1.z.enum(["present", "absent", "unknown-coverage"]),
    });
});
var semanticValue = zod_1.z.lazy(function () {
    return zod_1.z
        .discriminatedUnion("status", [
        zod_1.z.strictObject({ status: zod_1.z.literal("literal"), value: primitive }),
        zod_1.z.strictObject({
            status: zod_1.z.literal("union"),
            values: zod_1.z.array(primitive),
        }),
        zod_1.z.discriminatedUnion("unknownProperties", [
            zod_1.z.strictObject({
                status: zod_1.z.literal("object"),
                properties: zod_1.z.array(property),
                unknownProperties: zod_1.z.literal(false),
                omittedProperties: zod_1.z.literal(0),
            }),
            zod_1.z.strictObject({
                status: zod_1.z.literal("object"),
                properties: zod_1.z.array(property),
                unknownProperties: zod_1.z.literal(true),
                omittedProperties: count.nullable(),
            }),
        ]),
        zod_1.z.discriminatedUnion("unknownItems", [
            zod_1.z.strictObject({
                status: zod_1.z.literal("array"),
                items: zod_1.z.array(property),
                unknownItems: zod_1.z.literal(false),
                omittedItems: zod_1.z.literal(0),
            }),
            zod_1.z.strictObject({
                status: zod_1.z.literal("array"),
                items: zod_1.z.array(property),
                unknownItems: zod_1.z.literal(true),
                omittedItems: count.nullable(),
            }),
        ]),
        zod_1.z.strictObject({
            status: zod_1.z.enum(["unknown", "ambiguous", "cycle"]),
            reason: zod_1.z.string(),
            resourceLimit: resourceLimit.optional(),
        }),
    ])
        .transform(function (value) {
        if (value.status === "literal" ||
            value.status === "union" ||
            value.status === "object" ||
            value.status === "array")
            return value;
        var limit = value.resourceLimit, rest = __rest(value, ["resourceLimit"]);
        return __assign(__assign({}, rest), (limit === undefined ? {} : { resourceLimit: limit }));
    });
});
var origin = zod_1.z
    .strictObject({
    specifier: zod_1.z.string(),
    importedPath: strings,
    resolutionMode: zod_1.z
        .enum(["import", "require", "compiler-dependent"])
        .optional(),
})
    .transform(function (_a) {
    var resolutionMode = _a.resolutionMode, rest = __rest(_a, ["resolutionMode"]);
    return (__assign(__assign({}, rest), (resolutionMode === undefined ? {} : { resolutionMode: resolutionMode })));
});
var provenance = zod_1.z.discriminatedUnion("status", [
    zod_1.z.strictObject({
        status: zod_1.z.literal("module"),
        origins: zod_1.z.tuple([origin]),
        reason: zod_1.z.null(),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("local"),
        origins: zod_1.z.tuple([]),
        reason: zod_1.z.null(),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("ambiguous"),
        origins: zod_1.z.array(origin),
        reason: zod_1.z.string(),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.enum(["unknown", "cycle"]),
        origins: zod_1.z.tuple([]),
        reason: zod_1.z.string(),
    }),
]);
var coverage = zod_1.z
    .discriminatedUnion("status", [
    zod_1.z.strictObject({
        status: zod_1.z.literal("complete"),
        omittedCount: zod_1.z.literal(0),
        resourceLimits: zod_1.z.array(resourceLimit).optional(),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("partial"),
        omittedCount: zod_1.z.union([zod_1.z.literal(0), zod_1.z.null()]),
        resourceLimits: zod_1.z.array(resourceLimit).optional(),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("failed"),
        omittedCount: zod_1.z.null(),
        resourceLimits: zod_1.z.array(resourceLimit).optional(),
    }),
])
    .transform(function (value) {
    var resourceLimits = value.resourceLimits, rest = __rest(value, ["resourceLimits"]);
    return __assign(__assign({}, rest), (resourceLimits === undefined ? {} : { resourceLimits: resourceLimits }));
});
var moduleLink = zod_1.z
    .strictObject({
    resolutionMode: zod_1.z
        .enum(["import", "require", "compiler-dependent"])
        .optional(),
    kind: zod_1.z.enum([
        "import",
        "type-import",
        "require",
        "export",
        "re-export",
        "commonjs-export",
    ]),
    specifier: zod_1.z.string().nullable(),
    importedName: zod_1.z.string().nullable(),
    localName: zod_1.z.string().nullable(),
    exportedName: zod_1.z.string().nullable(),
    callableId: zod_1.z.string().nullable(),
    location: range,
})
    .transform(function (_a) {
    var resolutionMode = _a.resolutionMode, rest = __rest(_a, ["resolutionMode"]);
    return (__assign(__assign({}, rest), (resolutionMode === undefined ? {} : { resolutionMode: resolutionMode })));
});
var definitionKind = zod_1.z.enum([
    "import",
    "variable",
    "parameter",
    "function",
    "class",
    "catch",
    "assignment",
]);
var scope = zod_1.z.strictObject({
    scopeId: zod_1.z.string(),
    parentScopeId: zod_1.z.string().nullable(),
    kind: zod_1.z.enum([
        "program",
        "function",
        "block",
        "static-block",
        "class",
        "catch",
    ]),
    location: range,
    bindingsComplete: zod_1.z.boolean(),
    bindingIds: strings,
});
var binding = zod_1.z.strictObject({
    bindingId: zod_1.z.string(),
    scopeId: zod_1.z.string(),
    name: zod_1.z.string(),
    kind: definitionKind,
    mutable: zod_1.z.boolean(),
    definitions: zod_1.z.array(zod_1.z.strictObject({ kind: definitionKind, location: range })),
    value: semanticValue,
    provenance: provenance,
});
var callable = zod_1.z.strictObject({
    callableId: zod_1.z.string(),
    kind: zod_1.z.enum(["function", "class", "method"]),
    name: zod_1.z.string().nullable(),
    containerScopeId: zod_1.z.string(),
    bodyScopeId: zod_1.z.string().nullable(),
    location: range,
    returnSites: zod_1.z.array(zod_1.z.strictObject({
        returnSiteId: zod_1.z.string(),
        location: range,
        identityReferenceLocation: range.nullable(),
        value: semanticValue,
    })),
    returnCoverage: zod_1.z.strictObject({
        retainedCount: count,
        status: zod_1.z.enum(["complete", "partial"]),
        omittedCount: zod_1.z.union([zod_1.z.literal(0), zod_1.z.null()]),
    }),
});
/** Validate each transferred graph fact independently of its emitting realm. */
exports.javaScriptWorkerGraphRecordSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("evidence-context"),
        value: javascriptSemanticGraphSchemas_js_1.javaScriptSemanticEvidenceContextSchema,
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("node"),
        value: javascriptSemanticGraphSchemas_js_1.javaScriptSemanticNodeSchema,
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("relation"),
        value: javascriptSemanticGraphSchemas_js_1.javaScriptSemanticRelationSchema,
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("unknown"),
        value: javascriptSemanticGraphSchemas_js_1.javaScriptSemanticUnknownSchema,
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("fingerprint"),
        value: javascriptSemanticGraphSchemas_js_1.javaScriptSemanticFingerprintSchema,
    }),
]);
/** Portable per-file header, before any graph binding or immutable proof. */
exports.javaScriptWorkerProjectionHeaderSchema = zod_1.z.strictObject({
    roots: zod_1.z.array(javascriptSemanticGraphSchemas_js_1.javaScriptSemanticNodeSchema.shape.node_id),
    truncated: zod_1.z.boolean(),
});
/** Module facts are transferred individually to avoid a whole-IR JSON string. */
exports.javaScriptWorkerModuleRecordSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({ kind: zod_1.z.literal("scope"), value: scope }),
    zod_1.z.strictObject({ kind: zod_1.z.literal("binding"), value: binding }),
    zod_1.z.strictObject({ kind: zod_1.z.literal("callable"), value: callable }),
    zod_1.z.strictObject({ kind: zod_1.z.literal("module-link"), value: moduleLink }),
]);
/** Coverage and limitations are independent of module collection sizes. */
exports.javaScriptWorkerModuleHeaderSchema = zod_1.z.strictObject({
    coverage: coverage,
    limitations: strings,
});
