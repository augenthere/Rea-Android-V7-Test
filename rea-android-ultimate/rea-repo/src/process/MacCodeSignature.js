"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.macDeveloperIdRequirement = void 0;
/** Require a sealed identifier and Apple Developer ID signing team together. */
var macDeveloperIdRequirement = function (identifier, teamIdentifier) {
    return "= identifier \"".concat(identifier, "\" and anchor apple generic") +
        " and certificate leaf[subject.OU] = \"".concat(teamIdentifier, "\"");
};
exports.macDeveloperIdRequirement = macDeveloperIdRequirement;
