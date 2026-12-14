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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var _BinarySessionRecords_instances, _BinarySessionRecords_records, _BinarySessionRecords_writeResources, _BinarySessionRecords_snapshot, _BinarySessionRecords_snapshotInvalidated, _BinarySessionRecords_snapshotListeners, _BinarySessionRecords_emitSnapshotChanged;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BinarySessionRecords = void 0;
var evidenceBundle_js_1 = require("../../domain/evidenceBundle.js");
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var result_js_1 = require("../../domain/result.js");
var AnalysisSnapshotCache_js_1 = require("./AnalysisSnapshotCache.js");
var InvestigationRecords_js_1 = require("../investigation/InvestigationRecords.js");
var ArtifactResourceScope_js_1 = require("../../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var AnalysisSnapshotFiles_js_1 = require("./AnalysisSnapshotFiles.js");
var SNAPSHOT_MUTATION_RECOVERY = "Export session observations through export_evidence_bundle if needed. Close the active target without saving a snapshot, then reopen it before importing or saving a snapshot.";
/** Own binary snapshots and coordinate the composed investigation records. */
var BinarySessionRecords = /** @class */ (function () {
    function BinarySessionRecords(records) {
        if (records === void 0) { records = new InvestigationRecords_js_1.InvestigationRecords(); }
        _BinarySessionRecords_instances.add(this);
        _BinarySessionRecords_records.set(this, void 0);
        _BinarySessionRecords_writeResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _BinarySessionRecords_snapshot.set(this, new AnalysisSnapshotCache_js_1.AnalysisSnapshotCache());
        _BinarySessionRecords_snapshotInvalidated.set(this, false);
        _BinarySessionRecords_snapshotListeners.set(this, new Set());
        __classPrivateFieldSet(this, _BinarySessionRecords_records, records, "f");
    }
    Object.defineProperty(BinarySessionRecords.prototype, "hasPendingFileResources", {
        get: function () {
            return __classPrivateFieldGet(this, _BinarySessionRecords_writeResources, "f").hasPending;
        },
        enumerable: false,
        configurable: true
    });
    /** Observe changes to the mutable current analysis snapshot resource. */
    BinarySessionRecords.prototype.onAnalysisSnapshotChanged = function (listener) {
        var _this = this;
        __classPrivateFieldGet(this, _BinarySessionRecords_snapshotListeners, "f").add(listener);
        return function () { return __classPrivateFieldGet(_this, _BinarySessionRecords_snapshotListeners, "f").delete(listener); };
    };
    BinarySessionRecords.prototype.recordEvidence = function (evidence) {
        var recorded = __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").recordEvidence(evidence);
        if (recorded.ok && recorded.value === "added")
            __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
        return recorded;
    };
    BinarySessionRecords.prototype.hasEvidence = function (evidenceId) {
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").hasEvidence(evidenceId);
    };
    BinarySessionRecords.prototype.evidenceById = function (evidenceId) {
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").evidenceById(evidenceId);
    };
    /** Borrow immutable investigation Evidence without copying a complete graph. */
    BinarySessionRecords.prototype.evidenceForAnalysis = function (evidenceId) {
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").evidenceForAnalysis(evidenceId);
    };
    BinarySessionRecords.prototype.exportEvidenceBundle = function () {
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").exportEvidenceBundle();
    };
    /** Borrow a sealed bundle for complete serialization without cloning retained graphs. */
    BinarySessionRecords.prototype.evidenceBundleForSerialization = function () {
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").evidenceBundleForSerialization();
    };
    /** Persist one provider-neutral snapshot under this session's resource owner. */
    BinarySessionRecords.prototype.writeAnalysisSnapshot = function (snapshot, path, overwrite) {
        return (0, AnalysisSnapshotFiles_js_1.writeAnalysisSnapshot)(snapshot, path, overwrite, __classPrivateFieldGet(this, _BinarySessionRecords_writeResources, "f"));
    };
    /** Retry and release staged snapshot files at the owning session shutdown. */
    BinarySessionRecords.prototype.closeWriteResources = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1, observation;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySessionRecords_writeResources, "f").retryCleanup()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    case 2:
                        cause_1 = _a.sent();
                        observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "analysis snapshot staging");
                        return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", "io", {
                                cause: cause_1,
                                cleanup: {
                                    reason: observation.reason,
                                    resources: observation.resources,
                                },
                            }))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    BinarySessionRecords.prototype.importEvidenceBundle = function (bundle) {
        var imported = __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").mergeEvidenceBundle(bundle);
        if (!imported.ok)
            return imported;
        if (imported.value.metadataChanged)
            this.invalidateSnapshot();
        else if (imported.value.changed)
            __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
        return (0, result_js_1.ok)(imported.value.recordsAdded);
    };
    BinarySessionRecords.prototype.exportAnalysisSnapshot = function () {
        var _a;
        var active = this.activeAnalysisBinding();
        if (__classPrivateFieldGet(this, _BinarySessionRecords_snapshotInvalidated, "f"))
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Analysis snapshots are unavailable because analysis metadata may have changed", {
                userMessage: "Analysis snapshots are unavailable because analysis metadata may have changed. ".concat(SNAPSHOT_MUTATION_RECOVERY),
            }));
        var target = active === null || active === void 0 ? void 0 : active.target;
        var profile = (_a = active === null || active === void 0 ? void 0 : active.profile) !== null && _a !== void 0 ? _a : undefined;
        if (target !== undefined && profile === undefined)
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Analysis snapshots require a concrete provider analysis profile"));
        return __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").export(target, profile, target === undefined
            ? __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").exportEvidenceBundle()
            : (0, evidenceBundle_js_1.evidenceBundleForTarget)(__classPrivateFieldGet(this, _BinarySessionRecords_records, "f").exportEvidenceBundle(), target.sha256));
    };
    BinarySessionRecords.prototype.importAnalysisSnapshot = function (snapshot) {
        var _this = this;
        var active = this.activeAnalysisBinding();
        if (active !== undefined && __classPrivateFieldGet(this, _BinarySessionRecords_snapshotInvalidated, "f"))
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Analysis snapshots cannot be imported because analysis metadata may have changed", {
                userMessage: "Analysis snapshots cannot be imported because analysis metadata may have changed. ".concat(SNAPSHOT_MUTATION_RECOVERY),
            }));
        if ((active === null || active === void 0 ? void 0 : active.profile) === null)
            return (0, result_js_1.err)(new evidenceErrors_js_1.AnalysisSnapshotMismatchError("Analysis snapshot profile_mismatch: the active target has no concrete analysis profile"));
        var imported = __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").import(snapshot, active === undefined
            ? undefined
            : { target: active.target, profile: active.profile }, function (bundle) {
            var imported = __classPrivateFieldGet(_this, _BinarySessionRecords_records, "f").mergeEvidenceBundle(bundle);
            return imported.ok ? (0, result_js_1.ok)(imported.value.recordsAdded) : imported;
        });
        if (imported.ok)
            __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
        return imported;
    };
    BinarySessionRecords.prototype.matchesSnapshot = function (target, profile) {
        return __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").matches(target, profile !== null && profile !== void 0 ? profile : undefined);
    };
    BinarySessionRecords.prototype.selectSnapshot = function (target, profile) {
        __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").select(target, profile);
        __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
    };
    BinarySessionRecords.prototype.lookupSnapshot = function (target, profile, operation, parameters) {
        if (__classPrivateFieldGet(this, _BinarySessionRecords_snapshotInvalidated, "f"))
            return undefined;
        return __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").lookup(target, profile, operation, parameters);
    };
    BinarySessionRecords.prototype.recordSnapshot = function (input) {
        if (__classPrivateFieldGet(this, _BinarySessionRecords_snapshotInvalidated, "f"))
            return;
        __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").record(input);
        __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
    };
    /** Retain one derived workflow result alongside its provider cache entries. */
    BinarySessionRecords.prototype.recordWorkflowSnapshot = function (input) {
        var active = this.activeAnalysisBinding();
        if (active === undefined || active.profile === null)
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Workflow snapshot entries require an active concrete provider profile"));
        if (__classPrivateFieldGet(this, _BinarySessionRecords_snapshotInvalidated, "f"))
            return (0, result_js_1.ok)(null);
        try {
            __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").recordWorkflow(__assign({ target: active.target, profile: active.profile }, input));
            __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
            return (0, result_js_1.ok)(null);
        }
        catch (cause) {
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError(cause instanceof Error
                ? cause.message
                : "Workflow snapshot entry validation failed", { cause: cause }));
        }
    };
    BinarySessionRecords.prototype.invalidateSnapshot = function () {
        __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").clear();
        __classPrivateFieldSet(this, _BinarySessionRecords_snapshotInvalidated, true, "f");
        __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
    };
    BinarySessionRecords.prototype.resetSnapshotInvalidation = function () {
        if (!__classPrivateFieldGet(this, _BinarySessionRecords_snapshotInvalidated, "f"))
            return;
        __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").clear();
        __classPrivateFieldSet(this, _BinarySessionRecords_snapshotInvalidated, false, "f");
        __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
    };
    BinarySessionRecords.prototype.clearSnapshot = function () {
        __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").clear();
        __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
    };
    BinarySessionRecords.prototype.clearSessionRecords = function () {
        __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").clear();
        __classPrivateFieldGet(this, _BinarySessionRecords_snapshot, "f").clear();
        __classPrivateFieldSet(this, _BinarySessionRecords_snapshotInvalidated, false, "f");
        __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
    };
    BinarySessionRecords.prototype.recordUnknown = function (input) {
        var _a;
        var target = (_a = this.activeAnalysisBinding()) === null || _a === void 0 ? void 0 : _a.target;
        var recorded = __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").recordUnknown(input, target);
        if (recorded.ok)
            __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
        return recorded;
    };
    BinarySessionRecords.prototype.recordEvidenceWithUnknown = function (evidence, input) {
        var recorded = __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").recordEvidenceWithUnknown(evidence, input);
        if (recorded.ok)
            __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
        return recorded;
    };
    BinarySessionRecords.prototype.updateUnknown = function (input) {
        var _a;
        var target = (_a = this.activeAnalysisBinding()) === null || _a === void 0 ? void 0 : _a.target;
        var updated = __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").updateUnknown(input, target);
        if (updated.ok)
            __classPrivateFieldGet(this, _BinarySessionRecords_instances, "m", _BinarySessionRecords_emitSnapshotChanged).call(this);
        return updated;
    };
    BinarySessionRecords.prototype.listUnknowns = function (filters) {
        if (filters === void 0) { filters = {}; }
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").listUnknowns(filters);
    };
    BinarySessionRecords.prototype.listUnknownsPage = function (query) {
        if (query === void 0) { query = {}; }
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").listUnknownsPage(query);
    };
    BinarySessionRecords.prototype.verifyUnknownResolution = function (unknownId) {
        return __classPrivateFieldGet(this, _BinarySessionRecords_records, "f").verifyUnknownResolution(unknownId);
    };
    return BinarySessionRecords;
}());
exports.BinarySessionRecords = BinarySessionRecords;
_BinarySessionRecords_records = new WeakMap(), _BinarySessionRecords_writeResources = new WeakMap(), _BinarySessionRecords_snapshot = new WeakMap(), _BinarySessionRecords_snapshotInvalidated = new WeakMap(), _BinarySessionRecords_snapshotListeners = new WeakMap(), _BinarySessionRecords_instances = new WeakSet(), _BinarySessionRecords_emitSnapshotChanged = function _BinarySessionRecords_emitSnapshotChanged() {
    for (var _i = 0, _a = __classPrivateFieldGet(this, _BinarySessionRecords_snapshotListeners, "f"); _i < _a.length; _i++) {
        var listener = _a[_i];
        try {
            var notification = listener();
            if (notification !== undefined)
                void notification.catch(function (cause) {
                    // best-effort cleanup: async observer notifications must not reject unhandled.
                    void cause;
                });
        }
        catch (cause) {
            // External resource observers are best-effort; one callback must not
            // make a committed evidence mutation appear to fail.
            void cause;
        }
    }
};
