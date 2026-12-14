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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _KunaProjectCache_instances, _KunaProjectCache_root, _KunaProjectCache_maxBytes, _KunaProjectCache_launcher, _KunaProjectCache_inflight, _KunaProjectCache_unfinished, _KunaProjectCache_verified, _KunaProjectCache_pins, _KunaProjectCache_eviction, _KunaProjectCache_capacity, _KunaProjectCache_maintenance, _KunaProjectCache_maintenanceRequested, _KunaProjectCache_retainedProcesses, _KunaProjectCache_retainedFiles, _KunaProjectCache_retainedHashFiles, _KunaProjectCache_hashRecords, _KunaProjectCache_hashRetry, _KunaProjectCache_cleanupErrorReports, _KunaProjectCache_stagingCleanupOwners, _KunaProjectCache_retryProcesses, _KunaProjectCache_retryFiles, _KunaProjectCache_retryHashFiles, _KunaProjectCache_hashCleanupFailures, _KunaProjectCache_retainedCleanupFailures, _KunaProjectCache_cleanupResult, _KunaProjectCache_bindCleanupError, _KunaProjectCache_fileCleanupOwner, _KunaProjectCache_stagingCleanupOwner, _KunaProjectCache_resolveCleanupOwner, _KunaProjectCache_transferCleanupOwner, _KunaProjectCache_pruneCleanupErrorReports, _KunaProjectCache_retireStaging, _KunaProjectCache_await, _KunaProjectCache_produce, _KunaProjectCache_exportAndPublish, _KunaProjectCache_publish, _KunaProjectCache_sweep, _KunaProjectCache_evict, _KunaProjectCache_scheduleEviction, _KunaProjectCache_evictUnpinned, _KunaProjectCache_discard, _KunaProjectCache_removeRetired, _KunaProjectCache_touch, _KunaProjectCache_readBounded, _KunaProjectCache_retainFileCleanup, _KunaProjectCache_retainHashFile, _KunaProjectCache_replaceHashCloseError;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaProjectCache = exports.kunaProjectKey = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var canonicalize_1 = require("canonicalize");
var write_file_atomic_1 = require("write-file-atomic");
var zod_1 = require("zod");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var StableFileHash_js_1 = require("../filesystem/StableFileHash.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var KunaProjectExport_js_1 = require("./KunaProjectExport.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
/** Bumped whenever the entry layout or manifest meaning changes. */
var CACHE_LAYOUT = 1;
/** A manifest names five files and their digests; anything larger is not ours. */
var MANIFEST_MAX_BYTES = 64 * 1024;
var KEY_PATTERN = /^[0-9a-f]{64}$/u;
var SHA256_PATTERN = /^[0-9a-f]{64}$/u;
/** Content address of one export: every input that can change its bytes. */
var kunaProjectKey = function (inputs) {
    var _a;
    return (0, node_crypto_1.createHash)("sha256")
        .update((_a = (0, canonicalize_1.default)({
        layout: CACHE_LAYOUT,
        target_sha256: inputs.targetSha256,
        kuna_sha256: inputs.kunaSha256,
        kuna_version: inputs.kunaVersion,
        export: { command: "decompile-project", jobs: inputs.jobs },
    })) !== null && _a !== void 0 ? _a : "")
        .digest("hex");
};
exports.kunaProjectKey = kunaProjectKey;
var fileSchema = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    bytes: zod_1.z.number().int().nonnegative(),
    sha256: zod_1.z.string().regex(SHA256_PATTERN),
});
var manifestSchema = zod_1.z.strictObject({
    layout: zod_1.z.literal(CACHE_LAYOUT),
    key: zod_1.z.string().regex(KEY_PATTERN),
    inputs: zod_1.z.strictObject({
        target_sha256: zod_1.z.string().regex(SHA256_PATTERN),
        kuna_sha256: zod_1.z.string().regex(SHA256_PATTERN),
        kuna_version: zod_1.z.string().min(1),
        jobs: zod_1.z.number().int().positive(),
    }),
    files: zod_1.z.strictObject({
        c: fileSchema,
        h: fileSchema,
        asm: fileSchema,
        readme: fileSchema,
        inventory: fileSchema,
    }),
    summary: zod_1.z.strictObject({
        decompiled: zod_1.z.number().int().nonnegative(),
        failed: zod_1.z.number().int().nonnegative(),
    }),
    created_at: zod_1.z.string().datetime(),
});
var isMissing = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        (cause.code === "ENOENT" || cause.code === "ENOTDIR");
};
/** A file an entry's manifest names is gone, replaced or changed under it. */
var isDamaged = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        ["ENOENT", "ENOTDIR", "EISDIR", "ENOTFILE", "ESTALE"].includes(String(cause.code));
};
var isPublishedByAnother = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        (cause.code === "EEXIST" || cause.code === "ENOTEMPTY");
};
var parseManifest = function (text) {
    try {
        var parsed = manifestSchema.safeParse(JSON.parse(text));
        return parsed.success ? parsed.data : undefined;
    }
    catch (_a) {
        return undefined;
    }
};
var manifestBytes = function (manifest) {
    return Object.values(manifest.files).reduce(function (sum, file) { return sum + file.bytes; }, 0);
};
/**
 * REA-owned on-disk cache of `kuna decompile-project` exports.
 *
 * Layout under the root: `projects/<key>/` holds published entries
 * (`manifest.json` plus the export and inventory in `project/`), `staging/`
 * holds builds whose processes may still be live, `trash/` holds retired
 * workspaces and evicted entries awaiting removal,
 * and `home/` is Kuna's own HOME so its spec cache stays inside REA's
 * ownership.
 *
 * Entries are content-addressed and immutable. A build runs in private
 * staging and is published by one directory rename, so a reader sees a
 * complete entry or none, and concurrent publishers of one key keep the first.
 * File digests are recorded once at publish and checked on every first read.
 * Recency is the entry directory's mtime; publishing evicts the least recently
 * used entries above the size cap, never an entry pinned by this process.
 */
