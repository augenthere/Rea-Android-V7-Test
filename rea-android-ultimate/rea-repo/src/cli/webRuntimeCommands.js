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
exports.registerWebRuntimeCommands = void 0;
var incur_1 = require("incur");
var webRuntime_js_1 = require("../composition/webRuntime.js");
var cliObservationOptions_js_1 = require("../cliObservationOptions.js");
var cliLogging_js_1 = require("../cliLogging.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** CLI progress exposes the actual armed point on stderr without corrupting JSON results. */
var runtimeProgress = {
    report: function (update) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            process.stderr.write("".concat(JSON.stringify({ rea_progress: update }), "\n"));
            return [2 /*return*/];
        });
    }); },
};
/** Register public equivalents of the two modular website runtime tools. */
var registerWebRuntimeCommands = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.observeWebExecution, {
        description: "Observe precise page execution; resets counters and temporarily disables optimization",
        args: incur_1.z.object({
            endpoint: incur_1.z.string().describe("Existing loopback browser CDP endpoint"),
            targetId: incur_1.z
                .string()
                .describe("Selected page target ID from list-browser-targets"),
        }),
        options: incur_1.z.object(__assign(__assign({}, cliObservationOptions_js_1.browserScopeOptions), { observationMs: (0, cliObservationOptions_js_1.observationDuration)(10000, 1) })),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "observe-web-execution", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var service;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                service = (0, webRuntime_js_1.createWebRuntimeService)();
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                        return service.observe({
                                            cdp_endpoint: args.endpoint,
                                            target_id: args.targetId,
                                            allowed_origins: options.allowedOrigins,
                                            observation_ms: options.observationMs,
                                        }, { progress: runtimeProgress, signal: signal });
                                    }, {
                                        close: function () { return __awaiter(void 0, void 0, void 0, function () {
                                            var _a, _b;
                                            return __generator(this, function (_c) {
                                                switch (_c.label) {
                                                    case 0: return [4 /*yield*/, ((_b = (_a = service.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a))];
                                                    case 1:
                                                        _c.sent();
                                                        return [2 /*return*/];
                                                }
                                            });
                                        }); },
                                    }, service.provider.identity().id, "observe_web_execution", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectWebEventListeners, {
        description: "Inspect native listener source locations on the first main-document CSS match",
        args: incur_1.z.object({
            endpoint: incur_1.z.string().describe("Existing loopback browser CDP endpoint"),
            targetId: incur_1.z
                .string()
                .describe("Selected page target ID from list-browser-targets"),
            selector: incur_1.z
                .string()
                .describe("Native CSS selector; inspect the first main-document match"),
        }),
        options: incur_1.z.object(__assign({}, cliObservationOptions_js_1.browserScopeOptions)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-web-event-listeners", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var service;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                service = (0, webRuntime_js_1.createWebRuntimeService)();
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                        return service.inspect({
                                            cdp_endpoint: args.endpoint,
                                            target_id: args.targetId,
                                            selector: args.selector,
                                            allowed_origins: options.allowedOrigins,
                                        }, { signal: signal });
                                    }, {
                                        close: function () { return __awaiter(void 0, void 0, void 0, function () {
                                            var _a, _b;
                                            return __generator(this, function (_c) {
                                                switch (_c.label) {
                                                    case 0: return [4 /*yield*/, ((_b = (_a = service.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a))];
                                                    case 1:
                                                        _c.sent();
                                                        return [2 /*return*/];
                                                }
                                            });
                                        }); },
                                    }, service.provider.identity().id, "inspect_web_event_listeners", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
exports.registerWebRuntimeCommands = registerWebRuntimeCommands;
