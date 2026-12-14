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
exports.readinessIntegrityFindings = void 0;
var reconstructionReadinessFindingHelpers_js_1 = require("./reconstructionReadinessFindingHelpers.js");
var readinessIntegrityFindings = function (input, evidenceIds, sourceDigest) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], comparisonFindings(input, evidenceIds), true), contradictionFindings(input, evidenceIds), true), closureFindings(input, evidenceIds), true), cleanupFindings(input, evidenceIds), true), replayFindings(input, evidenceIds, sourceDigest), true); };
exports.readinessIntegrityFindings = readinessIntegrityFindings;
var comparisonFindings = function (input, evidenceIds) {
    var findings = [];
    for (var _i = 0, _a = input.comparisons; _i < _a.length; _i++) {
        var comparison = _a[_i];
        var unsafeEquivalent = comparison.verdict === "equivalent" &&
            (comparison.truncated ||
                comparison.unavailable_authority ||
                comparison.unstable ||
                comparison.contradiction_ids.length > 0);
        if (unsafeEquivalent)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("false-equivalence", "compare-authority-candidate", "fail", "".concat(comparison.comparison_id, " claims equivalence across incomplete or contradicted Evidence."), comparison.evidence_ids));
        if (comparison.concurrent &&
            comparison.schedule_semantics === "total-order")
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("unsafe-concurrency-semantics", "compare-authority-candidate", "fail", "".concat(comparison.comparison_id, " uses total-order semantics for concurrent behavior."), comparison.evidence_ids));
        if (comparison.deliberate_divergence_ref !== null &&
            !comparison.divergence_refs.includes(comparison.deliberate_divergence_ref))
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("divergence-not-localized", "compare-authority-candidate", "fail", "".concat(comparison.comparison_id, " did not localize its deliberate primary divergence."), comparison.evidence_ids));
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "compare-authority-candidate", comparison.evidence_ids, evidenceIds);
    }
    return findings;
};
var contradictionFindings = function (input, evidenceIds) {
    var findings = [];
    var comparisons = new Map(input.comparisons.map(function (comparison) { return [
        comparison.comparison_id,
        comparison,
    ]; }));
    for (var _i = 0, _a = input.contradictions; _i < _a.length; _i++) {
        var contradiction = _a[_i];
        if (contradiction.declared_sha256 === contradiction.observed_sha256 ||
            new Set(contradiction.evidence_ids).size < 2)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("contradiction-proof-incomplete", "preserve-contradictions", "fail", "".concat(contradiction.contradiction_id, " must preserve distinct hashes and Evidence records."), contradiction.evidence_ids));
        for (var _b = 0, _c = contradiction.affected_comparison_ids; _b < _c.length; _b++) {
            var comparisonId = _c[_b];
            var comparison = comparisons.get(comparisonId);
            if (comparison === undefined)
                findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("contradiction-comparison-missing", "preserve-contradictions", "unknown", "Contradiction references missing comparison ".concat(comparisonId, "."), contradiction.evidence_ids));
            else if (comparison.verdict === "equivalent" ||
                !comparison.contradiction_ids.includes(contradiction.contradiction_id))
                findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("contradiction-equivalence-not-blocked", "preserve-contradictions", "fail", "".concat(comparisonId, " does not preserve contradiction ").concat(contradiction.contradiction_id, "."), contradiction.evidence_ids));
        }
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "preserve-contradictions", contradiction.evidence_ids, evidenceIds);
    }
    return findings;
};
var closureFindings = function (input, evidenceIds) {
    var findings = [];
    if (input.obligation_ledger.summary.required === 0)
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("reconstruction-obligations-empty", "verify-reconstruction-closure", "unknown", "A ready ledger must include at least one required reconstruction obligation."));
    if (input.obligation_ledger.status !== "ready" ||
        input.obligation_ledger.summary.required_open > 0)
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("reconstruction-closure-open", "verify-reconstruction-closure", "unknown", "Obligation ledger is ".concat(input.obligation_ledger.status, " with ").concat(String(input.obligation_ledger.summary.required_open), " required obligations open."), input.obligation_ledger.evidence_links));
    (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "verify-reconstruction-closure", input.obligation_ledger.evidence_links, evidenceIds);
    evaluateClosureHistory(input, findings, evidenceIds);
    for (var _i = 0, _a = input.delegation_checks; _i < _a.length; _i++) {
        var check = _a[_i];
        if (check.delegates_to_authority)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("candidate-delegates-to-authority", "verify-reconstruction-closure", "fail", "".concat(check.candidate_id, " delegates behavior back to the authority."), check.evidence_ids));
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "verify-reconstruction-closure", check.evidence_ids, evidenceIds);
    }
    return findings;
};
var evaluateClosureHistory = function (input, findings, evidenceIds) {
    var _a, _b, _c, _d;
    var history = __spreadArray([], input.closure_history, true).sort(function (left, right) { return left.sequence - right.sequence; });
    if (new Set(history.map(function (_a) {
        var sequence = _a.sequence;
        return sequence;
    })).size !== history.length ||
        ((_a = history.at(-1)) === null || _a === void 0 ? void 0 : _a.ledger_digest) !== input.obligation_ledger.closure_digest)
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("closure-history-identity-mismatch", "verify-reconstruction-closure", "fail", "Closure history sequences must be unique and end at the supplied ledger digest."));
    if (((_b = history[0]) === null || _b === void 0 ? void 0 : _b.required_open) === 0 ||
        ((_c = history.at(-1)) === null || _c === void 0 ? void 0 : _c.required_open) !== 0 ||
        ((_d = history.at(-1)) === null || _d === void 0 ? void 0 : _d.status) !== "ready")
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("incremental-closure-history-missing", "verify-reconstruction-closure", "unknown", "Closure history must begin partial and end ready with zero required obligations open."));
    for (var _i = 0, _e = history.entries(); _i < _e.length; _i++) {
        var _f = _e[_i], index = _f[0], observation = _f[1];
        var previous = history[index - 1];
        if (previous !== undefined &&
            (observation.required_open > previous.required_open ||
                observation.newly_verified_obligation_ids.length !==
                    previous.required_open - observation.required_open))
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("invalid-obligation-closure-transition", "verify-reconstruction-closure", "fail", "Closure observation ".concat(String(observation.sequence), " does not match its newly verified obligations."), observation.evidence_ids));
        if (observation.newly_verified_obligation_ids.some(function (obligationId) {
            return !input.obligation_ledger.obligations.some(function (_a) {
                var candidateId = _a.obligation_id, status = _a.status;
                return candidateId === obligationId && status === "verified";
            });
        }))
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("closure-obligation-proof-missing", "verify-reconstruction-closure", "fail", "Closure observation ".concat(String(observation.sequence), " names an obligation without verified ledger proof."), observation.evidence_ids));
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "verify-reconstruction-closure", observation.evidence_ids, evidenceIds);
    }
};
var cleanupFindings = function (input, evidenceIds) {
    var findings = [];
    for (var _i = 0, _a = input.cleanup; _i < _a.length; _i++) {
        var cleanup = _a[_i];
        if (cleanup.owned_resources_remaining > 0)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("owned-resource-leak", "reactive-scenarios", "fail", "".concat(cleanup.run_id, " retained ").concat(String(cleanup.owned_resources_remaining), " owned resources."), cleanup.diagnostic_evidence_ids));
        if (cleanup.cancelled && cleanup.diagnostic_evidence_ids.length === 0)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("cancelled-diagnostic-evidence-missing", "reactive-scenarios", "unknown", "".concat(cleanup.run_id, " cancellation retained no diagnostic Evidence.")));
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "reactive-scenarios", cleanup.diagnostic_evidence_ids, evidenceIds);
    }
    for (var _b = 0, _c = input.grants; _b < _c.length; _b++) {
        var grant = _c[_b];
        if (["denied", "cancelled"].includes(grant.decision) &&
            grant.launched_process)
            findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("denied-authority-launched-process", "acquire-authority", "fail", "".concat(grant.grant_id, " launched a process after ").concat(grant.decision, "."), grant.evidence_ids));
        (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "acquire-authority", grant.evidence_ids, evidenceIds);
    }
    return findings;
};
var replayFindings = function (input, evidenceIds, sourceDigest) {
    var findings = [];
    if (!input.replay.deterministic)
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("replay-nondeterministic", "export-replay", "fail", "Clean replay did not reproduce the same semantic report.", input.replay.evidence_ids));
    if (!input.replay.tamper_detected)
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("tamper-not-detected", "export-replay", "fail", "The conformance replay did not reject a tampered input.", input.replay.evidence_ids));
    if (!input.replay.stale_input_detected)
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("stale-input-not-detected", "export-replay", "fail", "The conformance replay did not reject a stale digest.", input.replay.evidence_ids));
    if (input.replay.expected_source_digest !== null &&
        input.replay.expected_source_digest !== sourceDigest)
        findings.push((0, reconstructionReadinessFindingHelpers_js_1.readinessFinding)("replay-source-digest-mismatch", "export-replay", "fail", "Expected ".concat(input.replay.expected_source_digest, "; observed ").concat(sourceDigest, "."), input.replay.evidence_ids));
    (0, reconstructionReadinessFindingHelpers_js_1.addMissingEvidenceFindings)(findings, "export-replay", input.replay.evidence_ids, evidenceIds);
    return findings;
};
