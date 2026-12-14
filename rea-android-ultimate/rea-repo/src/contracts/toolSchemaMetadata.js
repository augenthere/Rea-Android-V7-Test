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
exports.transformAdvertisedInputJsonSchema = exports.toolOutputSchemaWithMetadata = exports.advertisedInputJsonSchema = exports.toolInputSchemaWithMetadata = void 0;
var zod_1 = require("zod");
var advertisedInputExamples_js_1 = require("./advertisedInputExamples.js");
var inputSchemaPresentation_js_1 = require("./inputSchemaPresentation.js");
var canonicalDigest_js_1 = require("../domain/canonicalDigest.js");
var PROPERTY_DESCRIPTIONS = {
    addresses: "Ordered provider-normalized procedure addresses to analyze.",
    after: "The later or right-hand observation to compare.",
    before: "The earlier or left-hand observation to compare.",
    boundary_id: "Exact reconstruction boundary identifier to evaluate.",
    case_sensitive: "Whether text matching distinguishes uppercase and lowercase.",
    cdp_endpoint: "Literal loopback Chrome DevTools Protocol endpoint.",
    comment: "Exact analyst comment text to write.",
    comparisons: "Validated comparison Evidence records to aggregate.",
    coverage: "Exact reconstruction-coverage commitment to verify.",
    direction: "Direction in which to traverse or compare relationships.",
    document: "Exact provider document or program identity.",
    error: "Structured, caller-actionable error when the operation fails.",
    evidence: "Evidence record produced by this operation.",
    evidence_id: "Stable identifier of the recorded Evidence observation.",
    executable: "Command name or executable path to run.",
    format: "Declared input artifact format.",
    name: "Exact name used by this operation.",
    pattern: "Literal text or regular expression used to filter matching results.",
    phase: "Current plan or execution phase of the operation.",
    plan: "Content-bound execution plan and its digest commitment.",
    query: "Non-empty feature or text query to investigate.",
    question: "Concrete unresolved question to retain for later investigation.",
    result: "Primary structured result returned by this operation.",
    left: "Left-hand input used for comparison or differential execution.",
    limits: "Resource budgets that bound execution and retained output for this operation.",
    mode: "Operation mode that selects the requested behavior.",
    overwrite: "Whether an existing destination may be replaced.",
    path: "Local filesystem path used by this operation.",
    provider_id: "Exact deep-analysis provider ID, or automatic selection when omitted.",
    right: "Right-hand input used for comparison or differential execution.",
    source_evidence: "Evidence records supporting the prepared source transformation.",
    status: "Current lifecycle or verification status.",
    summary: "Concise evidence-backed summary of the result.",
    symbols: "Ordered Swift symbols to demangle.",
    target_id: "Exact CDP target identifier selected from the endpoint's target listing.",
    unknown_id: "Exact residual-unknown identifier.",
};
/** Attach caller guidance to a canonical schema for the SDK wire projection. */
var toolInputSchemaWithMetadata = function (contract) {
    return withAdvertisedJsonSchema(contract.inputSchema, "input", function (project) { return function (options) {
        var inline = project(__assign(__assign({}, options), { libraryOptions: __assign(__assign({}, options.libraryOptions), { reused: "inline" }) }));
        var examples = (0, advertisedInputExamples_js_1.advertisedInputExamples)(contract);
        return __assign(__assign({}, (0, inputSchemaPresentation_js_1.presentInputJsonSchema)(inline, fallbackPropertyDescription)), (examples.length === 0 ? {} : { examples: examples }));
    }; });
};
exports.toolInputSchemaWithMetadata = toolInputSchemaWithMetadata;
/** Return the same complete input JSON Schema projection registered on MCP. */
var advertisedInputJsonSchema = function (contract) {
    return (0, exports.toolInputSchemaWithMetadata)(contract)["~standard"].jsonSchema.input({
        target: "draft-2020-12",
    });
};
exports.advertisedInputJsonSchema = advertisedInputJsonSchema;
/** Share output definitions and content-bound validator identities on the wire. */
var toolOutputSchemaWithMetadata = function (contract) {
    return withAdvertisedJsonSchema(contract.outputSchema, "output", function (project) { return function (options) {
        var shared = project(__assign(__assign({}, options), { libraryOptions: __assign({ reused: "ref" }, options.libraryOptions) }));
        // An explicit ID owns the reference base. Relative external references
        // also depend on that base, so leave those projections unchanged.
        if ("$id" in shared || hasRelativeSchemaReference(shared))
            return shared;
        return __assign(__assign({}, shared), { $id: "urn:rea:tool-output:sha256:".concat((0, canonicalDigest_js_1.digestCanonicalValue)({ target: options.target, schema: shared }, "Tool output schema")) });
    }; });
};
exports.toolOutputSchemaWithMetadata = toolOutputSchemaWithMetadata;
/**
 * Apply a wire-presentation transform to one schema's advertised input
 * projection. The wrapper preserves the schema's own parser and standard
 * metadata, so both Zod registrations and plain standard schemas keep their
 * canonical validation while only the advertised JSON changes.
 */
