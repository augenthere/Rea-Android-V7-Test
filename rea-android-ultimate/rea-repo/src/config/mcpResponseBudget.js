"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseMcpResponseBudget = exports.mcpResponseBudgetSchema = void 0;
var zod_1 = require("zod");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var result_js_1 = require("../domain/result.js");
// This override supports clients with larger frames. Keep the configuration
// parser independent of the SDK's eager server imports; conformance verifies
// this floor against the pinned SDK's actual default receive-buffer size.
var MINIMUM_RESPONSE_BYTES = 10 * 1024 * 1024;
/** Optional stdio response budget, including room for the protocol envelope. */
exports.mcpResponseBudgetSchema = zod_1.z
    .string()
    .regex(/^[1-9]\d*$/u)
    .transform(Number)
    .pipe(zod_1.z.number().int().safe().min(MINIMUM_RESPONSE_BYTES));
var budgetConstraint = "REA_MCP_MAX_RESPONSE_BYTES must be a decimal safe integer at least ".concat(String(MINIMUM_RESPONSE_BYTES), " bytes, the default stdio receive-buffer size.");
/** Parse only the MCP-specific budget without loading unrelated provider settings. */
var parseMcpResponseBudget = function (value) {
    if (value === undefined)
        return (0, result_js_1.ok)(undefined);
    var parsed = exports.mcpResponseBudgetSchema.safeParse(value);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError(budgetConstraint, {
            settings: [
                {
                    setting: "REA_MCP_MAX_RESPONSE_BYTES",
                    constraint: budgetConstraint,
                },
            ],
        }));
};
exports.parseMcpResponseBudget = parseMcpResponseBudget;
