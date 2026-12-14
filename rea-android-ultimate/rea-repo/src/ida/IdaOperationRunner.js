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
exports.IdaOperationRunner = void 0;
var zod_1 = require("zod");
var IdaNativeProtocol_js_1 = require("./IdaNativeProtocol.js");
var analysisSearch_js_1 = require("../domain/analysisSearch.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var functionCallCoverage_js_1 = require("../domain/functionCallCoverage.js");
var IdaCallGraph_js_1 = require("./IdaCallGraph.js");
var IdaProviderCapabilities_js_1 = require("./IdaProviderCapabilities.js");
var IdaProtocolValues_js_1 = require("./IdaProtocolValues.js");
var unknownBody = {
    available: false,
    reason: "IDA MCP does not report complete function body ranges.",
};
var identity = function (fn) { return ({
    address: fn.address,
    name: fn.name,
    classification: null,
    body: unknownBody,
}); };
/** The only lookup answers upstream reports for a name or address that is not a function. */
var MISSING_PROCEDURE_ANSWERS = new Set([
    "Not found",
    "Not a function",
]);
var lines = function (asm) {
    return asm.lines.map(function (_a) {
        var address = _a.address, instruction = _a.instruction;
        return "".concat(address, ": ").concat(instruction);
    });
};
/** Translate explicit analyst questions into a closed set of read-only upstream requests. */
var IdaOperationRunner = /** @class */ (function () {
    function IdaOperationRunner(connection, protocol, database, options) {
        if (options === void 0) { options = {}; }
        this.connection = connection;
        this.protocol = protocol;
        this.database = database;
        this.options = options;
        this.raw = [];
        this.locations = [];
        this.limitations = [];
    }
    IdaOperationRunner.prototype.call = function (tool, args) {
        return __awaiter(this, void 0, void 0, function () {
            var scoped, result;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if ((_a = this.options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(tool);
                        scoped = this.database === undefined ? args : __assign(__assign({}, args), { database: this.database });
                        return [4 /*yield*/, this.connection.call(tool, scoped)];
                    case 1:
                        result = _c.sent();
                        this.raw.push({ tool: tool, arguments: scoped, result: result });
                        if ((_b = this.options.signal) === null || _b === void 0 ? void 0 : _b.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(tool);
                        return [2 /*return*/, result];
                }
            });
        });
    };
    IdaOperationRunner.prototype.functions = function () {
        return __awaiter(this, void 0, void 0, function () {
            var result, offset, current, value, _a, _b, _c, _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        result = [];
                        offset = 0;
                        _f.label = 1;
                    case 1:
                        if (!(offset !== null)) return [3 /*break*/, 6];
                        current = offset;
                        if (!(this.protocol === "legacy")) return [3 /*break*/, 3];
                        _c = (_b = IdaProtocolValues_js_1.legacyPageSchema).parse;
                        return [4 /*yield*/, this.call("list_functions", { offset: offset, count: 100 })];
                    case 2:
                        _a = _c.apply(_b, [_f.sent()]);
                        return [3 /*break*/, 5];
                    case 3:
                        _e = (_d = IdaProtocolValues_js_1.modernPageSchema).parse;
                        return [4 /*yield*/, this.call("list_funcs", {
                                queries: { offset: offset, count: 100 },
                            })];
                    case 4:
                        _a = _e.apply(_d, [_f.sent()])[0];
                        _f.label = 5;
                    case 5:
                        value = _a;
                        if (value === undefined)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA MCP omitted its function page.");
                        result.push.apply(result, value.data.map(function (fn) { return IdaProtocolValues_js_1.idaFunctionSchema.parse(fn); }));
                        offset = value.next_offset;
                        if (offset !== null && offset <= current)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA MCP function pagination did not advance.");
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/, result];
                }
            });
        });
    };
    /**
     * Resolves a procedure. When `requestedBy` names the caller's operation, an
     * upstream "not found" or "not a function" answer is reported as invalid
     * input; every other failed lookup stays a producer fault. `run()` passes
     * `requestedBy` only for caller-supplied selectors. Provider-derived
     * selectors, such as the addresses composed workflows revisit, and the
     * callee resolution inside `relationships()` pass none, because those
     * addresses were reported by IDA itself.
     */
    IdaOperationRunner.prototype.resolve = function (query, requestedBy) {
        return __awaiter(this, void 0, void 0, function () {
            var item, _a, _b, address, found, _c, _d, entry, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        if (!(this.protocol !== "legacy")) return [3 /*break*/, 2];
                        _b = (_a = IdaProtocolValues_js_1.modernLookupSchema).parse;
                        return [4 /*yield*/, this.call("lookup_funcs", { queries: [query] })];
                    case 1:
                        item = _b.apply(_a, [_g.sent()])[0];
                        return [2 /*return*/, this.lookupFunction(query, item, requestedBy)];
                    case 2:
                        address = IdaProtocolValues_js_1.idaAddressSchema.safeParse(/^0x/iu.test(query) ? query : undefined);
                        _d = (_c = IdaProtocolValues_js_1.idaFunctionSchema).parse;
                        return [4 /*yield*/, this.call(address.success ? "get_function_by_address" : "get_function_by_name", address.success ? { address: address.data } : { name: query })];
                    case 3:
                        found = _d.apply(_c, [_g.sent()]);
                        _f = (_e = IdaProtocolValues_js_1.idaFunctionSchema).parse;
                        return [4 /*yield*/, this.call("get_function_by_name", { name: found.name })];
                    case 4:
                        entry = _f.apply(_e, [_g.sent()]);
                        if (entry.name !== found.name)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA function identity changed during lookup.");
                        return [2 /*return*/, entry];
                }
            });
        });
    };
    /** Parse one lookup row: a function, an expected "missing" answer, or a producer failure. */
    IdaOperationRunner.prototype.lookupOutcome = function (query, item) {
        var _a;
        if ((item === null || item === void 0 ? void 0 : item.query) !== query)
            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA function lookup answered for a different query than ".concat(JSON.stringify(query), "."));
        if (item.fn === null &&
            item.error !== null &&
            MISSING_PROCEDURE_ANSWERS.has(item.error))
            return { missing: item.error };
        if (item.fn === null || item.error !== null)
            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA function lookup failed for ".concat(query, ": ").concat((_a = item.error) !== null && _a !== void 0 ? _a : "missing function"));
        return { fn: item.fn };
    };
    IdaOperationRunner.prototype.lookupFunction = function (query, item, requestedBy) {
        var outcome = this.lookupOutcome(query, item);
        if ("fn" in outcome)
            return outcome.fn;
        if (requestedBy === undefined)
            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA function lookup failed for ".concat(query, ": ").concat(outcome.missing));
        throw new analysisErrorCore_js_1.AnalysisInputError(requestedBy, {
            cause: new analysisErrorCore_js_1.AnalysisProtocolError("IDA function lookup failed for ".concat(query, ": ").concat(outcome.missing)),
        }, [
            {
                path: [],
                reason: "invalid_value",
                message: "IDA could not resolve procedure ".concat(JSON.stringify(query), ": ").concat(outcome.missing, "."),
            },
        ]);
    };
    /** The containing function of an address, or why none contains it. */
    IdaOperationRunner.prototype.containingProcedure = function (address) {
        return __awaiter(this, void 0, void 0, function () {
            var item, _a, _b, outcome;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _b = (_a = IdaProtocolValues_js_1.modernLookupSchema).parse;
                        return [4 /*yield*/, this.call("lookup_funcs", { queries: [address] })];
                    case 1:
                        item = _b.apply(_a, [_d.sent()])[0];
                        outcome = this.lookupOutcome(address, item);
                        if ("fn" in outcome)
                            return [2 /*return*/, {
                                    query_address: address,
                                    found: true,
                                    procedure: identity(outcome.fn),
                                }];
                        _c = {
                            query_address: address,
                            found: false,
                            procedure: null
                        };
                        return [4 /*yield*/, this.addressInSegment(address)];
                    case 2: return [2 /*return*/, (_c.reason = (_d.sent())
                            ? "not_in_procedure"
                            : "outside_segments",
                            _c)];
                }
            });
        });
    };
    /** Segment membership from the database-scoped minimal survey; a missing fact is a failure. */
    IdaOperationRunner.prototype.addressInSegment = function (address) {
        return __awaiter(this, void 0, void 0, function () {
            var segments, _a, _b, value;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (this.options.surveyAvailable === false)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("The upstream server does not advertise survey_binary, so segment membership cannot be established.");
                        _b = (_a = IdaProtocolValues_js_1.surveySegmentsSchema).parse;
                        return [4 /*yield*/, this.call("survey_binary", { detail_level: "minimal" })];
                    case 1:
                        segments = _b.apply(_a, [_c.sent()]).segments;
                        value = BigInt(address);
                        return [2 /*return*/, segments.some(function (_a) {
                                var start = _a.start, end = _a.end;
                                return start <= value && value < end;
                            })];
                }
            });
        });
    };
    /** True only for modern callee reads on targets not proven x86-only; x86 reads never reach the graph code. */
    IdaOperationRunner.prototype.readsCallGraph = function (direction) {
        return (this.protocol === "modern" &&
            direction === "callees" &&
            this.options.x86Only === false);
    };
    /** Add processor-neutral function callees on targets where upstream `callees` is unsound. */
    IdaOperationRunner.prototype.addCallGraphCallees = function (fn, result) {
        return __awaiter(this, void 0, void 0, function () {
            var graph, _a, _i, _b, callee;
            var _c;
            var _this = this;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!(this.options.callGraphAvailable === false)) return [3 /*break*/, 1];
                        _a = (0, IdaCallGraph_js_1.unavailableCallGraph)("the upstream server does not advertise it");
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, (0, IdaCallGraph_js_1.readCallGraphCallees)(function (tool, args) { return _this.call(tool, args); }, fn.address)];
                    case 2:
                        _a = _d.sent();
                        _d.label = 3;
                    case 3:
                        graph = _a;
                        (_c = this.limitations).push.apply(_c, graph.limitations);
                        for (_i = 0, _b = graph.callees; _i < _b.length; _i++) {
                            callee = _b[_i];
                            if (!result.has(callee.address))
                                result.set(callee.address, identity(__assign(__assign({}, callee), { size: "unknown" })));
                        }
                        return [2 /*return*/, graph.coverage];
                }
            });
        });
    };
    IdaOperationRunner.prototype.strings = function (nativePattern) {
        return __awaiter(this, void 0, void 0, function () {
            var result, offset, current, page, _a, _b, _i, _c, item, s, page, _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        if (this.protocol === "native")
                            this.limitations.push(IdaProviderCapabilities_js_1.IDA_NATIVE_STRING_LIMITATION);
                        result = [];
                        offset = 0;
                        _f.label = 1;
                    case 1:
                        if (!(offset !== null)) return [3 /*break*/, 6];
                        current = offset;
                        if (!(this.protocol === "legacy")) return [3 /*break*/, 3];
                        _b = (_a = IdaProtocolValues_js_1.legacyPageSchema).parse;
                        return [4 /*yield*/, this.call("list_strings", { offset: offset, count: 0 })];
                    case 2:
                        page = _b.apply(_a, [_f.sent()]);
                        for (_i = 0, _c = page.data; _i < _c.length; _i++) {
                            item = _c[_i];
                            s = IdaProtocolValues_js_1.legacyStringSchema.parse(item);
                            result.push({ address: s.address, value: s.string });
                        }
                        offset = page.next_offset;
                        return [3 /*break*/, 5];
                    case 3:
                        _e = (_d = IdaProtocolValues_js_1.idaStringsPageSchema).parse;
                        return [4 /*yield*/, this.call("find_regex", {
                                pattern: this.protocol === "native"
                                    ? (nativePattern !== null && nativePattern !== void 0 ? nativePattern : "[\\s\\S]*")
                                    : "(?s).*",
                                offset: offset,
                                limit: 100,
                            })];
                    case 4:
                        page = _e.apply(_d, [_f.sent()]);
                        if (page.error !== undefined && page.error !== null)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("".concat(this.protocol === "native" ? "Native IDA" : "IDA", " string search failed: ").concat(page.error));
                        result.push.apply(result, page.matches.map(function (s) { return ({ address: s.addr, value: s.string }); }));
                        offset = (0, IdaProtocolValues_js_1.nextOffset)(page.cursor, current);
                        _f.label = 5;
                    case 5:
                        if (offset !== null && offset <= current)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA MCP string pagination did not advance.");
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/, result];
                }
            });
        });
    };
    IdaOperationRunner.prototype.assembly = function (fn) {
        return __awaiter(this, void 0, void 0, function () {
            var result_1, _a, _b, result, offset, page, _c, _d;
            var _e;
            var _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        if (!(this.protocol === "legacy")) return [3 /*break*/, 2];
                        _b = (_a = IdaProtocolValues_js_1.disassemblySchema).parse;
                        return [4 /*yield*/, this.call("disassemble_function", { start_address: fn.address })];
                    case 1:
                        result_1 = _b.apply(_a, [_g.sent()]);
                        this.verifyAssembly(fn, result_1);
                        return [2 /*return*/, result_1];
                    case 2:
                        offset = 0;
                        _g.label = 3;
                    case 3:
                        if (!(offset !== null)) return [3 /*break*/, 5];
                        _d = (_c = (this.protocol === "native"
                            ? IdaNativeProtocol_js_1.nativeDisassemblySchema
                            : IdaProtocolValues_js_1.modernDisassemblySchema)).parse;
                        return [4 /*yield*/, this.call("disasm", {
                                addr: fn.address,
                                offset: offset,
                                max_instructions: 100,
                            })];
                    case 4:
                        page = _d.apply(_c, [_g.sent()]);
                        if (page.asm === null || page.error !== undefined)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA disassembly failed: ".concat((_f = page.error) !== null && _f !== void 0 ? _f : "missing assembly"));
                        this.verifyAssembly(fn, page.asm);
                        if (result === undefined)
                            result = page.asm;
                        else
                            (_e = result.lines).push.apply(_e, page.asm.lines);
                        offset = (0, IdaProtocolValues_js_1.nextOffset)(page.cursor, offset);
                        return [3 /*break*/, 3];
                    case 5:
                        if (result === undefined)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA omitted assembly.");
                        return [2 /*return*/, result];
                }
            });
        });
    };
    IdaOperationRunner.prototype.verifyAssembly = function (fn, asm) {
        if (asm.start_ea !== fn.address || asm.name !== fn.name)
            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA disassembly identifies a different function than the resolved entry.");
    };
    IdaOperationRunner.prototype.pseudocode = function (fn) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, page, _c, _d, result, offset, page, _e, _f;
            var _g, _h;
            return __generator(this, function (_j) {
                switch (_j.label) {
                    case 0:
                        if (!(this.protocol === "legacy")) return [3 /*break*/, 2];
                        _b = (_a = zod_1.z
                            .string()
                            .nullable())
                            .parse;
                        return [4 /*yield*/, this.call("decompile_function", { address: fn.address })];
                    case 1: return [2 /*return*/, _b.apply(_a, [_j.sent()])];
                    case 2:
                        if (!(this.protocol === "native")) return [3 /*break*/, 4];
                        _d = (_c = IdaNativeProtocol_js_1.nativeDecompileSchema).parse;
                        return [4 /*yield*/, this.call("decompile", { addr: fn.address })];
                    case 3:
                        page = _d.apply(_c, [_j.sent()]);
                        if (page.addr !== fn.address)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA pseudocode identifies a different function than the resolved entry.");
                        if (!page.ok || page.error !== undefined || page.pseudocode === undefined)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA decompilation failed: ".concat((_g = page.error) !== null && _g !== void 0 ? _g : "missing pseudocode"));
                        this.limitations.push("Native pseudocode is rendered GUI text; the upstream viewer traversal is bounded and does not establish complete source recovery.");
                        return [2 /*return*/, page.pseudocode];
                    case 4:
                        result = [];
                        offset = 0;
                        _j.label = 5;
                    case 5:
                        if (!(offset !== null)) return [3 /*break*/, 7];
                        _f = (_e = IdaProtocolValues_js_1.modernDecompileSchema).parse;
                        return [4 /*yield*/, this.call("decompile", {
                                addr: fn.address,
                                offset: offset,
                                max_lines: 100,
                            })];
                    case 6:
                        page = _f.apply(_e, [_j.sent()]);
                        if (page.code === null || page.error !== undefined)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA decompilation failed: ".concat((_h = page.error) !== null && _h !== void 0 ? _h : "missing code"));
                        result.push(page.code);
                        offset = (0, IdaProtocolValues_js_1.nextOffset)(page.cursor, offset);
                        return [3 /*break*/, 5];
                    case 7: return [2 /*return*/, result.join("\n")];
                }
            });
        });
    };
    IdaOperationRunner.prototype.xrefs = function (address) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, page, _c, _d;
            var _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        if (!(this.protocol === "legacy")) return [3 /*break*/, 2];
                        _b = (_a = IdaProtocolValues_js_1.legacyXrefsSchema).parse;
                        return [4 /*yield*/, this.call("get_xrefs_to", { address: address })];
                    case 1: return [2 /*return*/, _b.apply(_a, [_f.sent()])];
                    case 2:
                        _d = (_c = (this.protocol === "native" ? IdaNativeProtocol_js_1.nativeXrefsSchema : IdaProtocolValues_js_1.modernXrefsSchema)).parse;
                        return [4 /*yield*/, this.call("xrefs_to", { addrs: [address], limit: 1000 })];
                    case 3:
                        page = _d.apply(_c, [_f.sent()])[0];
                        if ((page === null || page === void 0 ? void 0 : page.xrefs) == null || page.error !== undefined)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA xrefs failed: ".concat((_e = page === null || page === void 0 ? void 0 : page.error) !== null && _e !== void 0 ? _e : "missing references"));
                        if (page.more !== undefined)
                            this.referencesTruncated = page.more;
                        if (page.more === true)
                            this.limitations.push("Upstream xrefs_to capped results at 1000 references; additional references remain unknown.");
                        return [2 /*return*/, page.xrefs.map(function (xref) { return ({
                                address: xref.addr,
                                type: xref.type,
                                function: xref.fn,
                            }); })];
                }
            });
        });
    };
    IdaOperationRunner.prototype.relationships = function (fn, direction) {
        return __awaiter(this, void 0, void 0, function () {
            var queries, result, coverage, value, items, _i, items_1, item, page, _a, _b, _c, _d, item, querySet, rows, _e, _f, byQuery, _g, querySet_1, query, resolved, _h, querySet_2, query, resolved, _j;
            var _k;
            return __generator(this, function (_l) {
                switch (_l.label) {
                    case 0:
                        queries = [];
                        result = new Map();
                        coverage = {
                            status: "unknown",
                            reason: "The legacy relationship response does not report coverage.",
                        };
                        if (!this.readsCallGraph(direction)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.addCallGraphCallees(fn, result)];
                    case 1:
                        coverage = _l.sent();
                        return [2 /*return*/, {
                                items: __spreadArray([], result.values(), true),
                                coverage: coverage,
                                availability: coverage.status === "unknown"
                                    ? { available: false, reason: coverage.reason }
                                    : { available: true },
                            }];
                    case 2:
                        if (!(this.protocol === "legacy")) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.call(direction === "callers" ? "get_callers" : "get_callees", { function_address: fn.address })];
                    case 3:
                        value = _l.sent();
                        items = direction === "callers"
                            ? zod_1.z.array(IdaProtocolValues_js_1.idaFunctionSchema).parse(value)
                            : IdaProtocolValues_js_1.legacyCalleesSchema.parse(value);
                        for (_i = 0, items_1 = items; _i < items_1.length; _i++) {
                            item = items_1[_i];
                            if ("type" in item && item.type === "external")
                                result.set(item.address, identity(__assign(__assign({}, item), { size: "unknown" })));
                            else
                                queries.push(item.name);
                        }
                        return [3 /*break*/, 7];
                    case 4:
                        if (!(direction === "callers")) return [3 /*break*/, 5];
                        this.limitations.push("Upstream xrefs classify references as code or data, without proving call edges. Direct callers are unavailable in this profile.");
                        return [2 /*return*/, {
                                items: [],
                                availability: {
                                    available: false,
                                    reason: "Upstream xrefs do not establish direct caller relationships.",
                                },
                                coverage: {
                                    status: "unknown",
                                    reason: "Upstream xrefs do not establish direct caller relationships.",
                                },
                            }];
                    case 5:
                        _b = (_a = (this.protocol === "native" ? IdaNativeProtocol_js_1.nativeCalleesSchema : IdaProtocolValues_js_1.modernCalleesSchema)).parse;
                        return [4 /*yield*/, this.call("callees", { addrs: [fn.address], limit: 500 })];
                    case 6:
                        page = _b.apply(_a, [_l.sent()])[0];
                        if ((page === null || page === void 0 ? void 0 : page.callees) == null || page.error !== undefined)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA callees failed: ".concat((_k = page === null || page === void 0 ? void 0 : page.error) !== null && _k !== void 0 ? _k : "missing callees"));
                        if (page.more === true)
                            this.limitations.push("Upstream callees capped results at 500; additional callees remain unknown.");
                        coverage =
                            page.more === true
                                ? {
                                    status: "partial",
                                    limitations: [
                                        "Upstream callees capped results at 500; additional callees remain unknown.",
                                    ],
                                }
                                : { status: "complete" };
                        for (_c = 0, _d = page.callees; _c < _d.length; _c++) {
                            item = _d[_c];
                            if ("type" in item && item.type === "external")
                                result.set(item.addr, identity({ address: item.addr, name: item.name, size: "unknown" }));
                            else
                                queries.push(item.addr);
                        }
                        _l.label = 7;
                    case 7:
                        querySet = new Set(queries);
                        if (!(this.protocol === "native" && querySet.size > 0)) return [3 /*break*/, 9];
                        _f = (_e = IdaProtocolValues_js_1.modernLookupBatchSchema).parse;
                        return [4 /*yield*/, this.call("lookup_funcs", { queries: __spreadArray([], querySet, true) })];
                    case 8:
                        rows = _f.apply(_e, [_l.sent()]);
                        byQuery = new Map(rows.map(function (row) { return [row.query, row]; }));
                        if (rows.length !== querySet.size ||
                            byQuery.size !== rows.length ||
                            rows.some(function (row) { return !querySet.has(row.query); }))
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("Native IDA returned an inconsistent callee lookup batch.");
                        for (_g = 0, querySet_1 = querySet; _g < querySet_1.length; _g++) {
                            query = querySet_1[_g];
                            resolved = identity(this.lookupFunction(query, byQuery.get(query)));
                            result.set(resolved.address, resolved);
                        }
                        return [3 /*break*/, 13];
                    case 9:
                        _h = 0, querySet_2 = querySet;
                        _l.label = 10;
                    case 10:
                        if (!(_h < querySet_2.length)) return [3 /*break*/, 13];
                        query = querySet_2[_h];
                        _j = identity;
                        return [4 /*yield*/, this.resolve(query)];
                    case 11:
                        resolved = _j.apply(void 0, [_l.sent()]);
                        result.set(resolved.address, resolved);
                        _l.label = 12;
                    case 12:
                        _h++;
                        return [3 /*break*/, 10];
                    case 13: return [2 /*return*/, {
                            items: __spreadArray([], result.values(), true),
                            coverage: coverage,
                            availability: { available: true },
                        }];
                }
            });
        });
    };
    IdaOperationRunner.prototype.run = function (operation, parameters) {
        return __awaiter(this, void 0, void 0, function () {
            var query, matches, items, nativePattern, items, queried, inspectedAddress, fn, _a, _b, relationships, _c, _d, _e;
            var _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        query = operation === "search_procedures" || operation === "search_strings"
                            ? analysisSearch_js_1.analysisSearchQuerySchema.parse(parameters)
                            : undefined;
                        matches = query === undefined ? undefined : (0, analysisSearch_js_1.analysisSearchPredicate)(query);
                        if (!(operation === "list_procedures" || operation === "search_procedures")) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.functions()];
                    case 1:
                        items = (_g.sent()).map(function (fn) { return ({
                            address: fn.address,
                            value: fn.name,
                        }); });
                        return [2 /*return*/, matches === undefined
                                ? items
                                : items.filter(function (_a) {
                                    var value = _a.value;
                                    return matches(value);
                                })];
                    case 2:
                        if (!(operation === "list_strings" || operation === "search_strings")) return [3 /*break*/, 4];
                        nativePattern = this.protocol === "native" && (query === null || query === void 0 ? void 0 : query.mode) === "literal"
                            ? (0, IdaNativeProtocol_js_1.nativeLiteralSearchPattern)(query.pattern, query.case_sensitive)
                            : undefined;
                        return [4 /*yield*/, this.strings(nativePattern)];
                    case 3:
                        items = _g.sent();
                        return [2 /*return*/, matches !== undefined
                                ? items.filter(function (_a) {
                                    var value = _a.value;
                                    return matches(value);
                                })
                                : parameters.address === undefined
                                    ? items
                                    : items.filter(function (_a) {
                                        var address = _a.address;
                                        return address === IdaProtocolValues_js_1.idaAddressSchema.parse(parameters.address);
                                    })];
                    case 4:
                        if (operation === "list_documents") {
                            if (this.options.admittedDocument === undefined)
                                throw new analysisErrorCore_js_1.AnalysisProtocolError("The admitted IDA program is unknown.");
                            return [2 /*return*/, [this.options.admittedDocument]];
                        }
                        if (operation === "resolve_containing_procedure") {
                            queried = IdaProtocolValues_js_1.idaAddressSchema.parse(parameters.address);
                            this.locations.push({ kind: "address", address: queried });
                            return [2 /*return*/, this.containingProcedure(queried)];
                        }
                        if (!(operation === "xrefs")) return [3 /*break*/, 6];
                        inspectedAddress = IdaProtocolValues_js_1.idaAddressSchema.parse(parameters.address);
                        this.locations.push({ kind: "address", address: inspectedAddress });
                        return [4 /*yield*/, this.xrefs(inspectedAddress)];
                    case 5: return [2 /*return*/, (_g.sent()).map(function (_a) {
                            var address = _a.address;
                            return address;
                        })];
                    case 6: return [4 /*yield*/, this.resolve(zod_1.z.string().min(1).parse(parameters.procedure), this.options.selectorOrigin === "provider" ? undefined : operation)];
                    case 7:
                        fn = _g.sent();
                        this.locations.push({ kind: "address", address: fn.address });
                        _a = operation;
                        switch (_a) {
                            case "procedure_address": return [3 /*break*/, 8];
                            case "procedure_pseudo_code": return [3 /*break*/, 9];
                            case "procedure_assembly": return [3 /*break*/, 10];
                            case "procedure_callers": return [3 /*break*/, 12];
                            case "procedure_callees": return [3 /*break*/, 12];
                            case "read_function_instructions": return [3 /*break*/, 14];
                            case "analyze_function": return [3 /*break*/, 16];
                        }
                        return [3 /*break*/, 17];
                    case 8: return [2 /*return*/, fn.address];
                    case 9: return [2 /*return*/, this.pseudocode(fn)];
                    case 10:
                        _b = lines;
                        return [4 /*yield*/, this.assembly(fn)];
                    case 11: return [2 /*return*/, _b.apply(void 0, [_g.sent()]).join("\n")];
                    case 12:
                        if (operation === "procedure_callers" && this.protocol !== "legacy")
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("This IDA MCP profile cannot distinguish direct callers from other code references.");
                        return [4 /*yield*/, this.relationships(fn, operation === "procedure_callers" ? "callers" : "callees")];
                    case 13:
                        relationships = _g.sent();
                        this.relationshipCoverage = relationships.coverage;
                        return [2 /*return*/, relationships.items.map(function (_a) {
                                var address = _a.address;
                                return address;
                            })];
                    case 14:
                        _d = (_c = hopperValues_js_1.functionInstructionWindowSchema).parse;
                        _f = {
                            procedure: identity(fn)
                        };
                        _e = lines;
                        return [4 /*yield*/, this.assembly(fn)];
                    case 15: return [2 /*return*/, _d.apply(_c, [(_f.instructions = _e.apply(void 0, [_g.sent()]),
                                _f.limitations = IdaProviderCapabilities_js_1.IDA_LIMITATIONS,
                                _f)])];
                    case 16: return [2 /*return*/, this.dossier(fn)];
                    case 17: return [2 /*return*/];
                }
            });
        });
    };
    IdaOperationRunner.prototype.dossier = function (fn) {
        return __awaiter(this, void 0, void 0, function () {
            var asm, pseudocode, callers, callees, signature;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.assembly(fn)];
                    case 1:
                        asm = _a.sent();
                        return [4 /*yield*/, this.pseudocode(fn)];
                    case 2:
                        pseudocode = _a.sent();
                        return [4 /*yield*/, this.relationships(fn, "callers")];
                    case 3:
                        callers = _a.sent();
                        return [4 /*yield*/, this.relationships(fn, "callees")];
                    case 4:
                        callees = _a.sent();
                        this.relationshipCoverage = (0, functionCallCoverage_js_1.combineFunctionRelationshipCoverage)(callers.coverage, callees.coverage);
                        signature = asm.return_type == null || asm.arguments == null
                            ? null
                            : "".concat(asm.return_type, " ").concat(fn.name, "(").concat(asm.arguments.map(function (arg) { return "".concat(arg.type, " ").concat(arg.name); }).join(", "), ")");
                        return [2 /*return*/, hopperValues_js_1.functionDossierSchema.parse({
                                procedure: __assign(__assign({}, identity(fn)), { signature: signature, locals: [] }),
                                pseudocode: pseudocode !== null && pseudocode !== void 0 ? pseudocode : "",
                                assembly: lines(asm),
                                comments: [],
                                callers: callers.items,
                                callees: callees.items,
                                incoming_references: [],
                                outgoing_references: [],
                                referenced_strings: [],
                                referenced_names: [],
                                basic_blocks: [],
                                native_api: null,
                                native_value_flow: null,
                                facet_availability: {
                                    pseudocode: pseudocode === null
                                        ? { available: false, reason: "IDA did not supply pseudocode." }
                                        : { available: true },
                                    assembly: { available: true },
                                    comments: {
                                        available: false,
                                        reason: "IDA adapter does not expose typed comments.",
                                    },
                                    callers: callers.availability,
                                    callees: callees.availability,
                                    references: {
                                        available: false,
                                        reason: "IDA adapter does not expose typed reference edges.",
                                    },
                                    strings_names: {
                                        available: false,
                                        reason: "IDA adapter does not expose function-referenced strings and names.",
                                    },
                                    cfg: {
                                        available: false,
                                        reason: "IDA adapter does not expose basic blocks.",
                                    },
                                },
                                limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], IdaProviderCapabilities_js_1.IDA_LIMITATIONS, true), this.limitations, true), [
                                    "Stack frame records are not evidence of source locals. Rendered comments do not identify regular versus inline origin."
                                ], false), (pseudocode === null ? ["Pseudocode is unavailable."] : []), true),
                            })];
                }
            });
        });
    };
    return IdaOperationRunner;
}());
exports.IdaOperationRunner = IdaOperationRunner;
