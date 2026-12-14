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
exports.webArtifactCleanupFailures = void 0;
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var webArtifactCleanupFailures = function (owner, operation, failures) {
    if (failures.length === 0)
        return undefined;
    var normalized = failures.map(function (_a) {
        var resource = _a.resource, cause = _a.cause;
        if (cause instanceof analysisErrorBase_js_1.AnalysisError) {
            var projection = (0, analysisErrorProjection_js_1.projectAnalysisError)(cause);
            return {
                cause: cause,
                projection: projection,
                observation: {
                    reason: projection.message,
                    resources: cause.cleanupResources.length === 0
                        ? [resource]
                        : cause.cleanupResources,
                },
            };
        }
        return {
            cause: cause,
            projection: undefined,
            observation: ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause, resource),
        };
    });
    var recoveryActions = __spreadArray([], new Set(normalized.flatMap(function (_a) {
        var projection = _a.projection;
        return projection === undefined ? [] : [projection.remediation.action];
    })), true);
    return new providerCleanupError_js_1.ProviderCleanupError(owner, __spreadArray([], new Set(normalized.flatMap(function (_a) {
        var observation = _a.observation;
        return observation.resources;
    })), true), {
        reason: normalized
            .map(function (_a) {
            var observation = _a.observation;
            return observation.reason;
        })
            .join("; "),
        failures: normalized.map(function (_a) {
            var cause = _a.cause, projection = _a.projection, observation = _a.observation;
            return projection !== undefined
                ? projection
                : {
                    name: cause instanceof Error ? cause.name : "UnknownError",
                    message: cause instanceof Error ? cause.message : String(cause),
                    resource: __spreadArray([], observation.resources, true),
                };
        }),
    }, __assign({ cause: normalized.length === 1
            ? normalized[0].cause
            : new AggregateError(normalized.map(function (_a) {
                var cause = _a.cause;
                return cause;
            }), "".concat(owner, " cleanup failed")), operation: operation }, (recoveryActions.length === 0
        ? {}
        : { remediationAction: recoveryActions.join("; ") })));
};
exports.webArtifactCleanupFailures = webArtifactCleanupFailures;
