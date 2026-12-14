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
exports.createStreamableHttpJebMcpConnection = exports.decodeJebToolResult = exports.JEB_ENGINE_TOOLS = void 0;
var client_1 = require("@modelcontextprotocol/client");
var zod_1 = require("zod");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var JebMcpConnectionOwner_js_1 = require("./JebMcpConnectionOwner.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var SharedStartupAttempt_js_1 = require("../process/SharedStartupAttempt.js");
var result_js_1 = require("../domain/result.js");
var JebMcpDeadline_js_1 = require("./JebMcpDeadline.js");
/** Upstream protocol names for the operations REA exposes. */
exports.JEB_ENGINE_TOOLS = {
    inspect_jeb_client: "get_client_information",
    open_jeb_project: "open_project",
    list_jeb_units: "list_units",
    decompile_jeb_item: "decompile_code_item",
};
var RELEVANT_ENGINE_TOOLS = new Set(Object.values(exports.JEB_ENGINE_TOOLS));
var toolResultSchema = zod_1.z.object({
    isError: zod_1.z.boolean().optional(),
    structuredContent: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional(),
    content: zod_1.z
        .array(zod_1.z.object({ type: zod_1.z.string(), text: zod_1.z.string().optional() }).passthrough())
        .default([]),
});
/** Decode a JEB MCP tool result without inventing an empty observation. */
var decodeJebToolResult = function (input) {
    var _a, _b;
    var result = toolResultSchema.parse(input);
    var blocks = result.content.flatMap(function (block) {
        return block.type === "text" && block.text !== undefined ? [block.text] : [];
    });
    var decoded;
    if (result.structuredContent !== undefined) {
        decoded = jsonValue_js_1.jsonValueSchema.parse(result.structuredContent);
    }
    else {
        if (blocks.length !== 1)
            throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP omitted a single structured or text result; unsupported content cannot establish an empty observation.");
        var text = (_a = blocks[0]) !== null && _a !== void 0 ? _a : "null";
        try {
            decoded = jsonValue_js_1.jsonValueSchema.parse(JSON.parse(text));
        }
        catch (_c) {
            decoded = text;
        }
    }
    if (result.isError === true && !isJebFailureEnvelope(decoded))
        throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP tool failed: ".concat((_b = blocks[0]) !== null && _b !== void 0 ? _b : "error-marked result without a JEB failure envelope"), { cause: decoded });
    return decoded;
};
exports.decodeJebToolResult = decodeJebToolResult;
var isJebFailureEnvelope = function (value) {
    return typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        value.success === false;
};
/** Serve JEB requests from a running engine client over streamable HTTP. */
var createStreamableHttpJebMcpConnection = function (endpoint, timeouts) {
    var _a, _b;
    var discoveryTimeoutMs = (_a = timeouts === null || timeouts === void 0 ? void 0 : timeouts.discoveryTimeoutMs) !== null && _a !== void 0 ? _a : client_1.DEFAULT_REQUEST_TIMEOUT_MSEC;
    var requestTimeoutMs = (_b = timeouts === null || timeouts === void 0 ? void 0 : timeouts.requestTimeoutMs) !== null && _b !== void 0 ? _b : client_1.DEFAULT_REQUEST_TIMEOUT_MSEC;
    var state;
    var closing;
    var closed = false;
    var waitForAcquisition = function (owner, attempt, signal) { return __awaiter(void 0, void 0, void 0, function () {
        var waited, outcome, _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, attempt.wait(signal)];
                case 1:
                    waited = _c.sent();
                    if (!(waited.status === "cancelled")) return [3 /*break*/, 5];
                    if (!(owner.acquisitionFailure === undefined)) return [3 /*break*/, 2];
                    _b = undefined;
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, attempt.promise];
                case 3:
                    _b = _c.sent();
                    _c.label = 4;
                case 4:
                    _a = _b;
                    return [3 /*break*/, 6];
                case 5:
                    _a = waited.value;
                    _c.label = 6;
                case 6:
                    outcome = _a;
                    if (outcome !== undefined && !outcome.ok)
                        throw outcome.error;
                    if (outcome === undefined || (signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("jeb_mcp_catalog", {
                            cause: signal === null || signal === void 0 ? void 0 : signal.reason,
                        });
                    return [2 /*return*/, outcome.value];
            }
        });
    }); };
    var dispose = function (owner) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, owner.close()];
                case 1:
                    _a.sent();
                    if (state === owner)
                        state = undefined;
                    return [2 /*return*/];
            }
        });
    }); };
    var connect = function (signal) { return __awaiter(void 0, void 0, void 0, function () {
        var owner, acquisition;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("jeb_mcp_catalog", {
                            cause: signal.reason,
                        });
                    if (!(closing !== undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, closing];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2:
                    if (!closed) return [3 /*break*/, 5];
                    if (!(state !== undefined)) return [3 /*break*/, 4];
                    return [4 /*yield*/, dispose(state)];
                case 3:
                    _a.sent();
                    _a.label = 4;
                case 4: throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP connection is closed");
                case 5:
                    if ((state === null || state === void 0 ? void 0 : state.tools) !== undefined && !state.disposing)
                        return [2 /*return*/, state.tools];
                    if ((state === null || state === void 0 ? void 0 : state.acquisition) !== undefined)
                        return [2 /*return*/, waitForAcquisition(state, state.acquisition, signal)];
                    if (!(state !== undefined)) return [3 /*break*/, 7];
                    return [4 /*yield*/, dispose(state)];
                case 6:
                    _a.sent();
                    if (state !== undefined || closing !== undefined)
                        return [2 /*return*/, connect(signal)];
                    _a.label = 7;
                case 7:
                    owner = new JebMcpConnectionOwner_js_1.JebMcpConnectionOwner(endpoint);
                    state = owner;
                    acquisition = new SharedStartupAttempt_js_1.SharedStartupAttempt(function (startupSignal) { return __awaiter(void 0, void 0, void 0, function () {
                        var deadline, tools, cause_1, failure, cleanupCause_1;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    deadline = new JebMcpDeadline_js_1.JebMcpDeadline(discoveryTimeoutMs, startupSignal);
                                    _a.label = 1;
                                case 1:
                                    _a.trys.push([1, 4, 9, 10]);
                                    return [4 /*yield*/, owner.client.connect(owner.transport, {
                                            signal: deadline.signal,
                                        })];
                                case 2:
                                    _a.sent();
                                    return [4 /*yield*/, readToolNames(owner.client, deadline.signal)];
                                case 3:
                                    tools = _a.sent();
                                    deadline.signal.throwIfAborted();
                                    owner.tools = tools;
                                    return [2 /*return*/, (0, result_js_1.ok)(tools)];
                                case 4:
                                    cause_1 = _a.sent();
                                    failure = physicalFailure("catalog", deadline.failure("jeb_mcp_catalog", cause_1));
                                    owner.acquisitionFailure = { cause: failure };
                                    owner.signal.abort(failure);
                                    _a.label = 5;
                                case 5:
                                    _a.trys.push([5, 7, , 8]);
                                    return [4 /*yield*/, dispose(owner)];
                                case 6:
                                    _a.sent();
                                    return [3 /*break*/, 8];
                                case 7:
                                    cleanupCause_1 = _a.sent();
                                    if (!(cleanupCause_1 instanceof providerCleanupError_js_1.ProviderCleanupError))
                                        throw cleanupCause_1;
                                    return [2 /*return*/, (0, result_js_1.err)(new JebMcpConnectionOwner_js_1.JebMcpAcquisitionCleanupFailure(failure, cleanupCause_1))];
                                case 8: return [2 /*return*/, (0, result_js_1.err)(failure)];
                                case 9:
                                    deadline.dispose();
                                    return [7 /*endfinally*/];
                                case 10: return [2 /*return*/];
                            }
                        });
                    }); }, owner.signal.signal);
                    owner.acquisition = acquisition;
                    void acquisition.promise.then(function () {
                        if (owner.acquisition === acquisition)
                            owner.acquisition = undefined;
                    }, function () {
                        if (owner.acquisition === acquisition)
                            owner.acquisition = undefined;
                    });
                    return [2 /*return*/, waitForAcquisition(owner, acquisition, signal)];
            }
        });
    }); };
    return {
        connect: connect,
        listTools: function (signal) {
            return __awaiter(this, void 0, void 0, function () {
                var existing, tools, owner, discoverySignal, deadline, refreshed, cause_2;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            existing = (state === null || state === void 0 ? void 0 : state.tools) !== undefined;
                            return [4 /*yield*/, connect(signal)];
                        case 1:
                            tools = _a.sent();
                            if (!existing)
                                return [2 /*return*/, tools];
                            owner = state;
                            if (owner === undefined)
                                throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP client failed to connect");
                            discoverySignal = signal === undefined
                                ? owner.signal.signal
                                : AbortSignal.any([signal, owner.signal.signal]);
                            deadline = new JebMcpDeadline_js_1.JebMcpDeadline(discoveryTimeoutMs, discoverySignal);
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 4, 5, 6]);
                            return [4 /*yield*/, readToolNames(owner.client, deadline.signal)];
                        case 3:
                            refreshed = _a.sent();
                            owner.tools = refreshed;
                            return [2 /*return*/, refreshed];
                        case 4:
                            cause_2 = _a.sent();
                            throw physicalFailure("catalog", deadline.failure("jeb_mcp_catalog", cause_2));
                        case 5:
                            deadline.dispose();
                            return [7 /*endfinally*/];
                        case 6: return [2 /*return*/];
                    }
                });
            });
        },
        call: function (name, args, signal) {
            return __awaiter(this, void 0, void 0, function () {
                var owner, requestSignal, deadline, result, cause_3;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, connect(signal)];
                        case 1:
                            _a.sent();
                            owner = state;
                            if (owner === undefined || owner.tools === undefined)
                                throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP client failed to connect");
                            requestSignal = signal === undefined
                                ? owner.signal.signal
                                : AbortSignal.any([signal, owner.signal.signal]);
                            deadline = new JebMcpDeadline_js_1.JebMcpDeadline(requestTimeoutMs, requestSignal);
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 4, 5, 6]);
                            return [4 /*yield*/, owner.client.callTool({ name: name, arguments: args }, { timeout: deadline.remainingMs(), signal: deadline.signal })];
                        case 3:
                            result = _a.sent();
                            return [3 /*break*/, 6];
                        case 4:
                            cause_3 = _a.sent();
                            throw physicalFailure("tool", deadline.failure(name, cause_3));
                        case 5:
                            deadline.dispose();
                            return [7 /*endfinally*/];
                        case 6: return [2 /*return*/, (0, exports.decodeJebToolResult)(result)];
                    }
                });
            });
        },
        close: function () {
            return __awaiter(this, void 0, void 0, function () {
                var operation;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            closed = true;
                            if (closing !== undefined)
                                return [2 /*return*/, closing];
                            operation = (function () { return __awaiter(_this, void 0, void 0, function () {
                                var owner;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            owner = state;
                                            if (owner === undefined)
                                                return [2 /*return*/];
                                            owner.tools = undefined;
                                            owner.signal.abort();
                                            if (!(owner.acquisition !== undefined)) return [3 /*break*/, 2];
                                            return [4 /*yield*/, owner.acquisition.promise.catch(function () { return undefined; })];
                                        case 1:
                                            _a.sent();
                                            _a.label = 2;
                                        case 2:
                                            if (!(state === owner)) return [3 /*break*/, 4];
                                            return [4 /*yield*/, dispose(owner)];
                                        case 3:
                                            _a.sent();
                                            _a.label = 4;
                                        case 4: return [2 /*return*/];
                                    }
                                });
                            }); })();
                            closing = operation;
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, , 3, 4]);
                            return [4 /*yield*/, operation];
                        case 2:
                            _a.sent();
                            return [3 /*break*/, 4];
                        case 3:
                            if (closing === operation)
                                closing = undefined;
                            return [7 /*endfinally*/];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        },
    };
};
exports.createStreamableHttpJebMcpConnection = createStreamableHttpJebMcpConnection;
var readToolNames = function (client, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var names, cursor, page, _i, _a, tool, next;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                names = new Set();
                _b.label = 1;
            case 1:
                signal.throwIfAborted();
                return [4 /*yield*/, client.request(__assign({ method: "tools/list" }, (cursor === undefined ? {} : { params: { cursor: cursor } })), { signal: signal })];
            case 2:
                page = _b.sent();
                for (_i = 0, _a = page.tools; _i < _a.length; _i++) {
                    tool = _a[_i];
                    if (RELEVANT_ENGINE_TOOLS.has(tool.name))
                        names.add(tool.name);
                }
                next = page.nextCursor;
                if (next !== undefined && next === cursor)
                    throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP repeated a tool catalog cursor");
                signal.throwIfAborted();
                if (names.size === RELEVANT_ENGINE_TOOLS.size)
                    return [2 /*return*/, __spreadArray([], names, true)];
                cursor = next;
                _b.label = 3;
            case 3:
                if (cursor !== undefined) return [3 /*break*/, 1];
                _b.label = 4;
            case 4: return [2 /*return*/, __spreadArray([], names, true)];
        }
    });
}); };
var physicalFailure = function (phase, cause) {
    return cause instanceof analysisErrorBase_js_1.AnalysisError
        ? cause
        : new JebMcpConnectionOwner_js_1.JebMcpPhysicalFailure(phase, cause);
};
