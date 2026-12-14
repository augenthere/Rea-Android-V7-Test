"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSetupFailure = void 0;
/** Whether the requested setup actions still need approval or human repair. */
var isSetupFailure = function (result) {
    var status = result.status;
    switch (status) {
        case "planned":
        case "cancelled":
        case "ready":
            return false;
        case "needs_confirmation":
        case "needs_human":
            return true;
        default: {
            var exhaustive = status;
            throw new TypeError("Unhandled setup result status: ".concat(String(exhaustive)));
        }
    }
};
exports.isSetupFailure = isSetupFailure;
