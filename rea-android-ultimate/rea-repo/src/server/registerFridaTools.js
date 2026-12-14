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
exports.registerFridaTools = void 0;
var FridaInstrumentationService_js_1 = require("../application/frida/FridaInstrumentationService.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var evidence_js_1 = require("../domain/evidence.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var fridaInputErrors_js_1 = require("../application/frida/fridaInputErrors.js");
/** Register Frida device discovery and persistent instrumentation operations. */
var registerFridaTools = function (server, provider, logger, delivery, recordEvidence) {
    var service = new FridaInstrumentationService_js_1.FridaInstrumentationService(provider);
    var listDevices = (0, toolContracts_js_1.toolContract)("list_frida_devices");
    var listProcesses = (0, toolContracts_js_1.toolContract)("list_frida_processes");
    var start = (0, toolContracts_js_1.toolContract)("start_frida_session");
    var load = (0, toolContracts_js_1.toolContract)("load_frida_script");
    var resume = (0, toolContracts_js_1.toolContract)("resume_frida_session");
    var unload = (0, toolContracts_js_1.toolContract)("unload_frida_script");
    var status = (0, toolContracts_js_1.toolContract)("frida_session_status");
    var close = (0, toolContracts_js_1.toolContract)("close_frida_session");
    var instrument = (0, toolContracts_js_1.toolContract)("instrument_with_frida");
    server.registerTool(listDevices.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(listDevices), function (input) { return __awaiter(void 0, void 0, void 0, function () {
        var result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, listDevices.name, function () {
                        return service.listDevices(remoteConnection(input.remote));
                    })];
                case 1:
                    result = _a.sent();
                    return [2 /*return*/, result.ok
                            ? delivery.toCallToolResult({
                                ok: true,
                                value: jsonValue_js_1.jsonValueSchema.parse({
                                    devices: result.value.devices.map(function (device) { return ({
                                        device_id: device.deviceId,
                                        name: device.name,
                                        type: device.type,
                                    }); }),
                                    cleanup_error: result.value.cleanupError,
                                }),
                            }, listDevices)
                            : delivery.toCallToolResult(result, listDevices)];
            }
        });
    }); });
    server.registerTool(listProcesses.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(listProcesses), function (input) { return __awaiter(void 0, void 0, void 0, function () {
        var remote, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    remote = remoteConnection(input.remote);
                    return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, listProcesses.name, function () {
                            return service.listProcesses(__assign(__assign({}, (input.device_id === undefined
                                ? {}
                                : { deviceId: input.device_id })), (remote === undefined ? {} : { remote: remote })));
                        })];
                case 1:
                    result = _a.sent();
                    return [2 /*return*/, result.ok
                            ? delivery.toCallToolResult({
                                ok: true,
                                value: jsonValue_js_1.jsonValueSchema.parse({
                                    device_id: result.value.deviceId,
                                    processes: result.value.processes,
                                    cleanup_error: result.value.cleanupError,
                                }),
                            }, listProcesses)
                            : delivery.toCallToolResult(result, listProcesses)];
            }
        });
    }); });
    server.registerTool(start.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(start), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var remote, selected, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    remote = remoteConnection(input.remote);
                    selected = __assign(__assign({}, (input.device_id === undefined ? {} : { deviceId: input.device_id })), (remote === undefined ? {} : { remote: remote }));
                    return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, start.name, function () {
                            return input.mode === "attach" && input.pid !== undefined
                                ? service.startSession(__assign(__assign({}, selected), { mode: input.mode, pid: input.pid }), context.mcpReq.signal)
                                : input.mode === "spawn" && input.program !== undefined
                                    ? service.startSession(__assign(__assign(__assign({}, selected), { mode: input.mode, program: input.program }), (input.argv === undefined ? {} : { argv: input.argv })), context.mcpReq.signal)
                                    : Promise.resolve({
                                        ok: false,
                                        error: new analysisErrorCore_js_1.AnalysisInputError(start.name),
                                    });
                        })];
                case 1:
                    result = _a.sent();
                    if (!result.ok) {
                        return [2 /*return*/, deliverPartialEvidenceError(result, start, delivery, recordEvidence)];
                    }
                    return [2 /*return*/, delivery.toCallToolResult({
                            ok: true,
                            value: jsonValue_js_1.jsonValueSchema.parse(sessionOutput(result.value)),
                        }, start)];
            }
        });
    }); });
    server.registerTool(load.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(load), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, load.name, function () {
                        return input.source_kind === "inline" && input.source !== undefined
                            ? service.loadScript(input.session_id, {
                                sourceKind: "inline",
                                source: input.source,
                            }, context.mcpReq.signal)
                            : input.source_kind === "file" && input.path !== undefined
                                ? service.loadScript(input.session_id, {
                                    sourceKind: "file",
                                    path: input.path,
                                }, context.mcpReq.signal)
                                : Promise.resolve({
                                    ok: false,
                                    error: new analysisErrorCore_js_1.AnalysisInputError(load.name),
                                });
                    })];
                case 1:
                    result = _a.sent();
                    if (!result.ok) {
                        return [2 /*return*/, deliverPartialEvidenceError(result, load, delivery, recordEvidence)];
                    }
                    return [2 /*return*/, delivery.toEvidenceToolResult(result.value, load, recordEvidence === null || recordEvidence === void 0 ? void 0 : recordEvidence(result.value))];
            }
        });
    }); });
    server.registerTool(resume.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(resume), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, resume.name, function () {
                        return service.resumeSession(input.session_id, context.mcpReq.signal);
                    })];
                case 1:
                    result = _a.sent();
                    return [2 /*return*/, result.ok
                            ? delivery.toCallToolResult({ ok: true, value: { state: "running" } }, resume)
                            : delivery.toCallToolResult(result, resume)];
            }
        });
    }); });
    server.registerTool(unload.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(unload), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, unload.name, function () {
                        return service.unloadScript(input.session_id, input.script_id, context.mcpReq.signal);
                    })];
                case 1:
                    result = _a.sent();
                    return [2 /*return*/, result.ok
                            ? delivery.toCallToolResult({ ok: true, value: { unloaded: true } }, unload)
                            : delivery.toCallToolResult(result, unload)];
            }
        });
    }); });
    server.registerTool(status.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(status), function (input) { return __awaiter(void 0, void 0, void 0, function () {
        var evidence;
        return __generator(this, function (_a) {
            evidence = service.statusEvidence(input.session_id);
            if (evidence === undefined)
                return [2 /*return*/, delivery.toCallToolResult({
                        ok: false,
                        error: (0, fridaInputErrors_js_1.unknownFridaSession)(status.name, input.session_id),
                    }, status)];
            return [2 /*return*/, delivery.toEvidenceToolResult(evidence, status, recordEvidence === null || recordEvidence === void 0 ? void 0 : recordEvidence(evidence))];
        });
    }); });
    server.registerTool(close.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(close), function (input) { return __awaiter(void 0, void 0, void 0, function () {
        var result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, close.name, function () {
                        return service.closeSession(input.session_id);
                    })];
                case 1:
                    result = _a.sent();
                    return [2 /*return*/, result.ok
                            ? delivery.toCallToolResult({ ok: true, value: { target_state: "unknown" } }, close)
                            : delivery.toCallToolResult(result, close)];
            }
        });
    }); });
    server.registerTool(instrument.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(instrument), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var remote, selected, source, operation, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    remote = remoteConnection(input.remote);
                    selected = __assign(__assign({}, (input.device_id === undefined ? {} : { deviceId: input.device_id })), (remote === undefined ? {} : { remote: remote }));
                    source = input.source_kind === "inline" && input.source !== undefined
                        ? { sourceKind: "inline", source: input.source }
                        : input.source_kind === "file" && input.path !== undefined
                            ? { sourceKind: "file", path: input.path }
                            : undefined;
                    if (source === undefined)
                        return [2 /*return*/, delivery.toCallToolResult({ ok: false, error: new analysisErrorCore_js_1.AnalysisInputError(instrument.name) }, instrument)];
                    operation = input.mode === "attach" && input.pid !== undefined
                        ? service.instrument(__assign(__assign({}, selected), { mode: "attach", pid: input.pid, source: source, durationMs: input.duration_ms }), context.mcpReq.signal)
                        : input.mode === "spawn" && input.program !== undefined
                            ? service.instrument(__assign(__assign(__assign(__assign({}, selected), { mode: "spawn", program: input.program }), (input.argv === undefined ? {} : { argv: input.argv })), { source: source, durationMs: input.duration_ms }), context.mcpReq.signal)
                            : Promise.resolve({
                                ok: false,
                                error: new analysisErrorCore_js_1.AnalysisInputError(instrument.name),
                            });
                    return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, instrument.name, function () { return operation; })];
                case 1:
                    result = _a.sent();
                    if (!result.ok) {
                        return [2 /*return*/, deliverPartialEvidenceError(result, instrument, delivery, recordEvidence)];
                    }
                    return [2 /*return*/, delivery.toEvidenceToolResult(result.value.evidence, instrument, recordEvidence === null || recordEvidence === void 0 ? void 0 : recordEvidence(result.value.evidence))];
            }
        });
    }); });
};
exports.registerFridaTools = registerFridaTools;
var deliverPartialEvidenceError = function (result, contract, delivery, recordEvidence) {
    var parsed = evidence_js_1.evidenceSchema.safeParse(result.error.partialObservation);
    if (!parsed.success || recordEvidence === undefined)
        return delivery.toCallToolResult(result, contract);
    return delivery.toRecordedPartialErrorToolResult(result.error, parsed.data.evidence_id, recordEvidence(parsed.data), contract.returnsTargetContent);
};
var remoteConnection = function (input) {
    return input === undefined
        ? undefined
        : __assign(__assign(__assign(__assign({ address: input.address }, (typeof input.token === "string" ? { token: input.token } : {})), (typeof input.certificate === "string"
            ? { certificate: input.certificate }
            : {})), (typeof input.origin === "string" ? { origin: input.origin } : {})), (typeof input.keepalive_interval === "number"
            ? { keepaliveInterval: input.keepalive_interval }
            : {}));
};
var sessionOutput = function (session) { return ({
    session_id: session.sessionId,
    device_id: session.deviceId,
    target: session.target,
    pid: session.pid,
    mode: session.mode,
    state: session.state,
}); };
