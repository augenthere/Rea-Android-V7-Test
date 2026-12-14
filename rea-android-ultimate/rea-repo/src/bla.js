"use strict";
/**
 * B-Bla (Break-BLA) — BLA counter-measures module.
 *
 * Re-exports all BLA detection, budget-raising, deobfuscation, canary-stripping,
 * seal-bypass, and runtime-cleaning utilities.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.runFissionDecomp = exports.promptDecompilerChoice = exports.getDecompilerOptions = exports.isFissionAvailable = exports.cleanEnvironment = exports.handleSidecarFiles = exports.neutralizeSealVerification = exports.detectSeals = exports.unseal = exports.stripCanaries = exports.extractEncryptedStrings = exports.decryptBlaString = exports.BLA_BUDGET_CONFIG = exports.raiseBudgetForBla = exports.getBaseBudget = exports.autoRaiseBudget = exports.detectBla = void 0;
var bla_detect_js_1 = require("./bla-detect.js");
Object.defineProperty(exports, "detectBla", { enumerable: true, get: function () { return bla_detect_js_1.detectBla; } });
var bla_budget_js_1 = require("./bla-budget.js");
Object.defineProperty(exports, "autoRaiseBudget", { enumerable: true, get: function () { return bla_budget_js_1.autoRaiseBudget; } });
Object.defineProperty(exports, "getBaseBudget", { enumerable: true, get: function () { return bla_budget_js_1.getBaseBudget; } });
Object.defineProperty(exports, "raiseBudgetForBla", { enumerable: true, get: function () { return bla_budget_js_1.raiseBudgetForBla; } });
Object.defineProperty(exports, "BLA_BUDGET_CONFIG", { enumerable: true, get: function () { return bla_budget_js_1.BLA_BUDGET_CONFIG; } });
var bla_deobfuscate_js_1 = require("./bla-deobfuscate.js");
Object.defineProperty(exports, "decryptBlaString", { enumerable: true, get: function () { return bla_deobfuscate_js_1.decryptBlaString; } });
Object.defineProperty(exports, "extractEncryptedStrings", { enumerable: true, get: function () { return bla_deobfuscate_js_1.extractEncryptedStrings; } });
var bla_decanary_js_1 = require("./bla-decanary.js");
Object.defineProperty(exports, "stripCanaries", { enumerable: true, get: function () { return bla_decanary_js_1.stripCanaries; } });
var bla_unseal_js_1 = require("./bla-unseal.js");
Object.defineProperty(exports, "unseal", { enumerable: true, get: function () { return bla_unseal_js_1.unseal; } });
Object.defineProperty(exports, "detectSeals", { enumerable: true, get: function () { return bla_unseal_js_1.detectSeals; } });
Object.defineProperty(exports, "neutralizeSealVerification", { enumerable: true, get: function () { return bla_unseal_js_1.neutralizeSealVerification; } });
Object.defineProperty(exports, "handleSidecarFiles", { enumerable: true, get: function () { return bla_unseal_js_1.handleSidecarFiles; } });
var bla_runtime_js_1 = require("./bla-runtime.js");
Object.defineProperty(exports, "cleanEnvironment", { enumerable: true, get: function () { return bla_runtime_js_1.cleanEnvironment; } });
/**
 * Fission decompiler integration.
 */
var fission_js_1 = require("./fission.js");
Object.defineProperty(exports, "isFissionAvailable", { enumerable: true, get: function () { return fission_js_1.isFissionAvailable; } });
Object.defineProperty(exports, "getDecompilerOptions", { enumerable: true, get: function () { return fission_js_1.getDecompilerOptions; } });
Object.defineProperty(exports, "promptDecompilerChoice", { enumerable: true, get: function () { return fission_js_1.promptDecompilerChoice; } });
Object.defineProperty(exports, "runFissionDecomp", { enumerable: true, get: function () { return fission_js_1.runFissionDecomp; } });