var transformAdvertisedInputJsonSchema = function (schema, transform) {
    var standard = Reflect.get(schema, "~standard");
    if (!isSchemaRecord(standard))
        return schema;
    var jsonSchema = Reflect.get(standard, "jsonSchema");
    if (!isSchemaRecord(jsonSchema))
        return schema;
    var project = Reflect.get(jsonSchema, "input");
    if (typeof project !== "function")
        return schema;
    var byTarget = new Map();
    var transformedInput = function (options) {
        var target = Reflect.get(options, "target");
        var cacheable = typeof target === "string" &&
            Reflect.get(options, "libraryOptions") === undefined;
        if (cacheable) {
            var cached = byTarget.get(target);
            if (cached !== undefined)
                return cached;
        }
        var projected = project(options);
        var transformed = isSchemaRecord(projected)
            ? transform(projected)
            : projected;
        if (cacheable && isSchemaRecord(transformed))
            byTarget.set(target, transformed);
        return transformed;
    };
    return __assign(__assign({}, schema), { "~standard": __assign(__assign({}, standard), { jsonSchema: __assign(__assign({}, jsonSchema), { input: transformedInput }) }) });
};
exports.transformAdvertisedInputJsonSchema = transformAdvertisedInputJsonSchema;
var hasRelativeSchemaReference = function (schema) {
    var pending = [schema];
    var visited = new WeakSet();
    while (pending.length > 0) {
        var current = pending.pop();
        if (current === null || typeof current !== "object" || visited.has(current))
            continue;
        visited.add(current);
        for (var _i = 0, _a = Object.entries(current); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            if (["$id", "$ref", "$dynamicRef", "$recursiveRef"].includes(key) &&
                typeof value === "string" &&
                !value.startsWith("#") &&
                !URL.canParse(value))
                return true;
            if (value !== null && typeof value === "object")
                pending.push(value);
        }
    }
    return false;
};
var withAdvertisedJsonSchema = function (canonical, io, advertise) {
    var _a;
    var _b, _c;
    if (advertise === void 0) { advertise = function (project) { return project; }; }
    // Zod's input projection drops root metadata when a descendant transforms.
    // Preserve the parser and let the SDK own conversion of everything else.
    var schema = canonical.meta((_b = zod_1.z.globalRegistry.get(canonical)) !== null && _b !== void 0 ? _b : {});
    var standard = schema["~standard"];
    var project = (_c = standard.jsonSchema) === null || _c === void 0 ? void 0 : _c[io];
    if (project === undefined)
        throw new TypeError("Tool ".concat(io, " schema does not expose Standard JSON Schema"));
    Object.defineProperty(schema, "~standard", {
        value: __assign(__assign({}, standard), { jsonSchema: __assign(__assign({}, standard.jsonSchema), (_a = {}, _a[io] = memoizeByTarget(advertise(project)), _a)) }),
    });
    return schema;
};
// The SDK reconverts every registered schema on each `tools/list`, although a
// registered contract cannot change. Like the SDK's own memoized output
// projection, the advertised value is shared and treated as read-only.
var memoizeByTarget = function (project) {
    var byTarget = new Map();
    return function (options) {
        if (options.libraryOptions !== undefined)
            return project(options);
        var cached = byTarget.get(options.target);
        if (cached !== undefined)
            return cached;
        var projected = project(options);
        byTarget.set(options.target, projected);
        return projected;
    };
};
var isSchemaRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var fallbackPropertyDescription = function (property) {
    var explicit = Object.hasOwn(PROPERTY_DESCRIPTIONS, property)
        ? PROPERTY_DESCRIPTIONS[property]
        : undefined;
    if (explicit !== undefined)
        return explicit;
    var words = property.replaceAll("_", " ");
    if (property.startsWith("max_"))
        return "Maximum permitted ".concat(words.slice(4), " for this operation.");
    if (property.startsWith("include_"))
        return "Whether to include ".concat(words.slice(8), " in the result.");
    if (property.startsWith("expected_"))
        return "Expected ".concat(words.slice(9), " used to reject stale or mismatched input.");
    if (property.endsWith("_sha256"))
        return "Exact SHA-256 digest of ".concat(words.slice(0, -7), ".");
    if (property.endsWith("_evidence_id"))
        return "Exact Evidence identifier for the ".concat(words.slice(0, -12), " observation.");
    if (property.endsWith("_evidence_ids"))
        return "Ordered Evidence identifiers for the ".concat(words.slice(0, -13), " observations.");
    if (property.endsWith("_path"))
        return "Local filesystem path for ".concat(words.slice(0, -5), ".");
    if (property.endsWith("_uri"))
        return "Canonical URI for ".concat(words.slice(0, -4), ".");
    if (property.endsWith("_bytes"))
        return "Byte count for ".concat(words.slice(0, -6), ".");
    if (property.endsWith("_root") || property.endsWith("_roots"))
        return "Local filesystem ".concat(words, " selected for this operation.");
    if (property.startsWith("is_") || property.startsWith("has_"))
        return "Whether ".concat(words, ".");
    // A generic sentence would only restate the property name in every schema.
    return undefined;
};
