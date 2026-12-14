"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUpdateFailure = void 0;
/** Whether the update command left the requested release unapplied. */
var isUpdateFailure = function (result) {
    if (result.cleanupFailure !== undefined)
        return true;
    var status = result.status;
    switch (status) {
        case "current":
        case "updated":
            return false;
        case "failed":
            return true;
        default: {
            var exhaustive = status;
            throw new TypeError("Unhandled update result status: ".concat(String(exhaustive)));
        }
    }
};
exports.isUpdateFailure = isUpdateFailure;
