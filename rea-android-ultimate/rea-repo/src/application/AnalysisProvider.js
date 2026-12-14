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
exports.createAnalysisExecution = createAnalysisExecution;
var jsonValue_js_1 = require("../domain/jsonValue.js");
var relationshipCoverage_js_1 = require("../domain/relationshipCoverage.js");
function createAnalysisExecution(result, provider, options) {
    var _a, _b, _c;
    if (options === void 0) { options = {}; }
    return __assign(__assign(__assign(__assign(__assign({ result: jsonValue_js_1.jsonValueSchema.parse(result), rawResult: options.rawResult === undefined
            ? null
            : jsonValue_js_1.jsonValueSchema.parse(options.rawResult), provider: provider }, (options.analysisProfile === undefined
        ? {}
        : { analysisProfile: structuredClone(options.analysisProfile) })), { limitations: __spreadArray([], ((_a = options.limitations) !== null && _a !== void 0 ? _a : []), true) }), (options.relationshipCoverage === undefined
        ? {}
        : {
            relationshipCoverage: relationshipCoverage_js_1.relationshipCoverageSchema.parse(options.relationshipCoverage),
        })), (options.referencesTruncated === undefined
        ? {}
        : { referencesTruncated: options.referencesTruncated })), { locations: __spreadArray([], ((_b = options.locations) !== null && _b !== void 0 ? _b : []), true), subject: (_c = options.subject) !== null && _c !== void 0 ? _c : null });
}
