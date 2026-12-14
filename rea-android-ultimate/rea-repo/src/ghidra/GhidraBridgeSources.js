"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GHIDRA_BRIDGE_SOURCES = void 0;
/** Required packaged sources, selected by their runtime role rather than order. */
exports.GHIDRA_BRIDGE_SOURCES = Object.freeze({
    bridge: "ReaGhidraBridge.java",
    bundleActivator: "ReaGhidraBundleActivator.java",
    extensions: "ReaGhidraExtensions.java",
    prepareCom: "ReaGhidraPrepareCom.java",
    prepareRaw: "ReaGhidraPrepareRaw.java",
    applySeeds: "ReaGhidraApplySeeds.java",
    analysisOptions: "ReaGhidraAnalysisOptions.java",
    noReturnFix: "ReaGhidraNoReturnFix.java",
    mipsSoftFloat: "ReaGhidraMipsSoftFloat.java",
});
