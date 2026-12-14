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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderAdapterError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** A provider adapter failed outside its more precise typed variants. */
var ProviderAdapterError = /** @class */ (function (_super) {
    __extends(ProviderAdapterError, _super);
    function ProviderAdapterError(providerId, operation, options) {
        if (options === void 0) { options = {}; }
        var _this = _super.call(this, "Provider ".concat(providerId, " adapter failed during ").concat(operation), options) || this;
        _this.providerId = providerId;
        _this.operation = operation;
        _this._tag = "ProviderAdapterError";
        _this.userMessage = options.userMessage;
        _this.remediationAction = options.remediationAction;
        return _this;
    }
    return ProviderAdapterError;
}(analysisErrorBase_js_1.AnalysisError));
exports.ProviderAdapterError = ProviderAdapterError;
