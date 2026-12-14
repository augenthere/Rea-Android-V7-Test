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
exports.makeProcessCaptureEnvironment = void 0;
/** Build the child environment from the host plus caller-selected overrides. */
var makeProcessCaptureEnvironment = function (options) {
    var _a, _b;
    return (__assign(__assign(__assign({}, Object.fromEntries(Object.entries(options.hostEnvironment).filter(function (entry) { return entry[1] !== undefined; }))), options.scenario.environment), { TERM: (_b = (_a = options.scenario.environment.TERM) !== null && _a !== void 0 ? _a : options.hostEnvironment.TERM) !== null && _b !== void 0 ? _b : "xterm-256color", REA_PROCESS_RUN_ID: options.runId }));
};
exports.makeProcessCaptureEnvironment = makeProcessCaptureEnvironment;