var KunaProjectCache = /** @class */ (function () {
    function KunaProjectCache(root, options) {
        _KunaProjectCache_instances.add(this);
        _KunaProjectCache_root.set(this, void 0);
        _KunaProjectCache_maxBytes.set(this, void 0);
        _KunaProjectCache_launcher.set(this, void 0);
        /** Builds new requests may join, at most one per key. */
        _KunaProjectCache_inflight.set(this, new Map());
        /** Every build not yet settled, including abandoned ones a retry replaced. */
        _KunaProjectCache_unfinished.set(this, new Set());
        _KunaProjectCache_verified.set(this, new Map());
        _KunaProjectCache_pins.set(this, new Map());
        /** One eviction decision at a time; exports themselves remain concurrent. */
        _KunaProjectCache_eviction.set(this, Promise.resolve());
        _KunaProjectCache_capacity.set(this, "within_limit");
        _KunaProjectCache_maintenance.set(this, void 0);
        _KunaProjectCache_maintenanceRequested.set(this, false);
        /** Builds whose process tree could not be proven stopped; their staging stays. */
        _KunaProjectCache_retainedProcesses.set(this, []);
        /** Only resources whose process cleanup is proven may be retried as files. */
        _KunaProjectCache_retainedFiles.set(this, new Map());
        /** Hash descriptors whose close was not confirmed; staging stays until retry. */
        _KunaProjectCache_retainedHashFiles.set(this, new Map());
        /** Keep the exact close lease available for errors bound after a retry ends. */
        _KunaProjectCache_hashRecords.set(this, new WeakMap());
        /** Serialize owner release and staging retirement across concurrent lookups. */
        _KunaProjectCache_hashRetry.set(this, Promise.resolve());
        /** Weakly track caller errors against every resource owner they report. */
        _KunaProjectCache_cleanupErrorReports.set(this, []);
        _KunaProjectCache_stagingCleanupOwners.set(this, new Map());
        __classPrivateFieldSet(this, _KunaProjectCache_root, root, "f");
        __classPrivateFieldSet(this, _KunaProjectCache_maxBytes, options.maxBytes, "f");
        __classPrivateFieldSet(this, _KunaProjectCache_launcher, options.launcher, "f");
    }
    Object.defineProperty(KunaProjectCache.prototype, "hasPendingCleanup", {
        /** Report cleanup owners retained after failed process or file cleanup. */
        get: function () {
            return (__classPrivateFieldGet(this, _KunaProjectCache_retainedProcesses, "f").length > 0 ||
                __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").size > 0 ||
                __classPrivateFieldGet(this, _KunaProjectCache_retainedHashFiles, "f").size > 0);
        },
        enumerable: false,
        configurable: true
    });
    /** Keep an entry from eviction while this process serves it. */
    KunaProjectCache.prototype.pin = function (key) {
        var _this = this;
        var _a;
        __classPrivateFieldGet(this, _KunaProjectCache_pins, "f").set(key, ((_a = __classPrivateFieldGet(this, _KunaProjectCache_pins, "f").get(key)) !== null && _a !== void 0 ? _a : 0) + 1);
        var released = false;
        return function () {
            var _a;
            if (released)
                return;
            released = true;
            var count = ((_a = __classPrivateFieldGet(_this, _KunaProjectCache_pins, "f").get(key)) !== null && _a !== void 0 ? _a : 1) - 1;
            if (count === 0) {
                __classPrivateFieldGet(_this, _KunaProjectCache_pins, "f").delete(key);
                if (__classPrivateFieldGet(_this, _KunaProjectCache_capacity, "f") !== "within_limit")
                    __classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_scheduleEviction).call(_this);
            }
            else
                __classPrivateFieldGet(_this, _KunaProjectCache_pins, "f").set(key, count);
        };
    };
    /**
     * Return the verified published entry for a key, or undefined when none is
     * usable. A corrupt or tampered entry is removed and reported as absent.
     */
    KunaProjectCache.prototype.lookup = function (key, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var cleanup, verified, entry, text, cause_1, manifest, directory, _loop_1, this_1, _i, _a, file, state_1, parsed, project;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retryHashFiles).call(this, key)];
                    case 1:
                        _b.sent();
                        cleanup = __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_cleanupResult).call(this, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_hashCleanupFailures).call(this, key));
                        if (!cleanup.ok)
                            throw cleanup.error;
                        verified = __classPrivateFieldGet(this, _KunaProjectCache_verified, "f").get(key);
                        if (!(verified !== undefined)) return [3 /*break*/, 3];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_touch).call(this, key)];
                    case 2:
                        // Another process may have evicted it since this one verified it.
                        if (_b.sent())
                            return [2 /*return*/, verified];
                        __classPrivateFieldGet(this, _KunaProjectCache_verified, "f").delete(key);
                        return [2 /*return*/, undefined];
                    case 3:
                        entry = (0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "projects", key);
                        _b.label = 4;
                    case 4:
                        _b.trys.push([4, 6, , 8]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_readBounded).call(this, (0, node_path_1.join)(entry, "manifest.json"))];
                    case 5:
                        text = _b.sent();
                        return [3 /*break*/, 8];
                    case 6:
                        cause_1 = _b.sent();
                        if (isMissing(cause_1))
                            return [2 /*return*/, undefined];
                        if (!(cause_1 instanceof RangeError))
                            throw cause_1;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_discard).call(this, key)];
                    case 7:
                        _b.sent();
                        return [2 /*return*/, undefined];
                    case 8:
                        manifest = parseManifest(text);
                        if (!((manifest === null || manifest === void 0 ? void 0 : manifest.key) !== key)) return [3 /*break*/, 10];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_discard).call(this, key)];
                    case 9:
                        _b.sent();
                        return [2 /*return*/, undefined];
                    case 10:
                        directory = (0, node_path_1.join)(entry, "project");
                        _loop_1 = function (file) {
                            var observed, path_1, cause_2;
                            return __generator(this, function (_c) {
                                switch (_c.label) {
                                    case 0:
                                        observed = void 0;
                                        _c.label = 1;
                                    case 1:
                                        _c.trys.push([1, 3, , 5]);
                                        path_1 = (0, node_path_1.join)(directory, file.path);
                                        return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(path_1, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), { retainFailedClose: function (owner) {
                                                    return __classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_retainHashFile).call(_this, owner, key, null, path_1);
                                                } }))];
                                    case 2:
                                        observed = _c.sent();
                                        return [3 /*break*/, 5];
                                    case 3:
                                        cause_2 = _c.sent();
                                        if (cause_2 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure)
                                            throw __classPrivateFieldGet(this_1, _KunaProjectCache_instances, "m", _KunaProjectCache_replaceHashCloseError).call(this_1, key, null, (0, KunaProjectExport_js_1.kunaExportFailure)(cause_2, signal), cause_2);
                                        if ((0, OwnedRegularFile_js_1.regularFileCancellation)(cause_2) !== undefined)
                                            throw cause_2;
                                        if (!isDamaged((0, StableFileHash_js_1.stableFileHashCause)(cause_2)))
                                            throw cause_2;
                                        return [4 /*yield*/, __classPrivateFieldGet(this_1, _KunaProjectCache_instances, "m", _KunaProjectCache_discard).call(this_1, key)];
                                    case 4:
                                        _c.sent();
                                        return [2 /*return*/, { value: undefined }];
                                    case 5:
                                        if (!(observed.sha256 !== file.sha256 || observed.bytes !== file.bytes)) return [3 /*break*/, 7];
                                        return [4 /*yield*/, __classPrivateFieldGet(this_1, _KunaProjectCache_instances, "m", _KunaProjectCache_discard).call(this_1, key)];
                                    case 6:
                                        _c.sent();
                                        return [2 /*return*/, { value: undefined }];
                                    case 7: return [2 /*return*/];
                                }
                            });
                        };
                        this_1 = this;
                        _i = 0, _a = Object.values(manifest.files);
                        _b.label = 11;
                    case 11:
                        if (!(_i < _a.length)) return [3 /*break*/, 14];
                        file = _a[_i];
                        return [5 /*yield**/, _loop_1(file)];
                    case 12:
                        state_1 = _b.sent();
                        if (typeof state_1 === "object")
                            return [2 /*return*/, state_1.value];
                        _b.label = 13;
                    case 13:
                        _i++;
                        return [3 /*break*/, 11];
                    case 14: return [4 /*yield*/, (0, KunaProjectExport_js_1.readKunaExport)(directory, manifest.files, manifest.summary, signal)];
                    case 15:
                        parsed = _b.sent();
                        if (!!parsed.ok) return [3 /*break*/, 17];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_discard).call(this, key)];
                    case 16:
                        _b.sent();
                        return [2 /*return*/, undefined];
                    case 17:
                        project = __assign({ key: key, directory: directory, manifest: manifest }, parsed.value);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_touch).call(this, key)];
                    case 18:
                        if (!(_b.sent()))
                            return [2 /*return*/, undefined];
                        __classPrivateFieldGet(this, _KunaProjectCache_verified, "f").set(key, project);
                        return [2 /*return*/, project];
                }
            });
        });
    };
    /**
     * Return the entry for a request, building and publishing it when absent.
     * Concurrent requests for one key share one Kuna run; the run is cancelled
     * only when every waiting request has been cancelled.
     */
    KunaProjectCache.prototype.build = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var key, running, controller, listeners, promise, created;
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                if (((_a = request.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(KunaProjectExport_js_1.KUNA_EXPORT_OPERATION))];
                key = (0, exports.kunaProjectKey)({
                    targetSha256: request.targetSha256,
                    kunaSha256: request.installation.sha256,
                    kunaVersion: request.installation.version,
                    jobs: request.installation.configuration.jobs,
                });
                running = __classPrivateFieldGet(this, _KunaProjectCache_inflight, "f").get(key);
                // A build whose waiters all left is winding down; a new request starts afresh.
                if (running !== undefined && !running.controller.signal.aborted)
                    return [2 /*return*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_await).call(this, running, request)];
                controller = new AbortController();
                listeners = new Set();
                promise = __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_produce).call(this, key, request, controller.signal, function (status) {
                    created.status = status;
                    for (var _i = 0, listeners_1 = listeners; _i < listeners_1.length; _i++) {
                        var listener = listeners_1[_i];
                        listener(status);
                    }
                });
                created = {
                    key: key,
                    promise: promise,
                    controller: controller,
                    listeners: listeners,
                    status: undefined,
                    waiters: 0,
                };
                __classPrivateFieldGet(this, _KunaProjectCache_inflight, "f").set(key, created);
                __classPrivateFieldGet(this, _KunaProjectCache_unfinished, "f").add(created);
                void promise.then(function () {
                    __classPrivateFieldGet(_this, _KunaProjectCache_unfinished, "f").delete(created);
                    if (__classPrivateFieldGet(_this, _KunaProjectCache_inflight, "f").get(key) === created)
                        __classPrivateFieldGet(_this, _KunaProjectCache_inflight, "f").delete(key);
                    if (__classPrivateFieldGet(_this, _KunaProjectCache_unfinished, "f").size === 0 && __classPrivateFieldGet(_this, _KunaProjectCache_capacity, "f") === "building")
                        __classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_scheduleEviction).call(_this);
                });
                return [2 /*return*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_await).call(this, created, request)];
            });
        });
    };
    /**
     * Wait until a build that every waiter abandoned has stopped its Kuna
     * process and removed its staging. A build another request still waits for
     * keeps running and is not awaited.
     */
    KunaProjectCache.prototype.settled = function (key) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.allSettled(__spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_unfinished, "f"), true).filter(function (entry) { return entry.key === key && entry.controller.signal.aborted; })
                            .map(function (entry) { return entry.promise; }))];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retryProcesses).call(this, function (retained) { return retained.key === key; })];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retryFiles).call(this, key)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_cleanupResult).call(this, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retainedCleanupFailures).call(this, key))];
                }
            });
        });
    };
    /** Wait for builds, retry safe file removal, and report unresolved cleanup. */
    KunaProjectCache.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.allSettled(__spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_unfinished, "f"), true).map(function (entry) { return entry.promise; }))];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        if (!(__classPrivateFieldGet(this, _KunaProjectCache_maintenance, "f") !== undefined)) return [3 /*break*/, 4];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_maintenance, "f")];
                    case 3:
                        _a.sent();
                        return [3 /*break*/, 2];
                    case 4: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retryProcesses).call(this, function () { return true; })];
                    case 5:
                        _a.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retryFiles).call(this)];
                    case 6:
                        _a.sent();
                        return [2 /*return*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_cleanupResult).call(this, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retainedCleanupFailures).call(this))];
                }
            });
        });
    };
    return KunaProjectCache;
}());
exports.KunaProjectCache = KunaProjectCache;
_KunaProjectCache_root = new WeakMap(), _KunaProjectCache_maxBytes = new WeakMap(), _KunaProjectCache_launcher = new WeakMap(), _KunaProjectCache_inflight = new WeakMap(), _KunaProjectCache_unfinished = new WeakMap(), _KunaProjectCache_verified = new WeakMap(), _KunaProjectCache_pins = new WeakMap(), _KunaProjectCache_eviction = new WeakMap(), _KunaProjectCache_capacity = new WeakMap(), _KunaProjectCache_maintenance = new WeakMap(), _KunaProjectCache_maintenanceRequested = new WeakMap(), _KunaProjectCache_retainedProcesses = new WeakMap(), _KunaProjectCache_retainedFiles = new WeakMap(), _KunaProjectCache_retainedHashFiles = new WeakMap(), _KunaProjectCache_hashRecords = new WeakMap(), _KunaProjectCache_hashRetry = new WeakMap(), _KunaProjectCache_cleanupErrorReports = new WeakMap(), _KunaProjectCache_stagingCleanupOwners = new WeakMap(), _KunaProjectCache_instances = new WeakSet(), _KunaProjectCache_retryProcesses = function _KunaProjectCache_retryProcesses(selected) {
    return __awaiter(this, void 0, void 0, function () {
        var _i, _a, retained, stopped;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _i = 0, _a = __classPrivateFieldGet(this, _KunaProjectCache_retainedProcesses, "f").filter(selected);
                    _c.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 5];
                    retained = _a[_i];
                    return [4 /*yield*/, ((_b = retained.owner) === null || _b === void 0 ? void 0 : _b.stop())];
                case 2:
                    stopped = _c.sent();
                    if (stopped === undefined || stopped.status === "incomplete")
                        return [3 /*break*/, 4];
                    __classPrivateFieldGet(this, _KunaProjectCache_retainedProcesses, "f").splice(__classPrivateFieldGet(this, _KunaProjectCache_retainedProcesses, "f").indexOf(retained), 1);
                    __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_resolveCleanupOwner).call(this, retained);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retireStaging).call(this, retained.staging, retained.key)];
                case 3:
                    _c.sent();
                    _c.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 1];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_retryFiles = function _KunaProjectCache_retryFiles(key) {
    return __awaiter(this, void 0, void 0, function () {
        var _i, _a, _b, path, retained;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retryHashFiles).call(this, key)];
                case 1:
                    _c.sent();
                    _i = 0, _a = __spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f"), true);
                    _c.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 5];
                    _b = _a[_i], path = _b[0], retained = _b[1];
                    if (!(key === undefined || retained.key === key)) return [3 /*break*/, 4];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_removeRetired).call(this, path).catch(function () { return undefined; })];
                case 3:
                    _c.sent();
                    _c.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_retryHashFiles = function _KunaProjectCache_retryHashFiles(key) {
    return __awaiter(this, void 0, void 0, function () {
        var previous, release, current, staging, _i, _a, _b, owner, retained, cause_3, original, closeFailure, _loop_2, this_2, _c, staging_1, _d, path, retainedKey;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    previous = __classPrivateFieldGet(this, _KunaProjectCache_hashRetry, "f");
                    current = new Promise(function (resolve) {
                        release = resolve;
                    });
                    __classPrivateFieldSet(this, _KunaProjectCache_hashRetry, previous.then(function () { return current; }), "f");
                    return [4 /*yield*/, previous];
                case 1:
                    _e.sent();
                    _e.label = 2;
                case 2:
                    _e.trys.push([2, , 13, 14]);
                    staging = new Map();
                    _i = 0, _a = __spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_retainedHashFiles, "f"), true);
                    _e.label = 3;
                case 3:
                    if (!(_i < _a.length)) return [3 /*break*/, 8];
                    _b = _a[_i], owner = _b[0], retained = _b[1];
                    if (key !== undefined && retained.key !== key)
                        return [3 /*break*/, 7];
                    _e.label = 4;
                case 4:
                    _e.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, retained.lease.release()];
                case 5:
                    _e.sent();
                    __classPrivateFieldGet(this, _KunaProjectCache_retainedHashFiles, "f").delete(owner);
                    __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_resolveCleanupOwner).call(this, owner);
                    if (retained.staging !== null)
                        staging.set(retained.staging, retained.key);
                    return [3 /*break*/, 7];
                case 6:
                    cause_3 = _e.sent();
                    original = retained.originatingFailure;
                    closeFailure = new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, [retained.resource], { reason: cause_3 instanceof Error ? cause_3.message : String(cause_3) }, {
                        operation: KunaProjectExport_js_1.KUNA_EXPORT_OPERATION,
                        cause: original === undefined
                            ? cause_3
                            : new AggregateError([original, cause_3], "Hash operation and descriptor cleanup both failed"),
                    });
                    retained.lastCloseFailure = closeFailure;
                    __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_bindCleanupError).call(this, closeFailure, __spreadArray([
                        owner
                    ], (retained.staging === null
                        ? []
                        : [__classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_stagingCleanupOwner).call(this, retained.staging)]), true));
                    return [3 /*break*/, 7];
                case 7:
                    _i++;
                    return [3 /*break*/, 3];
                case 8:
                    _loop_2 = function (path, retainedKey) {
                        return __generator(this, function (_f) {
                            switch (_f.label) {
                                case 0:
                                    if (!!__spreadArray([], __classPrivateFieldGet(this_2, _KunaProjectCache_retainedHashFiles, "f").values(), true).some(function (_a) {
                                        var ownerStaging = _a.staging;
                                        return ownerStaging === path;
                                    })) return [3 /*break*/, 2];
                                    return [4 /*yield*/, __classPrivateFieldGet(this_2, _KunaProjectCache_instances, "m", _KunaProjectCache_retireStaging).call(this_2, path, retainedKey)];
                                case 1:
                                    _f.sent();
                                    _f.label = 2;
                                case 2: return [2 /*return*/];
                            }
                        });
                    };
                    this_2 = this;
                    _c = 0, staging_1 = staging;
                    _e.label = 9;
                case 9:
                    if (!(_c < staging_1.length)) return [3 /*break*/, 12];
                    _d = staging_1[_c], path = _d[0], retainedKey = _d[1];
                    return [5 /*yield**/, _loop_2(path, retainedKey)];
                case 10:
                    _e.sent();
                    _e.label = 11;
                case 11:
                    _c++;
                    return [3 /*break*/, 9];
                case 12: return [3 /*break*/, 14];
                case 13:
                    release();
                    return [7 /*endfinally*/];
                case 14: return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_hashCleanupFailures = function _KunaProjectCache_hashCleanupFailures(key) {
    var _this = this;
    return __spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_retainedHashFiles, "f").entries(), true).filter(function (_a) {
        var retained = _a[1];
        return key === undefined || retained.key === key;
    })
        .flatMap(function (_a) {
        var _b;
        var owner = _a[0], retained = _a[1];
        var failure = (_b = retained.lastCloseFailure) !== null && _b !== void 0 ? _b : retained.originatingFailure;
        return failure === undefined
            ? []
            : [
                {
                    error: failure,
                    owners: __spreadArray([
                        owner
                    ], (retained.staging === null
                        ? []
                        : [__classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_stagingCleanupOwner).call(_this, retained.staging)]), true),
                },
            ];
    });
}, _KunaProjectCache_retainedCleanupFailures = function _KunaProjectCache_retainedCleanupFailures(key) {
    var _this = this;
    return __spreadArray(__spreadArray(__spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_retainedProcesses, "f")
        .filter(function (retained) { return key === undefined || retained.key === key; })
        .map(function (retained) { return ({
        error: retained.error,
        owners: [retained, __classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_stagingCleanupOwner).call(_this, retained.staging)],
    }); }), true), __spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").values(), true).filter(function (retained) { return key === undefined || retained.key === key; })
        .map(function (retained) { return ({
        error: retained.error,
        owners: [retained.cleanupOwner],
    }); }), true), __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_hashCleanupFailures).call(this, key), true);
}, _KunaProjectCache_cleanupResult = function _KunaProjectCache_cleanupResult(failures) {
    var result = cleanupResult(failures.map(function (_a) {
        var error = _a.error;
        return error;
    }));
    if (result.ok)
        return result;
    var owners = new Set(failures.flatMap(function (_a) {
        var owners = _a.owners;
        return owners;
    }));
    __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_bindCleanupError).call(this, result.error, __spreadArray([], owners, true));
    return result;
}, _KunaProjectCache_bindCleanupError = function _KunaProjectCache_bindCleanupError(error, owners) {
    var _a;
    __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_pruneCleanupErrorReports).call(this);
    var report = __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").find(function (candidate) { return candidate.error.deref() === error; });
    var pending = (_a = report === null || report === void 0 ? void 0 : report.pendingOwners) !== null && _a !== void 0 ? _a : new Set();
    for (var _i = 0, owners_1 = owners; _i < owners_1.length; _i++) {
        var owner = owners_1[_i];
        pending.add(owner);
    }
    if (report === undefined && pending.size > 0)
        __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").push({
            error: new WeakRef(error),
            pendingOwners: pending,
        });
}, _KunaProjectCache_fileCleanupOwner = function _KunaProjectCache_fileCleanupOwner(path) {
    var _a, _b;
    return (_b = (_a = __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").get(path)) === null || _a === void 0 ? void 0 : _a.cleanupOwner) !== null && _b !== void 0 ? _b : {};
}, _KunaProjectCache_stagingCleanupOwner = function _KunaProjectCache_stagingCleanupOwner(path) {
    var owner = __classPrivateFieldGet(this, _KunaProjectCache_stagingCleanupOwners, "f").get(path);
    if (owner === undefined) {
        owner = {};
        __classPrivateFieldGet(this, _KunaProjectCache_stagingCleanupOwners, "f").set(path, owner);
    }
    return owner;
}, _KunaProjectCache_resolveCleanupOwner = function _KunaProjectCache_resolveCleanupOwner(owner) {
    for (var _i = 0, _a = __spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f"), true); _i < _a.length; _i++) {
        var report = _a[_i];
        var error = report.error.deref();
        if (error === undefined) {
            __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").splice(__classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").indexOf(report), 1);
            continue;
        }
        report.pendingOwners.delete(owner);
        if (report.pendingOwners.size === 0) {
            error.resolveCleanup();
            __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").splice(__classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").indexOf(report), 1);
        }
    }
}, _KunaProjectCache_transferCleanupOwner = function _KunaProjectCache_transferCleanupOwner(from, to) {
    __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_pruneCleanupErrorReports).call(this);
    for (var _i = 0, _a = __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f"); _i < _a.length; _i++) {
        var report = _a[_i];
        if (report.pendingOwners.delete(from))
            report.pendingOwners.add(to);
    }
}, _KunaProjectCache_pruneCleanupErrorReports = function _KunaProjectCache_pruneCleanupErrorReports() {
    var _a;
    for (var index = __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").length - 1; index >= 0; index -= 1)
        if (((_a = __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f")[index]) === null || _a === void 0 ? void 0 : _a.error.deref()) === undefined)
            __classPrivateFieldGet(this, _KunaProjectCache_cleanupErrorReports, "f").splice(index, 1);
}, _KunaProjectCache_retireStaging = function _KunaProjectCache_retireStaging(staging, key) {
    return __awaiter(this, void 0, void 0, function () {
        var cleanupPath, stagingOwner, retired, cause_4, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    cleanupPath = staging;
                    stagingOwner = __classPrivateFieldGet(this, _KunaProjectCache_stagingCleanupOwners, "f").get(staging);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, 5, 6]);
                    retired = (0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "trash", "build-".concat((0, node_crypto_1.randomUUID)()));
                    return [4 /*yield*/, (0, promises_1.rename)(staging, retired)];
                case 2:
                    _a.sent();
                    cleanupPath = retired;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_removeRetired).call(this, retired, key)];
                case 3:
                    _a.sent();
                    if (stagingOwner !== undefined)
                        __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_resolveCleanupOwner).call(this, stagingOwner);
                    return [2 /*return*/, undefined];
                case 4:
                    cause_4 = _a.sent();
                    failure = cause_4 instanceof providerCleanupError_js_1.ProviderCleanupError
                        ? cause_4
                        : __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retainFileCleanup).call(this, cleanupPath, cause_4, key);
                    if (stagingOwner !== undefined)
                        __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_transferCleanupOwner).call(this, stagingOwner, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_fileCleanupOwner).call(this, cleanupPath));
                    return [2 /*return*/, failure];
                case 5:
                    __classPrivateFieldGet(this, _KunaProjectCache_stagingCleanupOwners, "f").delete(staging);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_await = function _KunaProjectCache_await(entry, request) {
    entry.waiters += 1;
    var onStatus = request.onStatus;
    // Each waiter owns its registration, even when callers reuse a callback.
    var listener = onStatus === undefined
        ? undefined
        : function (status) { return onStatus(status); };
    if (listener !== undefined)
        entry.listeners.add(listener);
    return new Promise(function (resolve) {
        var _a;
        var settled = false;
        var leave = function () {
            if (listener !== undefined)
                entry.listeners.delete(listener);
            entry.waiters -= 1;
        };
        var onAbort = function () {
            if (settled)
                return;
            settled = true;
            leave();
            if (entry.waiters === 0)
                entry.controller.abort();
            resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(KunaProjectExport_js_1.KUNA_EXPORT_OPERATION)));
        };
        (_a = request.signal) === null || _a === void 0 ? void 0 : _a.addEventListener("abort", onAbort, { once: true });
        void entry.promise.then(function (result) {
            var _a;
            (_a = request.signal) === null || _a === void 0 ? void 0 : _a.removeEventListener("abort", onAbort);
            if (settled)
                return;
            settled = true;
            leave();
            resolve(result);
        });
        // Replay only once cancellation is registered, so a listener may abort.
        if (listener !== undefined && entry.status !== undefined)
            listener(entry.status);
    });
}, _KunaProjectCache_produce = function _KunaProjectCache_produce(key, request, signal, onStatus) {
    return __awaiter(this, void 0, void 0, function () {
        var staging, existing, cause_5, built, retainedStaging, retired;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 5, , 6]);
                    return [4 /*yield*/, this.lookup(key, signal)];
                case 1:
                    existing = _a.sent();
                    if (existing !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(existing)];
                    return [4 /*yield*/, Promise.all(["projects", "staging", "trash", "home"].map(function (name) {
                            return (0, promises_1.mkdir)((0, node_path_1.join)(__classPrivateFieldGet(_this, _KunaProjectCache_root, "f"), name), { recursive: true, mode: 448 });
                        }))];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_sweep).call(this, signal)];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "staging", "build-"))];
                case 4:
                    staging = _a.sent();
                    return [3 /*break*/, 6];
                case 5:
                    cause_5 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)((0, KunaProjectExport_js_1.kunaExportFailure)(cause_5, signal))];
                case 6: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_exportAndPublish).call(this, key, staging, request, signal, onStatus).catch(function (cause) { return (__assign({ result: (0, result_js_1.err)((0, KunaProjectExport_js_1.kunaExportFailure)(cause, signal)), retainStaging: false }, (cause instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure
                        ? { fileCleanupFailure: cause }
                        : {}))); })];
                case 7:
                    built = _a.sent();
                    if (built.retainStaging)
                        return [2 /*return*/, built.result];
                    retainedStaging = __spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_retainedHashFiles, "f").values(), true).some(function (retained) { return retained.staging === staging; });
                    if (retainedStaging) {
                        if (!built.result.ok &&
                            built.result.error.cleanupIncomplete &&
                            built.fileCleanupFailure !== undefined)
                            __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_replaceHashCloseError).call(this, key, staging, built.result.error, built.fileCleanupFailure);
                        return [2 /*return*/, built.result];
                    }
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retireStaging).call(this, staging, key)];
                case 8:
                    retired = _a.sent();
                    if (retired !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(retired)];
                    if (!built.result.ok) return [3 /*break*/, 10];
                    // The entry is published either way; a failed eviction retries on the next publish.
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_evict).call(this, key).catch(function () { return undefined; })];
                case 9:
                    // The entry is published either way; a failed eviction retries on the next publish.
                    _a.sent();
                    _a.label = 10;
                case 10: return [2 /*return*/, built.result];
            }
        });
    });
}, _KunaProjectCache_exportAndPublish = function _KunaProjectCache_exportAndPublish(key, staging, request, signal, onStatus) {
    return __awaiter(this, void 0, void 0, function () {
        var outcome, retained, _a;
        var _b;
        var _this = this;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, (0, KunaProjectExport_js_1.exportKunaProject)({
                        installation: request.installation,
                        targetPath: request.targetPath,
                        targetSha256: request.targetSha256,
                        workspace: staging,
                        output: (0, node_path_1.join)(staging, "entry", "project"),
                        signal: signal,
                        onStatus: onStatus,
                        launcher: __classPrivateFieldGet(this, _KunaProjectCache_launcher, "f"),
                        retainFailedFileClose: function (owner, resource) {
                            return __classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_retainHashFile).call(_this, owner, key, staging, resource);
                        },
                    })];
                case 1:
                    outcome = _c.sent();
                    if (outcome.kind === "retained") {
                        retained = {
                            key: key,
                            error: outcome.error,
                            owner: outcome.owner,
                            staging: staging,
                        };
                        __classPrivateFieldGet(this, _KunaProjectCache_retainedProcesses, "f").push(retained);
                        __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_bindCleanupError).call(this, outcome.error, [
                            retained,
                            __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_stagingCleanupOwner).call(this, staging),
                        ]);
                        return [2 /*return*/, { result: (0, result_js_1.err)(outcome.error), retainStaging: true }];
                    }
                    _b = {};
                    if (!outcome.result.ok) return [3 /*break*/, 3];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_publish).call(this, key, staging, request, outcome.result.value, signal)];
                case 2:
                    _a = _c.sent();
                    return [3 /*break*/, 4];
                case 3:
                    _a = outcome.result;
                    _c.label = 4;
                case 4: return [2 /*return*/, __assign.apply(void 0, [(_b.result = _a, _b.retainStaging = false, _b), (outcome.fileCleanupFailure === undefined
                            ? {}
                            : { fileCleanupFailure: outcome.fileCleanupFailure })])];
            }
        });
    });
}, _KunaProjectCache_publish = function _KunaProjectCache_publish(key, staging, request, exported, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var manifest, total, destination, cause_6, winner, project;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    manifest = {
                        layout: CACHE_LAYOUT,
                        key: key,
                        inputs: {
                            target_sha256: request.targetSha256,
                            kuna_sha256: request.installation.sha256,
                            kuna_version: request.installation.version,
                            jobs: request.installation.configuration.jobs,
                        },
                        files: exported.files,
                        summary: exported.summary,
                        created_at: new Date().toISOString(),
                    };
                    total = manifestBytes(manifest);
                    if (total > __classPrivateFieldGet(this, _KunaProjectCache_maxBytes, "f"))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(KunaProjectExport_js_1.KUNA_EXPORT_OPERATION, "capacity", "This export occupies ".concat(String(total), " bytes, more than the whole Kuna cache may hold."), { cache_max_bytes: __classPrivateFieldGet(this, _KunaProjectCache_maxBytes, "f"), export_bytes: total }, {
                                remediationAction: "Raise REA_KUNA_CACHE_MAX_BYTES above the export size, or analyze this target with another provider.",
                            }))];
                    return [4 /*yield*/, (0, write_file_atomic_1.default)((0, node_path_1.join)(staging, "entry", "manifest.json"), "".concat(JSON.stringify(manifest, null, 2), "\n"), { mode: 384 })];
                case 1:
                    _a.sent();
                    destination = (0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "projects", key);
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 6]);
                    return [4 /*yield*/, (0, promises_1.rename)((0, node_path_1.join)(staging, "entry"), destination)];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 6];
                case 4:
                    cause_6 = _a.sent();
                    if (!isPublishedByAnother(cause_6))
                        throw cause_6;
                    return [4 /*yield*/, this.lookup(key, signal)];
                case 5:
                    winner = _a.sent();
                    if (winner !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(winner)];
                    throw cause_6;
                case 6:
                    project = {
                        key: key,
                        directory: (0, node_path_1.join)(destination, "project"),
                        manifest: manifest,
                        functions: exported.functions,
                        inventory: exported.inventory,
                    };
                    __classPrivateFieldGet(this, _KunaProjectCache_verified, "f").set(key, project);
                    return [2 /*return*/, (0, result_js_1.ok)(project)];
            }
        });
    });
}, _KunaProjectCache_sweep = function _KunaProjectCache_sweep(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _i, _a, name_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _i = 0;
                    return [4 /*yield*/, (0, promises_1.readdir)((0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "trash"))];
                case 1:
                    _a = _b.sent();
                    _b.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 5];
                    name_1 = _a[_i];
                    signal.throwIfAborted();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_removeRetired).call(this, (0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "trash", name_1)).catch(function () { return undefined; })];
                case 3:
                    _b.sent();
                    _b.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_evict = function _KunaProjectCache_evict(keep) {
    var _this = this;
    var eviction = __classPrivateFieldGet(this, _KunaProjectCache_eviction, "f").then(function () { return __classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_evictUnpinned).call(_this, keep); });
    __classPrivateFieldSet(this, _KunaProjectCache_eviction, eviction.catch(function () { return undefined; }), "f");
    return eviction;
}, _KunaProjectCache_scheduleEviction = function _KunaProjectCache_scheduleEviction() {
    var _this = this;
    __classPrivateFieldSet(this, _KunaProjectCache_maintenanceRequested, true, "f");
    if (__classPrivateFieldGet(this, _KunaProjectCache_maintenance, "f") !== undefined)
        return;
    var maintenance = (function () { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!__classPrivateFieldGet(this, _KunaProjectCache_maintenanceRequested, "f")) return [3 /*break*/, 3];
                    return [4 /*yield*/, new Promise(function (resolve) { return setImmediate(resolve); })];
                case 1:
                    _a.sent();
                    __classPrivateFieldSet(this, _KunaProjectCache_maintenanceRequested, false, "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_evict).call(this, null).catch(function () { return undefined; })];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 0];
                case 3: return [2 /*return*/];
            }
        });
    }); })();
    __classPrivateFieldSet(this, _KunaProjectCache_maintenance, maintenance, "f");
    void maintenance.then(function () {
        if (__classPrivateFieldGet(_this, _KunaProjectCache_maintenance, "f") === maintenance)
            __classPrivateFieldSet(_this, _KunaProjectCache_maintenance, undefined, "f");
        if (__classPrivateFieldGet(_this, _KunaProjectCache_maintenanceRequested, "f"))
            __classPrivateFieldGet(_this, _KunaProjectCache_instances, "m", _KunaProjectCache_scheduleEviction).call(_this);
    });
}, _KunaProjectCache_evictUnpinned = function _KunaProjectCache_evictUnpinned(keep) {
    return __awaiter(this, void 0, void 0, function () {
        var building, entries, _i, _a, name_2, path, status_1, manifest, total, deferredByBuild, _b, _c, entry;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    building = new Set(__spreadArray([], __classPrivateFieldGet(this, _KunaProjectCache_unfinished, "f"), true).map(function (_a) {
                        var key = _a.key;
                        return key;
                    }));
                    entries = [];
                    _i = 0;
                    return [4 /*yield*/, (0, promises_1.readdir)((0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "projects"))];
                case 1:
                    _a = _d.sent();
                    _d.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    name_2 = _a[_i];
                    if (!KEY_PATTERN.test(name_2))
                        return [3 /*break*/, 5];
                    path = (0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "projects", name_2);
                    return [4 /*yield*/, (0, promises_1.stat)(path).catch(function () { return undefined; })];
                case 3:
                    status_1 = _d.sent();
                    if (status_1 === undefined)
                        return [3 /*break*/, 5];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_readBounded).call(this, (0, node_path_1.join)(path, "manifest.json"))
                            .then(parseManifest)
                            .catch(function () { return undefined; })];
                case 4:
                    manifest = _d.sent();
                    // An owned entry without a valid manifest is unusable; evict it first.
                    entries.push(manifest === undefined
                        ? { key: name_2, bytes: 0, mtimeMs: -1 }
                        : {
                            key: name_2,
                            bytes: manifestBytes(manifest),
                            mtimeMs: status_1.mtimeMs,
                        });
                    _d.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 2];
                case 6:
                    total = entries.reduce(function (sum, entry) { return sum + entry.bytes; }, 0);
                    deferredByBuild = false;
                    _b = 0, _c = entries.sort(function (a, b) { return a.mtimeMs - b.mtimeMs; });
                    _d.label = 7;
                case 7:
                    if (!(_b < _c.length)) return [3 /*break*/, 10];
                    entry = _c[_b];
                    if (total <= __classPrivateFieldGet(this, _KunaProjectCache_maxBytes, "f") && entry.mtimeMs >= 0)
                        return [3 /*break*/, 10];
                    if (building.has(entry.key) || __classPrivateFieldGet(this, _KunaProjectCache_inflight, "f").has(entry.key)) {
                        deferredByBuild = true;
                        return [3 /*break*/, 9];
                    }
                    if (entry.key === keep || __classPrivateFieldGet(this, _KunaProjectCache_pins, "f").has(entry.key))
                        return [3 /*break*/, 9];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_discard).call(this, entry.key)];
                case 8:
                    _d.sent();
                    total -= entry.bytes;
                    _d.label = 9;
                case 9:
                    _b++;
                    return [3 /*break*/, 7];
                case 10:
                    __classPrivateFieldSet(this, _KunaProjectCache_capacity, total <= __classPrivateFieldGet(this, _KunaProjectCache_maxBytes, "f")
                        ? "within_limit"
                        : deferredByBuild
                            ? "building"
                            : "pinned", "f");
                    return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_discard = function _KunaProjectCache_discard(key) {
    return __awaiter(this, void 0, void 0, function () {
        var trash, cause_7;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    __classPrivateFieldGet(this, _KunaProjectCache_verified, "f").delete(key);
                    trash = (0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "trash", "".concat(key, "-").concat((0, node_crypto_1.randomUUID)()));
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, (0, promises_1.mkdir)((0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "trash"), { recursive: true, mode: 448 })];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, (0, promises_1.rename)((0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "projects", key), trash)];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_7 = _a.sent();
                    if (isMissing(cause_7))
                        return [2 /*return*/];
                    throw cause_7;
                case 5: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_removeRetired).call(this, trash, key)];
                case 6:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_removeRetired = function _KunaProjectCache_removeRetired(path, key) {
    return __awaiter(this, void 0, void 0, function () {
        var retained, cause_8;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, promises_1.rm)(path, { recursive: true, force: true })];
                case 1:
                    _a.sent();
                    retained = __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").get(path);
                    __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").delete(path);
                    if (retained !== undefined)
                        __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_resolveCleanupOwner).call(this, retained.cleanupOwner);
                    return [3 /*break*/, 3];
                case 2:
                    cause_8 = _a.sent();
                    throw __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_retainFileCleanup).call(this, path, cause_8, key);
                case 3: return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_touch = function _KunaProjectCache_touch(key) {
    return __awaiter(this, void 0, void 0, function () {
        var now, cause_9;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    now = new Date();
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, promises_1.utimes)((0, node_path_1.join)(__classPrivateFieldGet(this, _KunaProjectCache_root, "f"), "projects", key), now, now)];
                case 2:
                    _a.sent();
                    return [2 /*return*/, true];
                case 3:
                    cause_9 = _a.sent();
                    // Recency is advisory; only a missing entry changes the answer.
                    return [2 /*return*/, !isMissing(cause_9)];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _KunaProjectCache_readBounded = function _KunaProjectCache_readBounded(path) {
    return __awaiter(this, void 0, void 0, function () {
        var status;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, promises_1.stat)(path)];
                case 1:
                    status = _a.sent();
                    if (status.size > MANIFEST_MAX_BYTES)
                        throw new RangeError("".concat(path, " exceeds ").concat(String(MANIFEST_MAX_BYTES), " bytes"));
                    return [2 /*return*/, (0, promises_1.readFile)(path, "utf8")];
            }
        });
    });
}, _KunaProjectCache_retainFileCleanup = function _KunaProjectCache_retainFileCleanup(path, cause, key) {
    var _a, _b, _c, _d;
    var error = new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, [path], { reason: cause instanceof Error ? cause.message : String(cause) }, { operation: KunaProjectExport_js_1.KUNA_EXPORT_OPERATION, cause: cause });
    var retained = {
        key: (_b = key !== null && key !== void 0 ? key : (_a = __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").get(path)) === null || _a === void 0 ? void 0 : _a.key) !== null && _b !== void 0 ? _b : null,
        error: error,
        cleanupOwner: (_d = (_c = __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").get(path)) === null || _c === void 0 ? void 0 : _c.cleanupOwner) !== null && _d !== void 0 ? _d : {},
    };
    __classPrivateFieldGet(this, _KunaProjectCache_retainedFiles, "f").set(path, retained);
    __classPrivateFieldGet(this, _KunaProjectCache_instances, "m", _KunaProjectCache_bindCleanupError).call(this, error, [retained.cleanupOwner]);
    return error;
}, _KunaProjectCache_retainHashFile = function _KunaProjectCache_retainHashFile(owner, key, staging, resource) {
    var _this = this;
    var retained = {
        key: key,
        staging: staging,
        resource: resource,
        lease: new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2 /*return*/, owner.close()];
        }); }); }, [resource]),
    };
    __classPrivateFieldGet(this, _KunaProjectCache_hashRecords, "f").set(owner, retained);
    __classPrivateFieldGet(this, _KunaProjectCache_retainedHashFiles, "f").set(owner, retained);
}, _KunaProjectCache_replaceHashCloseError = function _KunaProjectCache_replaceHashCloseError(key, staging, failure, fileCleanupFailure) {
    var _a;
    var owner = fileCleanupFailure.owner;
    var retained = __classPrivateFieldGet(this, _KunaProjectCache_hashRecords, "f").get(owner);
    if (retained !== undefined) {
        retained.lease.bindCleanupError(failure);
        if (retained.key === key && retained.staging === staging)
            (_a = retained.originatingFailure) !== null && _a !== void 0 ? _a : (retained.originatingFailure = failure);
    }
    return failure;
};
/** One cleanup error aggregating what remains owned, or success when nothing does. */
var cleanupResult = function (remaining) {
    if (remaining.length === 0)
        return (0, result_js_1.ok)(null);
    return (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, remaining.flatMap(function (entry) { return entry.cleanupResources; }), {
        reason: remaining
            .map(function (entry) { var _a, _b; return String((_b = (_a = entry.diagnostics) === null || _a === void 0 ? void 0 : _a["reason"]) !== null && _b !== void 0 ? _b : entry.message); })
            .join("; "),
    }, {
        operation: KunaProjectExport_js_1.KUNA_EXPORT_OPERATION,
        cause: new AggregateError(remaining, "Kuna cache cleanup is incomplete"),
    }));
};
