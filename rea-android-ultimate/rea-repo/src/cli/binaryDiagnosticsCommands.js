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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerBinaryDiagnosticsCommands = void 0;
var incur_1 = require("incur");
var binaryDiagnostics_js_1 = require("../composition/binaryDiagnostics.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var peResources_js_1 = require("../domain/native/peResources.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
/** Inspect operator-selected files through the same shared workflow as MCP. */
var registerBinaryDiagnosticsCommands = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectPeResources, {
        description: "Inspect PE resource identities, payload ranges, hashes and icon-group relationships",
        args: incur_1.z.object({ path: incur_1.z.string().describe("Local PE32/PE32+ image") }),
        options: incur_1.z.object({
            maxFileBytes: peResources_js_1.inspectPeResourcesInputSchema.shape.max_file_bytes,
            maxEntries: peResources_js_1.inspectPeResourcesInputSchema.shape.max_entries,
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) { return __awaiter(void 0, void 0, void 0, function () {
                var pe;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            pe = (0, binaryDiagnostics_js_1.createPeResourcesService)();
                            return [4 /*yield*/, (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectPeResources, function () { return __awaiter(void 0, void 0, void 0, function () {
                                    return __generator(this, function (_a) {
                                        return [2 /*return*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                                return pe.inspect({
                                                    path: (0, callerPath_js_1.absoluteCallerPath)(args.path),
                                                    max_file_bytes: options.maxFileBytes,
                                                    max_entries: options.maxEntries,
                                                }, { signal: signal });
                                            }, pe, "rea-pe-resources", "inspect_pe_resources")];
                                    });
                                }); })];
                        case 1: return [2 /*return*/, _a.sent()];
                    }
                });
            }); });
        },
    });
    var service = (0, binaryDiagnostics_js_1.createBinaryLayoutService)(environment);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectBinaryLayout, {
        description: "Inspect binary file/linked layout without executing the selected object",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local ELF binary or relocatable object"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectBinaryLayout, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, service.inspectAndClose({ path: (0, callerPath_js_1.absoluteCallerPath)(args.path) }, { signal: signal })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                        }
                    });
                }); });
            });
        },
    });
    var recorded = (0, binaryDiagnostics_js_1.createRecordedCrashService)(environment);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectRecordedCrash, {
        description: "Inspect supplied core registers/signals and optional debugger mapping evidence",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .describe("Local Linux ELF64 amd64 or AArch64 little-endian core"),
        }),
        options: incur_1.z.object({
            debuggerContext: incur_1.z
                .boolean()
                .default(false)
                .describe("Add BYO core-only GDB/pwndbg mapping candidates"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectRecordedCrash, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, recorded.inspectAndClose({
                                    path: (0, callerPath_js_1.absoluteCallerPath)(args.path),
                                    include_debugger_context: options.debuggerContext,
                                }, { signal: signal })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                        }
                    });
                }); });
            });
        },
    });
};
exports.registerBinaryDiagnosticsCommands = registerBinaryDiagnosticsCommands;
