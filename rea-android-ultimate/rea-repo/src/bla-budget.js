"use strict";
/**
 * Budget auto-raising module for BLA-targeted analysis.
 */
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BLA_BUDGET_CONFIG = void 0;
exports.getBaseBudget = getBaseBudget;
exports.raiseBudgetForBla = raiseBudgetForBla;
exports.autoRaiseBudget = autoRaiseBudget;
var DEFAULT_BUDGET = {
    maxStrings: 10000,
    maxFunctions: 5000,
    maxDepth: 64,
    maxMemoryMb: 256,
    maxTimeMs: 30000,
};
var BLA_TARGETED_BUDGET = {
    maxStrings: 100000,
    maxFunctions: 50000,
    maxDepth: 256,
    maxMemoryMb: 1024,
    maxTimeMs: 300000,
};
function getBaseBudget() {
    return __assign({}, DEFAULT_BUDGET);
}
function raiseBudgetForBla(detected, reason) {
    if (reason === void 0) { reason = "BLA detected"; }
    var base = detected ? BLA_TARGETED_BUDGET : DEFAULT_BUDGET;
    return __assign(__assign({}, base), { raised: detected, reason: detected ? reason : "no BLA detected; base budget retained", raisedAt: new Date().toISOString() });
}
function autoRaiseBudget(confidence, threshold) {
    if (threshold === void 0) { threshold = 0.4; }
    var detected = Number.isFinite(confidence) && confidence >= threshold;
    return raiseBudgetForBla(detected, "confidence ".concat(confidence.toFixed(3), " >= ").concat(threshold));
}
exports.BLA_BUDGET_CONFIG = {
    default: DEFAULT_BUDGET,
    blaTargeted: BLA_TARGETED_BUDGET,
    threshold: 0.4,
};
exports.default = autoRaiseBudget;
