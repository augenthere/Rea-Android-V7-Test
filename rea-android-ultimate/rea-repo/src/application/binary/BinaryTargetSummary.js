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
exports.binaryTargetSummary = void 0;
/** Preserve the admitted target interpretation in public lifecycle results. */
var binaryTargetSummary = function (target) {
    var _a;
    return (__assign({ path: target.path, format: target.format, kind: target.kind, sha256: target.sha256, architecture: (_a = target.architecture) !== null && _a !== void 0 ? _a : null }, (target.format === "raw-binary" ? { entry_point: target.entryPoint } : {})));
};
exports.binaryTargetSummary = binaryTargetSummary;
