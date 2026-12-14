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
exports.bindExecutionTarget = exports.commitExecutionProfile = exports.prepareSessionExecution = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var configurationErrors_js_1 = require("../../domain/configurationErrors.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var result_js_1 = require("../../domain/result.js");
var AnalysisSnapshotCache_js_1 = require("./AnalysisSnapshotCache.js");
/** Resolve capability, profile, and snapshot state before invoking a provider. */
var prepareSessionExecution = function (input) {
    var _a, _b, _c;
    var active = input.active, operation = input.operation, parameters = input.parameters, nativeSourceAdmitted = input.nativeSourceAdmitted, unboundOperationError = input.unboundOperationError, lookupSnapshot = input.lookupSnapshot;
    if (active === undefined)
        return (0, result_js_1.err)(new configurationErrors_js_1.NoBinaryOpenError());
    var capability = active.route.capabilities.get(operation);
    if ((capability === null || capability === void 0 ? void 0 : capability.available) !== true) {
        var selectionError = unboundOperationError(operation, active.route);
        if (selectionError !== undefined)
            return (0, result_js_1.err)(selectionError);
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError((_b = (_a = active.route.binding) === null || _a === void 0 ? void 0 : _a.identity.id) !== null && _b !== void 0 ? _b : active.route.identity.id, operation, (_c = capability === null || capability === void 0 ? void 0 : capability.reason) !== null && _c !== void 0 ? _c : "operation is not declared by this provider"));
    }
    var profile = active.profile !== null &&
        capability.provider.id === active.profile.provider.id
        ? active.profile
        : undefined;
    var cacheable = profile !== undefined &&
        (0, AnalysisSnapshotCache_js_1.isSnapshotCacheable)(operation, capability, parameters);
    var cached = cacheable &&
        (!(0, AnalysisSnapshotCache_js_1.requiresNativeSourceAdmissionBeforeReplay)(capability.provider.id) ||
            nativeSourceAdmitted)
        ? lookupSnapshot(active.target, profile, operation, parameters)
        : undefined;
    return (0, result_js_1.ok)({ active: active, capability: capability, profile: profile, cacheable: cacheable, cached: cached });
};
exports.prepareSessionExecution = prepareSessionExecution;
/** Attach the selected profile only when the provider identity agrees. */
var commitExecutionProfile = function (operation, result, profile) {
    if (!result.ok || profile === undefined)
        return result;
    var provider = result.value.provider;
    if (provider.id !== profile.provider.id ||
        provider.name !== profile.provider.name ||
        provider.version !== profile.provider.version)
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(profile.provider.id, "".concat(operation, ":profile")));
    return (0, result_js_1.ok)(__assign(__assign({}, result.value), { analysisProfile: structuredClone(profile) }));
};
exports.commitExecutionProfile = commitExecutionProfile;
/** Bind an execution to the selected target, preserving valid artifact subjects. */
var bindExecutionTarget = function (result, operation, target) {
    var _a;
    if (!result.ok)
        return result;
    var subject = __assign({ path: target.path, sha256: target.sha256, format: target.format === "analysis-database"
            ? "analysis-database"
            : target.format }, (target.architecture === undefined
        ? {}
        : { architecture: target.architecture }));
    if (result.value.subject !== null &&
        result.value.subject.sha256 !== target.sha256 &&
        !isArtifactBundleSubject(operation, result.value.subject, target))
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(result.value.provider.id, "".concat(operation, ":subject")));
    return (0, result_js_1.ok)(__assign(__assign({}, result.value), { subject: (_a = result.value.subject) !== null && _a !== void 0 ? _a : subject }));
};
exports.bindExecutionTarget = bindExecutionTarget;
var isArtifactBundleSubject = function (operation, subject, target) {
    var _a;
    return (operation === "inventory_artifact" ||
        operation === "inspect_artifact" ||
        operation === "extract_artifact") &&
        subject.path === ((_a = target.sourcePath) !== null && _a !== void 0 ? _a : target.path);
};
