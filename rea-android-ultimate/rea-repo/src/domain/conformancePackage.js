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
exports.parseConformancePackage = parseConformancePackage;
exports.createConformancePackage = createConformancePackage;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var stringPatterns_js_1 = require("./stringPatterns.js");
var evidence_js_1 = require("./evidence.js");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var result_js_1 = require("./result.js");
var digests_js_1 = require("./../domain/digests.js");
var conformancePackageIdSchema = (0, digests_js_1.prefixedDigestSchema)("cp");
var scenarioIdSchema = zod_1.z.string().regex(stringPatterns_js_1.IDENTIFIER_PATTERN);
var scenarioManifestSchema = zod_1.z.strictObject({
    scenario_id: scenarioIdSchema,
    name: zod_1.z.string().min(1),
    description: zod_1.z.string().min(1),
    /** Source-owned fixture path relative to the repository root. */
    fixture_path: zod_1.z.string().min(1),
    /** Expected exit code or null if unspecified. */
    expected_exit_code: zod_1.z.number().int().nullable(),
    /** Expected output patterns that must appear in the capture. */
    expected_patterns: zod_1.z.array(zod_1.z.string()).default([]),
});
var replayPlanSchema = zod_1.z.strictObject({
    scenario_id: scenarioIdSchema,
    /** Ordered steps to execute during replay. */
    steps: zod_1.z
        .array(zod_1.z.strictObject({
        step_id: zod_1.z.string().min(1),
        action: zod_1.z.string().min(1),
        arguments: zod_1.z.array(zod_1.z.string()).default([]),
        timeout_ms: zod_1.z.number().int().positive(),
    }))
        .min(1),
    /** Environment variables to set (never inherit host paths). */
    environment: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).default({}),
});
var shimPlanSchema = zod_1.z.strictObject({
    scenario_id: scenarioIdSchema,
    /** Shims to install, each intercepting a named effect. */
    shims: zod_1.z.array(zod_1.z.strictObject({
        shim_id: zod_1.z.string().min(1),
        kind: zod_1.z.enum(["filesystem", "network", "process", "signal"]),
        target: zod_1.z.string().min(1),
        policy: zod_1.z.enum(["observe", "allow", "block", "emulate"]),
    })),
});
var expectedEvidenceSchema = zod_1.z.strictObject({
    scenario_id: scenarioIdSchema,
    /** Expected evidence envelopes. */
    envelopes: zod_1.z.array(evidence_js_1.evidenceSchema),
    /** Expected evidence bundle. */
    bundle: evidenceBundle_js_1.evidenceBundleSchema.nullable(),
    /** Required dimensions that must be present in the evidence. */
    required_dimensions: zod_1.z.array(zod_1.z.string().min(1)).default([]),
});
var verifierContractSchema = zod_1.z.strictObject({
    scenario_id: scenarioIdSchema,
    /** Dimensions to verify. */
    dimensions: zod_1.z
        .array(zod_1.z.strictObject({
        name: zod_1.z.string().min(1),
        required: zod_1.z.boolean().default(true),
        comparison: zod_1.z.enum(["exact", "semantic", "fuzzy"]),
    }))
        .min(1),
    /** Tolerance for timing differences in milliseconds. */
    timing_tolerance_ms: zod_1.z.number().int().nonnegative().default(0),
});
var conformancePackageContentsSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    description: zod_1.z.string().min(1),
    created_at: zod_1.z.string().datetime(),
    /** Scenario manifests. */
    scenarios: zod_1.z.array(scenarioManifestSchema).min(1),
    /** Exactly one replay plan for each scenario. */
    replay_plans: zod_1.z.array(replayPlanSchema).min(1),
    /** At most one optional shim plan for each scenario. */
    shim_plans: zod_1.z.array(shimPlanSchema).default([]),
    /** Exactly one expected-evidence record for each scenario. */
    expected_evidence: zod_1.z.array(expectedEvidenceSchema).min(1),
    /** Exactly one verifier contract for each scenario. */
    verifier_contracts: zod_1.z.array(verifierContractSchema).min(1),
});
var conformancePackageRecordSchema = conformancePackageContentsSchema.extend({
    package_id: conformancePackageIdSchema,
});
var conformancePackageSchema = conformancePackageRecordSchema.brand();
/** Parse unknown input once into a package whose aggregate invariants hold. */
function parseConformancePackage(input) {
    var _a, _b;
    var parsed = conformancePackageSchema.safeParse(input);
    if (!parsed.success)
        return (0, result_js_1.err)({
            kind: "invalid_package",
            message: (_b = (_a = parsed.error.issues[0]) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : "Invalid package",
        });
    var relationError = parseScenarioRelations(parsed.data);
    if (relationError !== undefined)
        return (0, result_js_1.err)(relationError);
    var expectedPackageId = computePackageId(packageContents(parsed.data));
    if (parsed.data.package_id !== expectedPackageId)
        return (0, result_js_1.err)({
            kind: "package_id_mismatch",
            actual: parsed.data.package_id,
            expected: expectedPackageId,
            message: "Package identifier does not match its canonical contents",
        });
    return (0, result_js_1.ok)(parsed.data);
}
/** Create a content-addressed package from source-owned typed fields. */
function createConformancePackage(input) {
    var _a, _b;
    var contents = conformancePackageContentsSchema.safeParse(input);
    if (!contents.success)
        throw new TypeError("Invalid conformance package source: ".concat((_b = (_a = contents.error.issues[0]) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : "unknown parse failure"));
    var parsed = parseConformancePackage(__assign(__assign({}, contents.data), { package_id: computePackageId(contents.data) }));
    if (!parsed.ok)
        throw new TypeError("Invalid conformance package source: ".concat(parsed.error.message));
    return parsed.value;
}
var parseScenarioRelations = function (pkg) {
    var scenarioIds = new Set();
    for (var _i = 0, _a = pkg.scenarios; _i < _a.length; _i++) {
        var scenario = _a[_i];
        if (scenarioIds.has(scenario.scenario_id))
            return {
                kind: "duplicate_scenario",
                scenario_id: scenario.scenario_id,
                message: "Duplicate scenario ".concat(scenario.scenario_id),
            };
        scenarioIds.add(scenario.scenario_id);
    }
    var sections = [
        { name: "replay_plans", entries: pkg.replay_plans, required: true },
        { name: "shim_plans", entries: pkg.shim_plans, required: false },
        {
            name: "expected_evidence",
            entries: pkg.expected_evidence,
            required: true,
        },
        {
            name: "verifier_contracts",
            entries: pkg.verifier_contracts,
            required: true,
        },
    ];
    for (var _b = 0, sections_1 = sections; _b < sections_1.length; _b++) {
        var section = sections_1[_b];
        var error = parseScenarioSection(scenarioIds, section);
        if (error !== undefined)
            return error;
    }
    return undefined;
};
var parseScenarioSection = function (scenarioIds, section) {
    var referenced = new Set();
    for (var _i = 0, _a = section.entries; _i < _a.length; _i++) {
        var entry = _a[_i];
        if (!scenarioIds.has(entry.scenario_id))
            return {
                kind: "unknown_scenario_reference",
                section: section.name,
                scenario_id: entry.scenario_id,
                message: "".concat(section.name, " references unknown scenario ").concat(entry.scenario_id),
            };
        if (referenced.has(entry.scenario_id))
            return {
                kind: "duplicate_scenario_reference",
                section: section.name,
                scenario_id: entry.scenario_id,
                message: "".concat(section.name, " contains duplicate scenario ").concat(entry.scenario_id),
            };
        referenced.add(entry.scenario_id);
    }
    if (!section.required)
        return undefined;
    for (var _b = 0, scenarioIds_1 = scenarioIds; _b < scenarioIds_1.length; _b++) {
        var scenarioId = scenarioIds_1[_b];
        if (!referenced.has(scenarioId))
            return {
                kind: "missing_scenario_reference",
                section: section.name,
                scenario_id: scenarioId,
                message: "".concat(section.name, " is missing scenario ").concat(scenarioId),
            };
    }
    return undefined;
};
var packageContents = function (pkg) { return ({
    name: pkg.name,
    description: pkg.description,
    created_at: pkg.created_at,
    scenarios: pkg.scenarios,
    replay_plans: pkg.replay_plans,
    shim_plans: pkg.shim_plans,
    expected_evidence: pkg.expected_evidence,
    verifier_contracts: pkg.verifier_contracts,
}); };
var computePackageId = function (contents) {
    var json = (0, canonicalize_1.default)(contents);
    if (json === undefined)
        throw new TypeError("Could not canonicalize parsed conformance package");
    return "cp_".concat((0, node_crypto_1.createHash)("sha256").update(json).digest("hex"));
};
