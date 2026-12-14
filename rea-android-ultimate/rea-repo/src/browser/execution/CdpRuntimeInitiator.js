"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeRuntimeInitiator = void 0;
var browserObservation_js_1 = require("../../domain/browserObservation.js");
var isObject = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
/** Sanitize known transport fields while retaining declarations and every unknown producer field. */
var sanitizeRuntimeInitiator = function (initiator, sources) {
    if (typeof initiator.url === "string")
        initiator.url = (0, browserObservation_js_1.sanitizeBrowserUrl)(initiator.url).url;
    var stack = initiator.stack;
    while (isObject(stack)) {
        if (Array.isArray(stack.callFrames))
            for (var _i = 0, _a = stack.callFrames; _i < _a.length; _i++) {
                var frame = _a[_i];
                if (isObject(frame) &&
                    typeof frame.url === "string" &&
                    typeof frame.scriptId === "string")
                    frame.url = sources.sourceUrl(frame.scriptId, frame.url);
            }
        stack = stack.parent;
    }
    return initiator;
};
exports.sanitizeRuntimeInitiator = sanitizeRuntimeInitiator;
