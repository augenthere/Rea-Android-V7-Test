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
var _CdpBrowserProvider_instances, _CdpBrowserProvider_owner, _CdpBrowserProvider_capture;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpBrowserProvider = void 0;
var browserObservation_js_1 = require("../domain/browserObservation.js");
var browserObservationSchemas_js_1 = require("../domain/browserObservationSchemas.js");
var webBundleAnalyzer_js_1 = require("../domain/webBundleAnalyzer.js");
var webBundleAnalysis_js_1 = require("../domain/webBundleAnalysis.js");
var browserSession_js_1 = require("../domain/browserSession.js");
var webMcpDiscovery_js_1 = require("../domain/webMcpDiscovery.js");
var browserCaptureComparison_js_1 = require("../domain/browserCaptureComparison.js");
var webScreenshot_js_1 = require("../domain/webScreenshot.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var CdpEndpoint_js_1 = require("./CdpEndpoint.js");
var CdpTargetSession_js_1 = require("./CdpTargetSession.js");
var CdpPageCapture_js_1 = require("./CdpPageCapture.js");
var WebSourceMapFetcher_js_1 = require("./WebSourceMapFetcher.js");
var CdpAuthorizedTarget_js_1 = require("./CdpAuthorizedTarget.js");
var CdpObservationSession_js_1 = require("./CdpObservationSession.js");
var CdpWebMcpDiscovery_js_1 = require("./CdpWebMcpDiscovery.js");
var CdpScreenshot_js_1 = require("./CdpScreenshot.js");
var PngVisualDiff_js_1 = require("./PngVisualDiff.js");
var providerIdentities_js_1 = require("./providerIdentities.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var CdpTargetSessionOwner_js_1 = require("./CdpTargetSessionOwner.js");
var CLEANUP_DOMAINS = [
    "Network",
    "Debugger",
    "Runtime",
    "Page",
    "WebMCP",
];
/** Passive browser observation through a selected user-owned CDP endpoint. */
var CdpBrowserProvider = /** @class */ (function () {
    function CdpBrowserProvider() {
        _CdpBrowserProvider_instances.add(this);
        _CdpBrowserProvider_owner.set(this, new CdpTargetSessionOwner_js_1.CdpTargetSessionOwner());
    }
    CdpBrowserProvider.prototype.close = function () {
        return __classPrivateFieldGet(this, _CdpBrowserProvider_owner, "f").close();
    };
    CdpBrowserProvider.prototype.identity = function () {
        return providerIdentities_js_1.CDP_BROWSER_PROVIDER_IDENTITY;
    };
    CdpBrowserProvider.prototype.listTargets = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var endpoint, discovery, selected, cause_1;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        return [4 /*yield*/, (0, CdpTargetSession_js_1.openCdpEndpoint)(input.cdp_endpoint, "list_browser_targets", options.signal, undefined, __classPrivateFieldGet(this, _CdpBrowserProvider_owner, "f"))];
                    case 1:
                        endpoint = _a.sent();
                        if (!(endpoint.connection !== undefined)) return [3 /*break*/, 3];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CdpBrowserProvider_owner, "f").finish(endpoint.connection)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        discovery = endpoint.discovery;
                        selected = selectTargets(discovery, input.allowed_origins.length === 0
                            ? undefined
                            : new Set(input.allowed_origins));
                        return [2 /*return*/, (0, result_js_1.ok)(browserObservationSchemas_js_1.browserTargetListSchema.parse({
                                browser: discovery.version,
                                targets: selected.allowed,
                                excluded: selected.excluded,
                                limitations: __spreadArray(__spreadArray([
                                    input.allowed_origins.length === 0
                                        ? "All page targets with supported HTTP(S) URLs are listed."
                                        : "Only page targets whose current URL matches an explicitly requested exact origin are listed."
                                ], (selected.unconnectable === 0
                                    ? []
                                    : [
                                        "".concat(String(selected.unconnectable), " otherwise allowed page target(s) lacked a validated direct CDP WebSocket and were excluded."),
                                    ]), true), (selected.allowed.some(function (target) { return target.attached === null; })
                                    ? [
                                        "CDP discovery omitted attachment state for one or more targets; attached is reported as unknown.",
                                    ]
                                    : []), true),
                            }))];
                    case 4:
                        cause_1 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_1, "list_browser_targets", options.signal))];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    CdpBrowserProvider.prototype.inspectPage = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var captured, cause_2;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CdpBrowserProvider_instances, "m", _CdpBrowserProvider_capture).call(this, input, options, "inspect_web_page")];
                    case 1:
                        captured = _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)(browserObservationSchemas_js_1.webPageInspectionSchema.parse(captured.inspection))];
                    case 2:
                        cause_2 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_2, "inspect_web_page", options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CdpBrowserProvider.prototype.analyzeBundle = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var captured, sourceMaps, _a, cause_3;
            var _b;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 5, , 6]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CdpBrowserProvider_instances, "m", _CdpBrowserProvider_capture).call(this, input, options, "analyze_web_bundle")];
                    case 1:
                        captured = _c.sent();
                        if (!input.fetch_source_maps) return [3 /*break*/, 3];
                        return [4 /*yield*/, (0, WebSourceMapFetcher_js_1.fetchWebSourceMaps)(captured.sourceMapRequests, __assign(__assign({}, input), { allowed_origins: input.allowed_origins.length > 0
                                    ? input.allowed_origins
                                    : [captured.inspection.target.origin] }), options.signal)];
                    case 2:
                        _a = _c.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = undefined;
                        _c.label = 4;
                    case 4:
                        sourceMaps = _a;
                        return [2 /*return*/, (0, result_js_1.ok)(webBundleAnalysis_js_1.webBundleAnalysisSchema.parse((0, webBundleAnalyzer_js_1.analyzeCapturedWebBundle)(captured.inspection, sourceMaps)))];
                    case 5:
                        cause_3 = _c.sent();
                        // fetchWebSourceMaps rethrows the exact abort reason. Preserve cancellation
                        // even when a caller supplied an AnalysisError as that reason.
                        if (((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true && cause_3 === options.signal.reason) {
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("analyze_web_bundle", __assign({ cause: cause_3 }, (captured === undefined
                                    ? {}
                                    : { partialObservation: captured.inspection }))))];
                        }
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_3, "analyze_web_bundle", options.signal))];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    CdpBrowserProvider.prototype.observeSession = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var _a, _b, _c, cause_4;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 2, , 3]);
                        _a = result_js_1.ok;
                        _c = (_b = browserSession_js_1.webObservationSessionSchema).parse;
                        return [4 /*yield*/, withTargetSession(input, "observe_web_session", options, CdpObservationSession_js_1.observeCdpSession, __classPrivateFieldGet(this, _CdpBrowserProvider_owner, "f"))];
                    case 1: return [2 /*return*/, _a.apply(void 0, [_c.apply(_b, [_d.sent()])])];
                    case 2:
                        cause_4 = _d.sent();
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_4, "observe_web_session", options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CdpBrowserProvider.prototype.discoverWebMcpTools = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var _a, _b, _c, cause_5;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 2, , 3]);
                        _a = result_js_1.ok;
                        _c = (_b = webMcpDiscovery_js_1.webMcpDiscoverySchema).parse;
                        return [4 /*yield*/, withTargetSession(input, "discover_webmcp_tools", options, CdpWebMcpDiscovery_js_1.discoverWebMcp, __classPrivateFieldGet(this, _CdpBrowserProvider_owner, "f"))];
                    case 1: return [2 /*return*/, _a.apply(void 0, [_c.apply(_b, [_d.sent()])])];
                    case 2:
                        cause_5 = _d.sent();
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_5, "discover_webmcp_tools", options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CdpBrowserProvider.prototype.compareCaptures = function (input) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                try {
                    return [2 /*return*/, (0, result_js_1.ok)(browserCaptureComparison_js_1.browserCaptureComparisonSchema.parse((0, browserCaptureComparison_js_1.compareBrowserCaptures)(input)))];
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)(providerError(cause, "compare_web_captures"))];
                }
                return [2 /*return*/];
            });
        });
    };
    CdpBrowserProvider.prototype.captureScreenshot = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var _a, _b, _c, cause_6;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 2, , 3]);
                        _a = result_js_1.ok;
                        _c = (_b = webScreenshot_js_1.webScreenshotSchema).parse;
                        return [4 /*yield*/, withTargetSession(input, "capture_web_screenshot", options, CdpScreenshot_js_1.captureCdpScreenshot, __classPrivateFieldGet(this, _CdpBrowserProvider_owner, "f"))];
                    case 1: return [2 /*return*/, _a.apply(void 0, [_c.apply(_b, [_d.sent()])])];
                    case 2:
                        cause_6 = _d.sent();
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_6, "capture_web_screenshot", options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CdpBrowserProvider.prototype.compareScreenshots = function (input) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                try {
                    return [2 /*return*/, (0, result_js_1.ok)(webScreenshot_js_1.webScreenshotDiffSchema.parse((0, PngVisualDiff_js_1.comparePngScreenshots)(input)))];
                }
                catch (cause) {
                    if (cause instanceof TypeError)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("compare_web_screenshots", { cause: cause }, [
                                { path: [], reason: "invalid_format", message: cause.message },
                            ]))];
                    return [2 /*return*/, (0, result_js_1.err)(providerError(cause, "compare_web_screenshots"))];
                }
                return [2 /*return*/];
            });
        });
    };
    return CdpBrowserProvider;
}());
exports.CdpBrowserProvider = CdpBrowserProvider;
_CdpBrowserProvider_owner = new WeakMap(), _CdpBrowserProvider_instances = new WeakSet(), _CdpBrowserProvider_capture = function _CdpBrowserProvider_capture(input, options, operation) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, withTargetSession(input, operation, options, function (session) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, (0, CdpPageCapture_js_1.capturePage)(__assign(__assign({}, session), { operation: operation }))];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    }); }); }, __classPrivateFieldGet(this, _CdpBrowserProvider_owner, "f"), function (captured) { return captured.inspection; })];
                case 1: return [2 /*return*/, _a.sent()];
            }
        });
    });
};
/** Authorize one discovered target, run work in its session, and close REA's socket. */
var withTargetSession = function (input, operation, options, work, owner, partialObservation) { return __awaiter(void 0, void 0, void 0, function () {
    var endpoint, targetSession, outcome, cleanupFailure, target, scopedInput, _a, _b, cause_7, cause_8;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0: return [4 /*yield*/, (0, CdpTargetSession_js_1.openCdpEndpoint)(input.cdp_endpoint, operation, options.signal, undefined, owner)];
            case 1:
                endpoint = _d.sent();
                _d.label = 2;
            case 2:
                _d.trys.push([2, 8, , 9]);
                target = authorizeTarget(endpoint.discovery, input);
                scopedInput = scopeToTargetOrigin(input, target);
                if (!(endpoint.connection === undefined)) return [3 /*break*/, 4];
                return [4 /*yield*/, (0, CdpTargetSession_js_1.openCdpTargetSession)(endpoint.discovery, target, operation, options.signal, undefined, owner)];
            case 3:
                _a = _d.sent();
                return [3 /*break*/, 6];
            case 4: return [4 /*yield*/, (0, CdpTargetSession_js_1.attachCdpTargetSession)(endpoint.connection, target, operation, options.signal, owner)];
            case 5:
                _a = _d.sent();
                _d.label = 6;
            case 6:
                targetSession = _a;
                _b = result_js_1.ok;
                return [4 /*yield*/, work(__assign(__assign({ connection: targetSession.connection, sessionId: targetSession.sessionId, discovery: endpoint.discovery, target: target, input: scopedInput }, (options.signal === undefined ? {} : { signal: options.signal })), (options.progress === undefined
                        ? {}
                        : { progress: options.progress })))];
            case 7:
                outcome = _b.apply(void 0, [_d.sent()]);
                return [3 /*break*/, 9];
            case 8:
                cause_7 = _d.sent();
                outcome = (0, result_js_1.err)(cause_7);
                return [3 /*break*/, 9];
            case 9:
                _d.trys.push([9, 14, , 15]);
                if (!(targetSession !== undefined)) return [3 /*break*/, 11];
                return [4 /*yield*/, (0, CdpTargetSession_js_1.closeCdpTargetSession)(targetSession, CLEANUP_DOMAINS, options.signal, owner)];
            case 10:
                _d.sent();
                _d.label = 11;
            case 11:
                if (!(endpoint.connection !== undefined &&
                    endpoint.connection !== (targetSession === null || targetSession === void 0 ? void 0 : targetSession.connection))) return [3 /*break*/, 13];
                return [4 /*yield*/, owner.finish(endpoint.connection)];
            case 12:
                _d.sent();
                _d.label = 13;
            case 13: return [3 /*break*/, 15];
            case 14:
                cause_8 = _d.sent();
                cleanupFailure =
                    cause_8 instanceof analysisErrorBase_js_1.AnalysisError
                        ? cause_8
                        : new providerCleanupError_js_1.ProviderCleanupError("rea-cdp-browser", [input.target_id], { reason: cause_8 instanceof Error ? cause_8.message : String(cause_8) }, { operation: operation, cause: cause_8 });
                return [3 /*break*/, 15];
            case 15:
                if (outcome.ok && ((_c = options.signal) === null || _c === void 0 ? void 0 : _c.aborted) === true)
                    outcome = (0, result_js_1.err)(partialObservation === undefined
                        ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                            cause: options.signal.reason,
                        })
                        : new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                            cause: options.signal.reason,
                            partialObservation: partialObservation(outcome.value),
                        }));
                if (cleanupFailure !== undefined) {
                    if (!outcome.ok && outcome.error instanceof analysisErrorBase_js_1.AnalysisError)
                        throw (0, CdpTargetSessionOwner_js_1.bindCdpTransportCleanup)(cleanupFailure, (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(outcome.error, cleanupFailure, operation));
                    if (!outcome.ok)
                        throw new AggregateError([outcome.error, cleanupFailure], "CDP operation ".concat(operation, " failed and cleanup remains incomplete."), { cause: outcome.error });
                    throw (0, CdpTargetSessionOwner_js_1.bindCdpTransportCleanup)(cleanupFailure, new providerCleanupError_js_1.ProviderCleanupError("rea-cdp-browser", cleanupFailure.cleanupResources, { cleanup_error: cleanupFailure.message }, __assign({ operation: operation, cause: cleanupFailure }, (partialObservation === undefined
                        ? {}
                        : { partialObservation: partialObservation(outcome.value) }))));
                }
                if (!outcome.ok)
                    throw outcome.error;
                return [2 /*return*/, outcome.value];
        }
    });
}); };
var selectTargets = function (discovery, allowedOrigins) {
    var allowed = [];
    var disallowedOrigin = 0;
    var unsupportedUrl = 0;
    var nonPage = 0;
    var unconnectable = 0;
    for (var _i = 0, _a = discovery.targets; _i < _a.length; _i++) {
        var target = _a[_i];
        if (target.type !== "page") {
            nonPage += 1;
            continue;
        }
        var url = (0, browserObservation_js_1.sanitizeBrowserUrl)(target.url);
        if (url.origin === null) {
            unsupportedUrl += 1;
            continue;
        }
        if (allowedOrigins !== undefined && !allowedOrigins.has(url.origin)) {
            disallowedOrigin += 1;
            continue;
        }
        if (!(0, CdpEndpoint_js_1.hasCdpTargetWebSocket)(discovery, target)) {
            unconnectable += 1;
            continue;
        }
        allowed.push({
            target_id: target.id,
            type: target.type,
            title: target.title,
            url: url.url,
            origin: url.origin,
            attached: target.attached,
        });
    }
    allowed.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.target_id, right.target_id);
    });
    return {
        allowed: allowed,
        excluded: {
            disallowed_origin: disallowedOrigin,
            unsupported_url: unsupportedUrl,
            non_page: nonPage,
        },
        unconnectable: unconnectable,
    };
};
var authorizeTarget = function (discovery, input) {
    return (0, CdpAuthorizedTarget_js_1.authorizeCdpTarget)(discovery, input, "inspect_web_page").target;
};
var scopeToTargetOrigin = function (input, target) {
    if (input.allowed_origins.length > 0)
        return input;
    var origin = (0, browserObservation_js_1.sanitizeBrowserUrl)(target.url).origin;
    if (origin === null)
        throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
    return __assign(__assign({}, input), { allowed_origins: [origin] });
};
var providerError = function (cause, operation, signal) {
    return cause instanceof browserObservationError_js_1.BrowserObservationError && cause.operation !== operation
        ? new browserObservationError_js_1.BrowserObservationError(operation, cause.reason, { cause: cause })
        : cause instanceof analysisErrorBase_js_1.AnalysisError
            ? cause
            : (signal === null || signal === void 0 ? void 0 : signal.aborted) === true
                ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause })
                : new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.CDP_BROWSER_PROVIDER_IDENTITY.id, operation, {
                    cause: cause,
                });
};
