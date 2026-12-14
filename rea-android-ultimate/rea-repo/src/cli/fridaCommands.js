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
exports.registerFridaCommands = void 0;
var incur_1 = require("incur");
var FridaInstrumentationService_js_1 = require("../application/frida/FridaInstrumentationService.js");
var FridaInstrumentationManager_js_1 = require("../frida/FridaInstrumentationManager.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var fridaToolContracts_js_1 = require("../contracts/fridaToolContracts.js");
var fridaRemoteAddress_js_1 = require("../contracts/fridaRemoteAddress.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
/** Register Frida discovery and one-shot instrumentation CLI operations. */
var registerFridaCommands = function (cli, logger, provider) {
    if (provider === void 0) { provider = new FridaInstrumentationManager_js_1.FridaInstrumentationManager(); }
    var service = new FridaInstrumentationService_js_1.FridaInstrumentationService(provider);
    // CLI calls own a disposable provider; MCP retains its shared provider until
    // server shutdown. Await cleanup here, including failed startup resources.
    var withProviderCleanup = function (operation) { return __awaiter(void 0, void 0, void 0, function () {
        var result, cause_1, cleanup;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, operation()];
                case 1:
                    result = _a.sent();
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, provider.closeAll()];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_1 = _a.sent();
                    cleanup = new providerCleanupError_js_1.ProviderCleanupError("frida", ["Frida sessions or connections"], result.ok
                        ? { partial_observation: jsonValue_js_1.jsonValueSchema.parse(result.value) }
                        : {}, { cause: cause_1, operation: "frida_cleanup" });
                    return [2 /*return*/, (0, result_js_1.err)(result.ok
                            ? cleanup
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanup, "frida_cleanup"))];
                case 5: return [2 /*return*/, result.ok ? result : (0, result_js_1.err)((0, FridaInstrumentationService_js_1.withRecoveredFridaCleanup)(result.error))];
            }
        });
    }); };
    var remoteOptions = incur_1.z.object({
        remoteAddress: incur_1.z
            .string()
            .min(1)
            .max(2048)
            .refine(fridaRemoteAddress_js_1.isValidFridaRemoteAddress)
            .optional()
            .describe("Remote Frida host address, optionally with a port"),
        fridaServer: incur_1.z
            .string()
            .min(1)
            .max(2048)
            .optional()
            .describe("On-device frida-server host:port (e.g. 127.0.0.1:27042). Implies a remote connection to the local device's frida-server."),
        token: incur_1.z.string().min(1).optional().describe("Remote authentication token"),
        certificate: incur_1.z
            .string()
            .min(1)
            .optional()
            .describe("Remote TLS certificate"),
        origin: incur_1.z.string().min(1).optional().describe("Remote connection origin"),
        keepaliveInterval: incur_1.z
            .number()
            .int()
            .positive()
            .optional()
            .describe(fridaToolContracts_js_1.FRIDA_KEEPALIVE_INTERVAL_DESCRIPTION),
    });
    var remoteFrom = function (options) {
        var _a;
        var address = (_a = options.fridaServer) !== null && _a !== void 0 ? _a : options.remoteAddress;
        return address === undefined
            ? undefined
            : __assign(__assign(__assign(__assign({ address: address }, (options.token === undefined ? {} : { token: options.token })), (options.certificate === undefined
                ? {}
                : { certificate: options.certificate })), (options.origin === undefined ? {} : { origin: options.origin })), (options.keepaliveInterval === undefined
                ? {}
                : { keepaliveInterval: options.keepaliveInterval }));
    };
    var remoteAddressRequired = function (options) {
        return options.remoteAddress !== undefined ||
            options.fridaServer !== undefined ||
            (options.token === undefined &&
                options.certificate === undefined &&
                options.origin === undefined &&
                options.keepaliveInterval === undefined);
    };
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listFridaDevices, {
        description: "List local Frida devices and an optional remote endpoint",
        args: incur_1.z.object({}),
        options: remoteOptions.refine(remoteAddressRequired, "Remote credentials and connection options require remoteAddress or fridaServer"),
        run: function (_a) {
            var options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.listFridaDevices, function () { return __awaiter(void 0, void 0, void 0, function () {
                var result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, withProviderCleanup(function () {
                                return service.listDevices(remoteFrom(options));
                            })];
                        case 1:
                            result = _a.sent();
                            return [2 /*return*/, result.ok
                                    ? {
                                        devices: result.value.devices,
                                        cleanup_error: result.value.cleanupError,
                                    }
                                    : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                    }
                });
            }); });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listFridaProcesses, {
        description: "List processes visible through a Frida device",
        args: incur_1.z.object({}),
        options: remoteOptions
            .extend({
            deviceId: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Frida device identifier"),
        })
            .refine(function (options) {
            return options.remoteAddress === undefined &&
                options.fridaServer === undefined ||
                options.deviceId === undefined;
        }, "Choose either deviceId or remoteAddress/fridaServer, not both")
            .refine(remoteAddressRequired, "Remote credentials and connection options require remoteAddress or fridaServer"),
        run: function (_a) {
            var options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.listFridaProcesses, function () { return __awaiter(void 0, void 0, void 0, function () {
                var remote, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            remote = remoteFrom(options);
                            return [4 /*yield*/, withProviderCleanup(function () {
                                    var _a;
                                    return service.listProcesses(remote === undefined
                                        ? { deviceId: (_a = options.deviceId) !== null && _a !== void 0 ? _a : "local" }
                                        : { remote: remote });
                                })];
                        case 1:
                            result = _a.sent();
                            return [2 /*return*/, result.ok
                                    ? {
                                        device_id: result.value.deviceId,
                                        processes: result.value.processes,
                                        cleanup_error: result.value.cleanupError,
                                    }
                                    : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                    }
                });
            }); });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.instrumentWithFrida, {
        description: "Run one Frida script against a selected process and detach",
        args: incur_1.z.object({
            mode: incur_1.z
                .enum(["attach", "spawn"])
                .describe("Attach to a PID or spawn a program"),
            target: incur_1.z
                .string()
                .min(1)
                .describe("Process ID for attach or program path for spawn"),
        }),
        options: remoteOptions
            .extend({
            deviceId: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Frida device identifier"),
            script: incur_1.z.string().optional().describe("Inline JavaScript to load"),
            scriptFile: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Path to JavaScript source file"),
            argument: incur_1.z
                .array(incur_1.z.string())
                .optional()
                .describe("Arguments passed to a spawned target"),
            durationMs: incur_1.z
                .number()
                .int()
                .min(0)
                .max(60000)
                .default(1000)
                .describe("Instrumentation duration in milliseconds"),
        })
            .refine(function (options) {
            return options.remoteAddress === undefined &&
                options.fridaServer === undefined ||
                options.deviceId === undefined;
        }, "Choose either deviceId or remoteAddress/fridaServer, not both")
            .refine(remoteAddressRequired, "Remote credentials and connection options require remoteAddress"),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.instrumentWithFrida, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var remote, selected, targetInput, result;
                    var _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                if (args.mode === "attach" && options.argument !== undefined)
                                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError(cliCommandNames_js_1.CLI_COMMANDS.instrumentWithFrida, undefined, [
                                            {
                                                path: ["argument"],
                                                reason: "invalid_value",
                                                message: "--argument is only valid in spawn mode; remove it when attaching to a process.",
                                            },
                                        ]))];
                                if ((options.script === undefined) ===
                                    (options.scriptFile === undefined))
                                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError(cliCommandNames_js_1.CLI_COMMANDS.instrumentWithFrida, undefined, [
                                            {
                                                path: ["script"],
                                                reason: "invalid_value",
                                                message: "Provide exactly one of --script or --script-file.",
                                            },
                                        ]))];
                                remote = remoteFrom(options);
                                selected = remote === undefined
                                    ? { deviceId: (_a = options.deviceId) !== null && _a !== void 0 ? _a : "local" }
                                    : { remote: remote };
                                targetInput = args.mode === "attach"
                                    ? /^[1-9][0-9]*$/u.test(args.target) &&
                                        Number.isSafeInteger(Number(args.target)) &&
                                        Number(args.target) > 0
                                        ? __assign(__assign({}, selected), { mode: "attach", pid: Number(args.target) }) : undefined
                                    : __assign(__assign(__assign({}, selected), { mode: "spawn", program: args.target }), (options.argument === undefined
                                        ? {}
                                        : { argv: options.argument }));
                                if (targetInput === undefined)
                                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError(cliCommandNames_js_1.CLI_COMMANDS.instrumentWithFrida, undefined, [
                                            {
                                                path: ["target"],
                                                reason: "invalid_value",
                                                message: "attach mode needs a positive integer process ID.",
                                            },
                                        ]))];
                                return [4 /*yield*/, withProviderCleanup(function () {
                                        var _a;
                                        return service.instrument(__assign(__assign({}, targetInput), { source: options.scriptFile === undefined
                                                ? { sourceKind: "inline", source: (_a = options.script) !== null && _a !== void 0 ? _a : "" }
                                                : { sourceKind: "file", path: options.scriptFile }, durationMs: options.durationMs }), signal);
                                    })];
                            case 1:
                                result = _b.sent();
                                if (!result.ok)
                                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                                if (result.value.cleanupError !== null)
                                    process.exitCode = 1;
                                return [2 /*return*/, {
                                        evidence: result.value.evidence,
                                        cleanup_error: result.value.cleanupError,
                                    }];
                        }
                    });
                }); });
            });
        },
    });
};
exports.registerFridaCommands = registerFridaCommands;
