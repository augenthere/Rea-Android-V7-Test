"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseMcpInputSchemaProfile = exports.compactPresentationForMcpInputSchemaProfile = exports.mcpInputSchemaProfileSchema = exports.COMPACT_INPUT_SCHEMA_BUDGET_BYTES = void 0;
var zod_1 = require("zod");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var result_js_1 = require("../domain/result.js");
// Moonshot's function-calling API rejects requests while any single tool
// parameters schema exceeds its literal serialized size cap. Community
// measurements bound the cap between ~13.7 KB (accepted) and ~15 KB
// (rejected); 13 KiB leaves margin under the lower bound. See
// https://github.com/morluto/rea/issues/1484 for the measured evidence.
exports.COMPACT_INPUT_SCHEMA_BUDGET_BYTES = 13 * 1024;
exports.mcpInputSchemaProfileSchema = zod_1.z.enum(["full", "compact"]);
/** Select the exact compact presentation budget shared by registration and identity. */
var compactPresentationForMcpInputSchemaProfile = function (profile) {
    return profile === "compact"
        ? { budgetBytes: exports.COMPACT_INPUT_SCHEMA_BUDGET_BYTES }
        : undefined;
};
exports.compactPresentationForMcpInputSchemaProfile = compactPresentationForMcpInputSchemaProfile;
var profileConstraint = 'REA_MCP_INPUT_SCHEMA_PROFILE must be "full" (default) or "compact". The compact profile advertises bounded input schemas with fewer nested annotations for providers with schema compatibility constraints.';
/** Parse the advertised input schema presentation selection. */
var parseMcpInputSchemaProfile = function (value) {
    if (value === undefined)
        return (0, result_js_1.ok)(undefined);
    var parsed = exports.mcpInputSchemaProfileSchema.safeParse(value);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError(profileConstraint, {
            settings: [
                {
                    setting: "REA_MCP_INPUT_SCHEMA_PROFILE",
                    constraint: profileConstraint,
                },
            ],
        }));
};
exports.parseMcpInputSchemaProfile = parseMcpInputSchemaProfile;
