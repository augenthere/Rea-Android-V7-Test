"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseMcpOutputSchemaProfile = exports.mcpOutputSchemaProfileSchema = void 0;
var zod_1 = require("zod");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var result_js_1 = require("../domain/result.js");
/** Select whether tools/list carries the large output contracts. */
exports.mcpOutputSchemaProfileSchema = zod_1.z.enum(["full", "off"]);
var profileConstraint = 'REA_MCP_OUTPUT_SCHEMA_PROFILE must be "full" (default) or "off". The off profile omits output schemas from tools/list while REA validates every successful result against its canonical tool contract and returns complete structured content.';
/** Parse the output schema advertisement selection at server composition. */
var parseMcpOutputSchemaProfile = function (value) {
    if (value === undefined)
        return (0, result_js_1.ok)(undefined);
    var parsed = exports.mcpOutputSchemaProfileSchema.safeParse(value);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError(profileConstraint, {
            settings: [
                {
                    setting: "REA_MCP_OUTPUT_SCHEMA_PROFILE",
                    constraint: profileConstraint,
                },
            ],
        }));
};
exports.parseMcpOutputSchemaProfile = parseMcpOutputSchemaProfile;
