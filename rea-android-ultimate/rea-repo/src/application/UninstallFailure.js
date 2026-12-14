"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUninstallFailure = void 0;
/** Whether any requested REA-owned uninstall action failed. */
var isUninstallFailure = function (result) {
    var status = result.status;
    switch (status) {
        case "complete":
            return false;
        case "failed":
            return true;
        default: {
            var exhaustive = status;
            throw new TypeError("Unhandled uninstall result status: ".concat(String(exhaustive)));
        }
    }
};
exports.isUninstallFailure = isUninstallFailure;
