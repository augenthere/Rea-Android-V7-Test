"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NATIVE_UI_HELPER_MAX_BUFFER = exports.NATIVE_UI_HELPER_ENVELOPE_BYTES = exports.NATIVE_UI_OUTPUT_WEIGHT = exports.NATIVE_UI_OUTPUT_BUDGET_BYTES = void 0;
var HELPER_SUCCESS_WRAPPER = Buffer.from(JSON.stringify({ ok: true, result: {} }));
/** Scenario output is charged at twice the encoded result size before return. */
exports.NATIVE_UI_OUTPUT_BUDGET_BYTES = 64 * 1024 * 1024;
exports.NATIVE_UI_OUTPUT_WEIGHT = 2;
/** Bytes added around a result by the helper's success JSON response. */
exports.NATIVE_UI_HELPER_ENVELOPE_BYTES = HELPER_SUCCESS_WRAPPER.byteLength - Buffer.byteLength("{}");
/** Raw helper output is bounded by the scenario's existing unweighted byte budget. */
exports.NATIVE_UI_HELPER_MAX_BUFFER = exports.NATIVE_UI_OUTPUT_BUDGET_BYTES + exports.NATIVE_UI_HELPER_ENVELOPE_BYTES;
