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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _SqliteDatabaseProvider_instances, _SqliteDatabaseProvider_active, _SqliteDatabaseProvider_artifactResources, _SqliteDatabaseProvider_pendingCleanup, _SqliteDatabaseProvider_closed, _SqliteDatabaseProvider_closePromise, _SqliteDatabaseProvider_retryPromise, _SqliteDatabaseProvider_retryCleanup, _SqliteDatabaseProvider_cleanupPending, _SqliteDatabaseProvider_inspect;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqliteDatabaseProvider = void 0;
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var evidence_js_1 = require("../domain/evidence.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var sqliteDatabase_js_1 = require("../domain/sqlite/sqliteDatabase.js");
var node_path_1 = require("node:path");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var SqliteDatabaseFailures_js_1 = require("./SqliteDatabaseFailures.js");
var SqliteDatabaseSnapshot_js_1 = require("./SqliteDatabaseSnapshot.js");
var SqliteDatabaseLimits_js_1 = require("./SqliteDatabaseLimits.js");
var SqliteDatabaseWorkerExecution_js_1 = require("./SqliteDatabaseWorkerExecution.js");
var operation = "inspect_sqlite_database";
/** Inspect a provider-owned copy through a cancellable SQLite child, without source writes. */
var SqliteDatabaseProvider = /** @class */ (function () {
    function SqliteDatabaseProvider(environment, launcher, createRuntime) {
        if (environment === void 0) { environment = process.env; }
        if (createRuntime === void 0) { createRuntime = function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-sqlite-database-" }); }; }
        _SqliteDatabaseProvider_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        this.createRuntime = createRuntime;
        _SqliteDatabaseProvider_active.set(this, new Set());
        _SqliteDatabaseProvider_artifactResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _SqliteDatabaseProvider_pendingCleanup.set(this, new Map());
        _SqliteDatabaseProvider_closed.set(this, false);
        _SqliteDatabaseProvider_closePromise.set(this, void 0);
        _SqliteDatabaseProvider_retryPromise.set(this, void 0);
    }
    /** Return exact original DB/WAL identities and current schema/selected committed rows. */
    SqliteDatabaseProvider.prototype.inspect = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var inspection;
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _SqliteDatabaseProvider_closed, "f") || ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        if (__classPrivateFieldGet(this, _SqliteDatabaseProvider_active, "f").size >= SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.concurrentInspections)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "capacity", "SQLite inspection capacity is occupied. Retry after an active inspection completes.", {
                                    active_inspections: __classPrivateFieldGet(this, _SqliteDatabaseProvider_active, "f").size,
                                    max_concurrent_inspections: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.concurrentInspections,
                                    input_bytes_per_inspection: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.inputBytes,
                                }, {
                                    remediationAction: "Retry after an active SQLite inspection completes.",
                                }))];
                        inspection = __classPrivateFieldGet(this, _SqliteDatabaseProvider_artifactResources, "f")
                            .run(function () { return __classPrivateFieldGet(_this, _SqliteDatabaseProvider_instances, "m", _SqliteDatabaseProvider_inspect).call(_this, input, options); })
                            .catch(function (cause) {
                            return (0, result_js_1.err)(selectedFailure((0, SqliteDatabaseFailures_js_1.sqliteDatabaseFailure)(cause, input.path, "artifact-read", options === null || options === void 0 ? void 0 : options.signal), options === null || options === void 0 ? void 0 : options.signal));
                        });
                        __classPrivateFieldGet(this, _SqliteDatabaseProvider_active, "f").add(inspection);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 3, 4]);
                        return [4 /*yield*/, inspection];
                    case 2: return [2 /*return*/, _b.sent()];
                    case 3:
                        __classPrivateFieldGet(this, _SqliteDatabaseProvider_active, "f").delete(inspection);
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /** Await inspections and retry retained descriptors, workers, and snapshot roots. */
    SqliteDatabaseProvider.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _SqliteDatabaseProvider_closed, true, "f");
        __classPrivateFieldSet(this, _SqliteDatabaseProvider_closePromise, (_a = __classPrivateFieldGet(this, _SqliteDatabaseProvider_closePromise, "f")) !== null && _a !== void 0 ? _a : Promise.allSettled(__classPrivateFieldGet(this, _SqliteDatabaseProvider_active, "f"))
            .then(function () { return __awaiter(_this, void 0, void 0, function () {
            var descriptorFailure, cause_1, cleanup, cleaned;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SqliteDatabaseProvider_artifactResources, "f").close()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _a.sent();
                        cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "SQLite artifact descriptors");
                        descriptorFailure = new providerCleanupError_js_1.ProviderCleanupError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, cleanup.resources, { reason: cleanup.reason }, { operation: operation, cause: cause_1 });
                        return [3 /*break*/, 3];
                    case 3: return [4 /*yield*/, __classPrivateFieldGet(this, _SqliteDatabaseProvider_instances, "m", _SqliteDatabaseProvider_retryCleanup).call(this)];
                    case 4:
                        cleaned = _a.sent();
                        if (descriptorFailure !== undefined && !cleaned.ok)
                            throw new providerCleanupError_js_1.ProviderCleanupError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, __spreadArray(__spreadArray([], descriptorFailure.cleanupResources, true), cleaned.error.cleanupResources, true), {
                                failures: [
                                    (0, analysisErrorProjection_js_1.projectAnalysisError)(descriptorFailure),
                                    (0, analysisErrorProjection_js_1.projectAnalysisError)(cleaned.error),
                                ],
                            }, { operation: operation });
                        if (descriptorFailure !== undefined)
                            throw descriptorFailure;
                        if (!cleaned.ok)
                            throw cleaned.error;
                        return [2 /*return*/];
                }
            });
        }); })
            .catch(function (cause) {
            __classPrivateFieldSet(_this, _SqliteDatabaseProvider_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _SqliteDatabaseProvider_closePromise, "f");
    };
    return SqliteDatabaseProvider;
}());
exports.SqliteDatabaseProvider = SqliteDatabaseProvider;
_SqliteDatabaseProvider_active = new WeakMap(), _SqliteDatabaseProvider_artifactResources = new WeakMap(), _SqliteDatabaseProvider_pendingCleanup = new WeakMap(), _SqliteDatabaseProvider_closed = new WeakMap(), _SqliteDatabaseProvider_closePromise = new WeakMap(), _SqliteDatabaseProvider_retryPromise = new WeakMap(), _SqliteDatabaseProvider_instances = new WeakSet(), _SqliteDatabaseProvider_retryCleanup = function _SqliteDatabaseProvider_retryCleanup() {
    var _this = this;
    var _a;
    __classPrivateFieldSet(this, _SqliteDatabaseProvider_retryPromise, (_a = __classPrivateFieldGet(this, _SqliteDatabaseProvider_retryPromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _SqliteDatabaseProvider_instances, "m", _SqliteDatabaseProvider_cleanupPending).call(this).finally(function () {
        __classPrivateFieldSet(_this, _SqliteDatabaseProvider_retryPromise, undefined, "f");
    }), "f");
    return __classPrivateFieldGet(this, _SqliteDatabaseProvider_retryPromise, "f");
}, _SqliteDatabaseProvider_cleanupPending = function _SqliteDatabaseProvider_cleanupPending() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, _i, _a, _b, root, pending, stopped, cleaned;
        var _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    failures = [];
                    _i = 0, _a = __spreadArray([], __classPrivateFieldGet(this, _SqliteDatabaseProvider_pendingCleanup, "f"), true);
                    _e.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    _b = _a[_i], root = _b[0], pending = _b[1];
                    if (!(pending.process !== undefined)) return [3 /*break*/, 3];
                    return [4 /*yield*/, pending.process.stop()];
                case 2:
                    stopped = _e.sent();
                    if (stopped.status === "incomplete") {
                        failures.push(new providerCleanupError_js_1.ProviderCleanupError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, [
                            (_d = (_c = pending.process.launch.ownership) === null || _c === void 0 ? void 0 : _c.runId) !== null && _d !== void 0 ? _d : "owned-sqlite-worker",
                            root.path,
                        ], __assign({ reason: stopped.reason, previous_error: pending.result.ok
                                ? null
                                : (0, analysisErrorProjection_js_1.projectAnalysisError)(pending.result.error) }, (pending.output === undefined
                            ? {}
                            : { captured_output: __assign({}, pending.output) })), { operation: operation }));
                        return [3 /*break*/, 5];
                    }
                    pending.process = undefined;
                    _e.label = 3;
                case 3: return [4 /*yield*/, cleanupSqliteRoot(root, pending.result, pending.input, pending.output)];
                case 4:
                    cleaned = _e.sent();
                    if (cleaned.ok)
                        __classPrivateFieldGet(this, _SqliteDatabaseProvider_pendingCleanup, "f").delete(root);
                    else
                        failures.push(cleaned.error);
                    _e.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6:
                    if (failures.length === 1 && failures[0] !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(failures[0])];
                    return [2 /*return*/, failures.length === 0
                            ? (0, result_js_1.ok)(null)
                            : (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, failures.flatMap(function (failure) { return failure.cleanupResources; }), { failures: failures.map(analysisErrorProjection_js_1.projectAnalysisError) }, { operation: operation }))];
            }
        });
    });
}, _SqliteDatabaseProvider_inspect = function _SqliteDatabaseProvider_inspect(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var root, processOwner, processCleanup, retainedOutput, phase, result, retired, snapshot, inspection, validated, cause_2, failure, ownership, cleaned;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    phase = "configuration";
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 6, , 7]);
                    if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                    validateSqliteInput(input);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _SqliteDatabaseProvider_instances, "m", _SqliteDatabaseProvider_retryCleanup).call(this)];
                case 2:
                    retired = _c.sent();
                    if (!retired.ok)
                        return [2 /*return*/, retired];
                    if (__classPrivateFieldGet(this, _SqliteDatabaseProvider_closed, "f") || ((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted))
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                    return [4 /*yield*/, this.createRuntime()];
                case 3:
                    root = _c.sent();
                    phase = "artifact-read";
                    return [4 /*yield*/, (0, SqliteDatabaseSnapshot_js_1.captureSqliteDatabaseSnapshot)(input.path, root.path, __classPrivateFieldGet(this, _SqliteDatabaseProvider_artifactResources, "f"), options === null || options === void 0 ? void 0 : options.signal)];
                case 4:
                    snapshot = _c.sent();
                    phase = "worker";
                    return [4 /*yield*/, (0, SqliteDatabaseWorkerExecution_js_1.executeSqliteDatabaseWorker)(__assign(__assign(__assign({ input: input, root: root.path, snapshotPath: snapshot.snapshotPath, environment: this.environment, resourceScope: __classPrivateFieldGet(this, _SqliteDatabaseProvider_artifactResources, "f") }, (this.launcher === undefined ? {} : { launcher: this.launcher })), ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })), { captured: function (output) {
                                retainedOutput = output;
                            }, retainCleanup: function (owner, result) {
                                processOwner = owner;
                                processCleanup = result;
                            } }))];
                case 5:
                    inspection = _c.sent();
                    validated = sqliteDatabase_js_1.sqliteDatabaseSchema.safeParse(__assign({ artifact: snapshot.artifact, wal: snapshot.wal }, inspection));
                    if (!validated.success)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "SQLite worker report dimensions or identity fields are invalid", retainedOutput === undefined
                            ? undefined
                            : { capturedOutput: retainedOutput });
                    result = (0, result_js_1.ok)(createSqliteObservation(validated.data, input.path));
                    return [3 /*break*/, 7];
                case 6:
                    cause_2 = _c.sent();
                    // A failure rethrown after retainCleanup carries no owner of its own;
                    // keep the retained worker instead of discarding it.
                    if (cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                        cause_2.cleanupOwner !== undefined)
                        processOwner = cause_2.cleanupOwner;
                    failure = (0, SqliteDatabaseFailures_js_1.sqliteDatabaseFailure)(cause_2, input.path, phase, options === null || options === void 0 ? void 0 : options.signal);
                    retainedOutput !== null && retainedOutput !== void 0 ? retainedOutput : (retainedOutput = failure.capturedOutput);
                    result = (0, result_js_1.err)(selectedFailure(failure, options === null || options === void 0 ? void 0 : options.signal, retainedOutput));
                    return [3 /*break*/, 7];
                case 7:
                    if (!(root !== undefined)) return [3 /*break*/, 9];
                    if (processOwner !== undefined) {
                        __classPrivateFieldGet(this, _SqliteDatabaseProvider_pendingCleanup, "f").set(root, {
                            input: input,
                            result: result,
                            output: retainedOutput,
                            process: processOwner,
                        });
                        if (processCleanup !== undefined) {
                            ownership = processOwner.launch.ownership;
                            return [2 /*return*/, (0, result_js_1.err)(sqliteCleanupFailure(ownership === undefined
                                    ? ["owned-sqlite-worker", root.path]
                                    : (0, OwnedCommand_js_1.ownedCommandResources)(ownership, root.path), processCleanup.reason, result, input, retainedOutput, processCleanup.cleanupResult === undefined
                                    ? undefined
                                    : __assign(__assign({}, (processCleanup.cleanupResult.failures === undefined
                                        ? {}
                                        : {
                                            failures: processCleanup.cleanupResult.failures.map(function (failure) { return (__assign({}, failure)); }),
                                        })), (processCleanup.cleanupResult.unverified === undefined
                                        ? {}
                                        : {
                                            unverified: processCleanup.cleanupResult.unverified.map(function (process) { return (__assign({}, process)); }),
                                        }))))];
                        }
                        return [2 /*return*/, result];
                    }
                    return [4 /*yield*/, cleanupSqliteRoot(root, result, input, retainedOutput)];
                case 8:
                    cleaned = _c.sent();
                    if (!cleaned.ok) {
                        __classPrivateFieldGet(this, _SqliteDatabaseProvider_pendingCleanup, "f").set(root, {
                            input: input,
                            result: result,
                            output: retainedOutput,
                            process: undefined,
                        });
                        return [2 /*return*/, cleaned];
                    }
                    _c.label = 9;
                case 9: 
                // Completion was acknowledged before cleanup. A later abort does not erase it.
                return [2 /*return*/, result];
            }
        });
    });
};
var selectedFailure = function (failure, signal, output) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) &&
        failure._tag !== "AnalysisCancelledError" &&
        !failure.cleanupIncomplete
        ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, output === undefined ? undefined : { capturedOutput: output })
        : failure;
};
var createSqliteObservation = function (report, path) {
    var locations = [
        { kind: "artifact-path", path: path },
    ];
    if (report.wal !== null)
        locations.push({ kind: "artifact-path", path: report.wal.path });
    return (0, AnalysisProvider_js_1.createAnalysisExecution)(report, __assign(__assign({}, sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY), { version: "SQLite ".concat(report.engine.version) }), {
        rawResult: null,
        subject: { path: path, format: "file", sha256: report.artifact.sha256 },
        locations: locations,
        limitations: report.limitations,
    });
};
var cleanupSqliteRoot = function (root, result, input, output) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, root.close()];
            case 1:
                _a.sent();
                return [2 /*return*/, (0, result_js_1.ok)(null)];
            case 2:
                cause_3 = _a.sent();
                return [2 /*return*/, (0, result_js_1.err)(sqliteCleanupFailure([root.path], cause_3 instanceof Error ? cause_3.message : String(cause_3), result, input, output, undefined, cause_3))];
            case 3: return [2 /*return*/];
        }
    });
}); };
var sqliteCleanupFailure = function (resources, reason, result, input, output, details, cause) {
    var _a;
    var partialObservation = result.ok
        ? (0, evidence_js_1.createEvidence)((_a = result.value.subject) !== null && _a !== void 0 ? _a : undefined, result.value.provider, {
            operation: operation,
            parameters: (0, sqliteDatabase_js_1.sqliteInspectionParameters)(input),
            result: result.value.result,
            confidence: "observed",
            locations: result.value.locations,
            limitations: result.value.limitations,
        })
        : result.error.partialObservation;
    return new providerCleanupError_js_1.ProviderCleanupError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, resources, __assign(__assign(__assign({}, details), { reason: reason, previous_error: result.ok ? null : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error) }), (output === undefined ? {} : { captured_output: __assign({}, output) })), __assign(__assign({ operation: operation }, (cause === undefined ? {} : { cause: cause })), (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
};
var validateSqliteInput = function (input) {
    var parsed = sqliteDatabase_js_1.inspectSqliteDatabaseInputSchema.safeParse(input);
    if (!parsed.success || !(0, node_path_1.isAbsolute)(input.path))
        throw new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: ["path"],
                reason: "invalid_format",
                message: parsed.success
                    ? "path must be an absolute local filesystem path"
                    : parsed.error.message,
            },
        ]);
};
