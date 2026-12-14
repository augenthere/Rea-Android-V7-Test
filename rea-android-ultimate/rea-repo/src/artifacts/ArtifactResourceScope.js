"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var _ArtifactResourceScope_instances, _ArtifactResourceScope_pending, _ArtifactResourceScope_active, _ArtifactResourceScope_draining, _ArtifactResourceScope_closed, _ArtifactResourceScope_drainAndRetry;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArtifactResourceScope = exports.ArtifactResourceRetryFailure = void 0;
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var AnalysisCleanupLease_js_1 = require("./AnalysisCleanupLease.js");
/** Retry failure carrying the exact retained owners that did not release. */
var ArtifactResourceRetryFailure = /** @class */ (function (_super) {
    __extends(ArtifactResourceRetryFailure, _super);
    function ArtifactResourceRetryFailure(failedOwners, message, options) {
        var _this = _super.call(this, "unavailable", message, options) || this;
        _this.failedOwners = failedOwners;
        var leases = failedOwners.flatMap(function (owner) {
            return owner.kind === "lease" && owner.lease instanceof AnalysisCleanupLease_js_1.AnalysisCleanupLease
                ? [owner.lease]
                : [];
        });
        _this.cleanupLeases =
            leases.length > 0 && leases.length === failedOwners.length
                ? __spreadArray([], new Set(leases), true) : undefined;
        return _this;
    }
    return ArtifactResourceRetryFailure;
}(ArtifactReader_js_1.ArtifactReaderFailure));
exports.ArtifactResourceRetryFailure = ArtifactResourceRetryFailure;
/** Caller-owned scope that retains failed artifact cleanup for a later close. */
var ArtifactResourceScope = /** @class */ (function () {
    function ArtifactResourceScope() {
        _ArtifactResourceScope_instances.add(this);
        _ArtifactResourceScope_pending.set(this, new Set());
        _ArtifactResourceScope_active.set(this, new Set());
        _ArtifactResourceScope_draining.set(this, void 0);
        _ArtifactResourceScope_closed.set(this, false);
    }
    Object.defineProperty(ArtifactResourceScope.prototype, "hasPending", {
        get: function () {
            return __classPrivateFieldGet(this, _ArtifactResourceScope_pending, "f").size > 0;
        },
        enumerable: false,
        configurable: true
    });
    /** Admit a resource operation while the scope remains open. */
    ArtifactResourceScope.prototype.run = function (operation) {
        return __awaiter(this, void 0, void 0, function () {
            var running;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!true) return [3 /*break*/, 9];
                        if (__classPrivateFieldGet(this, _ArtifactResourceScope_closed, "f"))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Artifact resource scope is closed");
                        if (!(__classPrivateFieldGet(this, _ArtifactResourceScope_draining, "f") !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _ArtifactResourceScope_draining, "f")];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        if (__classPrivateFieldGet(this, _ArtifactResourceScope_closed, "f"))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Artifact resource scope is closed");
                        if (!(__classPrivateFieldGet(this, _ArtifactResourceScope_pending, "f").size > 0)) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.retryCleanup()];
                    case 3:
                        _a.sent();
                        return [3 /*break*/, 0];
                    case 4:
                        running = Promise.resolve().then(operation);
                        __classPrivateFieldGet(this, _ArtifactResourceScope_active, "f").add(running);
                        _a.label = 5;
                    case 5:
                        _a.trys.push([5, , 7, 8]);
                        return [4 /*yield*/, running];
                    case 6: return [2 /*return*/, _a.sent()];
                    case 7:
                        __classPrivateFieldGet(this, _ArtifactResourceScope_active, "f").delete(running);
                        return [7 /*endfinally*/];
                    case 8: return [3 /*break*/, 0];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    /** Attempt cleanup now and retain the same owner if it fails. */
    ArtifactResourceScope.prototype.release = function (owner) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, cleanup(owner)];
                    case 1:
                        _a.sent();
                        __classPrivateFieldGet(this, _ArtifactResourceScope_pending, "f").delete(owner);
                        return [2 /*return*/, { kind: "released" }];
                    case 2:
                        cause_1 = _a.sent();
                        __classPrivateFieldGet(this, _ArtifactResourceScope_pending, "f").add(owner);
                        return [2 /*return*/, { kind: "failed", cause: cause_1 }];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /** Adopt an owner after another boundary's cleanup attempt failed. */
    ArtifactResourceScope.prototype.retain = function (owner) {
        __classPrivateFieldGet(this, _ArtifactResourceScope_pending, "f").add(owner);
    };
    /** Retry retained owners without closing resource admission. */
    ArtifactResourceScope.prototype.retryCleanup = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _ArtifactResourceScope_draining, "f") !== undefined)
            return __classPrivateFieldGet(this, _ArtifactResourceScope_draining, "f");
        __classPrivateFieldSet(this, _ArtifactResourceScope_draining, __classPrivateFieldGet(this, _ArtifactResourceScope_instances, "m", _ArtifactResourceScope_drainAndRetry).call(this).finally(function () {
            __classPrivateFieldSet(_this, _ArtifactResourceScope_draining, undefined, "f");
        }), "f");
        return __classPrivateFieldGet(this, _ArtifactResourceScope_draining, "f");
    };
    /** Stop admission, wait for active operations, and retry every retained owner. */
    ArtifactResourceScope.prototype.close = function () {
        __classPrivateFieldSet(this, _ArtifactResourceScope_closed, true, "f");
        return this.retryCleanup();
    };
    return ArtifactResourceScope;
}());
exports.ArtifactResourceScope = ArtifactResourceScope;
_ArtifactResourceScope_pending = new WeakMap(), _ArtifactResourceScope_active = new WeakMap(), _ArtifactResourceScope_draining = new WeakMap(), _ArtifactResourceScope_closed = new WeakMap(), _ArtifactResourceScope_instances = new WeakSet(), _ArtifactResourceScope_drainAndRetry = function _ArtifactResourceScope_drainAndRetry() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, _i, _a, owner, cause_2, observations, resources;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!(__classPrivateFieldGet(this, _ArtifactResourceScope_active, "f").size > 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _ArtifactResourceScope_active, "f"))];
                case 1:
                    _b.sent();
                    return [3 /*break*/, 0];
                case 2:
                    failures = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _ArtifactResourceScope_pending, "f");
                    _b.label = 3;
                case 3:
                    if (!(_i < _a.length)) return [3 /*break*/, 8];
                    owner = _a[_i];
                    _b.label = 4;
                case 4:
                    _b.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, cleanup(owner)];
                case 5:
                    _b.sent();
                    __classPrivateFieldGet(this, _ArtifactResourceScope_pending, "f").delete(owner);
                    return [3 /*break*/, 7];
                case 6:
                    cause_2 = _b.sent();
                    failures.push({ owner: owner, cause: cause_2 });
                    return [3 /*break*/, 7];
                case 7:
                    _i++;
                    return [3 /*break*/, 3];
                case 8:
                    if (failures.length === 0)
                        return [2 /*return*/];
                    observations = failures.map(function (_a) {
                        var owner = _a.owner, cause = _a.cause;
                        return ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause, owner.resource);
                    });
                    resources = __spreadArray([], new Set(observations.flatMap(function (_a) {
                        var resources = _a.resources;
                        return resources;
                    })), true);
                    throw new ArtifactResourceRetryFailure(failures.map(function (_a) {
                        var owner = _a.owner;
                        return owner;
                    }), "Artifact cleanup remains incomplete: ".concat(resources.join(", ")), {
                        cause: new AggregateError(failures.map(function (_a) {
                            var cause = _a.cause;
                            return cause;
                        }), "One or more artifact resources remain owned"),
                        cleanup: {
                            reason: observations.map(function (_a) {
                                var reason = _a.reason;
                                return reason;
                            }).join("; "),
                            resources: resources,
                        },
                    });
            }
        });
    });
};
var cleanup = function (owner) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = owner.kind;
                switch (_a) {
                    case "lease": return [3 /*break*/, 1];
                    case "javascript-source-analysis": return [3 /*break*/, 3];
                    case "reader": return [3 /*break*/, 5];
                    case "file-handle": return [3 /*break*/, 7];
                    case "directory-handle": return [3 /*break*/, 7];
                    case "output-tree": return [3 /*break*/, 9];
                    case "staged-output": return [3 /*break*/, 11];
                    case "private-runtime-root": return [3 /*break*/, 13];
                }
                return [3 /*break*/, 15];
            case 1: return [4 /*yield*/, owner.lease.release()];
            case 2:
                _b.sent();
                return [2 /*return*/];
            case 3: return [4 /*yield*/, owner.analysis.close()];
            case 4:
                _b.sent();
                return [2 /*return*/];
            case 5: return [4 /*yield*/, owner.reader.close()];
            case 6:
                _b.sent();
                return [2 /*return*/];
            case 7: return [4 /*yield*/, owner.handle.close()];
            case 8:
                _b.sent();
                return [2 /*return*/];
            case 9: return [4 /*yield*/, owner.tree.rollback()];
            case 10:
                _b.sent();
                return [2 /*return*/];
            case 11: return [4 /*yield*/, owner.output.close()];
            case 12:
                _b.sent();
                return [2 /*return*/];
            case 13: return [4 /*yield*/, owner.root.close()];
            case 14:
                _b.sent();
                _b.label = 15;
            case 15: return [2 /*return*/];
        }
    });
}); };
