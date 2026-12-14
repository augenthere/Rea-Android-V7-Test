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
exports.browserCliError = exports.browserContext = void 0;
var browserObservation_js_1 = require("./composition/browserObservation.js");
var analysisErrorProjection_js_1 = require("./domain/analysisErrorProjection.js");
/** Build the passive browser provider; scope is supplied on each request. */
var browserContext = function () { return ({
    provider: (0, browserObservation_js_1.createBrowserObservationProvider)(),
}); };
exports.browserContext = browserContext;
/** Project a browser operation failure consistently across CLI command groups. */
var browserCliError = function (error) { return (__assign({ error: "Browser observation failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))); };
exports.browserCliError = browserCliError;
