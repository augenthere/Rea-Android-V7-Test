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
exports.compareBrowserScenarios = void 0;
var zod_1 = require("zod");
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var browserScenarioDiffEvidence_js_1 = require("./browserScenarioDiffEvidence.js");
var browserScenarioDiffValues_js_1 = require("./browserScenarioDiffValues.js");
var browserScenarioNormalization_js_1 = require("./browserScenarioNormalization.js");
var scenarioEventsValueSchema = zod_1.z.strictObject({
    events: zod_1.z.array(zod_1.z.unknown()),
    network_transactions: zod_1.z.array(zod_1.z.string()),
});
/** Compare scenario steps by stable step ID and apply only committed literal rules. */
var compareBrowserScenarios = function (input) {
    var normalization = (0, browserScenarioNormalization_js_1.commitBrowserScenarioNormalization)(input.normalization);
    var beforeEvents = (0, browserScenarioDiffEvidence_js_1.prepareScenarioEvents)(input.before_scenario, normalization.rules);
    var afterEvents = (0, browserScenarioDiffEvidence_js_1.prepareScenarioEvents)(input.after_scenario, normalization.rules);
    var alignment = alignScenarioSteps(input.before_scenario, input.after_scenario);
    var compared = compareAlignedSteps({
        beforeCapture: input.before_scenario,
        afterCapture: input.after_scenario,
        alignment: alignment,
        rules: normalization.rules,
        beforeEvents: beforeEvents,
        afterEvents: afterEvents,
    });
    var failures = __spreadArray(__spreadArray([], alignment.failures, true), compared.failures, true);
    var alignmentStatus = failures.length === 0
        ? "aligned"
        : compared.steps.length === 0
            ? "failed"
            : "partial";
    var stepStatuses = compared.steps.map(function (_a) {
        var status = _a.status;
        return status;
    });
    var equalityEligible = input.before_scenario.completeness.equality_eligible &&
        input.after_scenario.completeness.equality_eligible &&
        alignmentStatus === "aligned";
    var overallStatus = stepStatuses.includes("changed")
        ? "changed"
        : stepStatuses.includes("unknown") || !equalityEligible
            ? "unknown"
            : "unchanged";
    return browserScenarioDiffValues_js_1.browserScenarioDiffSchema.parse({
        comparison_kind: "browser_scenario",
        overall_status: overallStatus,
        normalization: normalization,
        alignment: {
            status: alignmentStatus,
            aligned_steps: compared.steps.length,
            before_only: alignment.beforeOnly,
            after_only: alignment.afterOnly,
            failures: failures,
        },
        steps: compared.steps,
        artifact_diffs: {
            total: compared.totalArtifactDiffs,
        },
        limitations: [
            "Steps align only by exact, unique step_id; missing, duplicate, or action-mismatched steps are reported and prevent an unchanged claim.",
            "Only declared literal normalization rules are applied, in canonical rule_id order, to already-redacted durable capture fields.",
            "Elapsed time, event sequence/index values and capture-local transaction IDs are excluded as volatile; network transactions are compared as an unordered collection in the step that sent their request; screenshot bytes are compared by content digest.",
            "A changed status proves an observed normalized difference. Missing or truncated evidence, incompatible capture context, or alignment failure prevents an unchanged claim.",
        ],
    });
};
exports.compareBrowserScenarios = compareBrowserScenarios;
var alignScenarioSteps = function (beforeCapture, afterCapture) {
    var beforeDuplicates = duplicateStepIds(beforeCapture.steps);
    var afterDuplicates = duplicateStepIds(afterCapture.steps);
    var before = uniqueSteps(beforeCapture.steps, beforeDuplicates);
    var after = uniqueSteps(afterCapture.steps, afterDuplicates);
    var beforeOnly = __spreadArray([], before.keys(), true).filter(function (stepId) { return !after.has(stepId); })
        .sort();
    var afterOnly = __spreadArray([], after.keys(), true).filter(function (stepId) { return !before.has(stepId); })
        .sort();
    var failures = __spreadArray(__spreadArray(__spreadArray(__spreadArray([], duplicateFailures("before", beforeDuplicates), true), duplicateFailures("after", afterDuplicates), true), missingFailures("before", afterOnly), true), missingFailures("after", beforeOnly), true);
    if (!captureContextsMatch(beforeCapture, afterCapture))
        failures.push({
            code: "capture_context_mismatch",
            step_id: null,
            reason: "Browser product/version or scenario origin scope differs between captures.",
        });
    return {
        before: before,
        after: after,
        beforeOnly: beforeOnly,
        afterOnly: afterOnly,
        failures: failures,
        orderedStepIds: beforeCapture.steps
            .map(function (_a) {
            var step_id = _a.step_id;
            return step_id;
        })
            .filter(function (stepId, index, values) {
            return values.indexOf(stepId) === index &&
                before.has(stepId) &&
                after.has(stepId);
        }),
    };
};
var compareAlignedSteps = function (input) {
    var totalArtifactDiffs = 0;
    var steps = [];
    var failures = [];
    for (var _i = 0, _a = input.alignment.orderedStepIds; _i < _a.length; _i++) {
        var stepId = _a[_i];
        var beforeStep = input.alignment.before.get(stepId);
        var afterStep = input.alignment.after.get(stepId);
        if (beforeStep === undefined || afterStep === undefined)
            continue;
        if (beforeStep.action !== afterStep.action)
            failures.push({
                code: "action_mismatch",
                step_id: stepId,
                reason: "Aligned step action changed from ".concat(beforeStep.action, " to ").concat(afterStep.action, "."),
            });
        var artifacts = compareStepArtifacts({
            beforeCapture: input.beforeCapture,
            beforeStep: beforeStep,
            afterCapture: input.afterCapture,
            afterStep: afterStep,
            rules: input.rules,
            beforeEvents: input.beforeEvents,
            afterEvents: input.afterEvents,
        });
        var reportable = artifacts.flatMap(function (_a) {
            var diff = _a.diff;
            return diff === null ? [] : [diff];
        });
        totalArtifactDiffs += reportable.length;
        var statuses = artifacts.map(function (_a) {
            var status = _a.status;
            return status;
        });
        steps.push({
            step_id: stepId,
            before_step_index: beforeStep.step_index,
            after_step_index: afterStep.step_index,
            before_action: beforeStep.action,
            after_action: afterStep.action,
            status: statuses.includes("changed")
                ? "changed"
                : statuses.includes("unknown")
                    ? "unknown"
                    : "unchanged",
            artifact_diffs: reportable,
        });
    }
    return { steps: steps, failures: failures, totalArtifactDiffs: totalArtifactDiffs };
};
var duplicateStepIds = function (steps) {
    var seen = new Set();
    var duplicates = new Set();
    for (var _i = 0, steps_1 = steps; _i < steps_1.length; _i++) {
        var stepId = steps_1[_i].step_id;
        if (seen.has(stepId))
            duplicates.add(stepId);
        seen.add(stepId);
    }
    return duplicates;
};
var uniqueSteps = function (steps, duplicates) {
    return new Map(steps.flatMap(function (step) {
        return duplicates.has(step.step_id) ? [] : [[step.step_id, step]];
    }));
};
var duplicateFailures = function (side, duplicates) {
    return __spreadArray([], duplicates, true).sort().map(function (stepId) { return ({
        code: side === "before"
            ? "duplicate_before_step_id"
            : "duplicate_after_step_id",
        step_id: stepId,
        reason: "".concat(side, " capture contains duplicate step_id ").concat(stepId, "."),
    }); });
};
var missingFailures = function (side, stepIds) {
    return stepIds.map(function (stepId) { return ({
        code: side === "before" ? "missing_before_step" : "missing_after_step",
        step_id: stepId,
        reason: "Step ".concat(stepId, " is missing from the ").concat(side, " capture."),
    }); });
};
var captureContextsMatch = function (before, after) {
    return before.browser.product === after.browser.product &&
        before.browser.version === after.browser.version &&
        before.scenario.start_origin === after.scenario.start_origin;
};
var compareStepArtifacts = function (input) {
    var common = {
        beforeStep: input.beforeStep,
        afterStep: input.afterStep,
        rules: input.rules,
    };
    return [
        compareCapturedValues(__assign(__assign({}, common), { artifact: "action_state", before: (0, browserScenarioDiffEvidence_js_1.captured)((0, browserScenarioDiffEvidence_js_1.actionState)(input.beforeStep)), after: (0, browserScenarioDiffEvidence_js_1.captured)((0, browserScenarioDiffEvidence_js_1.actionState)(input.afterStep)) })),
        compareCapturedValues(__assign(__assign({}, common), { artifact: "screenshot", before: input.beforeStep.artifacts.screenshot, after: input.afterStep.artifacts.screenshot, project: browserScenarioDiffEvidence_js_1.screenshotProjection })),
        compareCapturedValues(__assign(__assign({}, common), { artifact: "dom", before: input.beforeStep.artifacts.dom, after: input.afterStep.artifacts.dom, project: function (_a) {
                var text = _a.text;
                return text;
            } })),
        compareCapturedValues(__assign(__assign({}, common), { artifact: "accessibility", before: input.beforeStep.artifacts.accessibility, after: input.afterStep.artifacts.accessibility, project: function (_a) {
                var text = _a.text;
                return text;
            } })),
        compareCapturedValues(__assign(__assign({}, common), { artifact: "url", before: input.beforeStep.artifacts.url, after: input.afterStep.artifacts.url })),
        compareCapturedValues(__assign(__assign({}, common), { artifact: "history", before: input.beforeStep.artifacts.history, after: input.afterStep.artifacts.history })),
        compareCapturedValues(__assign(__assign({}, common), { artifact: "storage", before: input.beforeStep.artifacts.storage, after: input.afterStep.artifacts.storage })),
        compareScenarioEvents(__assign(__assign({}, common), { artifact: "events", before: (0, browserScenarioDiffEvidence_js_1.captured)(input.beforeEvents.forStep(input.beforeStep.step_index)), after: (0, browserScenarioDiffEvidence_js_1.captured)(input.afterEvents.forStep(input.afterStep.step_index)), beforeState: (0, browserScenarioDiffEvidence_js_1.eventEvidenceState)(input.beforeCapture, input.beforeStep), afterState: (0, browserScenarioDiffEvidence_js_1.eventEvidenceState)(input.afterCapture, input.afterStep), incomparableReason: eventCoverageReason(input.beforeCapture, input.afterCapture, input.beforeEvents.coverageReason, input.afterEvents.coverageReason), familyIncomparableReason: (0, browserScenarioDiffEvidence_js_1.eventFamilyCoverageReason)(input.beforeCapture, input.afterCapture) })),
    ];
};
var compareScenarioEvents = function (input) {
    var _a, _b, _c, _d;
    var beforeState = (_a = input.beforeState) !== null && _a !== void 0 ? _a : (0, browserScenarioDiffEvidence_js_1.artifactEvidenceState)(input.artifact, input.before, input.beforeStep);
    var afterState = (_b = input.afterState) !== null && _b !== void 0 ? _b : (0, browserScenarioDiffEvidence_js_1.artifactEvidenceState)(input.artifact, input.after, input.afterStep);
    if (beforeState === "not_requested" && afterState === "not_requested")
        return { artifact: input.artifact, status: "not_compared", diff: null };
    var beforeValue = input.before.state === "captured" ? input.before.value : undefined;
    var afterValue = input.after.state === "captured" ? input.after.value : undefined;
    var isCaptured = beforeState === "captured" &&
        afterState === "captured" &&
        beforeValue !== undefined &&
        afterValue !== undefined;
    var ordinaryBeforeDigest = beforeValue === undefined
        ? null
        : (0, canonicalDigest_js_1.digestCanonicalValue)((0, browserScenarioNormalization_js_1.normalizeScenarioValue)(beforeValue.events, "events", input.rules), "Browser scenario");
    var ordinaryAfterDigest = afterValue === undefined
        ? null
        : (0, canonicalDigest_js_1.digestCanonicalValue)((0, browserScenarioNormalization_js_1.normalizeScenarioValue)(afterValue.events, "events", input.rules), "Browser scenario");
    var beforeSha256 = beforeState === "captured" && beforeValue !== undefined
        ? digestScenarioEvents(beforeValue, ordinaryBeforeDigest)
        : null;
    var afterSha256 = afterState === "captured" && afterValue !== undefined
        ? digestScenarioEvents(afterValue, ordinaryAfterDigest)
        : null;
    var changedOrdinaryEvents = isCaptured && ordinaryBeforeDigest !== ordinaryAfterDigest;
    if (changedOrdinaryEvents && input.familyIncomparableReason === undefined)
        return {
            artifact: input.artifact,
            status: "changed",
            diff: {
                artifact: input.artifact,
                status: "changed",
                before_state: beforeState,
                after_state: afterState,
                before_sha256: beforeSha256,
                after_sha256: afterSha256,
                reason: (_c = input.incomparableReason) !== null && _c !== void 0 ? _c : null,
            },
        };
    if (!isCaptured ||
        input.incomparableReason !== undefined ||
        input.familyIncomparableReason !== undefined)
        return {
            artifact: input.artifact,
            status: "unknown",
            diff: {
                artifact: input.artifact,
                status: "unknown",
                before_state: beforeState,
                after_state: afterState,
                before_sha256: beforeSha256,
                after_sha256: afterSha256,
                reason: (_d = joinIncomparableReasons(input.familyIncomparableReason, input.incomparableReason)) !== null && _d !== void 0 ? _d : "Artifact coverage is not comparable (".concat(beforeState, " before, ").concat(afterState, " after)."),
            },
        };
    if (beforeSha256 === null || afterSha256 === null)
        throw new TypeError("Captured event digest refinement failed");
    if (beforeSha256 === afterSha256)
        return { artifact: input.artifact, status: "unchanged", diff: null };
    return {
        artifact: input.artifact,
        status: "changed",
        diff: {
            artifact: input.artifact,
            status: "changed",
            before_state: beforeState,
            after_state: afterState,
            before_sha256: beforeSha256,
            after_sha256: afterSha256,
            reason: null,
        },
    };
};
var digestScenarioEvents = function (value, ordinaryEventsDigest) {
    var parsed = scenarioEventsValueSchema.parse(value);
    return (0, canonicalDigest_js_1.digestCanonicalValue)({
        ordinary_events_sha256: ordinaryEventsDigest,
        // These are already normalized SHA-256 transaction fingerprints.
        network_transactions: parsed.network_transactions,
    }, "Browser scenario");
};
var eventCoverageReason = function (before, after, beforeNetworkReason, afterNetworkReason) {
    var reasons = [
        (0, browserScenarioDiffEvidence_js_1.eventFamilyCoverageReason)(before, after),
        (0, browserScenarioDiffEvidence_js_1.networkContentCoverageReason)(before, after),
        beforeNetworkReason,
        afterNetworkReason,
    ].filter(function (reason) { return reason !== undefined; });
    return reasons.length === 0 ? undefined : reasons.join(" ");
};
var compareCapturedValues = function (input) {
    var _a, _b, _c;
    var artifact = input.artifact, before = input.before, after = input.after, beforeStep = input.beforeStep, afterStep = input.afterStep, rules = input.rules, _d = input.project, project = _d === void 0 ? function (value) { return value; } : _d, order = input.order;
    var beforeState = (_a = input.beforeState) !== null && _a !== void 0 ? _a : (0, browserScenarioDiffEvidence_js_1.artifactEvidenceState)(artifact, before, beforeStep);
    var afterState = (_b = input.afterState) !== null && _b !== void 0 ? _b : (0, browserScenarioDiffEvidence_js_1.artifactEvidenceState)(artifact, after, afterStep);
    if (beforeState === "not_requested" && afterState === "not_requested")
        return { artifact: artifact, status: "not_compared", diff: null };
    var beforeSha256 = beforeState === "captured" && before.state === "captured"
        ? (0, browserScenarioNormalization_js_1.digestNormalizedScenarioValue)(project(before.value), artifact, rules, order)
        : null;
    var afterSha256 = afterState === "captured" && after.state === "captured"
        ? (0, browserScenarioNormalization_js_1.digestNormalizedScenarioValue)(project(after.value), artifact, rules, order)
        : null;
    if (beforeState !== "captured" ||
        afterState !== "captured" ||
        before.state !== "captured" ||
        after.state !== "captured" ||
        input.incomparableReason !== undefined)
        return {
            artifact: artifact,
            status: "unknown",
            diff: {
                artifact: artifact,
                status: "unknown",
                before_state: beforeState,
                after_state: afterState,
                before_sha256: beforeSha256,
                after_sha256: afterSha256,
                reason: (_c = joinIncomparableReasons(input.familyIncomparableReason, input.incomparableReason)) !== null && _c !== void 0 ? _c : "Artifact coverage is not comparable (".concat(beforeState, " before, ").concat(afterState, " after)."),
            },
        };
    if (beforeSha256 === null || afterSha256 === null)
        throw new TypeError("Captured artifact digest refinement failed");
    if (beforeSha256 === afterSha256)
        return { artifact: artifact, status: "unchanged", diff: null };
    return {
        artifact: artifact,
        status: "changed",
        diff: {
            artifact: artifact,
            status: "changed",
            before_state: beforeState,
            after_state: afterState,
            before_sha256: beforeSha256,
            after_sha256: afterSha256,
            reason: null,
        },
    };
};
var joinIncomparableReasons = function () {
    var reasons = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        reasons[_i] = arguments[_i];
    }
    var present = reasons.filter(function (reason) { return reason !== undefined; });
    return present.length === 0 ? undefined : __spreadArray([], new Set(present), true).join(" ");
};
