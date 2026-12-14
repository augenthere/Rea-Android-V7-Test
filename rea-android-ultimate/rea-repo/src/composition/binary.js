"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNativeBinarySession = exports.createArtifactBinarySession = exports.createManagedBinarySession = exports.createNativeDispatchBinarySession = exports.createBinarySession = void 0;
var objcSwiftMetadata_js_1 = require("../domain/native/objcSwiftMetadata.js");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var HopperProvider_js_1 = require("../hopper/HopperProvider.js");
var GhidraProvider_js_1 = require("../ghidra/GhidraProvider.js");
var IdaProvider_js_1 = require("../ida/IdaProvider.js");
var KunaProvider_js_1 = require("../kuna/KunaProvider.js");
var auxiliaryAnalysisProviders_js_1 = require("./auxiliaryAnalysisProviders.js");
var AnalysisProviderRegistry_js_1 = require("../application/binary/AnalysisProviderRegistry.js");
var BinarySessionComposition_js_1 = require("../application/binary/BinarySessionComposition.js");
var LazyAnalysisProvider_js_1 = require("../application/binary/LazyAnalysisProvider.js");
var ManagedStaticProvider_js_1 = require("../dotnet/ManagedStaticProvider.js");
/**
 * Compose the target-switching runtime shared directly by CLI and MCP adapters.
 * This is the sole production wiring point, so both adapters share identical
 * provider selection, profile, lifecycle, and Evidence semantics.
 */
var createBinarySession = function (config, logger, selectedEnvironment) {
    return composeDeepBinarySession(config, logger, selectedEnvironment);
};
exports.createBinarySession = createBinarySession;
/** Prefer byte-backed dispatch inspection while retaining deep symbol fallback. */
var createNativeDispatchBinarySession = function (config, logger, selectedEnvironment) {
    return composeDeepBinarySession(config, logger, selectedEnvironment, "inspect_native_dispatch_metadata");
};
exports.createNativeDispatchBinarySession = createNativeDispatchBinarySession;
var composeDeepBinarySession = function (config, logger, selectedEnvironment, inspection) {
    var environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(selectedEnvironment);
    var hopper = new HopperProvider_js_1.HopperProvider(config, logger, environment);
    var ghidra = new GhidraProvider_js_1.GhidraProvider(config, logger, environment);
    var ida = new IdaProvider_js_1.IdaProvider(config, environment);
    var kuna = new KunaProvider_js_1.KunaProvider(environment);
    var auxiliaryDeclarations = (0, auxiliaryAnalysisProviders_js_1.auxiliaryAnalysisProviderDeclarations)(environment);
    var nativeInspectionAvailable = inspection !== undefined &&
        auxiliaryDeclarations.some(function (_a) {
            var capabilities = _a.capabilities;
            return capabilities.some(function (_a) {
                var operation = _a.operation, available = _a.available;
                return operation === inspection && available;
            });
        });
    return (0, BinarySessionComposition_js_1.composeBinarySession)(new AnalysisProviderRegistry_js_1.AnalysisProviderRegistry([hopper, ghidra, ida, kuna], config.analysisProvider, nativeInspectionAvailable ? objcSwiftMetadata_js_1.isAppleDispatchMetadataTarget : undefined), auxiliaryDeclarations.map(function (declaration) { return new LazyAnalysisProvider_js_1.LazyAnalysisProvider(declaration); }));
};
/** Compose an execution-free managed session without native provider selection. */
var createManagedBinarySession = function () {
    return (0, BinarySessionComposition_js_1.composeBinarySession)(new AnalysisProviderRegistry_js_1.AnalysisProviderRegistry([]), [
        new ManagedStaticProvider_js_1.ManagedStaticProvider(),
    ]);
};
exports.createManagedBinarySession = createManagedBinarySession;
/** Compose the artifact operations without candidates for deep analysis engines. */
var createArtifactBinarySession = function (selectedEnvironment, platform) {
    if (platform === void 0) { platform = process.platform; }
    return Promise.resolve().then(function () { return require("../artifacts/ArtifactProvider.js"); }).then(function (_a) {
        var ArtifactProvider = _a.ArtifactProvider;
        return (0, BinarySessionComposition_js_1.composeBinarySession)(new AnalysisProviderRegistry_js_1.AnalysisProviderRegistry([]), [
            new ArtifactProvider((0, snapshotEnvironment_js_1.snapshotEnvironment)(selectedEnvironment, platform), platform),
        ]);
    });
};
exports.createArtifactBinarySession = createArtifactBinarySession;
/** Compose native inspection utilities without candidates for deep analysis. */
var createNativeBinarySession = function (selectedEnvironment, platform) {
    if (platform === void 0) { platform = process.platform; }
    return Promise.resolve().then(function () { return require("../native/NativeMacOSProvider.js"); }).then(function (_a) {
        var NativeMacOSProvider = _a.NativeMacOSProvider;
        return (0, BinarySessionComposition_js_1.composeBinarySession)(new AnalysisProviderRegistry_js_1.AnalysisProviderRegistry([]), [
            new NativeMacOSProvider((0, snapshotEnvironment_js_1.snapshotEnvironment)(selectedEnvironment, platform), undefined, platform),
        ]);
    });
};
exports.createNativeBinarySession = createNativeBinarySession;
