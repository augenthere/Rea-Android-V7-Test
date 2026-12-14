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
exports.sessionAvailabilityPolicy = void 0;
var node_process_1 = require("node:process");
/** Select configured availability reporting or the target-free defaults. */
var sessionAvailabilityPolicy = function (configured, defaults) {
    var policy = configured !== null && configured !== void 0 ? configured : (function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5;
        return ({
            packetCaptureEnabled: (_b = (_a = defaults.optionalFeatures) === null || _a === void 0 ? void 0 : _a.packetCaptureEnabled) !== null && _b !== void 0 ? _b : false,
            signalRecordingEnabled: (_d = (_c = defaults.optionalFeatures) === null || _c === void 0 ? void 0 : _c.signalRecordingEnabled) !== null && _d !== void 0 ? _d : false,
            wasmArtifactEnabled: (_f = (_e = defaults.optionalFeatures) === null || _e === void 0 ? void 0 : _e.wasmArtifactEnabled) !== null && _f !== void 0 ? _f : false,
            evmInterfaceEnabled: (_h = (_g = defaults.optionalFeatures) === null || _g === void 0 ? void 0 : _g.evmInterfaceEnabled) !== null && _h !== void 0 ? _h : false,
            processCaptureEnabled: node_process_1.platform !== "win32",
            recordedCrashEnabled: (_k = (_j = defaults.optionalFeatures) === null || _j === void 0 ? void 0 : _j.recordedCrashEnabled) !== null && _k !== void 0 ? _k : false,
            binaryLayoutEnabled: (_m = (_l = defaults.optionalFeatures) === null || _l === void 0 ? void 0 : _l.binaryLayoutEnabled) !== null && _m !== void 0 ? _m : false,
            firmwareInspectionEnabled: (_p = (_o = defaults.optionalFeatures) === null || _o === void 0 ? void 0 : _o.firmwareInspectionEnabled) !== null && _p !== void 0 ? _p : false,
            firmwareExtractionEnabled: (_r = (_q = defaults.optionalFeatures) === null || _q === void 0 ? void 0 : _q.firmwareExtractionEnabled) !== null && _r !== void 0 ? _r : false,
            javascriptRecoveryEnabled: (_t = (_s = defaults.optionalFeatures) === null || _s === void 0 ? void 0 : _s.javascriptRecoveryEnabled) !== null && _t !== void 0 ? _t : false,
            webModuleResolutionEnabled: (_v = (_u = defaults.optionalFeatures) === null || _u === void 0 ? void 0 : _u.webModuleResolutionEnabled) !== null && _v !== void 0 ? _v : false,
            browserObservationEnabled: (_x = (_w = defaults.optionalFeatures) === null || _w === void 0 ? void 0 : _w.browserObservationEnabled) !== null && _x !== void 0 ? _x : false,
            browserScenarioEnabled: (_z = (_y = defaults.optionalFeatures) === null || _y === void 0 ? void 0 : _y.browserScenarioEnabled) !== null && _z !== void 0 ? _z : false,
            electronObservationEnabled: (_1 = (_0 = defaults.optionalFeatures) === null || _0 === void 0 ? void 0 : _0.electronObservationEnabled) !== null && _1 !== void 0 ? _1 : false,
            electronAutomationEnabled: (_3 = (_2 = defaults.optionalFeatures) === null || _2 === void 0 ? void 0 : _2.electronAutomationEnabled) !== null && _3 !== void 0 ? _3 : false,
            v8InspectorObservationEnabled: (_5 = (_4 = defaults.optionalFeatures) === null || _4 === void 0 ? void 0 : _4.v8InspectorObservationEnabled) !== null && _5 !== void 0 ? _5 : false,
        });
    });
    return function () { return (__assign(__assign({}, policy()), (defaults.optionalProviderLoadFailures === undefined
        ? {}
        : {
            optionalProviderLoadFailures: defaults.optionalProviderLoadFailures,
        }))); };
};
exports.sessionAvailabilityPolicy = sessionAvailabilityPolicy;
