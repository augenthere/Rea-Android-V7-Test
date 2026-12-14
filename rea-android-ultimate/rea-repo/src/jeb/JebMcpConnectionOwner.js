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
var _JebMcpConnectionOwner_instances, _JebMcpConnectionOwner_clientResource, _JebMcpConnectionOwner_transportResource, _JebMcpConnectionOwner_lease, _JebMcpConnectionOwner_clientClosed, _JebMcpConnectionOwner_transportClosed, _JebMcpConnectionOwner_disposal, _JebMcpConnectionOwner_dispose, _JebMcpConnectionOwner_closeResources;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JebMcpConnectionOwner = exports.JebMcpAcquisitionCleanupFailure = exports.JebMcpPhysicalFailure = void 0;
var client_1 = require("@modelcontextprotocol/client");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
/** Physical SDK failure captured before any subsequent resource cleanup. */
var JebMcpPhysicalFailure = /** @class */ (function (_super) {
    __extends(JebMcpPhysicalFailure, _super);
    function JebMcpPhysicalFailure(phase, cause) {
        var _this = _super.call(this, "JEB MCP ".concat(phase, " failed"), { cause: cause }) || this;
        _this.phase = phase;
        _this.cause = cause;
        _this.name = "JebMcpPhysicalFailure";
        return _this;
    }
    return JebMcpPhysicalFailure;
}(Error));
exports.JebMcpPhysicalFailure = JebMcpPhysicalFailure;
/** Acquisition failed while its exact connection still has pending cleanup. */
var JebMcpAcquisitionCleanupFailure = /** @class */ (function (_super) {
    __extends(JebMcpAcquisitionCleanupFailure, _super);
    function JebMcpAcquisitionCleanupFailure(primaryFailure, cleanupFailure) {
        var _this = _super.call(this, "jeb", cleanupFailure.cleanupResources, {
            reason: "JEB MCP acquisition and cleanup failed",
        }, {
            operation: "jeb_mcp_catalog",
            cause: new AggregateError([primaryFailure, cleanupFailure], "JEB MCP acquisition and cleanup failed", { cause: primaryFailure }),
        }) || this;
        _this.primaryFailure = primaryFailure;
        _this.cleanupFailure = cleanupFailure;
        _this.bindCleanupDependencies([cleanupFailure]).bindCleanupResourceOwner(cleanupFailure);
        return _this;
    }
    return JebMcpAcquisitionCleanupFailure;
}(providerCleanupError_js_1.ProviderCleanupError));
exports.JebMcpAcquisitionCleanupFailure = JebMcpAcquisitionCleanupFailure;
/** One SDK client owns its attached transport; failed cleanup retains both identities. */
var JebMcpConnectionOwner = /** @class */ (function () {
    function JebMcpConnectionOwner(endpoint) {
        var _this = this;
        _JebMcpConnectionOwner_instances.add(this);
        this.client = new client_1.Client({ name: "rea-jeb", version: "0.0.0" });
        this.signal = new AbortController();
        _JebMcpConnectionOwner_clientResource.set(this, void 0);
        _JebMcpConnectionOwner_transportResource.set(this, void 0);
        _JebMcpConnectionOwner_lease.set(this, void 0);
        _JebMcpConnectionOwner_clientClosed.set(this, false);
        _JebMcpConnectionOwner_transportClosed.set(this, false);
        _JebMcpConnectionOwner_disposal.set(this, void 0);
        this.transport = new client_1.StreamableHTTPClientTransport(endpoint, {
            requestInit: { redirect: "error" },
        });
        __classPrivateFieldSet(this, _JebMcpConnectionOwner_clientResource, "".concat(endpoint, " (JEB MCP client)"), "f");
        __classPrivateFieldSet(this, _JebMcpConnectionOwner_transportResource, "".concat(endpoint, " (JEB MCP transport)"), "f");
        __classPrivateFieldSet(this, _JebMcpConnectionOwner_lease, new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __classPrivateFieldGet(_this, _JebMcpConnectionOwner_instances, "m", _JebMcpConnectionOwner_dispose).call(_this); }, [__classPrivateFieldGet(this, _JebMcpConnectionOwner_clientResource, "f"), __classPrivateFieldGet(this, _JebMcpConnectionOwner_transportResource, "f")]), "f");
    }
    Object.defineProperty(JebMcpConnectionOwner.prototype, "disposing", {
        get: function () {
            return __classPrivateFieldGet(this, _JebMcpConnectionOwner_disposal, "f") !== undefined;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(JebMcpConnectionOwner.prototype, "cleanupResources", {
        get: function () {
            return __spreadArray(__spreadArray([], (__classPrivateFieldGet(this, _JebMcpConnectionOwner_clientClosed, "f") ? [] : [__classPrivateFieldGet(this, _JebMcpConnectionOwner_clientResource, "f")]), true), (__classPrivateFieldGet(this, _JebMcpConnectionOwner_transportClosed, "f") ? [] : [__classPrivateFieldGet(this, _JebMcpConnectionOwner_transportResource, "f")]), true);
        },
        enumerable: false,
        configurable: true
    });
    JebMcpConnectionOwner.prototype.close = function () {
        return __classPrivateFieldGet(this, _JebMcpConnectionOwner_lease, "f").release();
    };
    return JebMcpConnectionOwner;
}());
exports.JebMcpConnectionOwner = JebMcpConnectionOwner;
_JebMcpConnectionOwner_clientResource = new WeakMap(), _JebMcpConnectionOwner_transportResource = new WeakMap(), _JebMcpConnectionOwner_lease = new WeakMap(), _JebMcpConnectionOwner_clientClosed = new WeakMap(), _JebMcpConnectionOwner_transportClosed = new WeakMap(), _JebMcpConnectionOwner_disposal = new WeakMap(), _JebMcpConnectionOwner_instances = new WeakSet(), _JebMcpConnectionOwner_dispose = function _JebMcpConnectionOwner_dispose() {
    return __awaiter(this, void 0, void 0, function () {
        var disposal, cause_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _JebMcpConnectionOwner_disposal, "f") !== undefined)
                        return [2 /*return*/, __classPrivateFieldGet(this, _JebMcpConnectionOwner_disposal, "f")];
                    disposal = __classPrivateFieldGet(this, _JebMcpConnectionOwner_instances, "m", _JebMcpConnectionOwner_closeResources).call(this);
                    __classPrivateFieldSet(this, _JebMcpConnectionOwner_disposal, disposal, "f");
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, disposal];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _a.sent();
                    __classPrivateFieldSet(this, _JebMcpConnectionOwner_disposal, undefined, "f");
                    throw cause_1;
                case 4: return [2 /*return*/];
            }
        });
    });
}, _JebMcpConnectionOwner_closeResources = function _JebMcpConnectionOwner_closeResources() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, attached, cause_2, cause_3, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    failures = [];
                    if (!!__classPrivateFieldGet(this, _JebMcpConnectionOwner_clientClosed, "f")) return [3 /*break*/, 4];
                    attached = this.client.transport === this.transport;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, this.client.close()];
                case 2:
                    _a.sent();
                    __classPrivateFieldSet(this, _JebMcpConnectionOwner_clientClosed, true, "f");
                    // SDK 2.3.1 awaits its attached transport's close before resolving.
                    if (attached)
                        __classPrivateFieldSet(this, _JebMcpConnectionOwner_transportClosed, true, "f");
                    return [3 /*break*/, 4];
                case 3:
                    cause_2 = _a.sent();
                    failures.push(cause_2);
                    return [3 /*break*/, 4];
                case 4:
                    if (!!__classPrivateFieldGet(this, _JebMcpConnectionOwner_transportClosed, "f")) return [3 /*break*/, 8];
                    _a.label = 5;
                case 5:
                    _a.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, this.transport.close()];
                case 6:
                    _a.sent();
                    __classPrivateFieldSet(this, _JebMcpConnectionOwner_transportClosed, true, "f");
                    return [3 /*break*/, 8];
                case 7:
                    cause_3 = _a.sent();
                    failures.push(cause_3);
                    return [3 /*break*/, 8];
                case 8:
                    if (failures.length === 0)
                        return [2 /*return*/];
                    failure = new providerCleanupError_js_1.ProviderCleanupError("jeb", this.cleanupResources, {
                        reason: failures
                            .map(function (cause) {
                            return cause instanceof Error ? cause.message : String(cause);
                        })
                            .join("; "),
                    }, {
                        operation: "close_jeb_connection",
                        cause: new AggregateError(failures, "JEB MCP connection cleanup failed"),
                    }).bindCleanupResourceOwner(this);
                    __classPrivateFieldGet(this, _JebMcpConnectionOwner_lease, "f").bindCleanupError(failure);
                    throw failure;
            }
        });
    });
};
