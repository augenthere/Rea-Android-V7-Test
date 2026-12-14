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
exports.semanticObligationPolicy = exports.applicationObligationPolicy = void 0;
var APPLICATION_NODE_POLICIES = {
    package: policy("packaging", "package-lifecycle", "packaged-process", [
        "positive",
        "negative",
        "teardown",
    ]),
    installer: policy("packaging", "installer", "packaged-process", [
        "positive",
        "negative",
        "teardown",
    ]),
    "context-bridge-api": policy("electron", "context-bridge", "renderer", [
        "positive",
        "negative",
        "malformed",
    ]),
    "ipc-channel": policy("electron", "ipc", "renderer", [
        "positive",
        "negative",
        "malformed",
    ]),
    "ipc-handler": policy("electron", "ipc", "renderer", [
        "positive",
        "negative",
        "malformed",
    ]),
    endpoint: policy("protocol", "endpoint", "protocol", [
        "positive",
        "negative",
        "malformed",
    ]),
    storage: policy("persistence", "persistence", "integration", [
        "positive",
        "negative",
        "malformed",
    ]),
    worker: policy("process", "worker-lifecycle", "packaged-process", [
        "positive",
        "cancellation",
        "teardown",
    ]),
    "service-worker": policy("process", "worker-lifecycle", "packaged-process", [
        "positive",
        "cancellation",
        "teardown",
    ]),
    "native-addon": nativePolicy("native-addon"),
    "native-export": nativePolicy("native-export"),
    "managed-pinvoke-import": nativePolicy("managed-pinvoke"),
    "managed-native-implementation": nativePolicy("managed-native"),
};
var SEMANTIC_NODE_POLICIES = {
    "child-process": policy("process", "child-process", "packaged-process", [
        "positive",
        "negative",
        "cancellation",
        "teardown",
    ]),
    stdio: policy("process", "stdio", "packaged-process", [
        "positive",
        "negative",
        "teardown",
    ]),
    signal: policy("process", "signal", "packaged-process", [
        "positive",
        "cancellation",
        "teardown",
    ]),
    "config-source": parserPolicy("cli", "configuration", "integration"),
    request: parserPolicy("protocol", "request", "protocol"),
    response: parserPolicy("protocol", "response", "protocol"),
    boundary: parserPolicy("application", "parser-boundary", "integration"),
    resource: policy("persistence", "resource-lifecycle", "integration", [
        "positive",
        "negative",
        "teardown",
    ]),
    event: policy("runtime", "event", "packaged-process", [
        "positive",
        "negative",
        "cancellation",
    ]),
    timer: policy("runtime", "timer", "packaged-process", [
        "positive",
        "cancellation",
        "teardown",
    ]),
    promise: policy("runtime", "promise-ownership", "packaged-process", [
        "positive",
        "negative",
        "cancellation",
    ]),
    task: policy("runtime", "task-lifecycle", "packaged-process", [
        "positive",
        "cancellation",
        "teardown",
    ]),
};
var applicationObligationPolicy = function (nodeKind) {
    return APPLICATION_NODE_POLICIES[nodeKind];
};
exports.applicationObligationPolicy = applicationObligationPolicy;
var semanticObligationPolicy = function (nodeKind) {
    return SEMANTIC_NODE_POLICIES[nodeKind];
};
exports.semanticObligationPolicy = semanticObligationPolicy;
function policy(applicationLayer, family, authority, cases) {
    return {
        applicationLayer: applicationLayer,
        family: family,
        fixtureAuthority: authority,
        verifierAuthority: authority,
        originalAuthority: "runtime",
        cases: cases,
        requiresParserType: false,
    };
}
function parserPolicy(applicationLayer, family, authority) {
    return __assign(__assign({}, policy(applicationLayer, family, authority, [
        "positive",
        "negative",
        "malformed",
    ])), { requiresParserType: true });
}
function nativePolicy(family) {
    return {
        applicationLayer: "native-abi",
        family: family,
        fixtureAuthority: "native-abi",
        verifierAuthority: "native-abi",
        originalAuthority: "static",
        cases: ["positive", "negative"],
        requiresParserType: false,
    };
}
