"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.matchesOwnedProcessCommand = void 0;
var node_path_1 = require("node:path");
/** Match process-table command text while handling macOS executable-name normalization. */
var matchesOwnedProcessCommand = function (actual, expected, platform) {
    if (platform === void 0) { platform = process.platform; }
    var actualCommand = actual.trim();
    var expectedCommand = expected.trim();
    if (actualCommand === expectedCommand ||
        actualCommand.startsWith("".concat(expectedCommand, " ")))
        return true;
    if (platform !== "darwin")
        return false;
    var actualExecutable = actualCommand.split(/\s+/u, 1)[0];
    var expectedExecutable = expectedCommand.split(/\s+/u, 1)[0];
    var normalizedActualExecutable = (actualExecutable === null || actualExecutable === void 0 ? void 0 : actualExecutable.startsWith("(")) === true && actualExecutable.endsWith(")")
        ? actualExecutable.slice(1, -1)
        : actualExecutable;
    return (normalizedActualExecutable !== undefined &&
        expectedExecutable !== undefined &&
        (0, node_path_1.basename)(normalizedActualExecutable) === (0, node_path_1.basename)(expectedExecutable));
};
exports.matchesOwnedProcessCommand = matchesOwnedProcessCommand;
