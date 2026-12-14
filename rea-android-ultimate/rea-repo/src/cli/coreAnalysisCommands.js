"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCoreAnalysisCommands = void 0;
var coreBinaryCommands_js_1 = require("./coreBinaryCommands.js");
var coreNativeCommands_js_1 = require("./coreNativeCommands.js");
/** Register core binary and native deep-analysis CLI commands. */
var registerCoreAnalysisCommands = function (cli, logger, runDirectAnalysis) {
    (0, coreBinaryCommands_js_1.registerCoreBinaryCommands)(cli, logger, runDirectAnalysis);
    (0, coreNativeCommands_js_1.registerCoreNativeCommands)(cli, logger, runDirectAnalysis);
};
exports.registerCoreAnalysisCommands = registerCoreAnalysisCommands;
