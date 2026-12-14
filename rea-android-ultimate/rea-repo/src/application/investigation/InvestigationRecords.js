"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _InvestigationRecords_evidence;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestigationRecords = void 0;
var EvidenceLedger_js_1 = require("./EvidenceLedger.js");
var UnknownEvidence_js_1 = require("./UnknownEvidence.js");
/** One investigation's validated record owner, independent of binary execution. */
var InvestigationRecords = /** @class */ (function () {
    function InvestigationRecords() {
        _InvestigationRecords_evidence.set(this, new EvidenceLedger_js_1.EvidenceLedger());
    }
    /** Record immutable Evidence idempotently; reject conflicting content. */
    InvestigationRecords.prototype.recordEvidence = function (evidence) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").record(evidence);
    };
    /** Check one semantic Evidence ID without exposing stored values. */
    InvestigationRecords.prototype.hasEvidence = function (evidenceId) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").has(evidenceId);
    };
    /** Return a detached Evidence value for one semantic ID. */
    InvestigationRecords.prototype.evidenceById = function (evidenceId) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").get(evidenceId);
    };
    /** Borrow an immutable authenticated record for a read-only application workflow. */
    InvestigationRecords.prototype.evidenceForAnalysis = function (evidenceId) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").forAnalysis(evidenceId);
    };
    /** Export a detached deterministic bundle of Evidence and Unknown revisions. */
    InvestigationRecords.prototype.exportEvidenceBundle = function () {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").export();
    };
    /** Borrow a sealed bundle snapshot for complete JSON serialization. */
    InvestigationRecords.prototype.evidenceBundleForSerialization = function () {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").forSerialization();
    };
    /** Atomically merge a bundle and report changes for the owner's post-commit observers. */
    InvestigationRecords.prototype.mergeEvidenceBundle = function (bundle) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").import(bundle);
    };
    /** Clear records when the owning runtime applies its existing lifecycle policy. */
    InvestigationRecords.prototype.clear = function () {
        __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").clear();
    };
    /** Record an Unknown with an explicitly supplied Evidence subject, if any. */
    InvestigationRecords.prototype.recordUnknown = function (input, target) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").recordUnknown(input, (0, UnknownEvidence_js_1.unknownMutationEvidence)(target, { operation: "record_unknown", input: input }));
    };
    /** Commit derived Evidence and its Unknown atomically without an implicit subject. */
    InvestigationRecords.prototype.recordEvidenceWithUnknown = function (evidence, input) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").recordWithUnknown(evidence, input, (0, UnknownEvidence_js_1.unknownMutationEvidence)(undefined, {
            operation: "record_unknown",
            input: input,
        }));
    };
    /** Update an optimistic revision with an explicitly supplied Evidence subject. */
    InvestigationRecords.prototype.updateUnknown = function (input, target) {
        var evidence = (0, UnknownEvidence_js_1.unknownMutationEvidence)(target, {
            operation: "update_unknown",
            input: input,
        });
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").updateUnknown(input, evidence);
    };
    /** Return detached current Unknown revisions matching the selected filters. */
    InvestigationRecords.prototype.listUnknowns = function (filters) {
        if (filters === void 0) { filters = {}; }
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").listUnknowns(filters);
    };
    InvestigationRecords.prototype.listUnknownsPage = function (query) {
        if (query === void 0) { query = {}; }
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").listUnknownsPage(query);
    };
    /** Verify registry consistency without asserting the answer is true. */
    InvestigationRecords.prototype.verifyUnknownResolution = function (unknownId) {
        return __classPrivateFieldGet(this, _InvestigationRecords_evidence, "f").verifyUnknownResolution(unknownId);
    };
    return InvestigationRecords;
}());
exports.InvestigationRecords = InvestigationRecords;
_InvestigationRecords_evidence = new WeakMap();
