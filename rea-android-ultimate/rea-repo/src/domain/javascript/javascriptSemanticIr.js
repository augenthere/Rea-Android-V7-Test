"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.failedJavaScriptSemanticIr = void 0;
/** Fail-closed result when Babel cannot produce an inert syntax tree. */
var failedJavaScriptSemanticIr = function () { return ({
    schema: "JavaScriptSemanticIR",
    scopes: [],
    bindings: [],
    callables: [],
    references: [],
    moduleLinks: [],
    callSites: [],
    argumentFlows: [],
    callReturnFlows: [],
    callResultFlows: [],
    closureCaptures: [],
    promiseOperations: [],
    eventOperations: [],
    timerOperations: [],
    childProcessSpawns: [],
    childProcessInteractions: [],
    configurationOperations: [],
    requestOperations: [],
    boundaryOperations: [],
    resourceOperations: [],
    objectOperations: [],
    functionFingerprints: [],
    frontiers: [],
    coverage: { status: "failed", omittedCount: null },
    limitations: [
        "JavaScript parsing failed; no semantic absence claim is available.",
        "No JavaScript was executed.",
    ],
}); };
exports.failedJavaScriptSemanticIr = failedJavaScriptSemanticIr;
