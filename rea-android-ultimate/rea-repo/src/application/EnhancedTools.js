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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _EnhancedTools_instances, _EnhancedTools_executeTracing, _EnhancedTools_executeFunctionAnalysis, _EnhancedTools_analyzeFunction, _EnhancedTools_inspectNativeApi, _EnhancedTools_objcClasses, _EnhancedTools_inspectNativeDispatchMetadata, _EnhancedTools_objcProtocols, _EnhancedTools_batchDecompile, _EnhancedTools_batchIdentities, _EnhancedTools_batchPseudocode, _EnhancedTools_batchProcedureIdentity, _EnhancedTools_callGraph, _EnhancedTools_analyzeSwiftTypes, _EnhancedTools_findXrefs, _EnhancedTools_binaryOverview, _EnhancedTools_allAddressed, _EnhancedTools_call, _EnhancedTools_observe;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnhancedTools = void 0;
var zod_1 = require("zod");
var enhancedInputs_js_1 = require("../contracts/enhancedInputs.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var result_js_1 = require("../domain/result.js");
var symbolAnalysis_js_1 = require("../domain/symbolAnalysis.js");
var NativeDispatchMetadataInspection_js_1 = require("./native/NativeDispatchMetadataInspection.js");
var NativeValueTrace_js_1 = require("./native/NativeValueTrace.js");
var NativeUiActionTrace_js_1 = require("./native/NativeUiActionTrace.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var EnhancedToolTypes_js_1 = require("./EnhancedToolTypes.js");
var AnalysisDocument_js_1 = require("./AnalysisDocument.js");
var CallPathTracing_js_1 = require("./CallPathTracing.js");
var ProcedureAddressResolution_js_1 = require("./ProcedureAddressResolution.js");
var EnhancedLiteralTracing_js_1 = require("./EnhancedLiteralTracing.js");
var NativeApiInspection_js_1 = require("./native/NativeApiInspection.js");
var isAnalysisCancellation = function (error) { return error._tag === "AnalysisCancelledError"; };
var firstAnalysisCancellation = function (results) {
    for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
        var result = results_1[_i];
        if (!result.ok && isAnalysisCancellation(result.error))
            return result.error;
    }
    return undefined;
};
/**
 * Composes direct provider operations into bounded reverse-engineering tools.
 * Direct callers use `execute`; adapters that own validation use
 * `executeValidated` so an MCP input is parsed exactly once.
 */
var EnhancedTools = /** @class */ (function () {
    function EnhancedTools(analysis) {
        _EnhancedTools_instances.add(this);
        this.analysis = analysis;
    }
    /** Parse an untrusted direct-call input once, then dispatch exhaustively. */
    EnhancedTools.prototype.execute = function (name, input, signal) {
        if (name === "trace_feature" || name === "trace_call_path")
            return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_executeTracing).call(this, name, input, signal);
        if (name === "trace_native_values") {
            var parsed = enhancedInputs_js_1.enhancedInputSchemas.trace_native_values.safeParse(input);
            return parsed.success
                ? this.executeValidated({ name: name, input: parsed.data }, signal)
                : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
        }
        if (name === "trace_native_ui_action") {
            var parsed = enhancedInputs_js_1.enhancedInputSchemas.trace_native_ui_action.safeParse(input);
            return parsed.success
                ? this.executeValidated({ name: name, input: parsed.data }, signal)
                : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
        }
        if (name === "analyze_function" || name === "inspect_native_api")
            return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_executeFunctionAnalysis).call(this, name, input, signal);
        switch (name) {
            case "inspect_native_dispatch_metadata": {
                var parsed = enhancedInputs_js_1.enhancedInputSchemas.inspect_native_dispatch_metadata.safeParse(input);
                return parsed.success
                    ? this.executeValidated({ name: name, input: parsed.data }, signal)
                    : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
            }
            case "get_objc_classes": {
                var parsed = enhancedInputs_js_1.enhancedInputSchemas.get_objc_classes.safeParse(input);
                return parsed.success
                    ? this.executeValidated({ name: name, input: parsed.data }, signal)
                    : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
            }
            case "get_objc_protocols":
                return this.executeValidated({ name: name, input: {} }, signal);
            case "batch_decompile": {
                var parsed = enhancedInputs_js_1.enhancedInputSchemas.batch_decompile.safeParse(input);
                return parsed.success
                    ? this.executeValidated({ name: name, input: parsed.data }, signal)
                    : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
            }
            case "get_call_graph": {
                var parsed = enhancedInputs_js_1.enhancedInputSchemas.get_call_graph.safeParse(input);
                return parsed.success
                    ? this.executeValidated({ name: name, input: parsed.data }, signal)
                    : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
            }
            case "analyze_swift_types": {
                var parsed = enhancedInputs_js_1.enhancedInputSchemas.analyze_swift_types.safeParse(input);
                return parsed.success
                    ? this.executeValidated({ name: name, input: parsed.data }, signal)
                    : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
            }
            case "find_xrefs_to_name": {
                var parsed = enhancedInputs_js_1.enhancedInputSchemas.find_xrefs_to_name.safeParse(input);
                return parsed.success
                    ? this.executeValidated({ name: name, input: parsed.data }, signal)
                    : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
            }
            case "binary_overview": {
                var parsed = enhancedInputs_js_1.enhancedInputSchemas.binary_overview.safeParse(input);
                return parsed.success
                    ? this.executeValidated({ name: name, input: parsed.data }, signal)
                    : (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
            }
        }
    };
    /** Dispatch input already parsed by a trusted adapter boundary. */
    EnhancedTools.prototype.executeValidated = function (call, signal) {
        var _this = this;
        switch (call.name) {
            case "inspect_native_dispatch_metadata":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_inspectNativeDispatchMetadata).call(this, call.input.max_records, signal);
            case "get_objc_classes":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_objcClasses).call(this, call.input.pattern, signal);
            case "get_objc_protocols":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_objcProtocols).call(this, signal);
            case "batch_decompile":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_batchDecompile).call(this, call.input.addresses, signal);
            case "get_call_graph":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_callGraph).call(this, call.input, signal);
            case "analyze_swift_types":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_analyzeSwiftTypes).call(this, call.input, signal);
            case "find_xrefs_to_name":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_findXrefs).call(this, call.input.name, signal);
            case "binary_overview":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_binaryOverview).call(this, signal);
            case "analyze_function":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_analyzeFunction).call(this, call.input, signal);
            case "inspect_native_api":
                return __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_inspectNativeApi).call(this, call.input, signal);
            case "trace_feature":
                return (0, EnhancedLiteralTracing_js_1.traceLiteralFeature)(function (name, arguments_, operationSignal) {
                    return __classPrivateFieldGet(_this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(_this, name, arguments_, operationSignal);
                }, function (name, arguments_, operationSignal) {
                    return __classPrivateFieldGet(_this, _EnhancedTools_instances, "m", _EnhancedTools_observe).call(_this, name, arguments_, operationSignal);
                }, call.input, signal);
            case "trace_call_path":
                return (0, CallPathTracing_js_1.traceCallPath)(function (name, arguments_, operationSignal, selectorOrigin) {
                    return __classPrivateFieldGet(_this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(_this, name, arguments_, operationSignal, selectorOrigin);
                }, function (name, arguments_, operationSignal, selectorOrigin) {
                    return __classPrivateFieldGet(_this, _EnhancedTools_instances, "m", _EnhancedTools_observe).call(_this, name, arguments_, operationSignal, selectorOrigin);
                }, call.input, signal);
            case "trace_native_values":
                return (0, NativeValueTrace_js_1.traceNativeValues)(this.analysis, call.input, signal);
            case "trace_native_ui_action": {
                return (0, NativeUiActionTrace_js_1.traceNativeUiAction)(this.analysis, call.input, signal);
            }
        }
    };
    return EnhancedTools;
}());
exports.EnhancedTools = EnhancedTools;
_EnhancedTools_instances = new WeakSet(), _EnhancedTools_executeTracing = function _EnhancedTools_executeTracing(name, input, signal) {
    if (name === "trace_call_path") {
        var parsed_1 = enhancedInputs_js_1.enhancedInputSchemas.trace_call_path.safeParse(input);
        if (!parsed_1.success)
            return (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed_1.error);
        return this.executeValidated({ name: name, input: parsed_1.data }, signal);
    }
    var parsed = enhancedInputs_js_1.enhancedInputSchemas.trace_feature.safeParse(input);
    if (!parsed.success)
        return (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
    return this.executeValidated({ name: name, input: parsed.data }, signal);
}, _EnhancedTools_executeFunctionAnalysis = function _EnhancedTools_executeFunctionAnalysis(name, input, signal) {
    if (name === "analyze_function") {
        var parsed_2 = enhancedInputs_js_1.enhancedInputSchemas.analyze_function.safeParse(input);
        if (!parsed_2.success)
            return (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed_2.error);
        return this.executeValidated({ name: name, input: parsed_2.data }, signal);
    }
    var parsed = enhancedInputs_js_1.enhancedInputSchemas.inspect_native_api.safeParse(input);
    if (!parsed.success)
        return (0, EnhancedToolTypes_js_1.invalidEnhancedInput)(name, parsed.error);
    return this.executeValidated({ name: name, input: parsed.data }, signal);
}, _EnhancedTools_analyzeFunction = function _EnhancedTools_analyzeFunction(input, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "analyze_function", input, signal)];
                case 1:
                    result = _a.sent();
                    return [2 /*return*/, result.ok ? (0, hopperValues_js_1.parseFunctionDossier)(result.value) : result];
            }
        });
    });
}, _EnhancedTools_inspectNativeApi = function _EnhancedTools_inspectNativeApi(input, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var analysisInput, result, parsed, dossier;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    analysisInput = enhancedInputs_js_1.enhancedInputSchemas.analyze_function.parse({
                        procedure: input.procedure,
                    });
                    return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "analyze_function", analysisInput, signal)];
                case 1:
                    result = _a.sent();
                    if (!result.ok)
                        return [2 /*return*/, result];
                    parsed = (0, hopperValues_js_1.parseFunctionDossier)(result.value);
                    if (!parsed.ok)
                        return [2 /*return*/, parsed];
                    dossier = hopperValues_js_1.functionDossierSchema.parse(parsed.value);
                    return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse((0, NativeApiInspection_js_1.projectNativeApiInspection)(dossier)))];
            }
        });
    });
}, _EnhancedTools_objcClasses = function _EnhancedTools_objcClasses(pattern, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var names;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_allAddressed).call(this, "list_names", signal)];
                case 1:
                    names = _a.sent();
                    return [2 /*return*/, names.ok ? (0, result_js_1.ok)((0, symbolAnalysis_js_1.discoverObjcClasses)(names.value, pattern)) : names];
            }
        });
    });
}, _EnhancedTools_inspectNativeDispatchMetadata = function _EnhancedTools_inspectNativeDispatchMetadata(maxRecords, signal) {
    return (0, NativeDispatchMetadataInspection_js_1.inspectNativeDispatch)(this.analysis, maxRecords, signal);
}, _EnhancedTools_objcProtocols = function _EnhancedTools_objcProtocols(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var names;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_allAddressed).call(this, "list_names", signal)];
                case 1:
                    names = _a.sent();
                    return [2 /*return*/, names.ok ? (0, result_js_1.ok)((0, symbolAnalysis_js_1.discoverObjcProtocols)(names.value)) : names];
            }
        });
    });
}, _EnhancedTools_batchDecompile = function _EnhancedTools_batchDecompile(addresses, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var resolutions, resolutionCancellation, identities, ready, _i, identities_1, identity, decompilations, items, _a, decompilations_1, decompilation, succeeded;
        var _this = this;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, Promise.all(addresses.map(function (address) { return __awaiter(_this, void 0, void 0, function () {
                        var result;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, (0, ProcedureAddressResolution_js_1.resolveProcedureAddress)(__classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).bind(this), address, signal)];
                                case 1:
                                    result = _a.sent();
                                    return [2 /*return*/, { address: address, result: result }];
                            }
                        });
                    }); }))];
                case 1:
                    resolutions = _b.sent();
                    resolutionCancellation = firstAnalysisCancellation(resolutions.map(function (_a) {
                        var result = _a.result;
                        return result;
                    }));
                    if (resolutionCancellation !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(resolutionCancellation)];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_batchIdentities).call(this, resolutions, signal)];
                case 2:
                    identities = _b.sent();
                    ready = [];
                    for (_i = 0, identities_1 = identities; _i < identities_1.length; _i++) {
                        identity = identities_1[_i];
                        if (!identity.ok)
                            return [2 /*return*/, (0, result_js_1.err)(identity.error)];
                        ready.push(identity.value);
                    }
                    return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_batchPseudocode).call(this, ready, signal)];
                case 3:
                    decompilations = _b.sent();
                    items = [];
                    for (_a = 0, decompilations_1 = decompilations; _a < decompilations_1.length; _a++) {
                        decompilation = decompilations_1[_a];
                        if (!decompilation.ok)
                            return [2 /*return*/, (0, result_js_1.err)(decompilation.error)];
                        items.push(decompilation.value);
                    }
                    succeeded = items.filter(function (_a) {
                        var status = _a.status;
                        return status === "ok";
                    }).length;
                    return [2 /*return*/, (0, result_js_1.ok)({
                            items: items,
                            total: items.length,
                            succeeded: succeeded,
                            failed: items.length - succeeded,
                        })];
            }
        });
    });
}, _EnhancedTools_batchIdentities = function _EnhancedTools_batchIdentities(resolutions, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            return [2 /*return*/, Promise.all(resolutions.map(function (_a) { return __awaiter(_this, [_a], void 0, function (_b) {
                    var identity;
                    var address = _b.address, result = _b.result;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                if (!result.ok)
                                    return [2 /*return*/, (0, result_js_1.ok)({
                                            address: address,
                                            providerProcedure: address,
                                            procedure: {
                                                status: "unknown",
                                                error: (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error),
                                            },
                                        })];
                                return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_batchProcedureIdentity).call(this, result.value, signal)];
                            case 1:
                                identity = _c.sent();
                                return [2 /*return*/, identity.ok
                                        ? (0, result_js_1.ok)({
                                            address: address,
                                            providerProcedure: result.value,
                                            procedure: identity.value,
                                        })
                                        : (0, result_js_1.err)(identity.error)];
                        }
                    });
                }); }))];
        });
    });
}, _EnhancedTools_batchPseudocode = function _EnhancedTools_batchPseudocode(ready, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            return [2 /*return*/, Promise.all(ready.map(function (_a) { return __awaiter(_this, [_a], void 0, function (_b) {
                    var result, item;
                    var address = _b.address, procedure = _b.procedure, providerProcedure = _b.providerProcedure;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "procedure_pseudo_code", { procedure: providerProcedure }, signal, procedure.status === "resolved" ? "provider" : undefined)];
                            case 1:
                                result = _c.sent();
                                if (!result.ok && isAnalysisCancellation(result.error))
                                    return [2 /*return*/, (0, result_js_1.err)(result.error)];
                                item = !result.ok
                                    ? {
                                        address: address,
                                        procedure: procedure,
                                        status: "error",
                                        error: (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error),
                                    }
                                    : typeof result.value !== "string" || result.value.length === 0
                                        ? {
                                            address: address,
                                            procedure: procedure,
                                            status: "error",
                                            error: (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisOutputError("procedure_pseudo_code", "provider returned empty pseudocode")),
                                        }
                                        : {
                                            address: address,
                                            procedure: procedure,
                                            status: "ok",
                                            pseudocode: result.value,
                                        };
                                return [2 /*return*/, (0, result_js_1.ok)(item)];
                        }
                    });
                }); }))];
        });
    });
}, _EnhancedTools_batchProcedureIdentity = function _EnhancedTools_batchProcedureIdentity(address, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var observed, named;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "address_name", { address: address }, signal)];
                case 1:
                    observed = _a.sent();
                    if (!observed.ok && isAnalysisCancellation(observed.error))
                        return [2 /*return*/, (0, result_js_1.err)(observed.error)];
                    named = observed.ok &&
                        (typeof observed.value === "string" || observed.value === null);
                    return [2 /*return*/, (0, result_js_1.ok)(__assign({ status: "resolved", address: address, name: named ? observed.value : null }, (named
                            ? {}
                            : {
                                name_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(observed.ok
                                    ? new analysisErrorCore_js_1.AnalysisOutputError("address_name", "provider returned an invalid entry label")
                                    : observed.error),
                            })))];
            }
        });
    });
}, _EnhancedTools_callGraph = function _EnhancedTools_callGraph(input, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var relation, tool, limitations, resolved, _i, _a, limitation, startAddress, discovered, queue, queueIndex, graph, current, level, result, related, _b, _c, limitation, reportedCoverage, coverage, relationshipLimitations, nodeLimitations, _d, _e, address;
        var _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    relation = input.direction === "forward" ? "callees" : "callers";
                    tool = input.direction === "forward" ? "procedure_callees" : "procedure_callers";
                    limitations = new Set();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_observe).call(this, "procedure_address", { procedure: input.address }, signal)];
                case 1:
                    resolved = _g.sent();
                    if (!resolved.ok)
                        return [2 /*return*/, resolved];
                    for (_i = 0, _a = resolved.value.limitations; _i < _a.length; _i++) {
                        limitation = _a[_i];
                        limitations.add(limitation);
                    }
                    startAddress = resolved.value.result;
                    if (typeof startAddress !== "string" || startAddress.length === 0)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("procedure_address", "provider returned no canonical procedure address"))];
                    discovered = new Set([startAddress]);
                    queue = [
                        { address: startAddress, depth: 0 },
                    ];
                    queueIndex = 0;
                    graph = {};
                    _g.label = 2;
                case 2:
                    if (!(queueIndex < queue.length)) return [3 /*break*/, 4];
                    current = queue[queueIndex++];
                    if (current === undefined)
                        return [3 /*break*/, 2];
                    level = String(current.depth);
                    (_f = graph[level]) !== null && _f !== void 0 ? _f : (graph[level] = []);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_observe).call(this, tool, { procedure: current.address }, signal, "provider")];
                case 3:
                    result = _g.sent();
                    if (!result.ok) {
                        if (isAnalysisCancellation(result.error))
                            return [2 /*return*/, result];
                        graph[level].push({
                            address: current.address,
                            status: "error",
                            error: (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error),
                        });
                        return [3 /*break*/, 2];
                    }
                    related = (0, hopperValues_js_1.parseRelatedAddresses)(result.value.result, relation);
                    if (!related.ok) {
                        graph[level].push({
                            address: current.address,
                            status: "error",
                            error: (0, analysisErrorProjection_js_1.projectAnalysisError)(related.error),
                        });
                        return [3 /*break*/, 2];
                    }
                    for (_b = 0, _c = result.value.limitations; _b < _c.length; _b++) {
                        limitation = _c[_b];
                        limitations.add(limitation);
                    }
                    reportedCoverage = result.value.relationshipCoverage;
                    coverage = reportedCoverage !== null && reportedCoverage !== void 0 ? reportedCoverage : {
                        status: "unknown",
                        reason: "Provider did not report relationship coverage.",
                    };
                    relationshipLimitations = reportedCoverage === undefined
                        ? __spreadArray(__spreadArray([], result.value.limitations, true), [
                            "Provider did not report relationship coverage.",
                        ], false) : __spreadArray(__spreadArray([], (reportedCoverage.status === "partial"
                        ? reportedCoverage.limitations
                        : reportedCoverage.status === "unknown"
                            ? [reportedCoverage.reason]
                            : []), true), ("diagnostics" in reportedCoverage
                        ? reportedCoverage.diagnostics
                        : []), true);
                    nodeLimitations = __spreadArray([], new Set(relationshipLimitations), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
                    graph[level].push(__assign({ address: current.address, status: "ok", calls: __spreadArray([], related.value, true), relationship_coverage: coverage }, (nodeLimitations.length === 0
                        ? {}
                        : { limitations: nodeLimitations })));
                    for (_d = 0, _e = related.value; _d < _e.length; _d++) {
                        address = _e[_d];
                        if (!discovered.has(address)) {
                            discovered.add(address);
                            queue.push({ address: address, depth: current.depth + 1 });
                        }
                    }
                    return [3 /*break*/, 2];
                case 4: return [2 /*return*/, (0, result_js_1.ok)({
                        graph: graph,
                        limitations: __spreadArray([], limitations, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
                    })];
            }
        });
    });
}, _EnhancedTools_analyzeSwiftTypes = function _EnhancedTools_analyzeSwiftTypes(input, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var procedures, symbols, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_allAddressed).call(this, "list_procedures", signal)];
                case 1:
                    procedures = _a.sent();
                    if (!procedures.ok)
                        return [2 /*return*/, procedures];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_allAddressed).call(this, "list_names", signal)];
                case 2:
                    symbols = _a.sent();
                    if (!symbols.ok &&
                        !(symbols.error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError))
                        return [2 /*return*/, symbols];
                    result = (0, symbolAnalysis_js_1.categorizeSwiftTypes)(procedures.value, input, symbols.ok ? symbols.value : []);
                    return [2 /*return*/, (0, result_js_1.ok)(symbols.ok
                            ? result
                            : __assign(__assign({}, result), { symbol_inventory_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(symbols.error), limitations: __spreadArray(__spreadArray([], result.limitations, true), [
                                    "The provider's symbol inventory is unavailable; demangled procedures could not be joined to their Swift aliases.",
                                ], false) }))];
            }
        });
    });
}, _EnhancedTools_findXrefs = function _EnhancedTools_findXrefs(name, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var names, resolved, xrefs;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_allAddressed).call(this, "list_names", signal)];
                case 1:
                    names = _a.sent();
                    if (!names.ok)
                        return [2 /*return*/, names];
                    resolved = names.value.find(function (entry) { return entry.name === name; });
                    if (resolved === undefined)
                        return [2 /*return*/, (0, result_js_1.ok)({ status: "unresolved", name: name, reason: "name_not_found" })];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "xrefs", { address: resolved.address }, signal)];
                case 2:
                    xrefs = _a.sent();
                    if (!xrefs.ok)
                        return [2 /*return*/, xrefs];
                    if (!Array.isArray(xrefs.value) ||
                        xrefs.value.some(function (xref) { return typeof xref !== "string"; }))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("xrefs", "provider returned an invalid address list"))];
                    return [2 /*return*/, (0, result_js_1.ok)({
                            status: "resolved",
                            name: name,
                            address: resolved.address,
                            xrefs: xrefs.value,
                        })];
            }
        });
    });
}, _EnhancedTools_binaryOverview = function _EnhancedTools_binaryOverview(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var document, _a, segmentsResult, proceduresResult, stringsResult, segments, procedureCount, stringCount, observedSegments, imageBase;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, (0, AnalysisDocument_js_1.resolveAnalysisDocument)(this.analysis, undefined, signal)];
                case 1:
                    document = _b.sent();
                    if (!document.ok)
                        return [2 /*return*/, document];
                    return [4 /*yield*/, Promise.all([
                            __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "list_segments", {}, signal),
                            __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "list_procedures", {}, signal),
                            __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, "list_strings", {}, signal),
                        ])];
                case 2:
                    _a = _b.sent(), segmentsResult = _a[0], proceduresResult = _a[1], stringsResult = _a[2];
                    if (!segmentsResult.ok &&
                        !(segmentsResult.error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError))
                        return [2 /*return*/, segmentsResult];
                    if (!proceduresResult.ok)
                        return [2 /*return*/, proceduresResult];
                    if (!stringsResult.ok)
                        return [2 /*return*/, stringsResult];
                    segments = segmentsResult.ok
                        ? (0, hopperValues_js_1.parseSegments)(segmentsResult.value)
                        : undefined;
                    if (segments !== undefined && !segments.ok)
                        return [2 /*return*/, segments];
                    procedureCount = (0, hopperValues_js_1.parseListCount)(proceduresResult.value, "procedures");
                    if (!procedureCount.ok)
                        return [2 /*return*/, procedureCount];
                    stringCount = (0, hopperValues_js_1.parseListCount)(stringsResult.value, "strings");
                    if (!stringCount.ok)
                        return [2 /*return*/, stringCount];
                    observedSegments = (segments === null || segments === void 0 ? void 0 : segments.ok) ? segments.value : undefined;
                    imageBase = observedSegments === undefined
                        ? undefined
                        : (0, hopperValues_js_1.parseSegmentImageBase)(observedSegments);
                    return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign(__assign({ document: document.value }, (imageBase === undefined ? {} : { image_base: imageBase })), (observedSegments === undefined
                            ? {}
                            : {
                                segments: observedSegments.map(function (_a) {
                                    var name = _a.name, start = _a.start, end = _a.end, image_base = _a.image_base, address_space = _a.address_space;
                                    return (__assign(__assign({ name: name, start: start, end: end, length: (0, hopperValues_js_1.addressDistance)(start, end) }, (image_base === undefined ? {} : { image_base: image_base })), (address_space === undefined ? {} : { address_space: address_space })));
                                }),
                                segment_count: observedSegments.length,
                            })), { procedure_count: procedureCount.value, string_count: stringCount.value }))];
            }
        });
    });
}, _EnhancedTools_allAddressed = function _EnhancedTools_allAddressed(tool, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var result, parsed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_call).call(this, tool, {}, signal)];
                case 1:
                    result = _a.sent();
                    if (!result.ok)
                        return [2 /*return*/, result];
                    parsed = zod_1.z
                        .array(zod_1.z.object({ address: zod_1.z.string(), value: zod_1.z.string() }))
                        .safeParse(result.value);
                    return [2 /*return*/, parsed.success
                            ? (0, result_js_1.ok)(parsed.data.map(function (_a) {
                                var address = _a.address, name = _a.value;
                                return ({ address: address, name: name });
                            }))
                            : (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(tool, "provider returned an invalid inventory"))];
            }
        });
    });
}, _EnhancedTools_call = function _EnhancedTools_call(name, arguments_, signal, selectorOrigin) {
    return __awaiter(this, void 0, void 0, function () {
        var execution;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _EnhancedTools_instances, "m", _EnhancedTools_observe).call(this, name, arguments_, signal, selectorOrigin)];
                case 1:
                    execution = _a.sent();
                    return [2 /*return*/, execution.ok ? (0, result_js_1.ok)(execution.value.result) : execution];
            }
        });
    });
}, _EnhancedTools_observe = function _EnhancedTools_observe(name, arguments_, signal, selectorOrigin) {
    return __awaiter(this, void 0, void 0, function () {
        var execution;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (isAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(name))];
                    return [4 /*yield*/, this.analysis.execute(name, arguments_, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), (selectorOrigin === undefined ? {} : { selectorOrigin: selectorOrigin })))];
                case 1:
                    execution = _a.sent();
                    if (!execution.ok)
                        return [2 /*return*/, execution];
                    if (isAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(name))];
                    return [2 /*return*/, execution];
            }
        });
    });
};
var isAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
