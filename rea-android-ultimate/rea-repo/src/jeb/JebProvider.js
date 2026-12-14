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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _JebProvider_instances, _JebProvider_connection, _JebProvider_endpoint, _JebProvider_clientInformation, _JebProvider_identity, _JebProvider_dispatch, _JebProvider_engine, _JebProvider_refreshClientInformation, _JebProvider_inspectClient, _JebProvider_openProject, _JebProvider_listUnits, _JebProvider_decompileItem, _JebProvider_requireSuccess, _JebProvider_providerFailure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JebProvider = exports.JEB_PROVIDER_IDENTITY = void 0;
var JebMcpConnectionOwner_js_1 = require("./JebMcpConnectionOwner.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var zod_1 = require("zod");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var jebAnalysis_js_1 = require("../domain/jeb/jebAnalysis.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var result_js_1 = require("../domain/result.js");
var JebMcpEndpoint_js_1 = require("./JebMcpEndpoint.js");
var JebMcpConnection_js_1 = require("./JebMcpConnection.js");
exports.JEB_PROVIDER_IDENTITY = {
    id: "jeb",
    name: "JEB",
    version: null,
};
/** JEB's tool envelope: success with typed fields, or a message-only failure. */
var failure = zod_1.z
    .object({
    success: zod_1.z.literal(false),
    message: zod_1.z.string().optional(),
    error: zod_1.z
        .object({
        code: zod_1.z.string().optional(),
        message: zod_1.z.string().optional(),
        recovery_tool: zod_1.z.string().optional(),
    })
        .optional(),
})
    .passthrough();
var clientInformation = zod_1.z
    .object({
    success: zod_1.z.literal(true),
    version: zod_1.z.string().optional(),
    gui_client: zod_1.z.boolean().optional(),
    startup_ts: zod_1.z.number().int().nonnegative().optional(),
    message: zod_1.z.string().nullish(),
})
    .passthrough();
var unitEntry = zod_1.z.object({ unit_path: zod_1.z.string(), unit_type: zod_1.z.string() });
var openProject = zod_1.z
    .object({
    success: zod_1.z.literal(true),
    name: zod_1.z.string().nullish(),
    creation_datetime: zod_1.z.string().nullish(),
    input_files: zod_1.z.array(zod_1.z.object({
        file_name: zod_1.z.string(),
        file_size: zod_1.z.number().int().nonnegative(),
        contents_sha256_hash: zod_1.z.string(),
    })),
    units: zod_1.z.array(unitEntry),
})
    .passthrough();
var listUnits = zod_1.z
    .object({ success: zod_1.z.literal(true), units: zod_1.z.array(unitEntry) })
    .passthrough();
var decompiledItem = zod_1.z
    .object({ success: zod_1.z.literal(true), text: zod_1.z.string() })
    .passthrough();
var refusalReason = function (payload, fallback) {
    var _a, _b, _c, _d;
    var parsed = failure.safeParse(payload);
    if (!parsed.success)
        return fallback;
    var envelope = parsed.data;
    var reason = (_c = (_b = (_a = envelope.error) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : envelope.message) !== null && _c !== void 0 ? _c : (_d = envelope.error) === null || _d === void 0 ? void 0 : _d.code;
    if (reason !== undefined && reason.length > 0)
        return reason;
    return fallback;
};
/** Serve REA's JEB operations from a running engine client over MCP. */
var JebProvider = /** @class */ (function () {
    function JebProvider(options) {
        if (options === void 0) { options = {}; }
        var _a, _b;
        _JebProvider_instances.add(this);
        _JebProvider_connection.set(this, void 0);
        _JebProvider_endpoint.set(this, void 0);
        _JebProvider_clientInformation.set(this, void 0);
        var environment = (_a = options.environment) !== null && _a !== void 0 ? _a : {};
        var endpoint = (0, JebMcpEndpoint_js_1.parseJebMcpEndpoint)(environment.REA_JEB_MCP_URL);
        if (!endpoint.ok)
            throw endpoint.error;
        __classPrivateFieldSet(this, _JebProvider_endpoint, endpoint.value, "f");
        var createConnection = (_b = options.connectionFactory) !== null && _b !== void 0 ? _b : JebMcpConnection_js_1.createStreamableHttpJebMcpConnection;
        __classPrivateFieldSet(this, _JebProvider_connection, options.requestTimeoutMs === undefined
            ? createConnection(__classPrivateFieldGet(this, _JebProvider_endpoint, "f"))
            : createConnection(__classPrivateFieldGet(this, _JebProvider_endpoint, "f"), {
                requestTimeoutMs: options.requestTimeoutMs,
            }), "f");
    }
    JebProvider.prototype.inspectAvailability = function (signal) {
        return __awaiter(this, void 0, void 0, function () {
            var tools_1, _a, information, cause_1;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 3, , 4]);
                        _a = Set.bind;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_connection, "f").listTools(signal)];
                    case 1:
                        tools_1 = new (_a.apply(Set, [void 0, _c.sent()]))();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_refreshClientInformation).call(this, "inspect_jeb_client", signal)];
                    case 2:
                        information = (_c.sent()).information;
                        return [2 /*return*/, {
                                status: "available",
                                code: null,
                                reason: null,
                                supportedOperations: Object.keys(JebMcpConnection_js_1.JEB_ENGINE_TOOLS).filter(function (operation) { return tools_1.has(JebMcpConnection_js_1.JEB_ENGINE_TOOLS[operation]); }),
                                diagnostics: {
                                    endpoint: __classPrivateFieldGet(this, _JebProvider_endpoint, "f").toString(),
                                    engine_version: (_b = information.version) !== null && _b !== void 0 ? _b : null,
                                },
                            }];
                    case 3:
                        cause_1 = _c.sent();
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            throw cause_1;
                        return [2 /*return*/, {
                                status: "unavailable",
                                code: "not_configured",
                                reason: cause_1 instanceof Error
                                    ? cause_1.message
                                    : "The JEB MCP endpoint did not respond",
                                diagnostics: { endpoint: __classPrivateFieldGet(this, _JebProvider_endpoint, "f").toString() },
                            }];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    JebProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_connection, "f").close()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    JebProvider.prototype.execute = function (request, options) {
        return __awaiter(this, void 0, void 0, function () {
            var execution, cause_2;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, {
                                    cause: options.signal.reason,
                                }))];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_dispatch).call(this, request, options === null || options === void 0 ? void 0 : options.signal)];
                    case 2:
                        execution = _b.sent();
                        return [2 /*return*/, execution];
                    case 3:
                        cause_2 = _b.sent();
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_providerFailure).call(this, request.operation, cause_2))];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    return JebProvider;
}());
exports.JebProvider = JebProvider;
_JebProvider_connection = new WeakMap(), _JebProvider_endpoint = new WeakMap(), _JebProvider_clientInformation = new WeakMap(), _JebProvider_instances = new WeakSet(), _JebProvider_identity = function _JebProvider_identity(version) {
    return __assign(__assign({}, exports.JEB_PROVIDER_IDENTITY), { version: version !== null && version !== void 0 ? version : null });
}, _JebProvider_dispatch = function _JebProvider_dispatch(request, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var cancelled;
        return __generator(this, function (_a) {
            cancelled = function (operation) {
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
            };
            switch (request.operation) {
                case "inspect_jeb_client": {
                    cancelled(request.operation);
                    return [2 /*return*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_inspectClient).call(this, signal)];
                }
                case "open_jeb_project": {
                    cancelled(request.operation);
                    return [2 /*return*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_openProject).call(this, request, signal)];
                }
                case "list_jeb_units": {
                    cancelled(request.operation);
                    return [2 /*return*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_listUnits).call(this, request, signal)];
                }
                case "decompile_jeb_item": {
                    cancelled(request.operation);
                    return [2 /*return*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_decompileItem).call(this, request, signal)];
                }
            }
            return [2 /*return*/];
        });
    });
}, _JebProvider_engine = function _JebProvider_engine(operation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var information, _a;
        var _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    if (!((_b = __classPrivateFieldGet(this, _JebProvider_clientInformation, "f")) !== null && _b !== void 0)) return [3 /*break*/, 1];
                    _a = _b;
                    return [3 /*break*/, 3];
                case 1: return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_refreshClientInformation).call(this, operation, signal)];
                case 2:
                    _a = (_e.sent()).information;
                    _e.label = 3;
                case 3:
                    information = _a;
                    return [2 /*return*/, {
                            name: "jeb",
                            version: (_c = information.version) !== null && _c !== void 0 ? _c : null,
                            endpoint: __classPrivateFieldGet(this, _JebProvider_endpoint, "f").toString(),
                            gui_client: (_d = information.gui_client) !== null && _d !== void 0 ? _d : null,
                        }];
            }
        });
    });
}, _JebProvider_refreshClientInformation = function _JebProvider_refreshClientInformation(operation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var payload, information;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_connection, "f").call("get_client_information", {}, signal)];
                case 1:
                    payload = _a.sent();
                    information = clientInformation.parse(__classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_requireSuccess).call(this, payload, operation));
                    __classPrivateFieldSet(this, _JebProvider_clientInformation, {
                        version: information.version,
                        gui_client: information.gui_client,
                    }, "f");
                    return [2 /*return*/, { information: information, payload: payload }];
            }
        });
    });
}, _JebProvider_inspectClient = function _JebProvider_inspectClient(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, information, payload, result;
        var _b, _c, _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_refreshClientInformation).call(this, "inspect_jeb_client", signal)];
                case 1:
                    _a = _f.sent(), information = _a.information, payload = _a.payload;
                    result = jebAnalysis_js_1.jebResultSchemas.inspect_jeb_client.parse({
                        engine: {
                            name: "jeb",
                            version: (_b = information.version) !== null && _b !== void 0 ? _b : null,
                            endpoint: __classPrivateFieldGet(this, _JebProvider_endpoint, "f").toString(),
                            gui_client: (_c = information.gui_client) !== null && _c !== void 0 ? _c : null,
                        },
                        startup_ts: (_d = information.startup_ts) !== null && _d !== void 0 ? _d : null,
                        message: (_e = information.message) !== null && _e !== void 0 ? _e : null,
                    });
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_identity).call(this, information.version), {
                            rawResult: payload,
                            limitations: information.version === undefined
                                ? ["The engine did not report its version."]
                                : [],
                        }))];
            }
        });
    });
}, _JebProvider_openProject = function _JebProvider_openProject(request, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var payload, opened, engine, result;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_connection, "f").call("open_project", {
                        file_path: request.input.path,
                    }, signal)];
                case 1:
                    payload = _c.sent();
                    opened = openProject.parse(__classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_requireSuccess).call(this, payload, request.operation));
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_engine).call(this, request.operation, signal)];
                case 2:
                    engine = _c.sent();
                    result = jebAnalysis_js_1.jebResultSchemas.open_jeb_project.parse({
                        engine: engine,
                        project_name: (_a = opened.name) !== null && _a !== void 0 ? _a : null,
                        creation_datetime: (_b = opened.creation_datetime) !== null && _b !== void 0 ? _b : null,
                        input_files: opened.input_files,
                        units: opened.units,
                    });
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_identity).call(this, engine.version), {
                            rawResult: payload,
                            limitations: [
                                "JEB resolves and analyzes the artifact on the engine host; REA did not open the target itself.",
                            ],
                        }))];
            }
        });
    });
}, _JebProvider_listUnits = function _JebProvider_listUnits(request, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, count, index, filter, parent_unit_path, payload, listed, units, engine, result;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = request.input, count = _a.count, index = _a.index, filter = _a.filter, parent_unit_path = _a.parent_unit_path;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_connection, "f").call("list_units", __assign(__assign({ count: count, index: index }, (filter === undefined ? {} : { filter: filter })), (parent_unit_path === undefined ? {} : { parent_unit_path: parent_unit_path })), signal)];
                case 1:
                    payload = _b.sent();
                    listed = listUnits.parse(__classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_requireSuccess).call(this, payload, request.operation));
                    units = listed.units;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_engine).call(this, request.operation, signal)];
                case 2:
                    engine = _b.sent();
                    result = jebAnalysis_js_1.jebResultSchemas.list_jeb_units.parse({
                        engine: engine,
                        filter: filter !== null && filter !== void 0 ? filter : null,
                        parent_unit_path: parent_unit_path !== null && parent_unit_path !== void 0 ? parent_unit_path : null,
                        index: index,
                        count: count,
                        units: units,
                        coverage: units.length < count ? "complete" : "partial",
                    });
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_identity).call(this, engine.version), {
                            rawResult: payload,
                            limitations: [
                                "The engine caps unit pages at 100; a full page means more units may exist.",
                            ],
                        }))];
            }
        });
    });
}, _JebProvider_decompileItem = function _JebProvider_decompileItem(request, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, item_address, item_kind, unit_path, payload, decompiled, engine, result;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = request.input, item_address = _a.item_address, item_kind = _a.item_kind, unit_path = _a.unit_path;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_connection, "f").call("decompile_code_item", __assign({ item_address: item_address, item_kind: item_kind }, (unit_path === undefined ? {} : { unit_path: unit_path })), signal)];
                case 1:
                    payload = _b.sent();
                    decompiled = decompiledItem.parse(__classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_requireSuccess).call(this, payload, request.operation));
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_engine).call(this, request.operation, signal)];
                case 2:
                    engine = _b.sent();
                    result = jebAnalysis_js_1.jebResultSchemas.decompile_jeb_item.parse({
                        engine: engine,
                        unit_path: unit_path !== null && unit_path !== void 0 ? unit_path : null,
                        item_address: item_address,
                        item_kind: item_kind,
                        text: decompiled.text,
                    });
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, __classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_identity).call(this, engine.version), {
                            rawResult: payload,
                            limitations: unit_path === undefined
                                ? [
                                    "The engine selected the project's first code unit implicitly; the effective unit identity is unknown.",
                                ]
                                : [],
                        }))];
            }
        });
    });
}, _JebProvider_requireSuccess = function _JebProvider_requireSuccess(payload, operation) {
    if (typeof payload !== "object" || payload === null)
        throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP returned a non-object envelope; no observation can be established");
    var success = payload.success;
    if (success === false)
        throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, __classPrivateFieldGet(this, _JebProvider_endpoint, "f").toString(), refusalReason(payload, "The engine refused the request"));
    if (success !== true)
        throw new analysisErrorCore_js_1.AnalysisProtocolError("JEB MCP omitted its success field; no observation can be established");
    return payload;
}, _JebProvider_providerFailure = function _JebProvider_providerFailure(operation, cause) {
    if (cause instanceof JebMcpConnectionOwner_js_1.JebMcpAcquisitionCleanupFailure)
        return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(__classPrivateFieldGet(this, _JebProvider_instances, "m", _JebProvider_providerFailure).call(this, operation, cause.primaryFailure), cause.cleanupFailure, operation)
            .bindCleanupDependencies([cause.cleanupFailure])
            .bindCleanupResourceOwner(cause.cleanupFailure);
    if (cause instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
        cause instanceof analysisErrorCore_js_1.AnalysisTimeoutError) {
        var options = {
            cause: cause.cause,
            diagnostics: cause.diagnostics,
            capturedOutput: cause.capturedOutput,
            cleanup: cause.cleanup,
            partialObservation: cause.partialObservation,
        };
        var failure_1 = cause instanceof analysisErrorCore_js_1.AnalysisTimeoutError
            ? new analysisErrorCore_js_1.AnalysisTimeoutError(operation, cause.timeoutMs, __assign(__assign(__assign({}, options), (cause.userMessage === undefined
                ? {}
                : { userMessage: cause.userMessage })), (cause.remediationAction === undefined
                ? {}
                : { remediationAction: cause.remediationAction })))
            : new analysisErrorCore_js_1.AnalysisCancelledError(operation, options);
        return failure_1
            .bindCleanupDependencies([cause])
            .bindCleanupResourceOwner(cause);
    }
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof zod_1.z.ZodError)
        return new analysisErrorCore_js_1.AnalysisProtocolError("JEB omitted or malformed required observation fields", { cause: cause });
    var physical = cause instanceof JebMcpConnectionOwner_js_1.JebMcpPhysicalFailure ? cause.cause : cause;
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jeb", operation, physical instanceof Error ? physical.message : String(physical), {
        cause: cause,
        userMessage: "Start a JEB client serving MCP (default ".concat(JebMcpEndpoint_js_1.DEFAULT_JEB_MCP_ENDPOINT, ") or set REA_JEB_MCP_URL to the running endpoint."),
    });
};
