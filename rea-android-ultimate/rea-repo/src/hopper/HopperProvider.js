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
exports.HopperProvider = void 0;
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var node_url_1 = require("node:url");
var node_fs_1 = require("node:fs");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var BridgeLauncher_js_1 = require("./BridgeLauncher.js");
var HopperAnalysisProfile_js_1 = require("./HopperAnalysisProfile.js");
var HopperFileOffset_js_1 = require("./HopperFileOffset.js");
var HopperRegexSearch_js_1 = require("./HopperRegexSearch.js");
var HopperClient_js_1 = require("./HopperClient.js");
var HopperMachOImage_js_1 = require("./HopperMachOImage.js");
var HopperProviderCapabilities_js_1 = require("./HopperProviderCapabilities.js");
/** Concrete analysis provider backed by REA's private Hopper bridge. */
var HopperProvider = /** @class */ (function () {
    /**
     * Host platform, injected so availability and launch-mode decisions can be
     * exercised for any host rather than only the machine running the suite.
     * Mirrors `GhidraProvider`, which already threads its installation host's
     * platform the same way.
     */
    function HopperProvider(config, logger, environment, platform) {
        if (platform === void 0) { platform = process.platform; }
        this.config = config;
        this.logger = logger;
        this.platform = platform;
        this.environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(environment, platform);
    }
    HopperProvider.prototype.identity = function () {
        return HopperProviderCapabilities_js_1.HOPPER_PROVIDER_IDENTITY;
    };
    HopperProvider.prototype.capabilities = function () {
        return HopperProviderCapabilities_js_1.CAPABILITIES;
    };
    HopperProvider.prototype.inspectAvailability = function () {
        var diagnostics = {
            launcher_path: this.config.hopperLauncherPath,
            platform: this.platform,
        };
        if (this.platform !== "darwin" && this.platform !== "linux")
            return {
                status: "unavailable",
                code: "unsupported_host",
                reason: "Hopper integration is not supported on ".concat(this.platform, "."),
                diagnostics: diagnostics,
            };
        try {
            (0, node_fs_1.accessSync)(this.config.hopperLauncherPath, node_fs_1.constants.X_OK);
            // A searchable directory, such as an .app bundle, also passes X_OK.
            if (!(0, node_fs_1.statSync)(this.config.hopperLauncherPath).isFile())
                throw new TypeError("Hopper launcher is not a regular file");
            return {
                status: "available",
                code: null,
                reason: null,
                diagnostics: diagnostics,
            };
        }
        catch (cause) {
            // best-effort cleanup: optional launcher probing; failure means unavailable.
            void cause;
            return {
                status: "unavailable",
                code: "executable_missing",
                reason: "Hopper launcher is missing or not executable: ".concat(this.config.hopperLauncherPath),
                diagnostics: diagnostics,
            };
        }
    };
    HopperProvider.prototype.inspectTargetSupport = function (target) {
        var _a;
        var diagnostics = {
            target_kind: target.kind,
            target_format: target.format,
            architecture: (_a = target.architecture) !== null && _a !== void 0 ? _a : null,
        };
        if (target.kind !== "executable" && target.kind !== "database")
            return {
                status: "unsupported",
                code: "target_kind_unsupported",
                reason: "Hopper cannot directly analyze ".concat(target.kind, " targets."),
                diagnostics: diagnostics,
            };
        if (target.kind === "database" && this.platform === "darwin")
            return {
                status: "unsupported",
                code: "target_kind_unsupported",
                reason: "This Hopper macOS launcher cannot start REA's analysis bridge when opening a saved Hopper database. Open an executable target instead; saved-database analysis is unavailable until Hopper exposes a database launch route that runs the bridge script.",
                diagnostics: diagnostics,
            };
        if (target.kind === "database")
            return {
                status: "supported",
                code: null,
                reason: null,
                diagnostics: diagnostics,
            };
        if ((0, binaryTargetTypes_js_1.isElfMetadataArchitecture)(target.architecture))
            return {
                status: "unsupported",
                code: "architecture_unsupported",
                reason: "REA's Hopper adapter does not admit ".concat(target.architecture === "mips"
                    ? "MIPS"
                    : target.architecture === "riscv"
                        ? "RISC-V"
                        : "PowerPC", " targets."),
                diagnostics: diagnostics,
            };
        if (target.format === "raw-binary")
            return {
                status: "unsupported",
                code: "target_format_unsupported",
                reason: "Headerless raw-binary analysis requires the Ghidra adapter with a caller-supplied architecture and entry point.",
                diagnostics: diagnostics,
            };
        if (target.format === "dos-mz" || target.format === "dos-com")
            return {
                status: "unsupported",
                code: "target_format_unsupported",
                reason: "DOS MZ/COM analysis requires the Ghidra 16-bit real-mode adapter.",
                diagnostics: diagnostics,
            };
        return {
            status: "supported",
            code: null,
            reason: null,
            diagnostics: diagnostics,
        };
    };
    HopperProvider.prototype.resolveAnalysisProfile = function (target, options) {
        return (0, HopperAnalysisProfile_js_1.resolveHopperAnalysisProfile)(target, __assign({ launcherPath: this.config.hopperLauncherPath, loaderArgsOverride: this.config.hopperLoaderArgs, provider: HopperProviderCapabilities_js_1.HOPPER_PROVIDER_IDENTITY }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })));
    };
    HopperProvider.prototype.createClient = function (target, profile, context) {
        var _this = this;
        var _a;
        if (target.kind !== "executable" && target.kind !== "database")
            return {
                execute: function (operation) {
                    return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(HopperProviderCapabilities_js_1.HOPPER_PROVIDER_IDENTITY.id, operation, "Hopper cannot open ".concat(target.kind, " targets directly. Inventory or extract the artifact first."))));
                },
                close: function () { return Promise.resolve((0, result_js_1.ok)(null)); },
            };
        var preparation = profile === null || profile === void 0 ? void 0 : profile.parameters.prepared_image;
        var parsedImage = preparation === undefined
            ? undefined
            : HopperMachOImage_js_1.hopperMachOImageSchema.safeParse(preparation);
        if ((parsedImage === null || parsedImage === void 0 ? void 0 : parsedImage.success) === false)
            return {
                execute: function (operation) {
                    return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(HopperProviderCapabilities_js_1.HOPPER_PROVIDER_IDENTITY.id, operation, "Hopper prepared-image profile is malformed; resolve the analysis profile again.")));
                },
                close: function () { return Promise.resolve((0, result_js_1.ok)(null)); },
            };
        var preparedImage = parsedImage === null || parsedImage === void 0 ? void 0 : parsedImage.data;
        var container = preparedImage === undefined
            ? profile === null || profile === void 0 ? void 0 : profile.parameters.macho_container
            : "thin";
        var derivedLoaderArgs = (0, HopperAnalysisProfile_js_1.hopperLoaderArgsForTarget)(target, container === "thin" || container === "fat32" || container === "fat64"
            ? container
            : undefined);
        if (!derivedLoaderArgs.ok)
            return {
                execute: function () { return Promise.resolve((0, result_js_1.err)(derivedLoaderArgs.error)); },
                close: function () { return Promise.resolve((0, result_js_1.ok)(null)); },
            };
        var executionProvider = (_a = profile === null || profile === void 0 ? void 0 : profile.provider) !== null && _a !== void 0 ? _a : HopperProviderCapabilities_js_1.HOPPER_PROVIDER_IDENTITY;
        var client = new HopperClient_js_1.HopperClient(__assign(__assign({ launcher: new BridgeLauncher_js_1.HopperApplicationLauncher(__assign(__assign(__assign({ environment: this.environment, launcherPath: this.config.hopperLauncherPath, targetPath: target.path, targetKind: target.kind }, (preparedImage === undefined
                ? {}
                : {
                    preparedImage: {
                        image: preparedImage,
                        sourceSha256: target.sha256,
                    },
                })), { loaderArgs: this.config.hopperLoaderArgs.length > 0
                    ? this.config.hopperLoaderArgs
                    : derivedLoaderArgs.value, bridgeScriptPath: (0, node_url_1.fileURLToPath)(new URL("../../bridge/hopper_bridge.py", import.meta.url)) }), (this.platform === "linux"
                ? {
                    launchMode: "verified_linux_demo",
                    demoHelperPath: (0, node_url_1.fileURLToPath)(new URL("../../scripts/hopper-demo-x11.py", import.meta.url)),
                }
                : { launchMode: "native" }))) }, (context === undefined ? {} : { runId: context.runId })), { startupTimeoutMs: this.config.hopperStartupTimeoutMs, logger: this.logger.child({ layer: "bridge" }), onDiagnostic: function (diagnostic) {
                return _this.logger.info(diagnostic, "Hopper bridge reported a diagnostic");
            } }));
        var regexSearch = new HopperRegexSearch_js_1.HopperRegexSearch(client);
        var projectExecution = function (operation, normalized, rawResult) {
            var _a, _b;
            if (rawResult === void 0) { rawResult = null; }
            return (0, AnalysisProvider_js_1.createAnalysisExecution)(normalized, executionProvider, __assign(__assign(__assign({ 
                // Only the file-offset mapping differs from Hopper's reply.
                rawResult: rawResult }, (profile === undefined ? {} : { analysisProfile: profile })), (operation === "procedure_callers" ||
                operation === "procedure_callees" ||
                operation === "analyze_function"
                ? { relationshipCoverage: { status: "complete" } }
                : {})), { limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (preparedImage === undefined
                    ? []
                    : [
                        "REA loaded a verified thin Mach-O slice from the original FAT source. Identity and file offsets refer to the original file. The owned temporary image and its Hopper document close together, including on MCP shutdown.",
                    ]), true), ((_b = (_a = HopperProviderCapabilities_js_1.CAPABILITIES.find(function (descriptor) { return descriptor.operation === operation; })) === null || _a === void 0 ? void 0 : _a.limitations) !== null && _b !== void 0 ? _b : []), true), (operation === "read_bytes"
                    ? [
                        "Hopper byte reads stop at the containing segment's exclusive end; a readable prefix is returned with complete=false when the requested range crosses it.",
                    ]
                    : []), true), (operation === "procedure_references"
                    ? [
                        "Native CallReference classifications and unresolved targets are preserved. Detailed reference flags and coverage beyond reported CallReference objects remain unknown.",
                    ]
                    : []), true) }));
        };
        return {
            execute: function (operation, parameters, options) { return __awaiter(_this, void 0, void 0, function () {
                var result, _a, mapped, _b;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (!((operation === "search_strings" ||
                                operation === "search_procedures") &&
                                parameters.mode === "regex")) return [3 /*break*/, 2];
                            return [4 /*yield*/, regexSearch.execute(operation, parameters, options)];
                        case 1:
                            _a = _c.sent();
                            return [3 /*break*/, 4];
                        case 2: return [4 /*yield*/, client.callTool(operation, parameters, options)];
                        case 3:
                            _a = _c.sent();
                            _c.label = 4;
                        case 4:
                            result = _a;
                            if (!result.ok)
                                return [2 /*return*/, result];
                            if (!(operation === "address_to_file_offset")) return [3 /*break*/, 6];
                            return [4 /*yield*/, (0, HopperFileOffset_js_1.mapHopperFileOffset)(target, result.value, options === null || options === void 0 ? void 0 : options.signal)];
                        case 5:
                            _b = _c.sent();
                            return [3 /*break*/, 7];
                        case 6:
                            _b = result;
                            _c.label = 7;
                        case 7:
                            mapped = _b;
                            return [2 /*return*/, mapped.ok
                                    ? (0, result_js_1.ok)(projectExecution(operation, mapped.value, mapped === result ? null : result.value))
                                    : mapped];
                    }
                });
            }); },
            executeIfReady: function (operation, parameters, options) { return __awaiter(_this, void 0, void 0, function () {
                var result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (operation !== "list_documents" && operation !== "list_procedures")
                                return [2 /*return*/, undefined];
                            return [4 /*yield*/, client.callToolIfReady(operation, parameters, (options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })];
                        case 1:
                            result = _a.sent();
                            if (result === undefined || !result.ok)
                                return [2 /*return*/, result];
                            return [2 /*return*/, (0, result_js_1.ok)(projectExecution(operation, result.value))];
                    }
                });
            }); },
            runtimeLineageSnapshots: function () {
                var observation = client.runtimeLineage();
                return observation === null
                    ? []
                    : [{ provider: executionProvider, observation: observation }];
            },
            requestActivitySnapshots: function () {
                var _a;
                var activity = client.requestActivity();
                return [
                    {
                        provider: executionProvider,
                        active: activity === null
                            ? null
                            : {
                                requestId: activity.requestId,
                                operation: activity.operation,
                                elapsedMs: activity.elapsedMs,
                                callerState: activity.callerState,
                            },
                        queuedRequests: (_a = activity === null || activity === void 0 ? void 0 : activity.queuedRequests) !== null && _a !== void 0 ? _a : 0,
                    },
                ];
            },
            operationHealthSnapshot: function () { return client.operationHealth(); },
            close: function (options) { return __awaiter(_this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, regexSearch.close()];
                        case 1:
                            _a.sent();
                            return [2 /*return*/, client.close(options)];
                    }
                });
            }); },
        };
    };
    return HopperProvider;
}());
exports.HopperProvider = HopperProvider;
