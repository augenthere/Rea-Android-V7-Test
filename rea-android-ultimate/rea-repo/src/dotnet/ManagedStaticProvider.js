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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _ManagedStaticProvider_capabilities, _ManagedStaticClient_instances, _ManagedStaticClient_snapshotBytes, _ManagedStaticClient_resources, _ManagedStaticClient_cleanupError;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManagedStaticProvider = void 0;
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ManagedStaticProviderMetadata_js_1 = require("./ManagedStaticProviderMetadata.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var managedToolContracts_js_1 = require("../contracts/managed/managedToolContracts.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var ManagedArtifactInspector_js_1 = require("./ManagedArtifactInspector.js");
var ManagedMemberInspector_js_1 = require("./ManagedMemberInspector.js");
var ManagedNativeBoundaryInspector_js_1 = require("./ManagedNativeBoundaryInspector.js");
var RegularFileRead_js_1 = require("../application/RegularFileRead.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ManagedSnapshot_js_1 = require("./ManagedSnapshot.js");
/** Execution-free managed PE/CLI auxiliary provider. */
var ManagedStaticProvider = /** @class */ (function () {
    function ManagedStaticProvider() {
        _ManagedStaticProvider_capabilities.set(this, (0, ManagedStaticProviderMetadata_js_1.managedStaticCapabilities)());
    }
    ManagedStaticProvider.prototype.identity = function () {
        return InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER;
    };
    ManagedStaticProvider.prototype.capabilities = function () {
        return __classPrivateFieldGet(this, _ManagedStaticProvider_capabilities, "f");
    };
    ManagedStaticProvider.prototype.createClient = function (target) {
        return new ManagedStaticClient(target);
    };
    return ManagedStaticProvider;
}());
exports.ManagedStaticProvider = ManagedStaticProvider;
_ManagedStaticProvider_capabilities = new WeakMap();
var ManagedStaticClient = /** @class */ (function () {
    function ManagedStaticClient(target) {
        _ManagedStaticClient_instances.add(this);
        this.target = target;
        _ManagedStaticClient_snapshotBytes.set(this, void 0);
        _ManagedStaticClient_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
    }
    ManagedStaticClient.prototype.execute = function (operation, parameters, options) {
        return __awaiter(this, void 0, void 0, function () {
            var snapshot, observed, _a, bytes, result, cause_1;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (operation === "health")
                            return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(null, InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER))];
                        if (!isManagedOperation(operation))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER.id, operation, "Operation is not implemented by the managed static provider."))];
                        if (this.target.format !== "pe")
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER.id, operation, "Managed static triage requires a PE target; observed ".concat(this.target.format, ".")))];
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 6, , 7]);
                        if (((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        snapshot = __classPrivateFieldGet(this, _ManagedStaticClient_snapshotBytes, "f");
                        if (!(snapshot === undefined)) return [3 /*break*/, 3];
                        return [4 /*yield*/, (0, ManagedSnapshot_js_1.readManagedSnapshot)(this.target.path, operation, {
                                signal: options === null || options === void 0 ? void 0 : options.signal,
                                resources: __classPrivateFieldGet(this, _ManagedStaticClient_resources, "f"),
                            })];
                    case 2:
                        _a = _d.sent();
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, (0, ManagedSnapshot_js_1.hashManagedSource)(this.target.path, operation, {
                            signal: options === null || options === void 0 ? void 0 : options.signal,
                            resources: __classPrivateFieldGet(this, _ManagedStaticClient_resources, "f"),
                        })];
                    case 4:
                        _a = _d.sent();
                        _d.label = 5;
                    case 5:
                        observed = _a;
                        if (observed.sha256 !== this.target.sha256)
                            return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Managed artifact digest changed after open: expected ".concat(this.target.sha256, ", observed ").concat(observed.sha256, " at ").concat(this.target.path)))];
                        bytes = snapshot !== null && snapshot !== void 0 ? snapshot : observed.bytes;
                        if (bytes === undefined)
                            throw new TypeError("Managed snapshot bytes are unavailable");
                        __classPrivateFieldSet(this, _ManagedStaticClient_snapshotBytes, bytes, "f");
                        result = inspectManagedOperation(operation, parameters, bytes, this.target);
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER, {
                                rawResult: null,
                                limitations: result.limitations,
                                subject: this.target,
                                locations: managedLocations(result),
                            }))];
                    case 6:
                        cause_1 = _d.sent();
                        if (isCleanupFailure(cause_1))
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _ManagedStaticClient_instances, "m", _ManagedStaticClient_cleanupError).call(this, operation, cause_1))];
                        if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                            return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                        if (((_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        // A PE header or section table the reader cannot map is malformed input.
                        if (cause_1 instanceof ManagedReaderFailure_js_1.ManagedReaderFailure &&
                            cause_1.issue.code !== "resource-limit")
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause_1 }, [
                                    {
                                        path: ["path"],
                                        reason: "invalid_format",
                                        message: "Selected artifact ".concat(this.target.path, ": ").concat(cause_1.issue.detail),
                                    },
                                ]))];
                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER.id, operation, {
                                cause: cause_1,
                            }))];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    ManagedStaticClient.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        __classPrivateFieldSet(this, _ManagedStaticClient_snapshotBytes, undefined, "f");
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _ManagedStaticClient_resources, "f").close()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    case 3:
                        cause_2 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _ManagedStaticClient_instances, "m", _ManagedStaticClient_cleanupError).call(this, "close", cause_2))];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    return ManagedStaticClient;
}());
_ManagedStaticClient_snapshotBytes = new WeakMap(), _ManagedStaticClient_resources = new WeakMap(), _ManagedStaticClient_instances = new WeakSet(), _ManagedStaticClient_cleanupError = function _ManagedStaticClient_cleanupError(operation, cause) {
    var _a, _b;
    var failure = (0, ManagedSnapshot_js_1.managedCleanupError)(cause, this.target.path, operation);
    if (failure instanceof providerCleanupError_js_1.ProviderCleanupError)
        return failure;
    var cleanup = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause.cleanup : undefined;
    return new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER.id, (_a = cleanup === null || cleanup === void 0 ? void 0 : cleanup.resources) !== null && _a !== void 0 ? _a : [this.target.path], {
        reason: (_b = cleanup === null || cleanup === void 0 ? void 0 : cleanup.reason) !== null && _b !== void 0 ? _b : (cause instanceof Error ? cause.message : String(cause)),
    }, { cause: cause, operation: operation });
};
var isCleanupFailure = function (cause) {
    return cause instanceof RegularFileRead_js_1.RegularFileCleanupFailure ||
        (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined);
};
var isManagedOperation = function (operation) {
    return managedToolContracts_js_1.MANAGED_TOOL_CONTRACTS.some(function (_a) {
        var name = _a.name;
        return name === operation;
    });
};
var inspectManagedOperation = function (operation, parameters, bytes, target) {
    if (operation === "inspect_managed_members") {
        var typeNames = managedToolContracts_js_1.managedMembersInputSchema.parse(parameters).type_names;
        return (0, ManagedMemberInspector_js_1.inspectManagedMembersBytes)(bytes, target, typeNames === undefined ? {} : { typeNames: typeNames });
    }
    managedToolContracts_js_1.managedTargetInputSchema.parse(parameters);
    if (operation === "inspect_managed_artifact") {
        return (0, ManagedArtifactInspector_js_1.inspectManagedArtifactBytes)(bytes, target);
    }
    return (0, ManagedNativeBoundaryInspector_js_1.inspectManagedNativeBoundariesBytes)(bytes, target);
};
var managedLocations = function (result) {
    if ("pe" in result) {
        if (result.pe.cli === null)
            return [{ kind: "file-offset", offset: 0 }];
        return __spreadArray([
            {
                kind: "file-offset-range",
                start: result.pe.cli.header_offset,
                end: result.pe.cli.header_offset + result.pe.cli.header_size,
            }
        ], [result.module, result.assembly]
            .filter(function (value) { return value !== null; })
            .map(function (value) { return ({
            kind: "file-offset",
            offset: value.row_offset,
        }); }), true);
    }
    if ("methods" in result)
        return __spreadArray(__spreadArray([], (result.module === null
            ? [{ kind: "file-offset", offset: 0 }]
            : [{ kind: "file-offset", offset: result.module.row_offset }]), true), result.methods
            .filter(function (method) { return method.body.file_offset !== null; })
            .map(function (method) {
            var _a;
            return ({
                kind: "file-offset",
                offset: (_a = method.body.file_offset) !== null && _a !== void 0 ? _a : 0,
            });
        }), true);
    return __spreadArray(__spreadArray([], (result.module === null
        ? [{ kind: "file-offset", offset: 0 }]
        : [{ kind: "file-offset", offset: result.module.row_offset }]), true), result.pinvoke_imports.map(function (mapping) { return ({
        kind: "file-offset",
        offset: mapping.row_offset,
    }); }), true);
};
