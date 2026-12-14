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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _CdpElectronProvider_owner;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpElectronProvider = void 0;
var electronObservation_js_1 = require("../domain/javascript/electronObservation.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var CdpEndpoint_js_1 = require("./CdpEndpoint.js");
var CdpTargetSession_js_1 = require("./CdpTargetSession.js");
var CdpElectronInspection_js_1 = require("./CdpElectronInspection.js");
var ElectronFileScope_js_1 = require("./ElectronFileScope.js");
var providerIdentities_js_1 = require("./providerIdentities.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var CdpTargetSessionOwner_js_1 = require("./CdpTargetSessionOwner.js");
/** Passive Electron provider for local file pages exposed by loopback CDP. */
var CdpElectronProvider = /** @class */ (function () {
    function CdpElectronProvider() {
        _CdpElectronProvider_owner.set(this, new CdpTargetSessionOwner_js_1.CdpTargetSessionOwner());
    }
    CdpElectronProvider.prototype.close = function () {
        return __classPrivateFieldGet(this, _CdpElectronProvider_owner, "f").close();
    };
    CdpElectronProvider.prototype.identity = function () {
        return providerIdentities_js_1.CDP_ELECTRON_PROVIDER_IDENTITY;
    };
    CdpElectronProvider.prototype.listTargets = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var discovery, allowed, unsupportedUrl, nonPage, unconnectable, _i, _a, target, path, cause_1;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, (0, CdpEndpoint_js_1.discoverCdpEndpoint)(input.cdp_endpoint, "list_electron_targets", options.signal)];
                    case 1:
                        discovery = _b.sent();
                        allowed = [];
                        unsupportedUrl = 0;
                        nonPage = 0;
                        unconnectable = 0;
                        _i = 0, _a = discovery.targets;
                        _b.label = 2;
                    case 2:
                        if (!(_i < _a.length)) return [3 /*break*/, 5];
                        target = _a[_i];
                        if (target.type !== "page") {
                            nonPage += 1;
                            return [3 /*break*/, 4];
                        }
                        return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)(target.url)];
                    case 3:
                        path = _b.sent();
                        if (path === undefined) {
                            unsupportedUrl += 1;
                            return [3 /*break*/, 4];
                        }
                        if (!(0, CdpEndpoint_js_1.hasCdpTargetWebSocket)(discovery, target)) {
                            unconnectable += 1;
                            return [3 /*break*/, 4];
                        }
                        allowed.push({
                            target_id: target.id,
                            type: target.type,
                            title: target.title,
                            file_path: path,
                            attached: target.attached,
                        });
                        _b.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        allowed.sort(function (left, right) {
                            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.target_id, right.target_id);
                        });
                        return [2 /*return*/, (0, result_js_1.ok)(electronObservation_js_1.electronTargetListSchema.parse({
                                browser: discovery.version,
                                targets: allowed,
                                excluded: {
                                    unsupported_url: unsupportedUrl,
                                    non_page: nonPage,
                                },
                                limitations: __spreadArray(__spreadArray([
                                    "Every local file page exposed by the selected loopback CDP endpoint is eligible for listing."
                                ], (unconnectable === 0
                                    ? []
                                    : [
                                        "".concat(String(unconnectable), " otherwise allowed page target(s) lacked a validated direct CDP WebSocket and were excluded."),
                                    ]), true), (allowed.some(function (target) { return target.attached === null; })
                                    ? [
                                        "CDP discovery omitted attachment state for one or more targets; attached is reported as unknown.",
                                    ]
                                    : []), true),
                            }))];
                    case 6:
                        cause_1 = _b.sent();
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_1, "list_electron_targets"))];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    CdpElectronProvider.prototype.inspectPage = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var targetSession, cleanupFailure, result, discovery, target, _a, _b, _c, cause_2, cause_3, finalCancellation;
            var _d;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        _e.trys.push([0, 5, 6, 11]);
                        return [4 /*yield*/, (0, CdpEndpoint_js_1.discoverCdpEndpoint)(input.cdp_endpoint, "inspect_electron_page", options.signal)];
                    case 1:
                        discovery = _e.sent();
                        return [4 /*yield*/, authorizeTarget(discovery.targets, input.target_id)];
                    case 2:
                        target = _e.sent();
                        return [4 /*yield*/, (0, CdpTargetSession_js_1.openCdpTargetSession)(discovery, target, "inspect_electron_page", options.signal, undefined, __classPrivateFieldGet(this, _CdpElectronProvider_owner, "f"))];
                    case 3:
                        targetSession = _e.sent();
                        _a = result_js_1.ok;
                        _c = (_b = electronObservation_js_1.electronPageInspectionSchema).parse;
                        return [4 /*yield*/, (0, CdpElectronInspection_js_1.inspectCdpElectronPage)(__assign(__assign({ connection: targetSession.connection, sessionId: targetSession.sessionId, discovery: discovery, target: target, input: input }, (options.signal === undefined ? {} : { signal: options.signal })), (options.progress === undefined
                                ? {}
                                : { progress: options.progress })))];
                    case 4:
                        result = _a.apply(void 0, [_c.apply(_b, [_e.sent()])]);
                        return [3 /*break*/, 11];
                    case 5:
                        cause_2 = _e.sent();
                        result = (0, result_js_1.err)(providerError(cause_2, "inspect_electron_page"));
                        return [3 /*break*/, 11];
                    case 6:
                        if (!(targetSession !== undefined)) return [3 /*break*/, 10];
                        _e.label = 7;
                    case 7:
                        _e.trys.push([7, 9, , 10]);
                        return [4 /*yield*/, (0, CdpTargetSession_js_1.closeCdpTargetSession)(targetSession, ["Debugger", "Runtime", "Page"], options.signal, __classPrivateFieldGet(this, _CdpElectronProvider_owner, "f"))];
                    case 8:
                        _e.sent();
                        return [3 /*break*/, 10];
                    case 9:
                        cause_3 = _e.sent();
                        cleanupFailure =
                            cause_3 instanceof analysisErrorBase_js_1.AnalysisError
                                ? cause_3
                                : new providerCleanupError_js_1.ProviderCleanupError(providerIdentities_js_1.CDP_ELECTRON_PROVIDER_IDENTITY.id, [input.target_id], {
                                    reason: cause_3 instanceof Error ? cause_3.message : String(cause_3),
                                }, { operation: "inspect_electron_page", cause: cause_3 });
                        return [3 /*break*/, 10];
                    case 10: return [7 /*endfinally*/];
                    case 11:
                        finalCancellation = result.ok && ((_d = options.signal) === null || _d === void 0 ? void 0 : _d.aborted) === true
                            ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_electron_page", {
                                cause: options.signal.reason,
                                partialObservation: {
                                    kind: "electron-page-observation",
                                    inspection: result.value,
                                    cleanup: cleanupFailure === undefined
                                        ? "transport-closed"
                                        : "incomplete",
                                },
                            })
                            : undefined;
                        if (cleanupFailure !== undefined) {
                            if (finalCancellation !== undefined)
                                return [2 /*return*/, (0, result_js_1.err)((0, CdpTargetSessionOwner_js_1.bindCdpTransportCleanup)(cleanupFailure, (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(finalCancellation, cleanupFailure, "inspect_electron_page")))];
                            if (!result.ok)
                                return [2 /*return*/, (0, result_js_1.err)((0, CdpTargetSessionOwner_js_1.bindCdpTransportCleanup)(cleanupFailure, (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanupFailure, "inspect_electron_page")))];
                            return [2 /*return*/, (0, result_js_1.err)((0, CdpTargetSessionOwner_js_1.bindCdpTransportCleanup)(cleanupFailure, new providerCleanupError_js_1.ProviderCleanupError(providerIdentities_js_1.CDP_ELECTRON_PROVIDER_IDENTITY.id, cleanupFailure.cleanupResources, { cleanup_error: cleanupFailure.message }, {
                                    operation: "inspect_electron_page",
                                    cause: cleanupFailure,
                                    partialObservation: {
                                        kind: "electron-page-observation",
                                        inspection: result.value,
                                        cleanup: "incomplete",
                                    },
                                })))];
                        }
                        if (!result.ok)
                            return [2 /*return*/, result];
                        if (finalCancellation !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(finalCancellation)];
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return CdpElectronProvider;
}());
exports.CdpElectronProvider = CdpElectronProvider;
_CdpElectronProvider_owner = new WeakMap();
var authorizeTarget = function (targets, targetId) { return __awaiter(void 0, void 0, void 0, function () {
    var target, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                target = targets.find(function (_a) {
                    var id = _a.id;
                    return id === targetId;
                });
                if (target === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_found");
                _a = target.type !== "page";
                if (_a) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)(target.url)];
            case 1:
                _a = (_b.sent()) === undefined;
                _b.label = 2;
            case 2:
                if (_a)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                return [2 /*return*/, target];
        }
    });
}); };
var providerError = function (cause, operation) {
    return cause instanceof browserObservationError_js_1.BrowserObservationError && cause.operation !== operation
        ? new browserObservationError_js_1.BrowserObservationError(operation, cause.reason, { cause: cause })
        : cause instanceof analysisErrorBase_js_1.AnalysisError
            ? cause
            : new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.CDP_ELECTRON_PROVIDER_IDENTITY.id, operation, {
                cause: cause,
            });
};
