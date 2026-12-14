"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvidenceMcpServer = exports.forgetPendingMcpRequest = exports.currentMcpRequestSignal = void 0;
var node_async_hooks_1 = require("node:async_hooks");
var server_1 = require("@modelcontextprotocol/server");
var errorSchemas_js_1 = require("../contracts/errorSchemas.js");
var compactInputSchema_js_1 = require("../contracts/compactInputSchema.js");
var catalogIdentity_js_1 = require("../catalogIdentity.js");
var toolSchemaMetadata_js_1 = require("../contracts/toolSchemaMetadata.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var toolEffects_js_1 = require("../contracts/toolEffects.js");
var toolResultEncoding_js_1 = require("./toolResultEncoding.js");
var currentRequestSignal = new node_async_hooks_1.AsyncLocalStorage();
/** Signal for the completion request currently being dispatched by the SDK. */
var currentMcpRequestSignal = function () {
    return currentRequestSignal.getStore();
};
exports.currentMcpRequestSignal = currentMcpRequestSignal;
/** A Zod schema whose standard interface exposes a JSON Schema projection. */
var hasAdvertisedInputJsonSchema = function (value) {
    if (typeof value !== "object" || value === null)
        return false;
    var standard = Reflect.get(value, "~standard");
    if (typeof standard !== "object" || standard === null)
        return false;
    var jsonSchema = Reflect.get(standard, "jsonSchema");
    return (typeof jsonSchema === "object" &&
        jsonSchema !== null &&
        Reflect.get(jsonSchema, "input") !== undefined);
};
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
/** Remove only client-facing output schemas; SDK registrations stay canonical. */
var omitOutputSchemasFromToolsList = function (message, requestId) {
    if (!(0, server_1.isJSONRPCResultResponse)(message) ||
        message.id !== requestId ||
        !isRecord(message.result) ||
        !Array.isArray(message.result.tools))
        return message;
    return __assign(__assign({}, message), { result: __assign(__assign({}, message.result), { tools: message.result.tools.map(function (tool) {
                if (!isRecord(tool))
                    return tool;
                var _outputSchema = tool.outputSchema, advertisedTool = __rest(tool, ["outputSchema"]);
                return advertisedTool;
            }) }) });
};
/** Release every transport-owned reference for a cancelled/completed request. */
var forgetPendingMcpRequest = function (pendingTools, pendingToolLists, pendingCompletions, id) {
    var _a;
    pendingTools.delete(id);
    pendingToolLists.delete(id);
    (_a = pendingCompletions.get(id)) === null || _a === void 0 ? void 0 : _a.abort();
    pendingCompletions.delete(id);
};
exports.forgetPendingMcpRequest = forgetPendingMcpRequest;
/** Bind oversized MCP error recovery to this server's Evidence ledger. */
var EvidenceMcpServer = /** @class */ (function (_super) {
    __extends(EvidenceMcpServer, _super);
    function EvidenceMcpServer(info, options, recordEvidence, delivery, compactPresentation, omitOutputSchemas) {
        if (compactPresentation === void 0) { compactPresentation = undefined; }
        if (omitOutputSchemas === void 0) { omitOutputSchemas = false; }
        var _this = _super.call(this, info, options) || this;
        _this.recordEvidence = recordEvidence;
        _this.delivery = delivery;
        _this.omitOutputSchemas = omitOutputSchemas;
        _this.compactPresentation =
            compactPresentation === undefined
                ? undefined
                : { budgetBytes: compactPresentation.budgetBytes };
        _this.catalogIdentity =
            _this.compactPresentation === undefined && !_this.omitOutputSchemas
                ? catalogIdentity_js_1.CATALOG_IDENTITY
                : (0, catalogIdentity_js_1.createCatalogIdentity)(_this.compactPresentation, _this.omitOutputSchemas ? "off" : "full");
        return _this;
    }
    /**
     * Compact advertised input schemas and optionally omit output-schema
     * advertisements. Canonical parsers and contracts remain registered; the
     * output-schema-off path validates successful structured results locally.
     * The signatures mirror the SDK's registrations so call sites keep their
     * inferred handler argument types.
     */
    EvidenceMcpServer.prototype.registerTool = function (name, config, callback) {
        var _a;
        var budget = (_a = this.compactPresentation) === null || _a === void 0 ? void 0 : _a.budgetBytes;
        var inputSchema = budget !== undefined &&
            config !== undefined &&
            hasAdvertisedInputJsonSchema(config.inputSchema)
            ? (0, toolSchemaMetadata_js_1.transformAdvertisedInputJsonSchema)(config.inputSchema, function (projected) {
                return (0, compactInputSchema_js_1.presentAdvertisedInputSchema)(projected, { budgetBytes: budget });
            })
            : undefined;
        var registeredConfig = inputSchema === undefined ? config : __assign(__assign({}, config), { inputSchema: inputSchema });
        return _super.prototype.registerTool.call(this, name, registeredConfig, callback);
    };
    /** Preserve the SDK transport lifecycle while retaining oversized errors. */
    EvidenceMcpServer.prototype.connect = function (transport) {
        return _super.prototype.connect.call(this, new ErrorEvidenceTransport(transport, this.recordEvidence, this.delivery, this.omitOutputSchemas));
    };
    return EvidenceMcpServer;
}(server_1.McpServer));
exports.EvidenceMcpServer = EvidenceMcpServer;
var ErrorEvidenceTransport = /** @class */ (function () {
    function ErrorEvidenceTransport(transport, recordEvidence, delivery, omitOutputSchemas) {
        var _this = this;
        this.transport = transport;
        this.recordEvidence = recordEvidence;
        this.delivery = delivery;
        this.omitOutputSchemas = omitOutputSchemas;
        this.pendingTools = new Map();
        this.pendingToolLists = new Set();
        this.pendingCompletions = new Map();
        if (transport.hasPerRequestStream !== undefined)
            this.hasPerRequestStream = transport.hasPerRequestStream;
        transport.onmessage = function (message, extra) {
            var _a, _b, _c;
            if ((0, server_1.isJSONRPCRequest)(message) &&
                message.method === "tools/call" &&
                typeof ((_a = message.params) === null || _a === void 0 ? void 0 : _a["name"]) === "string")
                _this.pendingTools.set(message.id, message.params["name"]);
            if ((0, server_1.isJSONRPCRequest)(message) && message.method === "tools/list")
                _this.pendingToolLists.add(message.id);
            if ((0, server_1.isJSONRPCRequest)(message) && message.method === "completion/complete")
                _this.pendingCompletions.set(message.id, new AbortController());
            // The SDK suppresses replies after cancellation, so send() cannot release
            // this bookkeeping. Keep transport authentication outside retained data.
            if ((0, server_1.isJSONRPCNotification)(message) &&
                message.method === "notifications/cancelled") {
                var id = (_b = message.params) === null || _b === void 0 ? void 0 : _b["requestId"];
                if (typeof id === "string" || typeof id === "number")
                    (0, exports.forgetPendingMcpRequest)(_this.pendingTools, _this.pendingToolLists, _this.pendingCompletions, id);
            }
            var completion = (0, server_1.isJSONRPCRequest)(message) && message.method === "completion/complete"
                ? _this.pendingCompletions.get(message.id)
                : undefined;
            if (completion === undefined)
                (_c = _this.onmessage) === null || _c === void 0 ? void 0 : _c.call(_this, message, extra);
            else
                currentRequestSignal.run(completion.signal, function () { var _a; return (_a = _this.onmessage) === null || _a === void 0 ? void 0 : _a.call(_this, message, extra); });
        };
        transport.onerror = function (error) { var _a; return (_a = _this.onerror) === null || _a === void 0 ? void 0 : _a.call(_this, error); };
        transport.onclose = function () {
            var _a;
            _this.pendingTools.clear();
            _this.pendingToolLists.clear();
            for (var _i = 0, _b = _this.pendingCompletions.values(); _i < _b.length; _i++) {
                var completion = _b[_i];
                completion.abort();
            }
            _this.pendingCompletions.clear();
            (_a = _this.onclose) === null || _a === void 0 ? void 0 : _a.call(_this);
        };
    }
    Object.defineProperty(ErrorEvidenceTransport.prototype, "sessionId", {
        get: function () {
            return this.transport.sessionId;
        },
        set: function (value) {
            this.transport.sessionId = value;
        },
        enumerable: false,
        configurable: true
    });
    ErrorEvidenceTransport.prototype.start = function () {
        return this.transport.start();
    };
    ErrorEvidenceTransport.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, completion;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, , 2, 3]);
                        return [4 /*yield*/, this.transport.close()];
                    case 1:
                        _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        this.pendingTools.clear();
                        this.pendingToolLists.clear();
                        for (_i = 0, _a = this.pendingCompletions.values(); _i < _a.length; _i++) {
                            completion = _a[_i];
                            completion.abort();
                        }
                        this.pendingCompletions.clear();
                        return [7 /*endfinally*/];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ErrorEvidenceTransport.prototype.setProtocolVersion = function (version) {
        var _a, _b;
        (_b = (_a = this.transport).setProtocolVersion) === null || _b === void 0 ? void 0 : _b.call(_a, version);
    };
    ErrorEvidenceTransport.prototype.setSupportedProtocolVersions = function (versions) {
        var _a, _b;
        (_b = (_a = this.transport).setSupportedProtocolVersions) === null || _b === void 0 ? void 0 : _b.call(_a, versions);
    };
    ErrorEvidenceTransport.prototype.send = function (message, options) {
        return __awaiter(this, void 0, void 0, function () {
            var id, tool, omitToolSchemas, recovered, advertised, _a, _diagnostic, result, marked;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        id = "id" in message &&
                            (typeof message.id === "string" || typeof message.id === "number")
                            ? message.id
                            : undefined;
                        tool = id === undefined ? undefined : this.pendingTools.get(id);
                        omitToolSchemas = this.omitOutputSchemas &&
                            id !== undefined &&
                            this.pendingToolLists.has(id);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 6, 7]);
                        recovered = this.recoverError(message, tool);
                        advertised = omitToolSchemas
                            ? omitOutputSchemasFromToolsList(recovered, id)
                            : recovered;
                        if (!((0, server_1.isJSONRPCResultResponse)(advertised) &&
                            (0, server_1.isCallToolResult)(advertised.result) &&
                            advertised.result.isError === true)) return [3 /*break*/, 3];
                        _a = advertised.result, _diagnostic = _a.structuredContent, result = __rest(_a, ["structuredContent"]);
                        marked = tool !== undefined &&
                            (0, toolEffects_js_1.toolReturnsTargetContent)(tool) &&
                            !(0, toolResultEncoding_js_1.carriesTargetContentMarker)(result)
                            ? __assign(__assign({}, result), { _meta: __assign(__assign({}, result._meta), toolResultEncoding_js_1.TARGET_CONTENT_RESULT_META) }) : result;
                        return [4 /*yield*/, this.transport.send(__assign(__assign({}, advertised), { result: marked }), options)];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, this.transport.send(advertised, options)];
                    case 4:
                        _b.sent();
                        _b.label = 5;
                    case 5: return [3 /*break*/, 7];
                    case 6:
                        if (!(0, server_1.isJSONRPCRequest)(message) && id !== undefined) {
                            (0, exports.forgetPendingMcpRequest)(this.pendingTools, this.pendingToolLists, this.pendingCompletions, id);
                        }
                        return [7 /*endfinally*/];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    ErrorEvidenceTransport.prototype.recoverError = function (message, tool) {
        var _a, _b;
        if (!(0, server_1.isJSONRPCResultResponse)(message) ||
            !(0, server_1.isCallToolResult)(message.result) ||
            message.result.isError !== true)
            return message;
        var budget = this.delivery.resultBudgetBytes;
        // Count the provenance marker exactly as the projected error did, and keep
        // it on the replacement: the retained original may hold target content.
        var targetContent = (0, toolResultEncoding_js_1.carriesTargetContentMarker)(message.result) ||
            (tool !== undefined && (0, toolEffects_js_1.toolReturnsTargetContent)(tool));
        // SDK validation failures have no structured carrier. Size their existing
        // text-only result without serializing the complete JSON-RPC message.
        var isStructured = message.result.structuredContent !== undefined;
        var structured = isStructured
            ? jsonValue_js_1.jsonObjectSchema.parse(message.result.structuredContent)
            : undefined;
        var sdkResultWithMarker = !isStructured &&
            targetContent &&
            !(0, toolResultEncoding_js_1.carriesTargetContentMarker)(message.result)
            ? __assign(__assign({}, message.result), { _meta: __assign(__assign({}, message.result._meta), toolResultEncoding_js_1.TARGET_CONTENT_RESULT_META) }) : message.result;
        var encoded = structured !== undefined
            ? (0, toolResultEncoding_js_1.encodeToolResult)(structured, budget, "error-text", targetContent)
            : (0, toolResultEncoding_js_1.measureMcpResultWithinBudget)(sdkResultWithMarker, budget);
        if (encoded.ok)
            return message;
        var operation = tool !== null && tool !== void 0 ? tool : "mcp_tool_error";
        var originalResult = jsonValue_js_1.jsonObjectSchema.parse(message.result);
        var sdkDiagnostic = !isStructured
            ? (_a = message.result.content.find(function (item) { return item.type === "text"; })) === null || _a === void 0 ? void 0 : _a.text
            : undefined;
        var retainedResult = structured !== null && structured !== void 0 ? structured : originalResult;
        var originalError = isStructured
            ? errorSchemas_js_1.analysisErrorProjectionSchema.safeParse(structured === null || structured === void 0 ? void 0 : structured["error"])
            : undefined;
        // Retain the complete original response, including SDK validation text.
        // The SDK error contains its rendered issue, not a separate argument bag;
        // transport authentication and caller arguments are never added here.
        var evidence = (0, evidence_js_1.createEvidence)(undefined, { id: "rea-mcp", name: "REA MCP delivery", version: "1" }, {
            operation: "mcp_tool_error",
            parameters: { tool_name: operation },
            result: sdkDiagnostic === undefined
                ? retainedResult
                : {
                    boundary: "sdk-input-validation",
                    diagnostic_preview: sdkDiagnostic.slice(0, 256),
                    diagnostic_truncated: sdkDiagnostic.length > 256,
                },
            rawResult: originalResult,
        });
        var recorded = (_b = this.recordEvidence) === null || _b === void 0 ? void 0 : _b.call(this, evidence);
        var retained = recorded !== undefined && recorded.ok;
        var failure = new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "transport", "The tool failed, but its complete error response exceeds the MCP response budget.", __assign(__assign(__assign(__assign(__assign({ boundary: "mcp-response" }, ((originalError === null || originalError === void 0 ? void 0 : originalError.success)
            ? { original_error_code: originalError.data.code }
            : {})), { result_budget_bytes: budget, response_bytes_at_least: encoded.bytesAtLeast, constraint: encoded.constraint }), (sdkDiagnostic === undefined
            ? {}
            : {
                diagnostic_preview: sdkDiagnostic.slice(0, 256),
                diagnostic_truncated: sdkDiagnostic.length > 256,
            })), (retained
            ? {
                evidence_reference: {
                    kind: "retained-evidence",
                    evidence_id: evidence.evidence_id,
                },
            }
            : { retention: recorded === undefined ? "unavailable" : "failed" })), (recorded !== undefined && !recorded.ok
            ? { retention_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(recorded.error) }
            : {})), {
            remediationAction: retained
                ? "Export the retained original error through export_evidence_bundle to a caller-selected path. The connection remains usable."
                : "Restart REA with a larger REA_MCP_MAX_RESPONSE_BYTES and matching client receive buffer, then retry. The original error could not be retained by this server.",
        });
        return __assign(__assign({}, message), { result: this.delivery.toErrorToolResult(failure, targetContent) });
    };
    return ErrorEvidenceTransport;
}());
