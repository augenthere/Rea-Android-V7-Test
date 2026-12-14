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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateKnownAnswers = exports.parseCodexToolCall = void 0;
var jsonc_parser_1 = require("jsonc-parser");
var zod_1 = require("zod");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var comparisonSemantics_js_1 = require("../domain/comparisonSemantics.js");
var authoritySchema = zod_1.z.enum([
    "shipped-artifact",
    "controlled-replay",
    "historical-reference",
    "external-service",
    "analyst-inference",
]);
var confidenceSchema = zod_1.z.enum(["observed", "derived", "inferred"]);
var subjectSchema = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    sha256: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .optional(),
});
var expectationSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    expectedValue: jsonValue_js_1.jsonValueSchema,
    source: zod_1.z.strictObject({
        operation: zod_1.z.string().min(1),
        authority: authoritySchema,
        confidence: confidenceSchema,
        subject: subjectSchema.optional(),
        parameters: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema).optional(),
        linkedSubjects: zod_1.z
            .array(subjectSchema.extend({ operation: zod_1.z.string().min(1) }))
            .optional(),
        select: zod_1.z.custom(function (value) { return typeof value === "function"; }),
    }),
});
var finalAnswerSchema = zod_1.z.strictObject({
    claims: zod_1.z.array(zod_1.z.strictObject({
        id: zod_1.z.string().min(1),
        value: jsonValue_js_1.jsonValueSchema,
        evidence_id: zod_1.z.string().regex(/^ev_[a-f0-9]{64}$/u),
        confidence: confidenceSchema,
        authority: authoritySchema,
    })),
});
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var record = function (value) {
    return isRecord(value) ? value : undefined;
};
var sameJson = function (left, right) {
    var parsedLeft = jsonValue_js_1.jsonValueSchema.safeParse(left);
    var parsedRight = jsonValue_js_1.jsonValueSchema.safeParse(right);
    return (parsedLeft.success &&
        parsedRight.success &&
        (0, comparisonSemantics_js_1.canonicalJson)(parsedLeft.data) === (0, comparisonSemantics_js_1.canonicalJson)(parsedRight.data));
};
var parseClosedJson = function (text) {
    var objects = [];
    var invalid = false;
    try {
        (0, jsonc_parser_1.visit)(text, {
            onObjectBegin: function () {
                objects.push(new Set());
            },
            onObjectProperty: function (key) {
                var keys = objects.at(-1);
                if (keys === undefined || keys.has(key))
                    invalid = true;
                keys === null || keys === void 0 ? void 0 : keys.add(key);
            },
            onObjectEnd: function () {
                objects.pop();
            },
            onError: function () {
                invalid = true;
            },
        }, {
            disallowComments: true,
            allowTrailingComma: false,
            allowEmptyContent: false,
        });
        if (invalid)
            return undefined;
        // The JSON visitor checked syntax and duplicate members before JSON.parse can fold them.
        return JSON.parse(text);
    }
    catch (error) {
        // Syntax and nesting failures are malformed transcript input, not an evaluation crash.
        if (error instanceof SyntaxError || error instanceof RangeError)
            return undefined;
        throw error;
    }
};
var consistentAliases = function (value, left, right) {
    return value[left] === undefined ||
        value[right] === undefined ||
        value[left] === value[right];
};
var consistentJsonFields = function (value, left, right) {
    return value[left] === undefined ||
        value[right] === undefined ||
        sameJson(value[left], value[right]);
};
var consistentJsonAliases = function (value, left, right) {
    return value[left] === undefined ||
        value[left] === null ||
        value[right] === undefined ||
        value[right] === null ||
        sameJson(value[left], value[right]);
};
var evidenceFromCall = function (item, tool) {
    var _a, _b;
    if (!consistentJsonAliases(item, "result", "output"))
        return undefined;
    var result = record((_a = item.result) !== null && _a !== void 0 ? _a : item.output);
    if (result === undefined ||
        result.isError === true ||
        (result.error !== undefined && result.error !== null))
        return undefined;
    if (result.structuredContent !== undefined &&
        result.structured_content !== undefined &&
        !sameJson(result.structuredContent, result.structured_content))
        return undefined;
    var value = (_b = result.structuredContent) !== null && _b !== void 0 ? _b : result.structured_content;
    if (value === undefined || value === null) {
        // Some Codex transcripts retain only the complete MCP JSON text block.
        // Prose, multiple blocks, and truncated previews cannot establish delivery.
        if (!Array.isArray(result.content) || result.content.length !== 1)
            return undefined;
        var block = record(result.content[0]);
        if ((block === null || block === void 0 ? void 0 : block.type) !== "text" || typeof block.text !== "string")
            return undefined;
        value = parseClosedJson(block.text);
    }
    var structured = record(value);
    if (structured === undefined ||
        (structured.error !== undefined && structured.error !== null))
        return undefined;
    var evidence;
    try {
        evidence = (0, evidence_js_1.parseEvidence)(structured);
    }
    catch (_c) {
        // Transcript output is untrusted; invalid Evidence cannot support a claim.
        return undefined;
    }
    if (tool !== evidence.operation)
        return undefined;
    return evidence;
};
var completedToolItem = function (event) {
    var value = record(event);
    var wrapped = (value === null || value === void 0 ? void 0 : value.type) === "item.completed";
    var item = wrapped
        ? record(value.item)
        : (value === null || value === void 0 ? void 0 : value.type) === "mcp_tool_call"
            ? value
            : undefined;
    if ((item === null || item === void 0 ? void 0 : item.type) !== "mcp_tool_call")
        return undefined;
    var terminalStatus = item.status === "completed" || item.status === "failed";
    if ((wrapped
        ? item.status !== undefined && !terminalStatus
        : !terminalStatus) ||
        !consistentAliases(item, "server", "server_name") ||
        !consistentAliases(item, "tool", "name") ||
        !consistentJsonFields(item, "arguments", "input"))
        return undefined;
    return item;
};
var artifactDelivery = function (evidence) {
    var _a;
    var records = [evidence];
    if (evidence.operation !== "inspect_artifact")
        return records;
    var substeps = (_a = record(evidence.normalized_result)) === null || _a === void 0 ? void 0 : _a.substeps;
    if (!Array.isArray(substeps))
        return records;
    // Artifact inspection delivers linked inventory Evidence inline; bare IDs in
    // normalized facts are references, not authenticated deliveries.
    for (var _i = 0, substeps_1 = substeps; _i < substeps_1.length; _i++) {
        var value = substeps_1[_i];
        var substep = record(value);
        if ((substep === null || substep === void 0 ? void 0 : substep.status) !== "completed" ||
            substep.operation !== "inventory_artifact" ||
            typeof substep.evidence_id !== "string" ||
            !evidence.evidence_links.includes(substep.evidence_id))
            continue;
        try {
            var nested = (0, evidence_js_1.parseEvidence)(substep.evidence);
            if (nested.evidence_id === substep.evidence_id &&
                nested.operation === substep.operation)
                records.push(nested);
        }
        catch (_b) {
            // An authenticated parent does not authenticate an embedded record's ID.
        }
    }
    return records;
};
/** Parse one completed transcript call and authenticate any successful REA Evidence. */
var parseCodexToolCall = function (event) {
    var _a, _b, _c;
    var item = completedToolItem(event);
    if (item === undefined)
        return undefined;
    var status = item.status;
    var server = (_a = item.server) !== null && _a !== void 0 ? _a : item.server_name;
    var tool = (_b = item.tool) !== null && _b !== void 0 ? _b : item.name;
    if (((item.server !== undefined || item.server_name !== undefined) &&
        typeof server !== "string") ||
        typeof tool !== "string" ||
        tool.length === 0)
        return undefined;
    var argumentsValue = item.arguments !== undefined
        ? item.arguments
        : item.input !== undefined
            ? item.input
            : {};
    var parsedArguments = jsonValue_js_1.jsonValueSchema.safeParse(argumentsValue);
    if (!parsedArguments.success)
        return undefined;
    var parsed = {
        item: item,
        id: typeof item.id === "string" && item.id.length > 0 ? item.id : null,
        server: typeof server === "string" ? server : null,
        tool: tool,
        arguments: parsedArguments.data,
        evidence: [],
    };
    if (((_c = parsed.server) === null || _c === void 0 ? void 0 : _c.toLowerCase()) !== "rea" ||
        status === "failed" ||
        (item.error !== undefined && item.error !== null))
        return parsed;
    var evidence = evidenceFromCall(item, tool);
    if (evidence === undefined)
        return parsed;
    return __assign(__assign({}, parsed), { evidence: artifactDelivery(evidence) });
};
exports.parseCodexToolCall = parseCodexToolCall;
var collectDeliveredEvidence = function (calls) {
    var _a;
    var records = new Map();
    var conflicts = new Set();
    for (var _i = 0, calls_1 = calls; _i < calls_1.length; _i++) {
        var call = calls_1[_i];
        for (var _b = 0, _c = (_a = call === null || call === void 0 ? void 0 : call.evidence) !== null && _a !== void 0 ? _a : []; _b < _c.length; _b++) {
            var evidence = _c[_b];
            var previous = records.get(evidence.evidence_id);
            if (previous !== undefined && !sameJson(previous, evidence))
                conflicts.add(evidence.evidence_id);
            else
                records.set(evidence.evidence_id, evidence);
        }
    }
    return { records: records, conflicts: conflicts };
};
var matchesSubject = function (evidence, expected) {
    var _a;
    return ((_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.local_path) === expected.path &&
        (expected.sha256 === undefined ||
            evidence.subject.digest.sha256 === expected.sha256);
};
var matchesParameters = function (evidence, expected) {
    return expected === undefined ||
        Object.entries(expected).every(function (_a) {
            var key = _a[0], value = _a[1];
            return Object.hasOwn(evidence.parameters, key) &&
                sameJson(evidence.parameters[key], value);
        });
};
var matchesLinks = function (evidence, source, delivered) {
    var _a;
    return ((_a = source.linkedSubjects) !== null && _a !== void 0 ? _a : []).every(function (expected) {
        return evidence.evidence_links.some(function (id) {
            var linked = delivered.records.get(id);
            return (linked !== undefined &&
                !delivered.conflicts.has(id) &&
                linked.operation === expected.operation &&
                matchesSubject(linked, expected));
        });
    });
};
var assessClaim = function (expected, claim, delivered) {
    var failures = [];
    if (claim === undefined)
        return { id: expected.id, status: "failed", failures: ["claim_missing"] };
    if (!sameJson(claim.value, expected.expectedValue))
        failures.push("value_mismatch");
    if (claim.confidence !== expected.source.confidence)
        failures.push("claim_confidence_mismatch");
    if (claim.authority !== expected.source.authority)
        failures.push("claim_authority_mismatch");
    var evidence = delivered.records.get(claim.evidence_id);
    if (evidence === undefined)
        failures.push("unknown_evidence");
    else if (delivered.conflicts.has(claim.evidence_id))
        failures.push("conflicting_evidence");
    else {
        if (evidence.operation !== expected.source.operation)
            failures.push("source_operation_mismatch");
        if (evidence.confidence !== expected.source.confidence)
            failures.push("source_confidence_mismatch");
        if (evidence.authority !== expected.source.authority)
            failures.push("source_authority_mismatch");
        if (expected.source.subject !== undefined &&
            !matchesSubject(evidence, expected.source.subject))
            failures.push("source_subject_mismatch");
        if (!matchesParameters(evidence, expected.source.parameters))
            failures.push("source_parameters_mismatch");
        if (!matchesLinks(evidence, expected.source, delivered))
            failures.push("source_links_mismatch");
        try {
            if (!sameJson(expected.source.select(evidence.normalized_result, {
                evidence: evidence,
                deliveredEvidence: __spreadArray([], delivered.records.values(), true).filter(function (record) { return !delivered.conflicts.has(record.evidence_id); }),
            }), expected.expectedValue))
                failures.push("source_assertion_mismatch");
        }
        catch (_a) {
            // Producer-specific selectors may reject malformed representations; preserve a failed assessment.
            failures.push("selector_failed");
        }
    }
    return {
        id: expected.id,
        status: failures.length === 0 ? "passed" : "failed",
        failures: failures,
    };
};
/** Grade closed answers only against configured fixture truth and delivered authenticated Evidence. */
var evaluateKnownAnswers = function (calls, finalMessage, expectations) {
    var scope = "configured_fixture_claims";
    if (expectations === undefined)
        return { scope: scope, status: "not_assessed", manifestFailures: [], claims: [] };
    var rubric = zod_1.z.array(expectationSchema).min(1).safeParse(expectations);
    if (!rubric.success)
        return {
            scope: scope,
            status: "failed",
            manifestFailures: ["invalid_fixture_rubric"],
            claims: [],
        };
    var expectedIds = new Set(expectations.map(function (_a) {
        var id = _a.id;
        return id;
    }));
    if (expectedIds.size !== expectations.length)
        return {
            scope: scope,
            status: "failed",
            manifestFailures: ["duplicate_fixture_claim_ids"],
            claims: [],
        };
    var manifest = finalAnswerSchema.safeParse(parseClosedJson(finalMessage));
    if (!manifest.success)
        return {
            scope: scope,
            status: "failed",
            manifestFailures: ["invalid_final_claim_manifest"],
            claims: [],
        };
    var manifestFailures = [];
    var submitted = new Map();
    for (var _i = 0, _a = manifest.data.claims; _i < _a.length; _i++) {
        var claim = _a[_i];
        if (submitted.has(claim.id))
            manifestFailures.push("duplicate_claim:".concat(claim.id));
        if (!expectedIds.has(claim.id))
            manifestFailures.push("unknown_claim:".concat(claim.id));
        submitted.set(claim.id, claim);
    }
    var delivered = collectDeliveredEvidence(calls);
    var claims = expectations.map(function (expected) {
        return assessClaim(expected, submitted.get(expected.id), delivered);
    });
    return {
        scope: scope,
        status: manifestFailures.length === 0 &&
            claims.every(function (_a) {
                var status = _a.status;
                return status === "passed";
            })
            ? "passed"
            : "failed",
        manifestFailures: manifestFailures,
        claims: claims,
    };
};
exports.evaluateKnownAnswers = evaluateKnownAnswers;
