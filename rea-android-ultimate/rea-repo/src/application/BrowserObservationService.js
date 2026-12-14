"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareWebScreenshotEvidence = exports.captureWebScreenshot = exports.compareWebCaptureEvidence = exports.discoverWebMcpTools = exports.observeWebSession = exports.analyzeWebBundle = exports.inspectWebPage = exports.listBrowserTargets = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var BrowserEvidence_js_1 = require("./BrowserEvidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var ProviderOperationExecution_js_1 = require("./ProviderOperationExecution.js");
var browserObservationSchemas_js_1 = require("../domain/browserObservationSchemas.js");
/** List browser targets within the endpoint and origin scope in the request. */
var listBrowserTargets = function (browser_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([browser_1, input_1], args_1, true), void 0, function (browser, input, options) {
        var ready, result;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireBrowser(browser, "list_browser_targets");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("list_browser_targets"))];
                    return [4 /*yield*/, ready.value.listTargets(input, options)];
                case 1:
                    result = _b.sent();
                    return [2 /*return*/, result.ok
                            ? browserEvidence("list_browser_targets", input, result.value, ready.value.identity(), options)
                            : result];
            }
        });
    });
};
exports.listBrowserTargets = listBrowserTargets;
/** Inspect one page within the endpoint and origin scope in the request. */
var inspectWebPage = function (browser_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([browser_1, input_1], args_1, true), void 0, function (browser, input, options) {
        var ready, result;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireBrowser(browser, "inspect_web_page");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("inspect_web_page"))];
                    return [4 /*yield*/, ready.value.inspectPage(input, options)];
                case 1:
                    result = _b.sent();
                    if (!result.ok)
                        return [2 /*return*/, retainPageInspection(result.error, input, ready.value, "inspect_web_page")];
                    return [2 /*return*/, result.ok
                            ? browserEvidence("inspect_web_page", input, result.value, ready.value.identity(), options)
                            : result];
            }
        });
    });
};
exports.inspectWebPage = inspectWebPage;
/** Capture requested sources and derive static web-bundle evidence. */
var analyzeWebBundle = function (browser_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([browser_1, input_1], args_1, true), void 0, function (browser, input, options) {
        var ready, analyzed;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireBrowser(browser, "analyze_web_bundle");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("analyze_web_bundle"))];
                    return [4 /*yield*/, ready.value.analyzeBundle(input, options)];
                case 1:
                    analyzed = _b.sent();
                    if (!analyzed.ok)
                        return [2 /*return*/, retainPageInspection(analyzed.error, input, ready.value, "analyze_web_bundle")];
                    return [2 /*return*/, browserEvidence("analyze_web_bundle", input, analyzed.value, ready.value.identity(), options)];
            }
        });
    });
};
exports.analyzeWebBundle = analyzeWebBundle;
/** Observe navigation caused by external user actions during one armed window. */
var observeWebSession = function (browser_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([browser_1, input_1], args_1, true), void 0, function (browser, input, options) {
        var ready, observed;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireBrowser(browser, "observe_web_session");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("observe_web_session"))];
                    return [4 /*yield*/, ready.value.observeSession(input, options)];
                case 1:
                    observed = _b.sent();
                    return [2 /*return*/, observed.ok
                            ? browserEvidence("observe_web_session", input, observed.value, ready.value.identity(), options)
                            : observed];
            }
        });
    });
};
exports.observeWebSession = observeWebSession;
/** Discover WebMCP declarations without exposing an invocation surface. */
var discoverWebMcpTools = function (browser_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([browser_1, input_1], args_1, true), void 0, function (browser, input, options) {
        var ready, discovered;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireBrowser(browser, "discover_webmcp_tools");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("discover_webmcp_tools"))];
                    return [4 /*yield*/, ready.value.discoverWebMcpTools(input, options)];
                case 1:
                    discovered = _b.sent();
                    return [2 /*return*/, discovered.ok
                            ? browserEvidence("discover_webmcp_tools", input, discovered.value, ready.value.identity(), options)
                            : discovered];
            }
        });
    });
};
exports.discoverWebMcpTools = discoverWebMcpTools;
/** Compare two already-normalized web captures without external access. */
var compareWebCaptureEvidence = function (browser, input) { return __awaiter(void 0, void 0, void 0, function () {
    var ready, compared;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                ready = requireBrowser(browser, "compare_web_captures");
                if (!ready.ok)
                    return [2 /*return*/, ready];
                return [4 /*yield*/, ready.value.compareCaptures(input)];
            case 1:
                compared = _a.sent();
                return [2 /*return*/, compared.ok
                        ? (0, result_js_1.ok)((0, BrowserEvidence_js_1.createBrowserEvidence)("compare_web_captures", input, compared.value, ready.value.identity()))
                        : compared];
        }
    });
}); };
exports.compareWebCaptureEvidence = compareWebCaptureEvidence;
/** Capture one visible-viewport screenshot for the requested target. */
var captureWebScreenshot = function (browser_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([browser_1, input_1], args_1, true), void 0, function (browser, input, options) {
        var ready, captured;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireBrowser(browser, "capture_web_screenshot");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("capture_web_screenshot"))];
                    return [4 /*yield*/, ready.value.captureScreenshot(input, options)];
                case 1:
                    captured = _b.sent();
                    return [2 /*return*/, captured.ok
                            ? browserEvidence("capture_web_screenshot", input, captured.value, ready.value.identity(), options)
                            : captured];
            }
        });
    });
};
exports.captureWebScreenshot = captureWebScreenshot;
/** Compare two self-verifying PNG artifacts without external access. */
var compareWebScreenshotEvidence = function (browser, input) { return __awaiter(void 0, void 0, void 0, function () {
    var ready, compared;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                ready = requireBrowser(browser, "compare_web_screenshots");
                if (!ready.ok)
                    return [2 /*return*/, ready];
                return [4 /*yield*/, ready.value.compareScreenshots(input)];
            case 1:
                compared = _a.sent();
                return [2 /*return*/, compared.ok
                        ? (0, result_js_1.ok)((0, BrowserEvidence_js_1.createBrowserEvidence)("compare_web_screenshots", input, compared.value, ready.value.identity()))
                        : compared];
        }
    });
}); };
exports.compareWebScreenshotEvidence = compareWebScreenshotEvidence;
var requireBrowser = function (browser, operation) {
    return browser === undefined
        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rea-cdp-browser", operation, "browser observation provider is not configured"))
        : (0, result_js_1.ok)(browser);
};
var browserEvidence = function (operation, input, result, provider, options) {
    var json = jsonValue_js_1.jsonValueSchema.safeParse(result);
    if (!json.success)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Browser provider returned non-JSON observation data.", {
            cause: json.error,
        }));
    return (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, BrowserEvidence_js_1.createBrowserEvidence)(operation, input, result, provider), options.signal);
};
/** Convert a provider-retained page capture without claiming bundle analysis completed. */
var retainPageInspection = function (error, input, provider, errorOperation) {
    var partial = error.partialObservation;
    if (partial === undefined ||
        "evidence_id" in partial ||
        !("target" in partial) ||
        !("network" in partial) ||
        !("capture_window" in partial))
        return (0, result_js_1.err)(error);
    var inspection = browserObservationSchemas_js_1.webPageInspectionSchema.safeParse(partial);
    if (!inspection.success) {
        if (error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(errorOperation, "Browser provider retained a malformed completed page inspection.", { cause: inspection.error }));
        return (0, result_js_1.err)(error);
    }
    var pageInput = "fetch_source_maps" in input
        ? (function (_a) {
            var _fetchSourceMaps = _a.fetch_source_maps, page = __rest(_a, ["fetch_source_maps"]);
            return page;
        })(input)
        : input;
    error.partialObservation = (0, BrowserEvidence_js_1.createBrowserEvidence)("inspect_web_page", pageInput, inspection.data, provider.identity());
    return (0, result_js_1.err)(error);
};
