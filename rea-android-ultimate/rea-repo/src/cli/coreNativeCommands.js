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
exports.registerCoreNativeCommands = void 0;
var incur_1 = require("incur");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var options_js_1 = require("./options.js");
/** Register native load-image, memory, and annotation CLI commands. */
var registerCoreNativeCommands = function (cli, logger, runDirectAnalysis) {
    registerAnnotationCommand(cli, logger, runDirectAnalysis);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.searchBytes, {
        description: "Find masked byte patterns in initialized provider memory",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local executable path"),
            pattern: incur_1.z.string().describe("Hexadecimal byte pairs with ?? wildcards"),
        }),
        options: incur_1.z.object(__assign({ mask: incur_1.z.string().optional().describe("Equal-length hexadecimal bit mask"), start: incur_1.z.string().optional().describe("Inclusive start address"), end: incur_1.z.string().optional().describe("Inclusive end address"), cursor: incur_1.z
                .string()
                .optional()
                .describe("Continuation from the same query's next_cursor"), limit: incur_1.z
                .number()
                .int()
                .min(1)
                .max(1000)
                .default(100)
                .describe("Maximum matches on this page") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.searchBytes, function () {
                return runDirectAnalysis(args.path, "search_bytes", __assign(__assign(__assign(__assign({ pattern: args.pattern, limit: options.limit }, (options.mask === undefined ? {} : { mask: options.mask })), (options.start === undefined ? {} : { start: options.start })), (options.end === undefined ? {} : { end: options.end })), (options.cursor === undefined ? {} : { cursor: options.cursor })), (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectNativeLoadImage, {
        description: "Verify loaded native bytes, source mappings, relocations and entry",
        args: incur_1.z.object({ path: incur_1.z.string().describe("Local executable path") }),
        options: incur_1.z.object(__assign({}, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectNativeLoadImage, function () {
                return runDirectAnalysis(args.path, "inspect_native_load_image", {}, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.readBytes, {
        description: "Read exact provider memory bytes at one analysis address",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local executable path"),
            address: incur_1.z.string().describe("Exact provider memory address"),
        }),
        options: incur_1.z.object(__assign({ length: incur_1.z
                .number()
                .int()
                .min(1)
                .default(256)
                .describe("Requested byte count") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.readBytes, function () {
                return runDirectAnalysis(args.path, "read_bytes", { address: args.address, length: options.length }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.addressToFileOffset, {
        description: "Resolve an analysis address to its original file byte offset",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local executable path"),
            address: incur_1.z.string().describe("Exact provider memory address"),
        }),
        options: incur_1.z.object(__assign({}, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.addressToFileOffset, function () {
                return runDirectAnalysis(args.path, "address_to_file_offset", { address: args.address }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.traceNativeValues, {
        description: "Trace bounded native def-use and call dependencies",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local native executable or app path"),
            procedure: incur_1.z
                .string()
                .describe("Explicit native procedure symbol or address"),
        }),
        options: incur_1.z.object(__assign({ maxDepth: incur_1.z
                .number()
                .int()
                .min(0)
                .max(16)
                .default(3)
                .describe("Maximum call traversal depth"), maxFunctions: incur_1.z
                .number()
                .int()
                .min(1)
                .max(64)
                .default(16)
                .describe("Maximum function decompilations"), maxCallSites: incur_1.z
                .number()
                .int()
                .min(1)
                .max(4096)
                .default(256)
                .describe("Maximum static call-site resolutions"), maxNodes: incur_1.z
                .number()
                .int()
                .min(1)
                .max(20000)
                .default(5000)
                .describe("Maximum retained graph nodes"), maxEdges: incur_1.z
                .number()
                .int()
                .min(1)
                .max(40000)
                .default(10000)
                .describe("Maximum retained graph edges"), offset: incur_1.z
                .number()
                .int()
                .min(0)
                .default(0)
                .describe("First graph node index"), limit: incur_1.z
                .number()
                .int()
                .min(1)
                .max(5000)
                .default(1000)
                .describe("Maximum nodes on this page") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.traceNativeValues, function () {
                return runDirectAnalysis(args.path, "trace_native_values", {
                    procedure: args.procedure,
                    max_depth: options.maxDepth,
                    max_functions: options.maxFunctions,
                    max_call_sites: options.maxCallSites,
                    max_nodes: options.maxNodes,
                    max_edges: options.maxEdges,
                    offset: options.offset,
                    limit: options.limit,
                }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectNativeDataType, {
        description: "Inspect one recovered database type or typed data object",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local native executable or app path"),
        }),
        options: incur_1.z.object(__assign({ type: incur_1.z.string().optional().describe("Exact database type category path"), address: incur_1.z.string().optional().describe("Exact native address") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectNativeDataType, function () {
                return runDirectAnalysis(args.path, "inspect_native_data_type", __assign(__assign({}, (options.type === undefined ? {} : { type: options.type })), (options.address === undefined
                    ? {}
                    : { address: options.address })), (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
    var _loop_1 = function (command, operation) {
        cli.command(command, {
            description: operation === "inspect_native_instruction"
                ? "Inspect one native instruction with decoded operand facts"
                : "Resolve one static native call site",
            args: incur_1.z.object({
                path: incur_1.z.string().describe("Local native executable or app path"),
                address: incur_1.z.string().describe("Exact native address"),
            }),
            options: incur_1.z.object(__assign({}, options_js_1.nativeOpenOptionFields)),
            run: function (_a) {
                var args = _a.args, options = _a.options;
                return (0, cliLogging_js_1.logCliCommand)(logger, command, function () {
                    return runDirectAnalysis(args.path, operation, { address: args.address }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
                });
            },
        });
    };
    for (var _i = 0, _a = [
        [cliCommandNames_js_1.CLI_COMMANDS.inspectNativeInstruction, "inspect_native_instruction"],
        [cliCommandNames_js_1.CLI_COMMANDS.resolveNativeCallTargets, "resolve_native_call_targets"],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], command = _b[0], operation = _b[1];
        _loop_1(command, operation);
    }
    registerNativeApiCommand(cli, logger, runDirectAnalysis);
    registerNativeUiActionCommand(cli, logger, runDirectAnalysis);
    registerNativeDispatchMetadataCommand(cli, logger, runDirectAnalysis);
};
exports.registerCoreNativeCommands = registerCoreNativeCommands;
var registerNativeDispatchMetadataCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectNativeDispatchMetadata, {
        description: "Inspect typed Objective-C and Swift dispatch metadata",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Target path used to bind the result evidence"),
        }),
        options: incur_1.z.object(__assign({ maxRecords: incur_1.z
                .number()
                .int()
                .min(1)
                .max(20000)
                .default(5000)
                .describe("Maximum symbol records to inspect"), snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load or update the local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                return [2 /*return*/, (0, cliLogging_js_1.logCliCommand)(logger, "inspect-native-dispatch-metadata", function () {
                        return runDirectAnalysis(args.path, "inspect_native_dispatch_metadata", { max_records: options.maxRecords }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
                    })];
            });
        }); },
    });
};
var registerNativeUiActionCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.traceNativeUiAction, {
        description: "Trace a compiled UI action selector to its native handler and direct callees",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Target path used to bind the result evidence"),
            action: incur_1.z
                .string()
                .min(1)
                .describe("A unique compiled UI action selector or interface object ID"),
        }),
        options: incur_1.z.object(__assign({ maxDepth: incur_1.z
                .number()
                .int()
                .min(0)
                .max(32)
                .default(8)
                .describe("Maximum relationship depth"), maxNodes: incur_1.z
                .number()
                .int()
                .min(1)
                .max(2000)
                .default(250)
                .describe("Maximum returned graph nodes"), maxEdges: incur_1.z
                .number()
                .int()
                .min(1)
                .max(5000)
                .default(500)
                .describe("Maximum returned graph edges") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                return [2 /*return*/, (0, cliLogging_js_1.logCliCommand)(logger, "trace-native-ui-action", function () {
                        return runDirectAnalysis(args.path, "trace_native_ui_action", {
                            action: args.action,
                            max_depth: options.maxDepth,
                            max_nodes: options.maxNodes,
                            max_edges: options.maxEdges,
                        }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
                    })];
            });
        }); },
    });
};
var registerNativeApiCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectNativeApi, {
        description: "Reconstruct one native function API boundary with evidence",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App or program path"),
            address: incur_1.z.string().describe("Procedure name or address"),
        }),
        options: incur_1.z.object(__assign({ snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-native-api", function () {
                return runDirectAnalysis(args.path, "inspect_native_api", { procedure: args.address }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
var registerAnnotationCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.annotateNativeFunction, {
        description: "Edit function annotations and return refreshed analysis",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local executable path"),
            procedure: incur_1.z
                .string()
                .describe("Exact function entry address or unique name"),
        }),
        options: incur_1.z.object(__assign({ name: incur_1.z.string().min(1).optional().describe("Analyst function name"), comment: incur_1.z
                .string()
                .optional()
                .describe("Regular entry comment; empty text clears it"), "inline-comment": incur_1.z
                .string()
                .optional()
                .describe("Inline entry comment; empty text clears it") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.annotateNativeFunction, function () {
                return runDirectAnalysis(args.path, "annotate_native_function", __assign(__assign(__assign({ procedure: args.procedure }, (options.name === undefined ? {} : { name: options.name })), (options.comment === undefined
                    ? {}
                    : { comment: options.comment })), (options["inline-comment"] === undefined
                    ? {}
                    : { inline_comment: options["inline-comment"] })), (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
