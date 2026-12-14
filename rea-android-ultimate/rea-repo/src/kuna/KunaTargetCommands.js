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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
var _KunaTargetCommands_instances, _KunaTargetCommands_resources, _KunaTargetCommands_retained, _KunaTargetCommands_roots, _KunaTargetCommands_workspace, _KunaTargetCommands_closing, _KunaTargetCommands_run, _KunaTargetCommands_admit, _KunaTargetCommands_ensureWorkspace, _KunaTargetCommands_release;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaTargetCommands = void 0;
var node_path_1 = require("node:path");
var promises_1 = require("node:fs/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var KunaCommand_js_1 = require("./KunaCommand.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
/** Own the digest-checked target copy and every command that can still use it. */
var KunaTargetCommands = /** @class */ (function () {
    function KunaTargetCommands(target, lifetime) {
        _KunaTargetCommands_instances.add(this);
        this.target = target;
        this.lifetime = lifetime;
        _KunaTargetCommands_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _KunaTargetCommands_retained.set(this, []);
        _KunaTargetCommands_roots.set(this, []);
        _KunaTargetCommands_workspace.set(this, void 0);
        _KunaTargetCommands_closing.set(this, false);
    }
    KunaTargetCommands.prototype.run = function (request) {
        var _a;
        if (__classPrivateFieldGet(this, _KunaTargetCommands_closing, "f") || request.signal.aborted) {
            (_a = request.releaseRun) === null || _a === void 0 ? void 0 : _a.call(request);
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation)));
        }
        return __classPrivateFieldGet(this, _KunaTargetCommands_instances, "m", _KunaTargetCommands_run).call(this, request);
    };
    /** Establish the immutable input before waiting for a foreground run slot. */
    KunaTargetCommands.prototype.prepare = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _KunaTargetCommands_closing, "f") || this.lifetime.signal.aborted)
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("kuna:workspace")));
        return __classPrivateFieldGet(this, _KunaTargetCommands_instances, "m", _KunaTargetCommands_admit).call(this, "kuna:workspace", function () {
            return __classPrivateFieldGet(_this, _KunaTargetCommands_instances, "m", _KunaTargetCommands_ensureWorkspace).call(_this).then(function (workspace) {
                return workspace.ok ? (0, result_js_1.ok)(null) : workspace;
            });
        });
    };
    /** Called after the session signal aborts; failures keep their retry owners. */
    KunaTargetCommands.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var failures, cause_1, observation, _i, _a, retained, stopped, workspace, _b, _c, root, cause_2;
            var _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        __classPrivateFieldSet(this, _KunaTargetCommands_closing, true, "f");
                        failures = [];
                        _f.label = 1;
                    case 1:
                        _f.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_resources, "f").close()];
                    case 2:
                        _f.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_1 = _f.sent();
                        observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "Kuna command file descriptor");
                        failures.push(new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, observation.resources, { reason: observation.reason }, { cause: cause_1 }));
                        return [3 /*break*/, 4];
                    case 4:
                        _i = 0, _a = __spreadArray([], __classPrivateFieldGet(this, _KunaTargetCommands_retained, "f"), true);
                        _f.label = 5;
                    case 5:
                        if (!(_i < _a.length)) return [3 /*break*/, 8];
                        retained = _a[_i];
                        return [4 /*yield*/, ((_d = retained.owner) === null || _d === void 0 ? void 0 : _d.stop())];
                    case 6:
                        stopped = _f.sent();
                        if (stopped !== undefined && stopped.status !== "incomplete") {
                            (_e = retained.releaseRun) === null || _e === void 0 ? void 0 : _e.call(retained);
                            __classPrivateFieldGet(this, _KunaTargetCommands_retained, "f").splice(__classPrivateFieldGet(this, _KunaTargetCommands_retained, "f").indexOf(retained), 1);
                        }
                        _f.label = 7;
                    case 7:
                        _i++;
                        return [3 /*break*/, 5];
                    case 8:
                        failures.push.apply(failures, __classPrivateFieldGet(this, _KunaTargetCommands_retained, "f").map(function (_a) {
                            var error = _a.error;
                            return error;
                        }));
                        return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_workspace, "f")];
                    case 9:
                        workspace = _f.sent();
                        if (!(__classPrivateFieldGet(this, _KunaTargetCommands_retained, "f").length === 0)) return [3 /*break*/, 15];
                        if ((workspace === null || workspace === void 0 ? void 0 : workspace.ok) === true) {
                            __classPrivateFieldGet(this, _KunaTargetCommands_roots, "f").push(workspace.value.root);
                            __classPrivateFieldSet(this, _KunaTargetCommands_workspace, undefined, "f");
                        }
                        _b = 0, _c = __spreadArray([], __classPrivateFieldGet(this, _KunaTargetCommands_roots, "f"), true);
                        _f.label = 10;
                    case 10:
                        if (!(_b < _c.length)) return [3 /*break*/, 15];
                        root = _c[_b];
                        _f.label = 11;
                    case 11:
                        _f.trys.push([11, 13, , 14]);
                        return [4 /*yield*/, root.close()];
                    case 12:
                        _f.sent();
                        __classPrivateFieldGet(this, _KunaTargetCommands_roots, "f").splice(__classPrivateFieldGet(this, _KunaTargetCommands_roots, "f").indexOf(root), 1);
                        return [3 /*break*/, 14];
                    case 13:
                        cause_2 = _f.sent();
                        failures.push(new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, [root.path], {
                            reason: cause_2 instanceof Error ? cause_2.message : String(cause_2),
                        }, { cause: cause_2 }));
                        return [3 /*break*/, 14];
                    case 14:
                        _b++;
                        return [3 /*break*/, 10];
                    case 15: return [2 /*return*/, failures.length === 0
                            ? (0, result_js_1.ok)(null)
                            : (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, failures.flatMap(function (failure) { return failure.cleanupResources; }), {
                                reason: failures
                                    .map(function (failure) { var _a, _b; return String((_b = (_a = failure.diagnostics) === null || _a === void 0 ? void 0 : _a["reason"]) !== null && _b !== void 0 ? _b : failure.message); })
                                    .join("; "),
                            }, {
                                cause: new AggregateError(failures, "Kuna command cleanup remains incomplete"),
                            }))];
                }
            });
        });
    };
    return KunaTargetCommands;
}());
exports.KunaTargetCommands = KunaTargetCommands;
_KunaTargetCommands_resources = new WeakMap(), _KunaTargetCommands_retained = new WeakMap(), _KunaTargetCommands_roots = new WeakMap(), _KunaTargetCommands_workspace = new WeakMap(), _KunaTargetCommands_closing = new WeakMap(), _KunaTargetCommands_instances = new WeakSet(), _KunaTargetCommands_run = function _KunaTargetCommands_run(request) {
    return __awaiter(this, void 0, void 0, function () {
        var releaseRun, options, retained;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    releaseRun = request.releaseRun, options = __rest(request, ["releaseRun"]);
                    retained = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_instances, "m", _KunaTargetCommands_admit).call(this, request.operation, function () { return __awaiter(_this, void 0, void 0, function () {
                            var workspace, failedHashClose, outcome, fileFailure;
                            var _this = this;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_instances, "m", _KunaTargetCommands_ensureWorkspace).call(this)];
                                    case 1:
                                        workspace = _a.sent();
                                        if (!workspace.ok)
                                            return [2 /*return*/, workspace];
                                        return [4 /*yield*/, (0, KunaCommand_js_1.runKunaCommand)(__assign(__assign({}, options), { arguments: request.arguments(workspace.value.input), workspace: workspace.value.root.path, reportedTimeoutMs: request.timeoutMs, launcher: this.lifetime.launcher, retainFailedFileClose: function (owner, resource) {
                                                    var lease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [resource]);
                                                    __classPrivateFieldGet(_this, _KunaTargetCommands_resources, "f").retain({ kind: "lease", resource: resource, lease: lease });
                                                    failedHashClose = { owner: owner, lease: lease };
                                                } }))];
                                    case 2:
                                        outcome = _a.sent();
                                        if (outcome.kind === "retained") {
                                            __classPrivateFieldGet(this, _KunaTargetCommands_retained, "f").push({
                                                error: outcome.error,
                                                owner: outcome.owner,
                                                releaseRun: releaseRun,
                                            });
                                            retained = true;
                                            return [2 /*return*/, (0, result_js_1.err)(outcome.error)];
                                        }
                                        fileFailure = outcome.kind === "failed" ? outcome.fileCleanupFailure : undefined;
                                        if (outcome.kind === "ok")
                                            return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, outcome.snapshot), { input: workspace.value.input }))];
                                        if (fileFailure !== undefined &&
                                            fileFailure.owner === (failedHashClose === null || failedHashClose === void 0 ? void 0 : failedHashClose.owner))
                                            failedHashClose.lease.bindCleanupError(outcome.error);
                                        return [2 /*return*/, (0, result_js_1.err)(outcome.error)];
                                }
                            });
                        }); })];
                case 2: return [2 /*return*/, _a.sent()];
                case 3:
                    if (!retained)
                        releaseRun === null || releaseRun === void 0 ? void 0 : releaseRun();
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _KunaTargetCommands_admit = function _KunaTargetCommands_admit(operation, work) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_resources, "f").run(work)];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    cause_3 = _a.sent();
                    if (cause_3 instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause_3.cleanup !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, cause_3.cleanup.resources, { reason: cause_3.cleanup.reason }, { cause: cause_3, operation: operation }))];
                    if (__classPrivateFieldGet(this, _KunaTargetCommands_closing, "f") && cause_3 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause_3 }))];
                    throw cause_3;
                case 3: return [2 /*return*/];
            }
        });
    });
}, _KunaTargetCommands_ensureWorkspace = function _KunaTargetCommands_ensureWorkspace() {
    return __awaiter(this, void 0, void 0, function () {
        var result;
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    __classPrivateFieldSet(this, _KunaTargetCommands_workspace, (_a = __classPrivateFieldGet(this, _KunaTargetCommands_workspace, "f")) !== null && _a !== void 0 ? _a : (function () { return __awaiter(_this, void 0, void 0, function () {
                        var root, input, digest, _a, cause_4;
                        var _b;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0: return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-kuna-" })];
                                case 1:
                                    root = _c.sent();
                                    _c.label = 2;
                                case 2:
                                    _c.trys.push([2, 8, , 10]);
                                    input = (0, node_path_1.join)(root.path, (0, node_path_1.basename)(this.target.path));
                                    return [4 /*yield*/, (0, KunaCommand_js_1.copyAndHash)(this.target.path, input, this.lifetime.signal)];
                                case 3:
                                    digest = _c.sent();
                                    if (!(digest !== this.target.sha256)) return [3 /*break*/, 5];
                                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_instances, "m", _KunaTargetCommands_release).call(this, root)];
                                case 4:
                                    _c.sent();
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisArtifactChangedError("kuna:workspace", this.target.path, "the target no longer matches the digest selected for analysis"))];
                                case 5: return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)(this.lifetime.signal)];
                                case 6:
                                    _c.sent();
                                    _a = result_js_1.ok;
                                    _b = { root: root };
                                    return [4 /*yield*/, (0, promises_1.realpath)(input)];
                                case 7: return [2 /*return*/, _a.apply(void 0, [(_b.input = _c.sent(), _b)])];
                                case 8:
                                    cause_4 = _c.sent();
                                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_instances, "m", _KunaTargetCommands_release).call(this, root)];
                                case 9:
                                    _c.sent();
                                    throw cause_4;
                                case 10: return [2 /*return*/];
                            }
                        });
                    }); })().catch(function (cause) {
                        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, "kuna:workspace", {
                            cause: cause,
                            userMessage: "Kuna workspace failed: ".concat(cause instanceof Error ? cause.message : String(cause)),
                        }));
                    }), "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _KunaTargetCommands_workspace, "f")];
                case 1:
                    result = _b.sent();
                    if (!result.ok)
                        __classPrivateFieldSet(this, _KunaTargetCommands_workspace, undefined, "f");
                    return [2 /*return*/, result];
            }
        });
    });
}, _KunaTargetCommands_release = function _KunaTargetCommands_release(root) {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, root.close()];
                case 1:
                    _b.sent();
                    return [3 /*break*/, 3];
                case 2:
                    _a = _b.sent();
                    __classPrivateFieldGet(this, _KunaTargetCommands_roots, "f").push(root);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
};
