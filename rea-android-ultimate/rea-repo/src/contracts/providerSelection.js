"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROVIDER_REJECTION_CODES = exports.analysisProviderSelectorSchema = exports.analysisProviderIdSchema = void 0;
var zod_1 = require("zod");
/** Stable provider identifier accepted at CLI, MCP, and environment boundaries. */
exports.analysisProviderIdSchema = zod_1.z
    .string()
    .min(1)
    .regex(/^[a-z][a-z0-9\x2d]*$/u)
    .refine(function (value) { return value !== "auto"; }, {
    message: "auto is reserved for provider selection",
});
/** Explicit provider ID or the deterministic automatic-selection policy. */
exports.analysisProviderSelectorSchema = zod_1.z.union([
    zod_1.z.literal("auto"),
    exports.analysisProviderIdSchema,
]);
/** Stable reasons a deep provider cannot participate in target selection. */
exports.PROVIDER_REJECTION_CODES = [
    "not_configured",
    "executable_missing",
    "runtime_missing",
    "runtime_unavailable",
    "unsupported_host",
    "unsupported_version",
    "target_kind_unsupported",
    "target_format_unsupported",
    "architecture_unsupported",
    "target_role_unsupported",
    "managed_target_unsupported",
    "open_options_invalid",
    "version_unresolved",
];
