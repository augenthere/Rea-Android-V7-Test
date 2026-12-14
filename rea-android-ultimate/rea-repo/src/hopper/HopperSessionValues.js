"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isHopperCleanupRequired = exports.isHopperShutdownAcknowledgement = exports.parseHopperServerInfo = exports.HOPPER_SHUTDOWN_TIMEOUT_MS = void 0;
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var result_js_1 = require("../domain/result.js");
/** Bound cleanup handshakes and the bridge's idle reconnection wait. */
exports.HOPPER_SHUTDOWN_TIMEOUT_MS = 30000;
/** Validate the bridge identity and exact per-launch run identifier. */
var parseHopperServerInfo = function (value, expectedRunId) {
    if (typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        value.name === "REA Hopper bridge" &&
        typeof value.version === "string" &&
        typeof value.process_id === "number" &&
        Number.isSafeInteger(value.process_id) &&
        value.process_id > 0 &&
        value.run_id === expectedRunId)
        return (0, result_js_1.ok)({
            name: value.name,
            version: value.version,
            processId: value.process_id,
        });
    return (0, result_js_1.err)(new hopperErrors_js_1.HopperProtocolError("Hopper bridge health result is invalid"));
};
exports.parseHopperServerInfo = parseHopperServerInfo;
/** Require confirmation that the REA bridge detached or its document closed. */
var isHopperShutdownAcknowledgement = function (value) {
    if (typeof value !== "object" || value === null || Array.isArray(value))
        return false;
    if (value.shutdown !== true)
        return false;
    return ((value.analysis_stopped === true && value.document_closed === true) ||
        (value.document_closed === false && value.document_retained === true));
};
exports.isHopperShutdownAcknowledgement = isHopperShutdownAcknowledgement;
/** Detect the verified Linux bridge response that requires group cleanup. */
var isHopperCleanupRequired = function (value) {
    return typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        value.shutdown === true &&
        value.cleanup_required === true;
};
exports.isHopperCleanupRequired = isHopperCleanupRequired;
