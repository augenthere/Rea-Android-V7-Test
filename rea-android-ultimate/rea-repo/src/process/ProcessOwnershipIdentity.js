"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.launcherIdentityFailure = void 0;
var ProcessCommandIdentity_js_1 = require("./ProcessCommandIdentity.js");
/** Compare a live launcher against the identity committed at process launch. */
var launcherIdentityFailure = function (launcher, ownership) {
    if (launcher.processGroupId !== ownership.processGroupId)
        return "owned launcher process-group identity did not match";
    if (ownership.expectedParentPid !== undefined &&
        launcher.parentPid !== ownership.expectedParentPid)
        return "owned launcher parent identity did not match";
    if (ownership.expectedCommand !== undefined &&
        !(0, ProcessCommandIdentity_js_1.matchesOwnedProcessCommand)(launcher.command, ownership.expectedCommand))
        return "owned launcher command identity did not match (observed=".concat(launcher.command, "; expected=").concat(ownership.expectedCommand, ")");
    return null;
};
exports.launcherIdentityFailure = launcherIdentityFailure;
