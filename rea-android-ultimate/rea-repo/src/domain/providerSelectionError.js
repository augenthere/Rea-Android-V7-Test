"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.ProviderSelectionError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** No configured provider can satisfy a requested operation or target binding. */
var ProviderSelectionError = /** @class */ (function (_super) {
    __extends(ProviderSelectionError, _super);
    function ProviderSelectionError(options) {
        var _this = this;
        var _a, _b, _c;
        var operation = (_a = options.operation) !== null && _a !== void 0 ? _a : "open_binary";
        _this = _super.call(this, providerSelectionDiagnostic(options), options.capturedOutput === undefined
            ? undefined
            : { capturedOutput: options.capturedOutput }) || this;
        _this._tag = "ProviderSelectionError";
        _this.operation = operation;
        _this.reason = options.reason;
        _this.requestedProviderId = options.requestedProviderId;
        _this.candidateIds = __spreadArray([], options.candidateIds, true);
        _this.rejections = __spreadArray([], ((_b = options.rejections) !== null && _b !== void 0 ? _b : []), true).map(function (rejection) { return (__assign(__assign({}, rejection), { diagnostics: structuredClone(rejection.diagnostics) })); });
        _this.userMessage =
            (_c = options.userMessage) !== null && _c !== void 0 ? _c : providerSelectionUserMessage(options);
        return _this;
    }
    return ProviderSelectionError;
}(analysisErrorBase_js_1.AnalysisError));
exports.ProviderSelectionError = ProviderSelectionError;
var providerSelectionDiagnostic = function (options) {
    var candidates = options.candidateIds.length === 0
        ? "none"
        : options.candidateIds.join(", ");
    return "Analysis provider selection failed (".concat(options.reason, ") for ").concat(options.requestedProviderId, "; candidates: ").concat(candidates);
};
var providerSelectionUserMessage = function (options) {
    switch (options.reason) {
        case "ambiguous":
            return "Multiple analysis providers support this target. Choose one with provider_id, --provider, or REA_ANALYSIS_PROVIDER.";
        case "unknown_provider":
            return "The requested analysis provider is unknown. Choose one of: ".concat(options.candidateIds.join(", ") || "no configured providers", ".");
        case "provider_unavailable":
            return "The selected analysis provider is unavailable. Review the reported local diagnostics or run `rea doctor`, then retry.";
        case "target_unsupported":
            return "The selected analysis provider does not support this target. Choose another provider or open a supported extracted binary.";
        case "invalid_options":
            return "The analysis provider selection or open options are invalid. Correct them and try again.";
    }
};
