"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unknownFridaScript = exports.unknownFridaSession = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
/** A session ID that names no open Frida session owned by this process. */
var unknownFridaSession = function (operation, sessionId) {
    return new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
        {
            path: ["session_id"],
            reason: "invalid_value",
            message: "No open Frida session ".concat(sessionId, "; start one with start_frida_session."),
        },
    ]);
};
exports.unknownFridaSession = unknownFridaSession;
/** A script ID that names no loaded script in the selected session. */
var unknownFridaScript = function (operation, scriptId) {
    return new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
        {
            path: ["script_id"],
            reason: "invalid_value",
            message: "No loaded Frida script ".concat(scriptId, " in this session."),
        },
    ]);
};
exports.unknownFridaScript = unknownFridaScript;
