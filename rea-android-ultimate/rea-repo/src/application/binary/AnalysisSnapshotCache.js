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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _AnalysisSnapshotCache_instances, _AnalysisSnapshotCache_entries, _AnalysisSnapshotCache_workflowEntries, _AnalysisSnapshotCache_target, _AnalysisSnapshotCache_binding, _AnalysisSnapshotCache_clearEntries, _AnalysisSnapshotCache_hasCapacity;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalysisSnapshotCache = exports.requiresNativeSourceAdmissionBeforeReplay = exports.isSnapshotCacheable = exports.SNAPSHOT_CACHE_ENTRY_CEILING = void 0;
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var configurationErrors_js_1 = require("../../domain/configurationErrors.js");
var evidence_js_1 = require("../../domain/evidence.js");
var result_js_1 = require("../../domain/result.js");
var analysisSnapshot_js_1 = require("../../domain/analysisSnapshot.js");
var officialToolContracts_js_1 = require("../../contracts/officialToolContracts.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var RELATIONSHIP_OPERATIONS = new Set([
    "procedure_callers",
    "procedure_callees",
]);
var STATEFUL_OPERATIONS = new Set([
    "health",
    "current_address",
    "current_procedure",
    "current_document",
    "goto_address",
    "list_documents",
]);
var CURSOR_DEFAULT_OPERATIONS = new Set([
    "address_name",
    "comment",
    "inline_comment",
    "next_address",
    "prev_address",
    "xrefs",
]);
var DOCUMENT_SCOPED_OPERATIONS = new Set(officialToolContracts_js_1.OFFICIAL_TOOL_CONTRACTS.map(function (_a) {
    var name = _a.name;
    return name;
}).filter(function (name) { return name !== "current_document" && name !== "list_documents"; }));
/** Maximum duplicated result bindings retained across direct and workflow queries. */
exports.SNAPSHOT_CACHE_ENTRY_CEILING = 10000;
/** Whether an operation is immutable and independent of provider UI state. */
var isSnapshotCacheable = function (operation, descriptor, parameters) {
    return !STATEFUL_OPERATIONS.has(operation) &&
        (!DOCUMENT_SCOPED_OPERATIONS.has(operation) ||
            typeof parameters.document === "string") &&
        (!CURSOR_DEFAULT_OPERATIONS.has(operation) ||
            typeof parameters.address === "string") &&
        (descriptor === null || descriptor === void 0 ? void 0 : descriptor.effects.mutatesArtifact) === false &&
        descriptor.cachePolicy !== "live" &&
        (descriptor.cachePolicy === "snapshot" ||
            descriptor.effects.mayWriteFilesystem === false) &&
        descriptor.effects.changesPermissions === false;
};
exports.isSnapshotCacheable = isSnapshotCacheable;
/** Windows Ghidra must admit the selected source through its native snapshot owner. */
var requiresNativeSourceAdmissionBeforeReplay = function (providerId) { return process.platform === "win32" && providerId === "ghidra"; };
exports.requiresNativeSourceAdmissionBeforeReplay = requiresNativeSourceAdmissionBeforeReplay;
/** Bounded in-memory cache for one immutable binary identity. */
var AnalysisSnapshotCache = /** @class */ (function () {
    function AnalysisSnapshotCache() {
        _AnalysisSnapshotCache_instances.add(this);
        _AnalysisSnapshotCache_entries.set(this, new Map());
        _AnalysisSnapshotCache_workflowEntries.set(this, new Map());
        _AnalysisSnapshotCache_target.set(this, void 0);
        _AnalysisSnapshotCache_binding.set(this, void 0);
    }
    /** Whether staged entries belong to the supplied target and profile. */
    AnalysisSnapshotCache.prototype.matches = function (target, profile) {
        return ((__classPrivateFieldGet(this, _AnalysisSnapshotCache_target, "f") === undefined && __classPrivateFieldGet(this, _AnalysisSnapshotCache_binding, "f") === undefined) ||
            (__classPrivateFieldGet(this, _AnalysisSnapshotCache_target, "f") !== undefined &&
                __classPrivateFieldGet(this, _AnalysisSnapshotCache_binding, "f") !== undefined &&
                profile !== undefined &&
                (0, analysisSnapshot_js_1.snapshotMatchesTarget)(__classPrivateFieldGet(this, _AnalysisSnapshotCache_target, "f"), target) &&
                (0, analysisSnapshot_js_1.snapshotMatchesProfile)(__classPrivateFieldGet(this, _AnalysisSnapshotCache_binding, "f"), profile)));
    };
    /** Replace cache state when the target or selected profile changes. */
    AnalysisSnapshotCache.prototype.select = function (target, profile) {
        if (!this.matches(target, profile))
            __classPrivateFieldGet(this, _AnalysisSnapshotCache_instances, "m", _AnalysisSnapshotCache_clearEntries).call(this);
        __classPrivateFieldSet(this, _AnalysisSnapshotCache_target, (0, analysisSnapshot_js_1.snapshotTarget)(target), "f");
        __classPrivateFieldSet(this, _AnalysisSnapshotCache_binding, (0, analysisSnapshot_js_1.snapshotBinding)(profile), "f");
    };
    /** Merge already-validated entries and return the new-entry count. */
    AnalysisSnapshotCache.prototype.stage = function (snapshot) {
        snapshot = (0, analysisSnapshot_js_1.immutableAnalysisSnapshot)(snapshot);
        if ((__classPrivateFieldGet(this, _AnalysisSnapshotCache_target, "f") !== undefined &&
            JSON.stringify(__classPrivateFieldGet(this, _AnalysisSnapshotCache_target, "f")) !== JSON.stringify(snapshot.target)) ||
            (__classPrivateFieldGet(this, _AnalysisSnapshotCache_binding, "f") !== undefined &&
                !(0, analysisSnapshot_js_1.snapshotMatchesProfile)(__classPrivateFieldGet(this, _AnalysisSnapshotCache_binding, "f"), snapshot.binding.analysis_profile)))
            __classPrivateFieldGet(this, _AnalysisSnapshotCache_instances, "m", _AnalysisSnapshotCache_clearEntries).call(this);
        __classPrivateFieldSet(this, _AnalysisSnapshotCache_target, structuredClone(snapshot.target), "f");
        __classPrivateFieldSet(this, _AnalysisSnapshotCache_binding, structuredClone(snapshot.binding), "f");
        var imported = 0;
        for (var _i = 0, _a = snapshot.entries; _i < _a.length; _i++) {
            var entry = _a[_i];
            if (!__classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").has(entry.query_id) && !__classPrivateFieldGet(this, _AnalysisSnapshotCache_instances, "m", _AnalysisSnapshotCache_hasCapacity).call(this))
                continue;
            if (!__classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").has(entry.query_id))
                imported += 1;
            __classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").set(entry.query_id, entry);
        }
        for (var _b = 0, _c = snapshot.workflow_entries; _b < _c.length; _b++) {
            var entry = _c[_b];
            if (!__classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").has(entry.query_id) && !__classPrivateFieldGet(this, _AnalysisSnapshotCache_instances, "m", _AnalysisSnapshotCache_hasCapacity).call(this))
                continue;
            __classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").set(entry.query_id, entry);
        }
        return imported;
    };
    /** Build a complete snapshot for an active target. */
    AnalysisSnapshotCache.prototype.export = function (target, profile, evidenceBundle) {
        if (target === undefined || profile === undefined)
            return (0, result_js_1.err)(new configurationErrors_js_1.NoBinaryOpenError());
        try {
            var snapshotTargetIdentity = (0, analysisSnapshot_js_1.snapshotTarget)(target);
            var binding = (0, analysisSnapshot_js_1.snapshotBinding)(profile);
            var entries = __spreadArray([], __classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").values(), true).sort(function (left, right) {
                return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.query_id, right.query_id);
            });
            var workflows = __spreadArray([], __classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").values(), true).sort(function (left, right) {
                return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.query_id, right.query_id);
            });
            // Parsing owns the returned JSON and metadata; pre-cloning the same
            // payloads here only adds another full materialization.
            return (0, result_js_1.ok)((0, analysisSnapshot_js_1.parseAnalysisSnapshot)({
                target: snapshotTargetIdentity,
                binding: binding,
                entries: entries,
                workflow_entries: workflows,
                evidence_bundle: evidenceBundle,
            }));
        }
        catch (cause) {
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Analysis snapshot validation failed", {
                cause: cause,
            }));
        }
    };
    /** Validate target identity, merge evidence atomically, then stage entries. */
    AnalysisSnapshotCache.prototype.import = function (snapshot, active, mergeEvidence) {
        var validated;
        try {
            validated = (0, analysisSnapshot_js_1.immutableAnalysisSnapshot)(snapshot);
        }
        catch (cause) {
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Analysis snapshot validation failed", {
                cause: cause,
            }));
        }
        if (active !== undefined &&
            (!(0, analysisSnapshot_js_1.snapshotMatchesTarget)(validated.target, active.target) ||
                !(0, analysisSnapshot_js_1.snapshotMatchesProfile)(validated.binding, active.profile)))
            return (0, result_js_1.err)(new evidenceErrors_js_1.AnalysisSnapshotMismatchError("Analysis snapshot profile_mismatch: target, provider, or analysis profile does not match the active binary"));
        var importedEvidence = mergeEvidence(validated.evidence_bundle);
        return importedEvidence.ok ? (0, result_js_1.ok)(this.stage(validated)) : importedEvidence;
    };
    /** Return canonical entries for persistence. */
    AnalysisSnapshotCache.prototype.entries = function () {
        return __spreadArray([], __classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").values(), true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.query_id, right.query_id);
        })
            .map(function (entry) { return structuredClone(entry); });
    };
    /** Return canonical composed-workflow entries for persistence. */
    AnalysisSnapshotCache.prototype.workflowEntries = function () {
        return __spreadArray([], __classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").values(), true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.query_id, right.query_id);
        })
            .map(function (entry) { return structuredClone(entry); });
    };
    /** Record one exact derived workflow result unless the shared cache is full. */
    AnalysisSnapshotCache.prototype.recordWorkflow = function (input) {
        this.select(input.target, input.profile);
        var queryId = (0, analysisSnapshot_js_1.analysisQueryId)((0, analysisSnapshot_js_1.snapshotTarget)(input.target), (0, analysisSnapshot_js_1.snapshotBinding)(input.profile), input.operation, input.parameters);
        if (!__classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").has(queryId) && !__classPrivateFieldGet(this, _AnalysisSnapshotCache_instances, "m", _AnalysisSnapshotCache_hasCapacity).call(this))
            return;
        var entry = (0, analysisSnapshot_js_1.createAnalysisSnapshotWorkflowEntry)({
            target: (0, analysisSnapshot_js_1.snapshotTarget)(input.target),
            binding: (0, analysisSnapshot_js_1.snapshotBinding)(input.profile),
            operation: input.operation,
            parameters: input.parameters,
            execution: input.execution,
        });
        __classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").set(entry.query_id, entry);
    };
    /** Replay an exact provider-specific query, marking its cached provenance. */
    AnalysisSnapshotCache.prototype.lookup = function (target, profile, operation, parameters) {
        var queryId = (0, analysisSnapshot_js_1.analysisQueryId)((0, analysisSnapshot_js_1.snapshotTarget)(target), (0, analysisSnapshot_js_1.snapshotBinding)(profile), operation, parameters);
        var cached = __classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").get(queryId);
        if (cached === undefined)
            return undefined;
        var cachedSubject = cached.execution.subject;
        var subject = cachedSubject === null
            ? null
            : (0, evidence_js_1.rebindEvidenceSubjectTargetPath)(__assign({ path: cachedSubject.path, sha256: cachedSubject.sha256, format: cachedSubject.format }, (cachedSubject.architecture === null
                ? {}
                : { architecture: cachedSubject.architecture })), target);
        return structuredClone(__assign(__assign({ result: cached.execution.result, rawResult: cached.execution.raw_result, provider: cached.execution.provider, analysisProfile: structuredClone(profile), limitations: __spreadArray(__spreadArray([], cached.execution.limitations, true), [
                "Loaded from a local REA analysis snapshot; this call did not re-run the provider.",
            ], false) }, (cached.execution.relationship_coverage === null &&
            RELATIONSHIP_OPERATIONS.has(operation)
            ? {
                relationshipCoverage: {
                    status: "unknown",
                    reason: "Snapshot entry does not report relationship coverage.",
                },
            }
            : cached.execution.relationship_coverage === null
                ? {}
                : {
                    relationshipCoverage: cached.execution.relationship_coverage,
                })), { locations: cached.execution.locations, subject: subject }));
    };
    /** Record one successful immutable call unless the cache is full. */
    AnalysisSnapshotCache.prototype.record = function (input) {
        var target = input.target, profile = input.profile, operation = input.operation, parameters = input.parameters, execution = input.execution;
        this.select(target, profile);
        // The snapshot format does not carry reference truncation; a replay would
        // present a capped read as complete, so it is not recorded.
        if (execution.referencesTruncated === true)
            return;
        var queryId = (0, analysisSnapshot_js_1.analysisQueryId)((0, analysisSnapshot_js_1.snapshotTarget)(target), (0, analysisSnapshot_js_1.snapshotBinding)(profile), operation, parameters);
        if (!__classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").has(queryId) && !__classPrivateFieldGet(this, _AnalysisSnapshotCache_instances, "m", _AnalysisSnapshotCache_hasCapacity).call(this))
            return;
        var entry = (0, analysisSnapshot_js_1.createAnalysisSnapshotEntry)({
            target: (0, analysisSnapshot_js_1.snapshotTarget)(target),
            binding: (0, analysisSnapshot_js_1.snapshotBinding)(profile),
            operation: operation,
            parameters: parameters,
            execution: execution,
        });
        __classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").set(entry.query_id, entry);
    };
    /** Forget all target-bound entries. */
    AnalysisSnapshotCache.prototype.clear = function () {
        __classPrivateFieldGet(this, _AnalysisSnapshotCache_instances, "m", _AnalysisSnapshotCache_clearEntries).call(this);
        __classPrivateFieldSet(this, _AnalysisSnapshotCache_target, undefined, "f");
        __classPrivateFieldSet(this, _AnalysisSnapshotCache_binding, undefined, "f");
    };
    return AnalysisSnapshotCache;
}());
exports.AnalysisSnapshotCache = AnalysisSnapshotCache;
_AnalysisSnapshotCache_entries = new WeakMap(), _AnalysisSnapshotCache_workflowEntries = new WeakMap(), _AnalysisSnapshotCache_target = new WeakMap(), _AnalysisSnapshotCache_binding = new WeakMap(), _AnalysisSnapshotCache_instances = new WeakSet(), _AnalysisSnapshotCache_clearEntries = function _AnalysisSnapshotCache_clearEntries() {
    __classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").clear();
    __classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").clear();
}, _AnalysisSnapshotCache_hasCapacity = function _AnalysisSnapshotCache_hasCapacity() {
    return (__classPrivateFieldGet(this, _AnalysisSnapshotCache_entries, "f").size + __classPrivateFieldGet(this, _AnalysisSnapshotCache_workflowEntries, "f").size <
        exports.SNAPSHOT_CACHE_ENTRY_CEILING);
};
