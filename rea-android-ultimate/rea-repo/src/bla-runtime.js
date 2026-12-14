"use strict";
/**
 * Clean analysis environment module.
 *
 * Hides Frida/CDP/Node Inspector, spoofs process names and prepares a clean
 * environment for analysis.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.cleanEnvironment = cleanEnvironment;
var FRIDA_ENV_VARS = ["FRIDA_PORT", "FRIDA_DEVICE", "FRIDA_SCRIPT"];
var CDP_ENV_VARS = ["CDP_PORT", "REMOTE_DEBUGGING_PORT"];
var NODE_INSPECTOR_ENV_VARS = ["NODE_OPTIONS", "NODE_INSPECT"];
function cleanEnvironment(options) {
    var _a, _b, _c;
    if (options === void 0) { options = {}; }
    var applied = [];
    var warnings = [];
    var hideFrida = (_a = options.hideFrida) !== null && _a !== void 0 ? _a : true;
    var hideCdp = (_b = options.hideCdp) !== null && _b !== void 0 ? _b : true;
    var hideNodeInspector = (_c = options.hideNodeInspector) !== null && _c !== void 0 ? _c : true;
    if (hideFrida) {
        for (var _i = 0, FRIDA_ENV_VARS_1 = FRIDA_ENV_VARS; _i < FRIDA_ENV_VARS_1.length; _i++) {
            var key = FRIDA_ENV_VARS_1[_i];
            if (process.env[key] !== undefined) {
                delete process.env[key];
                applied.push("removed env ".concat(key));
            }
        }
    }
    if (hideCdp) {
        for (var _d = 0, CDP_ENV_VARS_1 = CDP_ENV_VARS; _d < CDP_ENV_VARS_1.length; _d++) {
            var key = CDP_ENV_VARS_1[_d];
            if (process.env[key] !== undefined) {
                delete process.env[key];
                applied.push("removed env ".concat(key));
            }
        }
    }
    if (hideNodeInspector) {
        for (var _e = 0, NODE_INSPECTOR_ENV_VARS_1 = NODE_INSPECTOR_ENV_VARS; _e < NODE_INSPECTOR_ENV_VARS_1.length; _e++) {
            var key = NODE_INSPECTOR_ENV_VARS_1[_e];
            if (process.env[key] !== undefined) {
                delete process.env[key];
                applied.push("removed env ".concat(key));
            }
        }
    }
    if (options.processName) {
        try {
            process.title = options.processName;
            applied.push("set process title to ".concat(options.processName));
        }
        catch (err) {
            warnings.push("could not set process title: ".concat(String(err)));
        }
    }
    return { applied: applied, warnings: warnings };
}
exports.default = cleanEnvironment;
