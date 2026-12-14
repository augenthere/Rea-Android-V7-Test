"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rizinCommand = exports.RIZIN_PROVIDER_IDENTITY = void 0;
var callerPath_js_1 = require("../filesystem/callerPath.js");
exports.RIZIN_PROVIDER_IDENTITY = {
    id: "rizin",
    name: "Rizin",
    version: null,
};
/** Build a one-shot rz-pipe compatible command while retaining plugin availability. */
var rizinCommand = function (input) { return [
    "-N",
    "-q",
    "-c",
    input.command,
    (0, callerPath_js_1.absoluteCallerPath)(input.path),
]; };
exports.rizinCommand = rizinCommand;
