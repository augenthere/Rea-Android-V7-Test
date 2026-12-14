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
exports.createCliResultOutput = exports.streamCliCommandResults = void 0;
var node_buffer_1 = require("node:buffer");
var incur_1 = require("incur");
var tokenx_1 = require("tokenx");
var cliOutput_js_1 = require("../cliOutput.js");
var cliLogging_js_1 = require("../cliLogging.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var jsonOutput_js_1 = require("./jsonOutput.js");
var registeredCommands = incur_1.Cli.toCommands;
/** Install formatting once, after registration, for every ordinary CLI result. */
var streamCliCommandResults = function (cli, output) {
    var commands = registeredCommands.get(cli);
    if (commands !== undefined)
        wrapCommands(commands, [], output);
};
exports.streamCliCommandResults = streamCliCommandResults;
var wrapCommands = function (commands, parents, output) {
    for (var _i = 0, commands_1 = commands; _i < commands_1.length; _i++) {
        var _a = commands_1[_i], name_1 = _a[0], entry = _a[1];
        var path = __spreadArray(__spreadArray([], parents, true), [name_1], false);
        if ("_group" in entry) {
            wrapCommands(entry.commands, path, output);
            if (entry.root !== undefined)
                wrapCommand(entry.root, path.join(" "), output);
        }
        else if (!("_alias" in entry) && !("_fetch" in entry))
            wrapCommand(entry, path.join(" "), output);
    }
};
var wrapCommand = function (command, name, output) {
    var run = command.run;
    command.run = function (context) {
        var started = performance.now();
        var result = run(context);
        // Generator results and Incur's sentinel responses retain their own protocol.
        if (typeof result === "object" &&
            result !== null &&
            Symbol.asyncIterator in result)
            return result;
        return Promise.resolve(result).then(function (value) { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (typeof value === "object" &&
                            value !== null &&
                            Symbol.for("incur.sentinel") in value)
                            return [2 /*return*/, value];
                        return [4 /*yield*/, output.write(value, {
                                command: name,
                                format: context.format,
                                duration: "".concat(Math.round(performance.now() - started), "ms"),
                            })];
                    case 1:
                        if (!(_a.sent()))
                            return [2 /*return*/, value];
                        if (output.error !== undefined)
                            return [2 /*return*/, context.error({
                                    code: output.error.code,
                                    message: output.error.message,
                                })];
                        return [2 /*return*/, undefined];
                }
            });
        }); });
    };
};
/** Preserve Incur output controls and stream JSON while framing failures. */
var createCliResultOutput = function (arguments_, destination) {
    var options = (0, cliOutput_js_1.parseCliOutputArguments)(arguments_);
    if (options.parseError || !(0, cliOutput_js_1.validateCliOutputArguments)(arguments_).ok)
        return undefined;
    var format = options.format;
    var handled = false;
    var failed = false;
    var error;
    return {
        get handled() {
            return handled;
        },
        get failed() {
            return failed;
        },
        get error() {
            return error;
        },
        write: function (value, metadata) {
            return __awaiter(this, void 0, void 0, function () {
                var failure, filtered, tokenValue, characters, _i, _a, part, cause_1, meta, errorDocument, document, cause_2;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (metadata.format !== format)
                                return [2 /*return*/, false];
                            failure = options.fullOutput
                                ? (0, cliLogging_js_1.cliOperationFailurePayload)(value)
                                : undefined;
                            filtered = options.filterOutput
                                ? incur_1.Filter.apply(value, incur_1.Filter.parse(options.filterOutput))
                                : value;
                            // Leave successful YAML and bare YAML rendering to Incur. The custom
                            // boundary is needed only for a full failure envelope, whose error
                            // sentinel otherwise drops category, remediation, and details.
                            if (format !== "json" && format !== "jsonl" && failure === undefined)
                                return [2 /*return*/, false];
                            if (!options.tokenCount) return [3 /*break*/, 5];
                            tokenValue = failure !== null && failure !== void 0 ? failure : filtered;
                            characters = 0;
                            if (tokenValue !== undefined &&
                                tokenValue !== null &&
                                typeof tokenValue !== "function" &&
                                typeof tokenValue !== "symbol") {
                                if (format === "json" || format === "jsonl") {
                                    for (_i = 0, _a = (0, jsonOutput_js_1.jsonOutputParts)(tokenValue, format, format === "json"); _i < _a.length; _i++) {
                                        part = _a[_i];
                                        characters += part.length;
                                    }
                                    characters = Math.max(0, characters - 1);
                                }
                            }
                            if (!(characters <= node_buffer_1.constants.MAX_STRING_LENGTH)) return [3 /*break*/, 4];
                            if (failure === undefined)
                                return [2 /*return*/, false];
                            handled = true;
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, (0, jsonOutput_js_1.writeOutputText)(destination, "".concat((0, tokenx_1.estimateTokenCount)(incur_1.Formatter.format(failure, format)), "\n"))];
                        case 2:
                            _b.sent();
                            return [2 /*return*/, true];
                        case 3:
                            cause_1 = _b.sent();
                            failed = true;
                            throw cause_1;
                        case 4:
                            error = (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(metadata.command, "memory", "Token counting requires a formatted string larger than the runtime permits.", {
                                formatted_characters: characters,
                                max_string_characters: node_buffer_1.constants.MAX_STRING_LENGTH,
                            }, {
                                remediationAction: "Remove --token-count to stream the complete JSON result, or narrow it with --filter-output.",
                            }));
                            _b.label = 5;
                        case 5:
                            meta = {
                                command: metadata.command,
                                duration: metadata.duration,
                            };
                            errorDocument = options.fullOutput && failure !== undefined
                                ? fullFailureEnvelope(failure, meta, format, options.tokenLimit, options.tokenOffset)
                                : undefined;
                            document = options.fullOutput
                                ? failure !== undefined
                                    ? errorDocument
                                    : filtered === undefined
                                        ? { ok: true, meta: meta }
                                        : { ok: true, data: filtered, meta: meta }
                                : // A selected null is a value; only a selection with no JSON value
                                    // falls back to the empty document.
                                    filtered === undefined ||
                                        typeof filtered === "function" ||
                                        typeof filtered === "symbol"
                                        ? {}
                                        : filtered;
                            // Once writing starts, a failed destination must not receive a second
                            // document from Incur's error formatter.
                            handled = true;
                            _b.label = 6;
                        case 6:
                            _b.trys.push([6, 11, , 12]);
                            if (!(failure !== undefined && format !== "json" && format !== "jsonl")) return [3 /*break*/, 8];
                            // Incur's error sentinel only carries code/message/retryable. Render
                            // the full caller-visible failure at this output boundary.
                            return [4 /*yield*/, (0, jsonOutput_js_1.writeOutputText)(destination, "".concat(incur_1.Formatter.format(document, format), "\n"))];
                        case 7:
                            // Incur's error sentinel only carries code/message/retryable. Render
                            // the full caller-visible failure at this output boundary.
                            _b.sent();
                            return [3 /*break*/, 10];
                        case 8: return [4 /*yield*/, (0, jsonOutput_js_1.writeJsonOutput)(error === undefined
                                ? document
                                : options.fullOutput
                                    ? { ok: false, error: error, meta: meta }
                                    : error, destination, format)];
                        case 9:
                            _b.sent();
                            _b.label = 10;
                        case 10: return [3 /*break*/, 12];
                        case 11:
                            cause_2 = _b.sent();
                            failed = true;
                            throw cause_2;
                        case 12: return [2 /*return*/, true];
                    }
                });
            });
        },
    };
};
exports.createCliResultOutput = createCliResultOutput;
var fullFailureEnvelope = function (failure, meta, format, tokenLimit, tokenOffset) {
    if (tokenLimit === undefined && tokenOffset === undefined)
        return { ok: false, error: failure, meta: meta };
    var formatted = incur_1.Formatter.format(failure, format);
    var total = (0, tokenx_1.estimateTokenCount)(formatted);
    var offset = tokenOffset !== null && tokenOffset !== void 0 ? tokenOffset : 0;
    var end = tokenLimit === undefined ? total : offset + tokenLimit;
    if (offset === 0 && end >= total)
        return { ok: false, error: failure, meta: meta };
    var actualEnd = Math.min(end, total);
    var nextOffset = actualEnd < total ? actualEnd : undefined;
    return {
        ok: false,
        error: "".concat((0, tokenx_1.sliceByTokens)(formatted, offset, end), "\n[truncated: showing tokens ").concat(offset, "\u2013").concat(actualEnd, " of ").concat(total, "]"),
        meta: __assign(__assign({}, meta), (nextOffset === undefined ? {} : { nextOffset: nextOffset })),
    };
};
