"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.silentLogger = exports.createLogger = exports.parseLogLevel = void 0;
var pino_1 = require("pino");
var zod_1 = require("zod");
var configurationErrors_js_1 = require("./domain/configurationErrors.js");
var result_js_1 = require("./domain/result.js");
var logLevelSchema = zod_1.z
    .enum(["trace", "debug", "info", "warn", "error", "fatal", "silent"])
    .default("info");
/** Parse the optional REA_LOG_LEVEL environment variable. */
var parseLogLevel = function (value) {
    var parsed = logLevelSchema.safeParse(value);
    if (parsed.success)
        return (0, result_js_1.ok)(parsed.data);
    return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
        cause: parsed.error,
        settings: parsed.error.issues.map(function (_a) {
            var message = _a.message;
            return ({
                setting: "REA_LOG_LEVEL",
                constraint: message,
            });
        }),
    }));
};
exports.parseLogLevel = parseLogLevel;
/** Create a JSON logger on stderr so protocol and CLI result stdout stay valid. */
var createLogger = function (mode, level) {
    return (0, pino_1.default)({
        level: level,
        base: { application: "rea", mode: mode },
    }, pino_1.default.destination({ dest: 2, sync: false }));
};
exports.createLogger = createLogger;
/** Logger used by embedders that have not opted into process output. */
exports.silentLogger = (0, pino_1.default)({ level: "silent" });
