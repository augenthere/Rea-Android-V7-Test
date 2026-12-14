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
var _ArtifactProvider_capabilities, _ArtifactProvider_platform, _ArtifactClient_resourceScope;
Object.defineProperty(exports, "__esModule", { value: true });
exports.translateArtifactFailure = exports.ArtifactProvider = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var KeyedArchiveReader_js_1 = require("./apple/KeyedArchiveReader.js");
var DylibResolutionReader_js_1 = require("./apple/DylibResolutionReader.js");
var node_path_1 = require("node:path");
var ArtifactInventory_js_1 = require("./inventory/ArtifactInventory.js");
var ArtifactExtraction_js_1 = require("./extraction/ArtifactExtraction.js");
var InterfaceBuilderAnalysis_js_1 = require("./apple/InterfaceBuilderAnalysis.js");
var AppleAssetCatalogAnalysis_js_1 = require("./apple/AppleAssetCatalogAnalysis.js");
var artifactToolContracts_js_1 = require("../contracts/artifactToolContracts.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var artifactOperationError_js_1 = require("../domain/artifactOperationError.js");
var interfaceBuilderGraph_js_1 = require("../domain/apple/interfaceBuilderGraph.js");
var result_js_1 = require("../domain/result.js");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("./ArtifactResourceScope.js");
var ArtifactFileOperation_js_1 = require("./ArtifactFileOperation.js");
var ArtifactProviderMetadata_js_1 = require("./ArtifactProviderMetadata.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var evidence_js_1 = require("../domain/evidence.js");
var immutableJson_js_1 = require("../domain/immutableJson.js");
var artifactInspection_js_1 = require("../domain/artifactInspection.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
/** Read-only inventory and exclusively owned extraction provider. */
var ArtifactProvider = /** @class */ (function () {
    function ArtifactProvider(environment, platform) {
        if (platform === void 0) { platform = process.platform; }
        _ArtifactProvider_capabilities.set(this, void 0);
        _ArtifactProvider_platform.set(this, void 0);
        this.environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, platform);
        __classPrivateFieldSet(this, _ArtifactProvider_capabilities, (0, ArtifactProviderMetadata_js_1.artifactCapabilities)(platform), "f");
        __classPrivateFieldSet(this, _ArtifactProvider_platform, platform, "f");
    }
    ArtifactProvider.prototype.identity = function () {
        return InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER;
    };
    ArtifactProvider.prototype.capabilities = function () {
        return __classPrivateFieldGet(this, _ArtifactProvider_capabilities, "f");
    };
    ArtifactProvider.prototype.createClient = function (target) {
        return new ArtifactClient(target, this.environment, __classPrivateFieldGet(this, _ArtifactProvider_platform, "f"));
    };
    return ArtifactProvider;
}());
exports.ArtifactProvider = ArtifactProvider;
_ArtifactProvider_capabilities = new WeakMap(), _ArtifactProvider_platform = new WeakMap();
var ArtifactClient = /** @class */ (function () {
    function ArtifactClient(target, environment, platform) {
        this.target = target;
        this.environment = environment;
        this.platform = platform;
        _ArtifactClient_resourceScope.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
    }
    ArtifactClient.prototype.execute = function (operation, parameters, options) {
        return __awaiter(this, void 0, void 0, function () {
            var inspected, limits, result_1, standalone, bundlePath, result_2, parsed_1, result_3, parsed, result, cause_1;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (operation === "health")
                            return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(null, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER))];
                        if (!isArtifactOperation(operation))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER.id, operation, "Operation is not implemented by artifact graph provider."))];
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 15, , 16]);
                        if (!(operation === "inspect_artifact")) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.inspectArtifact(parameters, options)];
                    case 2:
                        inspected = _d.sent();
                        return [2 /*return*/, inspected];
                    case 3:
                        if (!(operation === "decode_interface_builder")) return [3 /*break*/, 5];
                        if (this.target.kind !== "executable" ||
                            this.target.sourcePath === undefined ||
                            !this.target.sourcePath.toLowerCase().endsWith(".app"))
                            throw this.unsupportedTarget(operation, "decode_interface_builder requires an active .app bundle target");
                        limits = interfaceBuilderGraph_js_1.interfaceBuilderLimitsSchema.parse(parameters);
                        return [4 /*yield*/, (0, InterfaceBuilderAnalysis_js_1.analyzeInterfaceBuilderBundle)(__assign({ bundlePath: this.target.sourcePath, targetSha256: this.target.sha256, limits: limits }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                    case 4:
                        result_1 = _d.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result_1, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                                limitations: result_1.limitations,
                                locations: result_1.documents.map(function (_a) {
                                    var path = _a.relative_path;
                                    return ({
                                        kind: "artifact-path",
                                        path: path,
                                    });
                                }),
                            }))];
                    case 5:
                        if (!(operation === "inspect_keyed_archive")) return [3 /*break*/, 7];
                        standalone = this.target.kind === "artifact" && this.target.format === "plist";
                        if (standalone &&
                            parameters.path !== undefined &&
                            parameters.path !== "." &&
                            parameters.path !== (0, node_path_1.basename)(this.target.path))
                            throw new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
                                {
                                    path: ["path"],
                                    reason: "invalid_value",
                                    message: "For an active plist, path must select that archive (omit path or use its basename).",
                                    expected: (0, node_path_1.basename)(this.target.path),
                                },
                            ]);
                        bundlePath = standalone
                            ? (0, node_path_1.dirname)(this.target.path)
                            : this.target.sourcePath;
                        if (bundlePath === undefined ||
                            (!standalone && !bundlePath.toLowerCase().endsWith(".app")))
                            throw this.unsupportedTarget(operation, "inspect_keyed_archive requires an active plist or .app bundle");
                        return [4 /*yield*/, (0, KeyedArchiveReader_js_1.inspectBundleKeyedArchive)(__assign({ bundlePath: bundlePath, targetSha256: this.target.sha256, parameters: standalone
                                    ? __assign(__assign({}, parameters), { path: (0, node_path_1.basename)(this.target.path) }) : parameters, platform: this.platform }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                    case 6:
                        result_2 = _d.sent();
                        if (standalone && result_2.archive_sha256 !== this.target.sha256)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Active archive digest changed: expected ".concat(this.target.sha256, ", observed ").concat(result_2.archive_sha256));
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result_2, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                                limitations: result_2.limitations,
                                locations: [{ kind: "artifact-path", path: result_2.archive_path }],
                            }))];
                    case 7:
                        if (!(operation === "inspect_asset_catalog")) return [3 /*break*/, 9];
                        return [4 /*yield*/, this.inspectAssetCatalog(parameters, options)];
                    case 8: return [2 /*return*/, _d.sent()];
                    case 9:
                        if (!(operation === "trace_dylib_resolution")) return [3 /*break*/, 11];
                        return [4 /*yield*/, this.traceDylibResolution(parameters, options)];
                    case 10: return [2 /*return*/, _d.sent()];
                    case 11:
                        if (!(operation === "extract_artifact")) return [3 /*break*/, 13];
                        parsed_1 = artifactToolContracts_js_1.artifactExtractionExecutionSchema.parse(parameters);
                        return [4 /*yield*/, (0, ArtifactExtraction_js_1.extractArtifact)({
                                inputPath: (_a = this.target.sourcePath) !== null && _a !== void 0 ? _a : this.target.path,
                                inputFormat: this.target.format,
                                outputRoot: parsed_1.output_root,
                                environment: this.environment,
                                integrityPolicy: parsed_1.integrity_policy,
                                resourceScope: __classPrivateFieldGet(this, _ArtifactClient_resourceScope, "f"),
                            }, options === null || options === void 0 ? void 0 : options.signal)];
                    case 12:
                        result_3 = _d.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result_3, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                                rawResult: null,
                                limitations: result_3.limitations,
                                subject: subjectFor((_b = this.target.sourcePath) !== null && _b !== void 0 ? _b : this.target.path, result_3.manifest),
                                // Each extracted file's path is already in artifacts.
                                locations: [],
                            }))];
                    case 13:
                        parsed = artifactToolContracts_js_1.artifactInventoryInputSchema.parse(parameters);
                        return [4 /*yield*/, this.inventory(parsed, options)];
                    case 14:
                        result = _d.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                                rawResult: null,
                                limitations: result.limitations,
                                subject: subjectFor((_c = this.target.sourcePath) !== null && _c !== void 0 ? _c : this.target.path, result.manifest),
                                // Each occurrence's logical path is already in the result.
                                locations: [],
                            }))];
                    case 15:
                        cause_1 = _d.sent();
                        return [2 /*return*/, (0, result_js_1.err)((0, exports.translateArtifactFailure)(operation, cause_1))];
                    case 16: return [2 /*return*/];
                }
            });
        });
    };
    ArtifactClient.prototype.close = function () {
        return __classPrivateFieldGet(this, _ArtifactClient_resourceScope, "f").close().then(function () { return (0, result_js_1.ok)(null); }, function (cause) {
            var _a, _b, _c, _d;
            var failure = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause : undefined;
            var error = new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER.id, (_b = (_a = failure === null || failure === void 0 ? void 0 : failure.cleanup) === null || _a === void 0 ? void 0 : _a.resources) !== null && _b !== void 0 ? _b : ["artifact resources"], {
                reason: (_d = (_c = failure === null || failure === void 0 ? void 0 : failure.cleanup) === null || _c === void 0 ? void 0 : _c.reason) !== null && _d !== void 0 ? _d : (cause instanceof Error ? cause.message : String(cause)),
            }, { cause: cause, operation: "close_binary" });
            (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
            return (0, result_js_1.err)(error);
        });
    };
    /** The active target's kind is outside this operation's supported targets. */
    ArtifactClient.prototype.unsupportedTarget = function (operation, reason) {
        var _a;
        return new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, (_a = this.target.sourcePath) !== null && _a !== void 0 ? _a : this.target.path, reason);
    };
    ArtifactClient.prototype.inspectAssetCatalog = function (parameters, options) {
        return __awaiter(this, void 0, void 0, function () {
            var bundlePath, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        bundlePath = this.target.sourcePath;
                        if (this.target.kind !== "executable" ||
                            bundlePath === undefined ||
                            !bundlePath.toLowerCase().endsWith(".app"))
                            throw this.unsupportedTarget("inspect_asset_catalog", "inspect_asset_catalog requires an active .app bundle target");
                        return [4 /*yield*/, (0, AppleAssetCatalogAnalysis_js_1.analyzeAppleAssetCatalogs)(__assign({ environment: this.environment, bundlePath: bundlePath, targetSha256: this.target.sha256, page: parameters }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                                limitations: result.limitations,
                                locations: result.catalogs.map(function (_a) {
                                    var path = _a.path;
                                    return ({
                                        kind: "artifact-path",
                                        path: path,
                                    });
                                }),
                            }))];
                }
            });
        });
    };
    ArtifactClient.prototype.traceDylibResolution = function (parameters, options) {
        return __awaiter(this, void 0, void 0, function () {
            var bundle, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.target.kind !== "executable" || !(0, binaryTargetTypes_js_1.isMachOFormat)(this.target.format))
                            throw this.unsupportedTarget("trace_dylib_resolution", "trace_dylib_resolution requires an active Mach-O or .app bundle target");
                        bundle = this.target.bundleInfoPlist === undefined
                            ? undefined
                            : this.target.sourcePath;
                        return [4 /*yield*/, (0, DylibResolutionReader_js_1.traceDylibResolution)(__assign({ rootPath: bundle !== null && bundle !== void 0 ? bundle : (0, node_path_1.dirname)(this.target.path), targetPath: this.target.path, targetSha256: this.target.sha256, enumerateRoots: bundle !== undefined, parameters: parameters, resourceScope: __classPrivateFieldGet(this, _ArtifactClient_resourceScope, "f") }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                                limitations: result.limitations,
                                locations: result.images.map(function (_a) {
                                    var path = _a.path;
                                    return ({
                                        kind: "artifact-path",
                                        path: path,
                                    });
                                }),
                            }))];
                }
            });
        });
    };
    ArtifactClient.prototype.inspectArtifact = function (parameters, options) {
        return __awaiter(this, void 0, void 0, function () {
            var parsed, inventoryParameters, inventory, _a, subject, inventoryEvidence, result;
            var _b, _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        parsed = artifactToolContracts_js_1.artifactInventoryInputSchema.parse(parameters);
                        inventoryParameters = {
                            integrity_policy: parsed.integrity_policy,
                        };
                        return [4 /*yield*/, ((_b = options === null || options === void 0 ? void 0 : options.progress) === null || _b === void 0 ? void 0 : _b.report({
                                phase: "inspect_artifact.inventory",
                                completed: 0,
                                total: 1,
                                message: "inventory substep started",
                            }))];
                    case 1:
                        _e.sent();
                        _a = immutableJson_js_1.freezeJsonSnapshot;
                        return [4 /*yield*/, this.inventory(inventoryParameters, options)];
                    case 2:
                        inventory = _a.apply(void 0, [_e.sent()]);
                        subject = subjectFor((_c = this.target.sourcePath) !== null && _c !== void 0 ? _c : this.target.path, inventory.manifest);
                        inventoryEvidence = (0, evidence_js_1.createEvidence)(subject, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                            operation: "inventory_artifact",
                            parameters: inventoryParameters,
                            result: inventory,
                            rawResult: null,
                            limitations: inventory.limitations,
                            // The nested inventory already names every occurrence's logical path.
                            locations: [],
                        });
                        result = (0, immutableJson_js_1.freezeJsonSnapshot)((0, artifactInspection_js_1.createArtifactInspection)(inventoryEvidence));
                        return [4 /*yield*/, ((_d = options === null || options === void 0 ? void 0 : options.progress) === null || _d === void 0 ? void 0 : _d.report({
                                phase: "inspect_artifact.inventory",
                                completed: 1,
                                total: 1,
                                message: "inventory substep completed",
                            }))];
                    case 3:
                        _e.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER, {
                                rawResult: null,
                                limitations: result.limitations,
                                subject: subject,
                                locations: [],
                            }))];
                }
            });
        });
    };
    ArtifactClient.prototype.inventory = function (parsed, options) {
        var _a;
        return (0, ArtifactInventory_js_1.inventoryArtifact)((_a = this.target.sourcePath) !== null && _a !== void 0 ? _a : this.target.path, __assign(__assign({ resourceScope: __classPrivateFieldGet(this, _ArtifactClient_resourceScope, "f"), environment: this.environment }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })), { integrity: { mode: parsed.integrity_policy } }));
    };
    return ArtifactClient;
}());
_ArtifactClient_resourceScope = new WeakMap();
var isArtifactOperation = function (operation) {
    return artifactToolContracts_js_1.ARTIFACT_ANALYSIS_OPERATIONS.includes(operation);
};
/** Translate one artifact boundary failure while retaining cleanup evidence. */
var translateArtifactFailure = function (operation, cause) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) {
        var error = new artifactOperationError_js_1.ArtifactOperationError(operation, cause.reason, cause.details, cause.message, __assign(__assign({ cause: cause.reason === "cancelled"
                ? (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause)
                : cause }, (cause.cleanup === undefined ? {} : { cleanup: cause.cleanup })), (cause.partialObservation === undefined
            ? {}
            : { partialObservation: cause.partialObservation })));
        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
        return error;
    }
    // Caller-selection and unsupported-target failures are already typed; keep
    // their correction details instead of reducing them to an I/O failure.
    if (cause instanceof analysisErrorCore_js_1.AnalysisInputError ||
        cause instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
        cause instanceof analysisErrorCore_js_1.AnalysisUnsupportedTargetError)
        return cause;
    return new artifactOperationError_js_1.ArtifactOperationError(operation, "io");
};
exports.translateArtifactFailure = translateArtifactFailure;
var subjectFor = function (path, manifest) { return ({
    path: path,
    sha256: manifest.root_sha256,
    format: manifest.root_format,
}); };
