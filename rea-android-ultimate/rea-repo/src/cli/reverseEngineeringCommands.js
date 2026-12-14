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
exports.registerReverseEngineeringCommands = void 0;
var incur_1 = require("incur");
var reverseEngineering_js_1 = require("../composition/reverseEngineering.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var GdbSessionManager_js_1 = require("../gdb/GdbSessionManager.js");
var RizinDebugSessionManager_js_1 = require("../rizin/RizinDebugSessionManager.js");
var executeWithCleanup = function (service, execute) { return __awaiter(void 0, void 0, void 0, function () {
    var result, cause_1, hadIncompleteCleanup, cause_2, cleanup, error, evidence;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 4]);
                return [4 /*yield*/, execute()];
            case 1:
                result = _a.sent();
                return [3 /*break*/, 4];
            case 2:
                cause_1 = _a.sent();
                return [4 /*yield*/, service.close().catch(function () { return undefined; })];
            case 3:
                _a.sent();
                throw cause_1;
            case 4:
                hadIncompleteCleanup = !result.ok && result.error.cleanupIncomplete;
                _a.label = 5;
            case 5:
                _a.trys.push([5, 7, , 8]);
                return [4 /*yield*/, service.close()];
            case 6:
                _a.sent();
                return [3 /*break*/, 8];
            case 7:
                cause_2 = _a.sent();
                if (result.ok)
                    return [2 /*return*/, (0, result_js_1.err)(asCleanupError(cause_2))];
                cleanup = cause_2 instanceof analysisErrorBase_js_1.AnalysisError ? cause_2.cleanup : undefined;
                error = new analysisErrorCore_js_1.AnalysisOutputError("reverse_engineering_cleanup", "Provider cleanup remains incomplete after the command failed.", __assign(__assign(__assign({ cause: result.error }, (cleanup === undefined ? {} : { cleanup: cleanup })), (result.error.capturedOutput === undefined
                    ? {}
                    : { capturedOutput: result.error.capturedOutput })), (result.error.partialObservation === undefined
                    ? {}
                    : { partialObservation: result.error.partialObservation })));
                return [2 /*return*/, (0, result_js_1.err)(error)];
            case 8:
                if (!result.ok && hadIncompleteCleanup && !result.error.cleanupIncomplete) {
                    evidence = cleanupOnlyCompleteEvidence(result.error);
                    if (evidence !== undefined)
                        return [2 /*return*/, { ok: true, value: evidence }];
                }
                return [2 /*return*/, result];
        }
    });
}); };
var cleanupOnlyCompleteEvidence = function (error) {
    if (!(error instanceof analysisErrorCore_js_1.AnalysisOutputError) ||
        !error.cleanupOnly ||
        error.partialObservation === undefined)
        return undefined;
    var parsed = evidence_js_1.evidenceSchema.safeParse(error.partialObservation);
    if (!parsed.success)
        return undefined;
    var normalized = parsed.data.normalized_result;
    return typeof normalized === "object" &&
        normalized !== null &&
        !Array.isArray(normalized) &&
        normalized.completion_status === "complete"
        ? parsed.data
        : undefined;
};
var asCleanupError = function (cause) {
    return cause instanceof analysisErrorBase_js_1.AnalysisError
        ? cause
        : new analysisErrorCore_js_1.AnalysisOutputError("reverse_engineering_cleanup", "Provider process cleanup failed.", { cause: cause });
};
/** Add one-shot reverse-engineering commands using the shared service layer. */
var registerReverseEngineeringCommands = function (cli, logger, environment, createGdbManager, createService) {
    if (createGdbManager === void 0) { createGdbManager = function (providerEnvironment) {
        return new GdbSessionManager_js_1.GdbSessionManager({ environment: providerEnvironment });
    }; }
    if (createService === void 0) { createService = reverseEngineering_js_1.createReverseEngineeringService; }
    var service = createService(environment);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectWithObjdump, {
        description: "Inspect a local artifact with GNU objdump and retain its raw output as Evidence",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .min(1)
                .describe("Path to the local artifact to inspect."),
            operation: incur_1.z
                .enum([
                "file_headers",
                "section_headers",
                "symbols",
                "relocations",
                "dwarf",
                "disassemble",
                "disassemble_all",
            ])
                .describe("GNU objdump inspection operation to run."),
        }),
        options: incur_1.z.object({
            followDebugLinks: incur_1.z
                .boolean()
                .default(false)
                .describe("Follow local DWARF debug links. External debug-file identity is not bound to Evidence."),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectWithObjdump, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, executeWithCleanup(service, function () {
                                    return service.inspectWithObjdump(__assign(__assign({}, args), { follow_debug_links: options.followDebugLinks }), { signal: signal });
                                })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                        }
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listObjdumpArchitectures, {
        description: "List BFD targets advertised by the installed GNU objdump",
        args: incur_1.z.object({}),
        run: function () {
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.listObjdumpArchitectures, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, executeWithCleanup(service, function () {
                                    return service.inspectWithObjdump({ operation: "architectures" }, { signal: signal });
                                })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok
                                        ? result.value
                                        : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                        }
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.executeRizinCommand, {
        description: "Execute one Rizin command against a local artifact",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .min(1)
                .describe("Path to the local artifact to analyze."),
            command: incur_1.z.string().min(1).describe("One caller-selected Rizin command."),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.executeRizinCommand, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, executeWithCleanup(service, function () {
                                    return service.executeRizinCommand(args, { signal: signal });
                                })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                        }
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.debugWithGdb, {
        description: "Run one unrestricted GDB console command in an ephemeral MI session; provide an inferior TTY so a live target can be safely detached",
        args: incur_1.z.object({
            command: incur_1.z
                .string()
                .min(1)
                .describe("One unrestricted GDB console command."),
        }),
        options: incur_1.z.object({
            inferiorTty: incur_1.z
                .string()
                .min(1)
                .describe("Caller-selected durable TTY for output from a live GDB inferior."),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.debugWithGdb, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var manager, sessionId, started, executed, cleanupFailed, closed_1, cause_3, cause_4;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                if ((0, GdbSessionManager_js_1.gdbOneShotCommandMayInvalidateDetachProof)(args.command))
                                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError("gdb_console", undefined, [
                                            {
                                                path: ["command"],
                                                reason: "invalid_value",
                                                message: "This command can invalidate the verified inferior output route; use the persistent GDB session workflow.",
                                            },
                                        ]))];
                                manager = createGdbManager(environment);
                                _a.label = 1;
                            case 1:
                                _a.trys.push([1, , 4, 12]);
                                return [4 /*yield*/, manager.start(signal, {
                                        inferiorTty: options.inferiorTty,
                                    })];
                            case 2:
                                started = _a.sent();
                                if (!started.ok)
                                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(started.error)];
                                sessionId = started.value.session_id;
                                return [4 /*yield*/, manager.execute(sessionId, args.command, signal)];
                            case 3:
                                executed = _a.sent();
                                return [2 /*return*/, executed.ok
                                        ? executed.value.evidence
                                        : (0, analysisErrorProjection_js_1.projectAnalysisError)(executed.error)];
                            case 4:
                                cleanupFailed = false;
                                if (!(sessionId !== undefined)) return [3 /*break*/, 8];
                                _a.label = 5;
                            case 5:
                                _a.trys.push([5, 7, , 8]);
                                return [4 /*yield*/, manager.close(sessionId)];
                            case 6:
                                closed_1 = _a.sent();
                                cleanupFailed = !closed_1.ok;
                                if (!closed_1.ok)
                                    logger.error({
                                        command: cliCommandNames_js_1.CLI_COMMANDS.debugWithGdb,
                                        cleanup: (0, analysisErrorProjection_js_1.projectAnalysisError)(closed_1.error),
                                    }, "GDB cleanup failed after collecting command output");
                                return [3 /*break*/, 8];
                            case 7:
                                cause_3 = _a.sent();
                                cleanupFailed = true;
                                logger.error({
                                    command: cliCommandNames_js_1.CLI_COMMANDS.debugWithGdb,
                                    cleanup: cause_3 instanceof Error
                                        ? cause_3.message
                                        : "Unknown cleanup failure",
                                }, "GDB cleanup failed after collecting command output");
                                return [3 /*break*/, 8];
                            case 8:
                                _a.trys.push([8, 10, , 11]);
                                return [4 /*yield*/, manager.closeAll()];
                            case 9:
                                _a.sent();
                                cleanupFailed = false;
                                return [3 /*break*/, 11];
                            case 10:
                                cause_4 = _a.sent();
                                cleanupFailed = true;
                                logger.error({
                                    command: cliCommandNames_js_1.CLI_COMMANDS.debugWithGdb,
                                    cleanup: cause_4 instanceof Error
                                        ? cause_4.message
                                        : "Unknown cleanup failure",
                                }, "GDB fallback cleanup failed");
                                return [3 /*break*/, 11];
                            case 11:
                                if (cleanupFailed)
                                    process.exitCode = 1;
                                return [7 /*endfinally*/];
                            case 12: return [2 /*return*/];
                        }
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.debugWithRizin, {
        description: "Run one unrestricted Rizin debugger command in an ephemeral session",
        args: incur_1.z.object({
            path: incur_1.z.string().min(1).describe("Path to the local artifact to debug."),
            command: incur_1.z
                .string()
                .min(1)
                .describe("One unrestricted Rizin debugger command.")
                .refine(function (value) { return !/[\r\n]/u.test(value); }),
        }),
        options: incur_1.z.object({
            inferiorTty: incur_1.z
                .string()
                .min(1)
                .describe("Caller-selected Linux TTY for inferior stdout and stderr."),
            backend: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Optional Rizin IO debugger backend name."),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.debugWithRizin, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var manager, sessionId, started, executed, closed_2, _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                manager = new RizinDebugSessionManager_js_1.RizinDebugSessionManager(environment);
                                _b.label = 1;
                            case 1:
                                _b.trys.push([1, , 4, 9]);
                                return [4 /*yield*/, manager.start(__assign(__assign(__assign({}, args), { inferior_tty: options.inferiorTty }), (options.backend === undefined
                                        ? {}
                                        : { backend: options.backend })), signal)];
                            case 2:
                                started = _b.sent();
                                if (!started.ok)
                                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(started.error)];
                                sessionId = started.value.session_id;
                                return [4 /*yield*/, manager.execute(started.value.session_id, args.command, signal)];
                            case 3:
                                executed = _b.sent();
                                return [2 /*return*/, executed.ok
                                        ? executed.value.evidence
                                        : (0, analysisErrorProjection_js_1.projectAnalysisError)(executed.error)];
                            case 4:
                                if (!(sessionId === undefined)) return [3 /*break*/, 5];
                                _a = undefined;
                                return [3 /*break*/, 7];
                            case 5: return [4 /*yield*/, manager.close(sessionId)];
                            case 6:
                                _a = _b.sent();
                                _b.label = 7;
                            case 7:
                                closed_2 = _a;
                                if (closed_2 !== undefined && !closed_2.ok) {
                                    logger.error({
                                        command: cliCommandNames_js_1.CLI_COMMANDS.debugWithRizin,
                                        cleanup: (0, analysisErrorProjection_js_1.projectAnalysisError)(closed_2.error),
                                    }, "Rizin cleanup failed after collecting command output");
                                    process.exitCode = 1;
                                }
                                return [4 /*yield*/, manager.closeAll().catch(function (cause) {
                                        process.exitCode = 1;
                                        logger.error({
                                            command: cliCommandNames_js_1.CLI_COMMANDS.debugWithRizin,
                                            cleanup: cause instanceof Error
                                                ? cause.message
                                                : "Unknown cleanup failure",
                                        }, "Rizin fallback cleanup failed");
                                    })];
                            case 8:
                                _b.sent();
                                return [7 /*endfinally*/];
                            case 9: return [2 /*return*/];
                        }
                    });
                }); });
            });
        },
    });
};
exports.registerReverseEngineeringCommands = registerReverseEngineeringCommands;
