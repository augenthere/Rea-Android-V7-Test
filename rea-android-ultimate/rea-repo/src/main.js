#!/usr/bin/env node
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
exports.runEntrypoint = exports.run = void 0;
var snapshotEnvironment_js_1 = require("./process/snapshotEnvironment.js");
var CurrentEntrypointPath_js_1 = require("./process/CurrentEntrypointPath.js");
var node_url_1 = require("node:url");
var node_fs_1 = require("node:fs");
var stdio_1 = require("@modelcontextprotocol/server/stdio");
var parseConfig_js_1 = require("./config/parseConfig.js");
var binary_js_1 = require("./composition/binary.js");
var logger_js_1 = require("./logger.js");
var analysisErrorProjection_js_1 = require("./domain/analysisErrorProjection.js");
var messages_js_1 = require("./main/messages.js");
var startup_js_1 = require("./main/startup.js");
var transport_js_1 = require("./main/transport.js");
var optionalObservationProviders_js_1 = require("./composition/optionalObservationProviders.js");
var toolResult_js_1 = require("./server/toolResult.js");
var shutdown_js_1 = require("./main/shutdown.js");
var processShutdown_js_1 = require("./main/processShutdown.js");
var runtimeDependencies = function () { return ({
    env: process.env,
    serve: stdio_1.serveStdio,
    writeStderr: function (text) { return process.stderr.write(text); },
    setExitCode: function (code) {
        process.exitCode = code;
    },
    registerShutdown: processShutdown_js_1.registerProcessShutdown,
}); };
/**
 * Start the long-lived MCP adapter and install idempotent shutdown handlers.
 * The adapter owns its BinarySession for the process lifetime; EOF and process
 * signals close bridge resources without assuming ownership of the Hopper app.
 */
var run = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (dependencies) {
        var environment, config, logger, serverLogger, session, opened, transport;
        var _a;
        if (dependencies === void 0) { dependencies = runtimeDependencies(); }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(dependencies.env);
                    config = (0, parseConfig_js_1.parseConfig)(environment);
                    if (!config.ok) {
                        dependencies.writeStderr("".concat((0, analysisErrorProjection_js_1.projectAnalysisError)(config.error).message, "\n"));
                        return [2 /*return*/, 1];
                    }
                    logger = (0, logger_js_1.createLogger)("mcp", config.value.logLevel);
                    serverLogger = logger.child({ layer: "server" });
                    session = (0, binary_js_1.createBinarySession)(config.value, logger, environment);
                    return [4 /*yield*/, (0, startup_js_1.openInitialTarget)(session, config.value, serverLogger, dependencies.writeStderr)];
                case 1:
                    opened = _b.sent();
                    if (!opened.ok)
                        return [2 /*return*/, opened.exitCode];
                    return [4 /*yield*/, (0, transport_js_1.startMcpTransport)(dependencies, session, {
                            logger: logger,
                            serverLogger: serverLogger,
                            environment: environment,
                            delivery: (0, toolResult_js_1.createToolResultDelivery)(config.value.mcpMaxResponseBytes),
                            loadOptionalProviders: (_a = dependencies.loadOptionalProviders) !== null && _a !== void 0 ? _a : (function () {
                                return (0, optionalObservationProviders_js_1.loadOptionalObservationProviders)((0, optionalObservationProviders_js_1.createOptionalObservationFactories)(environment));
                            }),
                        })];
                case 2:
                    transport = _b.sent();
                    if (!transport.ok)
                        return [2 /*return*/, 1];
                    (0, shutdown_js_1.createShutdown)({
                        handle: transport.handle,
                        closeAndroid: transport.closeAndroid,
                        closeOptionalProviders: transport.closeOptionalProviders,
                        session: session,
                        dependencies: dependencies,
                        serverLogger: serverLogger,
                    });
                    return [2 /*return*/, 0];
            }
        });
    });
};
exports.run = run;
/** Run the executable boundary without exposing an unexpected startup cause. */
var runEntrypoint = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (start, writeStderr, setExitCode) {
        var _a, cause_1;
        if (start === void 0) { start = function () { return (0, exports.run)(); }; }
        if (writeStderr === void 0) { writeStderr = function (text) { return process.stderr.write(text); }; }
        if (setExitCode === void 0) { setExitCode = function (code) {
            process.exitCode = code;
        }; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    _a = setExitCode;
                    return [4 /*yield*/, start()];
                case 1:
                    _a.apply(void 0, [_b.sent()]);
                    return [3 /*break*/, 3];
                case 2:
                    cause_1 = _b.sent();
                    // Intentionally redact the startup cause from caller-visible output;
                    // unexpected failures must not leak internal details.
                    void cause_1;
                    writeStderr("".concat(messages_js_1.SERVER_START_FAILED, "\n"));
                    setExitCode(1);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
};
exports.runEntrypoint = runEntrypoint;
/** Return false when the runtime's argv path is synthetic or no longer exists. */
var isDirectEntrypoint = function (entryPath, moduleUrl) {
    if (entryPath === undefined)
        return false;
    try {
        return (0, node_url_1.pathToFileURL)((0, node_fs_1.realpathSync)(entryPath)).href === moduleUrl;
    }
    catch (_a) {
        return false;
    }
};
if (isDirectEntrypoint(CurrentEntrypointPath_js_1.CURRENT_ENTRYPOINT_PATH, import.meta.url)) {
    void (0, exports.runEntrypoint)();
}
