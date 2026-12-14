"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeCdpTarget = void 0;
var browserObservation_js_1 = require("../domain/browserObservation.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
/** Select one page target and derive its origin scope before opening a CDP session. */
var authorizeCdpTarget = function (discovery, input, operation) {
    var target = discovery.targets.find(function (candidate) { return candidate.id === input.target_id; });
    if (target === undefined)
        throw new browserObservationError_js_1.BrowserObservationError(operation, "target_not_found", {
            detail: "Target ".concat(input.target_id, " was not found at the selected endpoint."),
        });
    var origin = (0, browserObservation_js_1.sanitizeBrowserUrl)(target.url).origin;
    if (target.type !== "page" ||
        origin === null ||
        (input.allowed_origins.length > 0 &&
            !input.allowed_origins.includes(origin)))
        throw new browserObservationError_js_1.BrowserObservationError(operation, "target_not_allowed", {
            detail: "Target ".concat(input.target_id, " must be an HTTP(S) page in the selected origin scope."),
        });
    return {
        target: target,
        allowedOrigins: new Set(input.allowed_origins.length > 0 ? input.allowed_origins : [origin]),
    };
};
exports.authorizeCdpTarget = authorizeCdpTarget;
