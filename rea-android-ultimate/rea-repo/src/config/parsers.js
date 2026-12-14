"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLoaderArgs = exports.parseStringArray = void 0;
var zod_1 = require("zod");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var localPath_js_1 = require("../domain/localPath.js");
var result_js_1 = require("../domain/result.js");
var safeJson_js_1 = require("../domain/safeJson.js");
/** Decode explicitly selected reference-source exclusion patterns. */
var parseStringArray = function (encoded, name) {
    return parseConfiguredStringArray(encoded, name, zod_1.z.string().min(1));
};
exports.parseStringArray = parseStringArray;
/** Decode Hopper arguments while preserving meaningful empty argv entries. */
var parseLoaderArgs = function (encoded) {
    if (encoded === undefined)
        return (0, result_js_1.ok)([]);
    return parseConfiguredStringArray(encoded, "HOPPER_LOADER_ARGS_JSON", localPath_js_1.nulFreeStringSchema, "must encode an array of strings without NUL bytes");
};
exports.parseLoaderArgs = parseLoaderArgs;
var parseConfiguredStringArray = function (encoded, setting, itemSchema, requirement) {
    if (requirement === void 0) { requirement = "must encode an array of strings"; }
    var decoded = (0, safeJson_js_1.safeParseJson)(encoded);
    if (!decoded.ok)
        return (0, result_js_1.err)(configuredArrayError(setting, "must be valid JSON", decoded.cause));
    var parsed = zod_1.z.array(itemSchema).safeParse(decoded.value);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)(configuredArrayError(setting, requirement, parsed.error));
};
var configuredArrayError = function (setting, requirement, cause) {
    var constraint = "".concat(setting, " ").concat(requirement);
    return new configurationErrors_js_1.ConfigurationError(constraint, {
        cause: cause,
        settings: [{ setting: setting, constraint: constraint }],
    });
};
