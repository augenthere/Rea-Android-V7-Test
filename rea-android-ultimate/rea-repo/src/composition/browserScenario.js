"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBrowserScenarioProvider = void 0;
var PlaywrightBrowserScenarioProvider_js_1 = require("../browser/PlaywrightBrowserScenarioProvider.js");
var PlaywrightScenarioSession_js_1 = require("../browser/PlaywrightScenarioSession.js");
/** Construct a fresh provider without opening a target or acquiring an engine. */
var createBrowserScenarioProvider = function (environment) {
    return new PlaywrightBrowserScenarioProvider_js_1.PlaywrightBrowserScenarioProvider(function (scenario, options) {
        return PlaywrightScenarioSession_js_1.PlaywrightScenarioSession.open(scenario, environment, options);
    });
};
exports.createBrowserScenarioProvider = createBrowserScenarioProvider;
