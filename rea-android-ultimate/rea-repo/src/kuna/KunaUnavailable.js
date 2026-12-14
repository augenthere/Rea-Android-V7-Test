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
exports.kunaUnavailable = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
/**
 * A Kuna capability gap whose reason is what the caller needs to read. Without
 * a user message the projection shows only "choose another analysis or
 * target", which hides facts such as "no code at this address".
 */
var kunaUnavailable = function (operation, reason, options) {
    if (options === void 0) { options = {}; }
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, reason, __assign(__assign({}, options), { userMessage: reason }));
};
exports.kunaUnavailable = kunaUnavailable;
