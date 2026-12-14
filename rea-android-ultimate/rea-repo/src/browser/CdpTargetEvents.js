"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cdpTargetEventMatches = void 0;
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
/** Match ordinary session envelopes and root detachment's parameter-scoped session identity. */
var cdpTargetEventMatches = function (event, sessionId) {
    var _a;
    if (event.method !== "Target.detachedFromTarget")
        return event.sessionId === sessionId;
    return (sessionId !== undefined &&
        (0, CdpCaptureValues_js_1.cdpStringValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(event.params)) === null || _a === void 0 ? void 0 : _a.sessionId) === sessionId);
};
exports.cdpTargetEventMatches = cdpTargetEventMatches;
