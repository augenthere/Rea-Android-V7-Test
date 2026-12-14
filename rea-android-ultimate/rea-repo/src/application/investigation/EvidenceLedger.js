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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _EvidenceLedger_instances, _EvidenceLedger_records, _EvidenceLedger_unknownRevisions, _EvidenceLedger_unknownHeads, _EvidenceLedger_appendUnknown, _EvidenceLedger_appendIncremental, _EvidenceLedger_validateCandidate, _EvidenceLedger_commit;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvidenceLedger = void 0;
var canonicalize_1 = require("canonicalize");
var evidenceBundle_js_1 = require("../../domain/evidenceBundle.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var unknownRegistryError_js_1 = require("../../domain/unknownRegistryError.js");
var evidence_js_1 = require("../../domain/evidence.js");
var residualUnknown_js_1 = require("../../domain/residualUnknown.js");
var result_js_1 = require("../../domain/result.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/** Session-owned set of immutable evidence records. */
var EvidenceLedger = /** @class */ (function () {
    function EvidenceLedger() {
        _EvidenceLedger_instances.add(this);
        _EvidenceLedger_records.set(this, new Map());
        _EvidenceLedger_unknownRevisions.set(this, new Map());
        _EvidenceLedger_unknownHeads.set(this, new Map());
    }
    /** Record evidence idempotently; conflicting content is rejected. */
    EvidenceLedger.prototype.record = function (input) {
        var evidence;
        try {
            evidence = (0, evidence_js_1.immutableEvidence)(input);
        }
        catch (cause) {
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Evidence record validation failed", {
                cause: cause,
            }));
        }
        var existing = __classPrivateFieldGet(this, _EvidenceLedger_records, "f").get(evidence.evidence_id);
        if (existing !== undefined) {
            // A borrowed record is already authenticated and deeply immutable. Its
            // identity cannot change between reads, so comparing document-sized
            // canonical strings again would add no integrity check.
            if (existing === evidence)
                return (0, result_js_1.ok)("duplicate");
            return recordsAgree(existing, evidence)
                ? (0, result_js_1.ok)("duplicate")
                : (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Conflicting evidence record"));
        }
        __classPrivateFieldGet(this, _EvidenceLedger_records, "f").set(evidence.evidence_id, evidence);
        return (0, result_js_1.ok)("added");
    };
    /** Validate an entire bundle before atomically merging its records. */
    EvidenceLedger.prototype.import = function (input) {
        var bundle;
        try {
            bundle = (0, evidenceBundle_js_1.parseEvidenceBundle)(input);
        }
        catch (cause) {
            var failure = (0, evidenceBundle_js_1.describeEvidenceBundleFailure)(input, cause);
            if (failure.kind === "single-record")
                return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("import_evidence_bundle", {
                    cause: cause,
                    userMessage: failure.message,
                }));
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Evidence bundle validation failed", {
                cause: cause,
                userMessage: failure.message,
            }));
        }
        // A record-only bundle cannot change the already-valid unknown graph. The
        // bundle parser has validated every incoming record and its manifests, so
        // checking ID conflicts and committing only the additions preserves the
        // atomic merge without rebuilding and reparsing the entire ledger.
        if (bundle.unknowns.length === 0) {
            var additions = new Map();
            var replacements = new Map();
            var metadataChanged_1 = false;
            for (var _i = 0, _a = bundle.records; _i < _a.length; _i++) {
                var evidence = _a[_i];
                var existing = __classPrivateFieldGet(this, _EvidenceLedger_records, "f").get(evidence.evidence_id);
                if (existing !== undefined) {
                    if (!recordsAgree(existing, evidence))
                        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Conflicting evidence record"));
                    if ((0, canonicalize_1.default)(existing) !== (0, canonicalize_1.default)(evidence)) {
                        replacements.set(evidence.evidence_id, evidence);
                        metadataChanged_1 = true;
                    }
                    continue;
                }
                additions.set(evidence.evidence_id, evidence);
            }
            for (var _b = 0, replacements_1 = replacements; _b < replacements_1.length; _b++) {
                var _c = replacements_1[_b], id = _c[0], evidence = _c[1];
                __classPrivateFieldGet(this, _EvidenceLedger_records, "f").set(id, (0, evidence_js_1.immutableEvidence)(evidence));
            }
            for (var _d = 0, additions_1 = additions; _d < additions_1.length; _d++) {
                var _e = additions_1[_d], id = _e[0], evidence = _e[1];
                __classPrivateFieldGet(this, _EvidenceLedger_records, "f").set(id, (0, evidence_js_1.immutableEvidence)(evidence));
            }
            return (0, result_js_1.ok)({
                recordsAdded: additions.size,
                unknownsAdded: 0,
                changed: additions.size > 0 || metadataChanged_1,
                metadataChanged: metadataChanged_1,
            });
        }
        var pending = new Map(__classPrivateFieldGet(this, _EvidenceLedger_records, "f"));
        var metadataChanged = false;
        for (var _f = 0, _g = bundle.records; _f < _g.length; _f++) {
            var evidence = _g[_f];
            var existing = pending.get(evidence.evidence_id);
            if (existing !== undefined && !recordsAgree(existing, evidence))
                return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Conflicting evidence record"));
            if (existing !== undefined &&
                (0, canonicalize_1.default)(existing) !== (0, canonicalize_1.default)(evidence))
                metadataChanged = true;
            pending.set(evidence.evidence_id, evidence);
        }
        var pendingUnknowns = new Map(__classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f"));
        var unknownsAdded = 0;
        for (var _h = 0, _j = bundle.unknowns; _h < _j.length; _h++) {
            var unknown = _j[_h];
            var key = unknownRevisionKey(unknown);
            var existing = pendingUnknowns.get(key);
            if (existing !== undefined &&
                existing.revision_digest !== unknown.revision_digest)
                return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Conflicting unknown revision"));
            pendingUnknowns.set(key, unknown);
            if (existing === undefined)
                unknownsAdded += 1;
        }
        var checked = __classPrivateFieldGet(this, _EvidenceLedger_instances, "m", _EvidenceLedger_validateCandidate).call(this, pending, pendingUnknowns);
        if (!checked.ok) {
            if (checked.error instanceof unknownRegistryError_js_1.UnknownRegistryError)
                return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Evidence bundle unknown registry failed", {
                    cause: checked.error,
                }));
            return (0, result_js_1.err)(checked.error);
        }
        var added = pending.size - __classPrivateFieldGet(this, _EvidenceLedger_records, "f").size;
        __classPrivateFieldGet(this, _EvidenceLedger_instances, "m", _EvidenceLedger_commit).call(this, pending, pendingUnknowns);
        return (0, result_js_1.ok)({
            recordsAdded: added,
            unknownsAdded: unknownsAdded,
            changed: added > 0 || unknownsAdded > 0 || metadataChanged,
            metadataChanged: metadataChanged,
        });
    };
    /** Export records in deterministic, semantically irrelevant ID order. */
    EvidenceLedger.prototype.export = function () {
        return structuredClone((0, evidenceBundle_js_1.createEvidenceBundle)(__spreadArray([], __classPrivateFieldGet(this, _EvidenceLedger_records, "f").values(), true), __spreadArray([], __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").values(), true)));
    };
    /** Borrow a sealed canonical bundle for serialization without copying its records. */
    EvidenceLedger.prototype.forSerialization = function () {
        return (0, evidenceBundle_js_1.createImmutableEvidenceBundle)(__spreadArray([], __classPrivateFieldGet(this, _EvidenceLedger_records, "f").values(), true), __spreadArray([], __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").values(), true));
    };
    /** Check whether one immutable Evidence ID is present in this ledger. */
    EvidenceLedger.prototype.has = function (evidenceId) {
        return __classPrivateFieldGet(this, _EvidenceLedger_records, "f").has(evidenceId);
    };
    /** Return a detached immutable Evidence value by semantic ID. */
    EvidenceLedger.prototype.get = function (evidenceId) {
        var evidence = __classPrivateFieldGet(this, _EvidenceLedger_records, "f").get(evidenceId);
        return evidence === undefined ? undefined : structuredClone(evidence);
    };
    /** Borrow authenticated immutable Evidence for read-only analysis without a full clone. */
    EvidenceLedger.prototype.forAnalysis = function (evidenceId) {
        return __classPrivateFieldGet(this, _EvidenceLedger_records, "f").get(evidenceId);
    };
    /** Create one approved unknown and atomically append its mutation evidence. */
    EvidenceLedger.prototype.recordUnknown = function (input, mutationEvidence) {
        var _a, _b;
        var parsedMutation;
        try {
            parsedMutation = (0, evidence_js_1.immutableEvidence)(mutationEvidence);
        }
        catch (cause) {
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Unknown mutation evidence is invalid", {
                cause: cause,
            }));
        }
        var unknown;
        try {
            unknown = (0, residualUnknown_js_1.createResidualUnknown)(input, parsedMutation.evidence_id, (_b = (_a = parsedMutation.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) !== null && _b !== void 0 ? _b : null);
        }
        catch (cause) {
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("invalid-transition", { cause: cause }));
        }
        if (__classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").has(unknown.unknown_id))
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("already-exists"));
        return __classPrivateFieldGet(this, _EvidenceLedger_instances, "m", _EvidenceLedger_appendUnknown).call(this, unknown, parsedMutation);
    };
    /** Atomically record derived Evidence and a linked residual unknown. */
    EvidenceLedger.prototype.recordWithUnknown = function (evidenceInput, input, mutationInput) {
        var _a, _b;
        var evidence;
        var mutation;
        try {
            evidence = (0, evidence_js_1.immutableEvidence)(evidenceInput);
            mutation = (0, evidence_js_1.immutableEvidence)(mutationInput);
        }
        catch (cause) {
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Atomic Evidence validation failed", {
                cause: cause,
            }));
        }
        var existingEvidence = __classPrivateFieldGet(this, _EvidenceLedger_records, "f").get(evidence.evidence_id);
        if (existingEvidence !== undefined &&
            !recordsAgree(existingEvidence, evidence))
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Conflicting evidence record"));
        var unknown;
        try {
            unknown = (0, residualUnknown_js_1.createResidualUnknown)(input, mutation.evidence_id, (_b = (_a = mutation.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256) !== null && _b !== void 0 ? _b : null);
        }
        catch (cause) {
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("invalid-transition", { cause: cause }));
        }
        var creationUnknown = __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").get(unknownRevisionKey(unknown));
        if (creationUnknown !== undefined) {
            if (creationUnknown.revision_digest !== unknown.revision_digest)
                return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("already-exists"));
            var checked_1 = __classPrivateFieldGet(this, _EvidenceLedger_instances, "m", _EvidenceLedger_appendIncremental).call(this, [evidence]);
            if (!checked_1.ok)
                return checked_1;
            return (0, result_js_1.ok)(null);
        }
        var checked = __classPrivateFieldGet(this, _EvidenceLedger_instances, "m", _EvidenceLedger_appendIncremental).call(this, [evidence, mutation], unknown);
        if (!checked.ok)
            return checked;
        return (0, result_js_1.ok)(structuredClone(unknown));
    };
    /** Apply one approved full-state update using optimistic revision matching. */
    EvidenceLedger.prototype.updateUnknown = function (input, mutationEvidence) {
        var current = __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").get(input.unknown_id);
        if (current === undefined)
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("not-found"));
        if (current.revision !== input.expected_revision)
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("revision-conflict"));
        var unknown;
        try {
            unknown = (0, residualUnknown_js_1.updateResidualUnknown)(current, input, mutationEvidence.evidence_id);
        }
        catch (cause) {
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("invalid-transition", { cause: cause }));
        }
        return __classPrivateFieldGet(this, _EvidenceLedger_instances, "m", _EvidenceLedger_appendUnknown).call(this, unknown, mutationEvidence);
    };
    /** Query current heads in stable ID order. */
    EvidenceLedger.prototype.listUnknowns = function (filters) {
        if (filters === void 0) { filters = {}; }
        return this.listUnknownsPage(filters).items;
    };
    /** Select a stable page of current heads before detaching record payloads. */
    EvidenceLedger.prototype.listUnknownsPage = function (query) {
        var _a;
        if (query === void 0) { query = {}; }
        var offset = (_a = query.offset) !== null && _a !== void 0 ? _a : 0;
        var matching = __spreadArray([], __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").values(), true).filter(function (unknown) {
            return (query.status === undefined || unknown.status === query.status) &&
                (query.severity === undefined ||
                    unknown.severity === query.severity) &&
                (query.domain === undefined || unknown.domain === query.domain);
        })
            .sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.unknown_id, right.unknown_id);
        });
        var start = Math.min(offset, matching.length);
        var end = query.limit === undefined
            ? undefined
            : start + Math.min(query.limit, matching.length - start);
        var page = matching.slice(start, end);
        var nextOffset = offset <= matching.length && start + page.length < matching.length
            ? start + page.length
            : null;
        return {
            items: page.map(function (unknown) { return structuredClone(unknown); }),
            total: matching.length,
            offset: offset,
            next_offset: nextOffset,
        };
    };
    /** Return current resolution validity; imported invalid states are rejected. */
    EvidenceLedger.prototype.verifyUnknownResolution = function (unknownId) {
        var _a;
        var unknown = __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").get(unknownId);
        if (unknown === undefined)
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("not-found"));
        return (0, result_js_1.ok)({
            valid: unknown.status === "resolved",
            truthVerified: ((_a = unknown.resolution) === null || _a === void 0 ? void 0 : _a.disposition) === "verified",
            unknown: structuredClone(unknown),
        });
    };
    /** Clear records when the owning session closes. */
    EvidenceLedger.prototype.clear = function () {
        __classPrivateFieldGet(this, _EvidenceLedger_records, "f").clear();
        __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").clear();
        __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").clear();
    };
    return EvidenceLedger;
}());
exports.EvidenceLedger = EvidenceLedger;
_EvidenceLedger_records = new WeakMap(), _EvidenceLedger_unknownRevisions = new WeakMap(), _EvidenceLedger_unknownHeads = new WeakMap(), _EvidenceLedger_instances = new WeakSet(), _EvidenceLedger_appendUnknown = function _EvidenceLedger_appendUnknown(unknown, mutationEvidenceInput) {
    var mutationEvidence;
    try {
        mutationEvidence = (0, evidence_js_1.immutableEvidence)(mutationEvidenceInput);
    }
    catch (cause) {
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Unknown mutation evidence is invalid", {
            cause: cause,
        }));
    }
    var checked = __classPrivateFieldGet(this, _EvidenceLedger_instances, "m", _EvidenceLedger_appendIncremental).call(this, [mutationEvidence], unknown);
    if (!checked.ok)
        return checked;
    return (0, result_js_1.ok)(structuredClone(unknown));
}, _EvidenceLedger_appendIncremental = function _EvidenceLedger_appendIncremental(records, unknown) {
    var _this = this;
    var _a;
    var additions = new Map();
    for (var _i = 0, records_1 = records; _i < records_1.length; _i++) {
        var evidence = records_1[_i];
        var existing = (_a = additions.get(evidence.evidence_id)) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _EvidenceLedger_records, "f").get(evidence.evidence_id);
        if (existing !== undefined) {
            if (!recordsAgree(existing, evidence))
                return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Conflicting evidence record"));
            continue;
        }
        additions.set(evidence.evidence_id, evidence);
    }
    var unknownKey = unknown === undefined ? undefined : unknownRevisionKey(unknown);
    if (unknownKey !== undefined && __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").has(unknownKey))
        return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("integrity"));
    if (unknown !== undefined)
        try {
            (0, evidenceBundle_js_1.validateResidualUnknownAddition)(unknown, {
                get: function (id) { var _a; return (_a = additions.get(id)) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(_this, _EvidenceLedger_records, "f").get(id); },
                has: function (id) { return additions.has(id) || __classPrivateFieldGet(_this, _EvidenceLedger_records, "f").has(id); },
            }, __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f"));
        }
        catch (cause) {
            return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("integrity", { cause: cause }));
        }
    for (var _b = 0, additions_2 = additions; _b < additions_2.length; _b++) {
        var _c = additions_2[_b], id = _c[0], evidence = _c[1];
        __classPrivateFieldGet(this, _EvidenceLedger_records, "f").set(id, (0, evidence_js_1.immutableEvidence)(evidence));
    }
    if (unknown !== undefined && unknownKey !== undefined) {
        __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").set(unknownKey, unknown);
        __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").set(unknown.unknown_id, unknown);
    }
    return (0, result_js_1.ok)(undefined);
}, _EvidenceLedger_validateCandidate = function _EvidenceLedger_validateCandidate(records, unknowns) {
    try {
        (0, evidenceBundle_js_1.createImmutableEvidenceBundle)(__spreadArray([], records.values(), true), __spreadArray([], unknowns.values(), true));
    }
    catch (cause) {
        return (0, result_js_1.err)(new unknownRegistryError_js_1.UnknownRegistryError("integrity", { cause: cause }));
    }
    return (0, result_js_1.ok)(undefined);
}, _EvidenceLedger_commit = function _EvidenceLedger_commit(records, unknowns) {
    __classPrivateFieldGet(this, _EvidenceLedger_records, "f").clear();
    for (var _i = 0, records_2 = records; _i < records_2.length; _i++) {
        var _a = records_2[_i], id = _a[0], evidence = _a[1];
        __classPrivateFieldGet(this, _EvidenceLedger_records, "f").set(id, (0, evidence_js_1.immutableEvidence)(evidence));
    }
    __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").clear();
    __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").clear();
    for (var _b = 0, unknowns_1 = unknowns; _b < unknowns_1.length; _b++) {
        var _c = unknowns_1[_b], key = _c[0], unknown = _c[1];
        __classPrivateFieldGet(this, _EvidenceLedger_unknownRevisions, "f").set(key, unknown);
        var head = __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").get(unknown.unknown_id);
        if (head === undefined || head.revision < unknown.revision)
            __classPrivateFieldGet(this, _EvidenceLedger_unknownHeads, "f").set(unknown.unknown_id, unknown);
    }
};
var unknownRevisionKey = function (unknown) {
    return "".concat(unknown.unknown_id, ":").concat(String(unknown.revision));
};
var recordsAgree = function (left, right) {
    return (0, canonicalize_1.default)(withoutLocalPath(left)) ===
        (0, canonicalize_1.default)(withoutLocalPath(right));
};
var withoutLocalPath = function (evidence) { return (__assign(__assign({}, evidence), { subject: evidence.subject === null
        ? null
        : __assign(__assign({}, evidence.subject), { name: "<non-identity-name>", local_path: "<non-identity-local-path>" }) })); };
