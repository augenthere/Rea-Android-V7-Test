"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROWSER_PROVIDER_TOOL_CONTRACTS = void 0;
var browserScenarioToolContracts_js_1 = require("./browserScenarioToolContracts.js");
var browserToolContracts_js_1 = require("./browserToolContracts.js");
/** Complete ordered browser-provider contract inventory. */
exports.BROWSER_PROVIDER_TOOL_CONTRACTS = __spreadArray(__spreadArray([], browserToolContracts_js_1.BROWSER_TOOL_CONTRACTS, true), browserScenarioToolContracts_js_1.BROWSER_SCENARIO_TOOL_CONTRACTS, true);
