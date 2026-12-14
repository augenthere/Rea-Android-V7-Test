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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerBrowserTools = void 0;
var OptionalObservationProviders_js_1 = require("../application/OptionalObservationProviders.js");
var result_js_1 = require("../domain/result.js");
var BrowserObservationService_js_1 = require("../application/BrowserObservationService.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
/** Register browser tools with execution-time provider diagnostics. */
// oxlint-disable-next-line max-lines-per-function -- direct SDK calls retain each schema-handler type correlation.
var registerBrowserTools = function (server, options) {
    var registration = __assign(__assign({}, options), { delivery: server.delivery, server: server });
    var listContract = (0, toolContracts_js_1.toolContract)("list_browser_targets");
    var inspectContract = (0, toolContracts_js_1.toolContract)("inspect_web_page");
    var analyzeContract = (0, toolContracts_js_1.toolContract)("analyze_web_bundle");
    var sessionContract = (0, toolContracts_js_1.toolContract)("observe_web_session");
    var webMcpContract = (0, toolContracts_js_1.toolContract)("discover_webmcp_tools");
    var captureDiffContract = (0, toolContracts_js_1.toolContract)("compare_web_captures");
    var screenshotContract = (0, toolContracts_js_1.toolContract)("capture_web_screenshot");
    var screenshotDiffContract = (0, toolContracts_js_1.toolContract)("compare_web_screenshots");
    server.registerTool(listContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(listContract), function (input, context) {
        return runBrowserTool(registration, listContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal;
            return (0, BrowserObservationService_js_1.listBrowserTargets)(options.browser, parsed, {
                signal: signal,
            });
        });
    });
    server.registerTool(inspectContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(inspectContract), function (input, context) {
        return runBrowserTool(registration, inspectContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal, progress = _a.progress;
            return (0, BrowserObservationService_js_1.inspectWebPage)(options.browser, parsed, { signal: signal, progress: progress });
        });
    });
    server.registerTool(analyzeContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(analyzeContract), function (input, context) {
        return runBrowserTool(registration, analyzeContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal, progress = _a.progress;
            return (0, BrowserObservationService_js_1.analyzeWebBundle)(options.browser, parsed, {
                signal: signal,
                progress: progress,
            });
        });
    });
    server.registerTool(sessionContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(sessionContract), function (input, context) {
        return runBrowserTool(registration, sessionContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal, progress = _a.progress;
            return (0, BrowserObservationService_js_1.observeWebSession)(options.browser, parsed, {
                signal: signal,
                progress: progress,
            });
        });
    });
    server.registerTool(webMcpContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(webMcpContract), function (input, context) {
        return runBrowserTool(registration, webMcpContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal, progress = _a.progress;
            return (0, BrowserObservationService_js_1.discoverWebMcpTools)(options.browser, parsed, {
                signal: signal,
                progress: progress,
            });
        });
    });
    server.registerTool(captureDiffContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(captureDiffContract), function (input, context) {
        return runBrowserTool(registration, captureDiffContract, { input: input, context: context }, function (parsed) { return (0, BrowserObservationService_js_1.compareWebCaptureEvidence)(options.browser, parsed); });
    });
    server.registerTool(screenshotContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(screenshotContract), function (input, context) {
        return runBrowserTool(registration, screenshotContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal, progress = _a.progress;
            return (0, BrowserObservationService_js_1.captureWebScreenshot)(options.browser, parsed, {
                signal: signal,
                progress: progress,
            });
        });
    });
    server.registerTool(screenshotDiffContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(screenshotDiffContract), function (input, context) {
        return runBrowserTool(registration, screenshotDiffContract, { input: input, context: context }, function (parsed) { return (0, BrowserObservationService_js_1.compareWebScreenshotEvidence)(options.browser, parsed); });
    });
};
exports.registerBrowserTools = registerBrowserTools;
var runBrowserTool = function (options, contract, request, execute) { return __awaiter(void 0, void 0, void 0, function () {
    var input, context;
    return __generator(this, function (_a) {
        input = request.input, context = request.context;
        if (options.loadFailure !== undefined)
            return [2 /*return*/, options.delivery.toCallToolResult((0, result_js_1.err)((0, OptionalObservationProviders_js_1.optionalProviderUnavailable)(options.loadFailure, contract.name)), contract)];
        return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(options.server, options.withAdmittedAnalysis, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                var result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(options.logger, contract.name, function () {
                                return execute(input, {
                                    signal: context.mcpReq.signal,
                                    progress: (0, mcpProgress_js_1.mcpProgressReporter)(context),
                                });
                            })];
                        case 1:
                            result = _a.sent();
                            return [2 /*return*/, (0, contractToolHandler_js_1.deliverEvidenceResult)(options.server, result, contract, options.recordEvidence)];
                    }
                });
            }); })];
    });
}); };
