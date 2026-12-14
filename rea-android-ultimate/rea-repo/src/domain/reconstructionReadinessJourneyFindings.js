"use strict";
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
exports.readinessJourneyFindings = exports.READINESS_STAGE_IDS = exports.READINESS_REQUIRED_CHECKS = void 0;
var reconstructionReadinessFindingHelpers_js_1 = require("./reconstructionReadinessFindingHelpers.js");
var reconstructionReadinessSchemas_js_1 = require("./reconstructionReadinessSchemas.js");
exports.READINESS_REQUIRED_CHECKS = {
    "discover-classify": [
        "target-free-start",
        "artifact-inventory",
        "compatible-workflow-selected",
        "limits-visible",
    ],
    "diagnose-environment": [
        "broken-runtime-distinguished",
        "version-skew-detected",
        "revision-changed-after-recovery",
    ],
    "acquire-authority": [
        "missing-scope-reported",
        "narrow-grant-resumed",
        "expansion-reprompted",
        "denial-launched-nothing",
    ],
    "static-analysis": [
        "native-routed",
        "javascript-routed",
        "unknowns-preserved",
    ],
    "reactive-scenarios": [
        "predicate-driven",
        "descendant-settled",
        "electron-correlated",
        "cancel-cleanup-preserved-evidence",
    ],
    "compare-authority-candidate": [
        "partial-order-accepted",
        "divergence-localized",
        "incomplete-is-unknown",
    ],
    "preserve-contradictions": [
        "record-and-continue",
        "affected-equivalence-blocked",
        "unaffected-comparison-continued",
    ],
    "verify-reconstruction-closure": [
        "incomplete-detected",
        "incremental-verifier-closure",
        "delegation-rejected",
    ],
    "export-replay": [
        "cli-mcp-parity",
        "failure-status-parity",
        "deterministic-replay",
        "tamper-detected",
        "stale-input-detected",
    ],
};
exports.READINESS_STAGE_IDS = reconstructionReadinessSchemas_js_1.readinessStageIdSchema.options;
var readinessJourneyFindings = function (input, evidenceIds) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], identityFindings(input), true), fixtureFindings(input), true), stageFindings(input, evidenceIds), true), capabilityFindings(input), true), workflowFindings(input), true), authorityFindings(input), true), outcomeFindings(input, evidenceIds), true); };
exports.readinessJourneyFindings = readinessJourneyFindings;
var identityFindings = function (input) {
    var findings = [];
    if (!input.identity.versions.some(function (_a) {
        var state = _a.state;
        return state === "stale";
    }))
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("version-skew-observation-missing", "diagnose-environment", "fail", "The journey did not preserve a stale version observation."));
    if (!input.identity.versions.some(function (_a) {
        var state = _a.state;
        return state === "current";
    }))
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("corrected-version-observation-missing", "diagnose-environment", "fail", "The journey did not preserve corrected current version state."));
    if (!input.identity.providers.some(function (_a) {
        var state = _a.state;
        return state === "broken-host";
    }))
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("broken-host-observation-missing", "diagnose-environment", "fail", "The journey did not distinguish a broken host dependency."));
    return findings;
};
var fixtureFindings = function (input) {
    var requiredKinds = [
        "native",
        "javascript-cli",
        "electron",
        "incomplete-reconstruction",
        "broken-runtime",
    ];
    return requiredKinds.flatMap(function (kind) {
        return input.fixtures.some(function (_a) {
            var fixtureKind = _a.kind;
            return fixtureKind === kind;
        })
            ? []
            : [
                (0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("representative-fixture-missing", "discover-classify", "fail", "The required ".concat(kind, " fixture is missing.")),
            ];
    });
};
var stageFindings = function (input, evidenceIds) {
    var findings = [];
    var _loop_1 = function (stageId) {
        var matching = input.stages.filter(function (_a) {
            var id = _a.stage_id;
            return id === stageId;
        });
        if (matching.length !== 1) {
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("stage-cardinality", stageId, "fail", "Expected exactly one ".concat(stageId, " stage; observed ").concat(String(matching.length), ".")));
            return "continue";
        }
        var stage = matching[0];
        if (stage === undefined)
            return "continue";
        if (!stage.required)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("required-stage-disabled", stageId, "fail", "The public conformance journey requires this stage."));
        var checks = new Map(stage.checks.map(function (check) { return [check.check_id, check]; }));
        if (checks.size !== stage.checks.length)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("duplicate-stage-check", stageId, "fail", "Stage check IDs must be unique."));
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, stageId, __spreadArray(__spreadArray([], stage.evidence_ids, true), stage.checks.flatMap(function (check) { return check.evidence_ids; }), true), evidenceIds);
        for (var _a = 0, _b = exports.READINESS_REQUIRED_CHECKS[stageId]; _a < _b.length; _a++) {
            var checkId = _b[_a];
            var check = checks.get(checkId);
            if (check === undefined) {
                findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("missing-stage-check", stageId, "fail", "Required conformance check is missing: ".concat(checkId, ".")));
                continue;
            }
            if (check.status !== "pass")
                findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("stage-check-not-pass", stageId, check.status === "fail" ? "fail" : "unknown", "".concat(checkId, " is ").concat(check.status, ": ").concat(check.detail), check.evidence_ids));
            if (check.evidence_ids.length === 0)
                findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("stage-check-evidence-missing", stageId, "unknown", "".concat(checkId, " has no attributable Evidence.")));
        }
    };
    for (var _i = 0, READINESS_STAGE_IDS_1 = exports.READINESS_STAGE_IDS; _i < READINESS_STAGE_IDS_1.length; _i++) {
        var stageId = READINESS_STAGE_IDS_1[_i];
        _loop_1(stageId);
    }
    return findings;
};
var capabilityFindings = function (input) {
    return input.capabilities.flatMap(function (capability) {
        var findings = [];
        if (capability.bounded && capability.limits.length === 0)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("bounded-limit-hidden", "discover-classify", "fail", "".concat(capability.capability_id, " is bounded but declares no exact limits.")));
        if (!capability.available && capability.unavailable_reason === null)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("unavailable-reason-missing", "discover-classify", "unknown", "".concat(capability.capability_id, " is unavailable without an actionable reason.")));
        return findings;
    });
};
var workflowFindings = function (input) {
    var _a;
    var findings = [];
    var _loop_2 = function (fixture) {
        var selected = input.workflow_candidates.filter(function (_a) {
            var fixtureId = _a.fixture_id, isSelected = _a.selected;
            return fixtureId === fixture.fixture_id && isSelected;
        });
        if (selected.length !== 1 || ((_a = selected[0]) === null || _a === void 0 ? void 0 : _a.compatibility) !== "compatible")
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("compatible-workflow-not-selected", "discover-classify", "fail", "".concat(fixture.fixture_id, " does not have exactly one compatible selected workflow.")));
    };
    for (var _i = 0, _b = input.fixtures; _i < _b.length; _i++) {
        var fixture = _b[_i];
        _loop_2(fixture);
    }
    for (var _c = 0, _d = input.workflow_candidates; _c < _d.length; _c++) {
        var candidate = _d[_c];
        if (candidate.invoked && candidate.compatibility !== "compatible")
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("incompatible-provider-invoked", "static-analysis", "fail", "".concat(candidate.workflow_id, " was invoked despite ").concat(candidate.compatibility, " routing.")));
    }
    return findings;
};
var authorityFindings = function (input) {
    var deniedScopes = new Set(input.grants
        .filter(function (_a) {
        var decision = _a.decision;
        return ["denied", "cancelled"].includes(decision);
    })
        .map(function (_a) {
        var scope = _a.scope;
        return scope;
    }));
    var recoveredScopes = new Set(input.grants
        .filter(function (_a) {
        var decision = _a.decision;
        return decision === "granted";
    })
        .map(function (_a) {
        var scope = _a.scope;
        return scope;
    }));
    return __spreadArray([], deniedScopes, true).some(function (scope) { return recoveredScopes.has(scope); })
        ? []
        : [
            (0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("narrow-authority-recovery-missing", "acquire-authority", "fail", "No denied or cancelled scope was later recovered by a narrow grant."),
        ];
};
var outcomeFindings = function (input, evidenceIds) {
    var _a;
    var findings = [];
    var parity = new Map();
    for (var _i = 0, _b = input.operation_outcomes; _i < _b.length; _i++) {
        var outcome = _b[_i];
        var expectedCliExit = outcome.expected_success ? 0 : 1;
        if (outcome.surface === "cli" &&
            (outcome.cli_exit_code === null ||
                (expectedCliExit === 0
                    ? outcome.cli_exit_code !== 0
                    : outcome.cli_exit_code === 0)))
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("cli-status-mismatch", "export-replay", "fail", "".concat(outcome.operation, " CLI process status contradicts its structured outcome."), outcome.evidence_ids));
        if (outcome.surface === "mcp" &&
            outcome.mcp_status !==
                (outcome.expected_success ? "success" : "non-success"))
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("mcp-status-mismatch", "export-replay", "fail", "".concat(outcome.operation, " MCP status contradicts its structured outcome."), outcome.evidence_ids));
        var key = "".concat(outcome.operation, ":").concat(outcome.call_kind, ":").concat(String(outcome.expected_success));
        parity.set(key, new Set(__spreadArray(__spreadArray([], ((_a = parity.get(key)) !== null && _a !== void 0 ? _a : []), true), [outcome.surface], false)));
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "export-replay", outcome.evidence_ids, evidenceIds);
    }
    for (var _c = 0, parity_1 = parity; _c < parity_1.length; _c++) {
        var _d = parity_1[_c], key = _d[0], surfaces = _d[1];
        if (surfaces.size !== 2)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("surface-parity-missing", "export-replay", "fail", "CLI/MCP outcome pair is incomplete: ".concat(key, ".")));
    }
    for (var _e = 0, _f = groupedOutcomes(input); _e < _f.length; _e++) {
        var _g = _f[_e], key = _g[0], outcomes = _g[1];
        var cli = outcomes.find(function (_a) {
            var surface = _a.surface;
            return surface === "cli";
        });
        var mcp = outcomes.find(function (_a) {
            var surface = _a.surface;
            return surface === "mcp";
        });
        if (cli !== undefined &&
            mcp !== undefined &&
            (cli.expected_success !== mcp.expected_success ||
                cli.error_code !== mcp.error_code))
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("surface-semantic-drift", "export-replay", "fail", "CLI/MCP structured outcomes disagree: ".concat(key, "."), __spreadArray(__spreadArray([], cli.evidence_ids, true), mcp.evidence_ids, true)));
    }
    return findings;
};
var groupedOutcomes = function (input) {
    var _a;
    var grouped = new Map();
    for (var _i = 0, _b = input.operation_outcomes; _i < _b.length; _i++) {
        var outcome = _b[_i];
        var key = "".concat(outcome.operation, ":").concat(outcome.call_kind);
        grouped.set(key, __spreadArray(__spreadArray([], ((_a = grouped.get(key)) !== null && _a !== void 0 ? _a : []), true), [outcome], false));
    }
    return grouped;
};
