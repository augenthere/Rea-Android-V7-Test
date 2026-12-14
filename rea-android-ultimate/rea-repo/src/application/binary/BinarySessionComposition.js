"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.composeBinarySession = void 0;
var InvestigationRecords_js_1 = require("../investigation/InvestigationRecords.js");
var BinarySession_js_1 = require("./BinarySession.js");
var SessionProviderRouter_js_1 = require("./SessionProviderRouter.js");
/**
 * Compose one provider-neutral session from deep-provider selection and
 * disjoint auxiliary operation families.
 */
var composeBinarySession = function (registry, auxiliaryProviders) {
    if (auxiliaryProviders === void 0) { auxiliaryProviders = []; }
    return new BinarySession_js_1.BinarySession(SessionProviderRouter_js_1.SessionProviderRouter.selectable(registry, auxiliaryProviders), new InvestigationRecords_js_1.InvestigationRecords());
};
exports.composeBinarySession = composeBinarySession;
