"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.browserScenarioCaptureLimitsSchema = exports.browserScenarioCaptureLimitsValuesSchema = exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS = void 0;
var zod_1 = require("zod");
var positiveSafeInteger = zod_1.z.number().int().safe().positive();
exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS = {
    max_events: 10000,
    max_event_allocation_bytes: 4 * 1024 * 1024,
    max_total_event_allocation_bytes: 16 * 1024 * 1024,
    max_network_transactions: 1024,
    max_network_body_bytes: 64 * 1024,
    max_network_body_allocation_bytes: 1024 * 1024,
    max_network_header_allocation_bytes: 1024 * 1024,
    max_network_metadata_allocation_bytes: 1024 * 1024,
};
/** Caller-selected retained-output budgets; byte values are allocation-cost estimates. */
exports.browserScenarioCaptureLimitsValuesSchema = zod_1.z.strictObject({
    max_events: positiveSafeInteger,
    max_event_allocation_bytes: positiveSafeInteger,
    max_total_event_allocation_bytes: positiveSafeInteger,
    max_network_transactions: positiveSafeInteger,
    max_network_body_bytes: positiveSafeInteger,
    max_network_body_allocation_bytes: positiveSafeInteger,
    max_network_header_allocation_bytes: positiveSafeInteger,
    max_network_metadata_allocation_bytes: positiveSafeInteger,
});
/** Input budgets default omitted values; output evidence uses the values schema above. */
exports.browserScenarioCaptureLimitsSchema = exports.browserScenarioCaptureLimitsValuesSchema.extend({
    max_events: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_events.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_events),
    max_event_allocation_bytes: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_event_allocation_bytes.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_event_allocation_bytes),
    max_total_event_allocation_bytes: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_total_event_allocation_bytes.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_total_event_allocation_bytes),
    max_network_transactions: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_network_transactions.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_network_transactions),
    max_network_body_bytes: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_network_body_bytes.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_network_body_bytes),
    max_network_body_allocation_bytes: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_network_body_allocation_bytes.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_network_body_allocation_bytes),
    max_network_header_allocation_bytes: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_network_header_allocation_bytes.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_network_header_allocation_bytes),
    max_network_metadata_allocation_bytes: exports.browserScenarioCaptureLimitsValuesSchema.shape.max_network_metadata_allocation_bytes.default(exports.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS.max_network_metadata_allocation_bytes),
});
