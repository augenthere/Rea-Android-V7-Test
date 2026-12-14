"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createElectronScenarioProvider = void 0;
var PlaywrightElectronActiveProvider_js_1 = require("../browser/PlaywrightElectronActiveProvider.js");
/** Construct a fresh provider without opening a target or acquiring an engine. */
var createElectronScenarioProvider = function (environment) {
    return new PlaywrightElectronActiveProvider_js_1.PlaywrightElectronActiveProvider(environment);
};
exports.createElectronScenarioProvider = createElectronScenarioProvider;
