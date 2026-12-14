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
Object.defineProperty(exports, "__esModule", { value: true });
exports.artifactCapabilities = void 0;
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var artifactToolContracts_js_1 = require("../contracts/artifactToolContracts.js");
/** Declare artifact coverage without constructing readers or acquiring resources. */
var artifactCapabilities = function (platform) {
    if (platform === void 0) { platform = process.platform; }
    return Object.freeze(artifactToolContracts_js_1.ARTIFACT_ANALYSIS_OPERATIONS.map(function (operation) {
        var common = {
            provider: InvestigationProviders_js_1.ARTIFACT_GRAPH_PROVIDER,
            operation: operation,
            effects: Object.freeze({
                mutatesArtifact: false,
                launchesProcess: operation !== "decode_interface_builder" &&
                    operation !== "inspect_keyed_archive" &&
                    operation !== "trace_dylib_resolution",
                mayShowUi: false,
                mayAccessNetwork: false,
                mayWriteFilesystem: operation === "extract_artifact" ||
                    operation === "inspect_artifact" ||
                    operation === "inventory_artifact",
                changesPermissions: false,
                requiresRoot: false,
            }),
            limitations: Object.freeze([
                "DMG child inventory automatically uses a read-only native macOS mount; PKG remains root-hash-only.",
                "ASAR files discovered in filesystem-backed inventories are expanded without bulk extraction; other nested containers remain recorded only.",
            ]),
        };
        return Object.freeze(operation === "inspect_asset_catalog" && platform !== "darwin"
            ? __assign(__assign({}, common), { available: false, availabilityCode: "unsupported_host", reason: "Apple asset catalogs require macOS assetutil." }) : __assign(__assign({}, common), { available: true, reason: null }));
    }));
};
exports.artifactCapabilities = artifactCapabilities;
