"use strict";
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
exports.registerNativeTools = void 0;
var nativeToolContracts_js_1 = require("../contracts/native/nativeToolContracts.js");
var registerEvidenceTools_js_1 = require("./registerEvidenceTools.js");
var retainedSummaryDelivery_js_1 = require("./retainedSummaryDelivery.js");
var SUMMARY_DELIVERY = new Set(["inspect_macho"]);
/** Register macOS native contracts; Mach-O inspection can deliver a retained summary. */
var registerNativeTools = function (server, options) {
    var withoutDelivery = (0, retainedSummaryDelivery_js_1.withoutDeliveryDetail)(SUMMARY_DELIVERY);
    (0, registerEvidenceTools_js_1.registerEvidenceTools)(server, nativeToolContracts_js_1.NATIVE_TOOL_CONTRACTS, __assign(__assign(__assign({}, options), (0, retainedSummaryDelivery_js_1.retainedSummaryDelivery)(SUMMARY_DELIVERY, options)), { parametersForExecution: withoutDelivery, parametersForEvidence: withoutDelivery }));
};
exports.registerNativeTools = registerNativeTools;
