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
exports.createReconstructionReadinessReport = void 0;
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var reconstructionReadinessFindingHelpers_js_1 = require("./reconstructionReadinessFindingHelpers.js");
var reconstructionReadinessJourneyFindings_js_1 = require("./reconstructionReadinessJourneyFindings.js");
var reconstructionReadinessIntegrityFindings_js_1 = require("./reconstructionReadinessIntegrityFindings.js");
var reconstructionReadinessSchemas_js_1 = require("./reconstructionReadinessSchemas.js");
/** Evaluate one public-contract journey into a deterministic fail-closed report. */
var createReconstructionReadinessReport = function (inputValue) {
    var input = reconstructionReadinessSchemas_js_1.reconstructionReadinessInputSchema.parse(inputValue);
    var sourceDigest = digest(sourceValue(input));
    var evidenceIds = new Set((0, evidenceBundle_js_1.authenticateParsedEvidenceBundle)(input.evidence_bundle).records.map(function (_a) {
        var evidenceId = _a.evidence_id;
        return evidenceId;
    }));
    var findings = __spreadArray(__spreadArray([], (0, reconstructionReadinessJourneyFindings_js_1.readinessJourneyFindings)(input, evidenceIds), true), (0, reconstructionReadinessIntegrityFindings_js_1.readinessIntegrityFindings)(input, evidenceIds, sourceDigest), true).sort(reconstructionReadinessFindingHelpers_js_1.readinessFindingOrder);
    var stages = effectiveStages(input, findings);
    var status = aggregateStatus(stages);
    var semantic = {
        source_digest: sourceDigest,
        status: status,
        summary: {
            stages: stages.length,
            required_stages: stages.filter(function (_a) {
                var required = _a.required;
                return required;
            }).length,
            passed_required_stages: stages.filter(function (_a) {
                var required = _a.required, stageStatus = _a.status;
                return required && stageStatus === "pass";
            }).length,
            findings: findings.length,
            failed_findings: findings.filter(function (_a) {
                var findingStatus = _a.status;
                return findingStatus === "fail";
            }).length,
            unknown_findings: findings.filter(function (_a) {
                var findingStatus = _a.status;
                return findingStatus === "unknown";
            }).length,
        },
        metrics: readinessMetrics(input),
        stages: stages,
        findings: findings,
        evidence_links: __spreadArray([], evidenceIds, true).sort(),
        snapshot: input,
    };
    var reportDigest = digest(__assign({ schema: "ReconstructionReadinessReport" }, semantic));
    return reconstructionReadinessSchemas_js_1.reconstructionReadinessReportSchema.parse(__assign({ schema: "ReconstructionReadinessReport", report_id: "rr_".concat(reportDigest), report_digest: reportDigest }, semantic));
};
exports.createReconstructionReadinessReport = createReconstructionReadinessReport;
var effectiveStages = function (input, findings) {
    return reconstructionReadinessJourneyFindings_js_1.READINESS_STAGE_IDS.map(function (stageId) {
        var _a;
        var stage = input.stages.find(function (_a) {
            var id = _a.stage_id;
            return id === stageId;
        });
        var stageFindings = findings.filter(function (_a) {
            var id = _a.stage_id;
            return id === stageId;
        });
        var status = stageFindings.some(function (_a) {
            var findingStatus = _a.status;
            return findingStatus === "fail";
        })
            ? "fail"
            : stage !== undefined && stage.status !== "pass"
                ? stage.status
                : stageFindings.length > 0
                    ? "unknown"
                    : ((_a = stage === null || stage === void 0 ? void 0 : stage.status) !== null && _a !== void 0 ? _a : "fail");
        return stage === undefined
            ? {
                stage_id: stageId,
                required: true,
                status: status,
                capability_issue: null,
                next_action: "Supply the missing conformance stage.",
                evidence_ids: [],
                checks: [],
            }
            : __assign(__assign({}, stage), { required: true, status: status });
    });
};
var aggregateStatus = function (stages) {
    var required = stages.filter(function (_a) {
        var required = _a.required;
        return required;
    });
    if (required.some(function (_a) {
        var status = _a.status;
        return status === "fail";
    }))
        return "fail";
    if (required.every(function (_a) {
        var status = _a.status;
        return status === "pass";
    }))
        return "pass";
    var _loop_1 = function (status_1) {
        if (required.some(function (_a) {
            var stageStatus = _a.status;
            return stageStatus === status_1;
        }))
            return { value: status_1 };
    };
    for (var _i = 0, _a = [
        "unknown",
        "truncated",
        "unsupported",
        "skipped",
    ]; _i < _a.length; _i++) {
        var status_1 = _a[_i];
        var state_1 = _loop_1(status_1);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return "unknown";
};
var readinessMetrics = function (input) {
    var selectedFixtures = input.fixtures.filter(function (fixture) {
        return input.workflow_candidates.some(function (_a) {
            var fixtureId = _a.fixture_id, selected = _a.selected, compatibility = _a.compatibility;
            return fixtureId === fixture.fixture_id &&
                selected &&
                compatibility === "compatible";
        });
    }).length;
    var prerequisiteFailures = input.operation_outcomes.filter(function (_a) {
        var kind = _a.call_kind, success = _a.expected_success;
        return !success && ["setup", "permission"].includes(kind);
    });
    var localized = input.comparisons.filter(function (_a) {
        var expected = _a.deliberate_divergence_ref, observed = _a.divergence_refs;
        return expected !== null && observed.includes(expected);
    }).length;
    var deliberate = input.comparisons.filter(function (_a) {
        var expected = _a.deliberate_divergence_ref;
        return expected !== null;
    }).length;
    var falseEquivalence = input.comparisons.filter(function (comparison) {
        return comparison.verdict === "equivalent" &&
            (comparison.truncated ||
                comparison.unavailable_authority ||
                comparison.unstable ||
                comparison.contradiction_ids.length > 0);
    }).length;
    return {
        first_valid_workflow_selection_rate: ratio(selectedFixtures, input.fixtures.length),
        malformed_or_over_limit_call_rate: ratio(input.operation_outcomes.filter(function (_a) {
            var kind = _a.call_kind;
            return ["malformed", "over-limit"].includes(kind);
        }).length, input.operation_outcomes.length),
        incompatible_provider_invocations: input.workflow_candidates.filter(function (_a) {
            var invoked = _a.invoked, compatibility = _a.compatibility;
            return invoked && compatibility !== "compatible";
        }).length,
        failed_calls_before_prerequisites: prerequisiteFailures.length,
        recovery_rate: ratio(prerequisiteFailures.filter(function (_a) {
            var recovered = _a.recovered;
            return recovered;
        }).length, prerequisiteFailures.length),
        divergence_localization_precision: ratio(localized, deliberate),
        false_equivalence_count: falseEquivalence,
        unowned_obligation_count: input.obligation_ledger.reports.missing_owner_obligation_ids.length,
        cleanup_leak_count: input.cleanup.filter(function (_a) {
            var remaining = _a.owned_resources_remaining;
            return remaining > 0;
        }).length,
        nondeterministic_replay_count: input.replay.deterministic ? 0 : 1,
    };
};
var sourceValue = function (input) { return (__assign(__assign({}, input), { replay: __assign(__assign({}, input.replay), { expected_source_digest: null }) })); };
var ratio = function (numerator, denominator) {
    return denominator === 0 ? 1 : numerator / denominator;
};
var digest = function (value) {
    return (0, canonicalDigest_js_1.digestCanonicalValue)(value, "Reconstruction readiness");
};
