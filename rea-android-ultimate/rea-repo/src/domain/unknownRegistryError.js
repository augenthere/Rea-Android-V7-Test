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
exports.UnknownRegistryError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** Residual-unknown mutation failed a lifecycle, reference, or CAS invariant. */
var UnknownRegistryError = /** @class */ (function (_super) {
    __extends(UnknownRegistryError, _super);
    function UnknownRegistryError(reason, options) {
        var _this = _super.call(this, "Residual unknown registry mutation failed: ".concat(reason), options) || this;
        _this.reason = reason;
        _this._tag = "UnknownRegistryError";
        return _this;
    }
    return UnknownRegistryError;
}(analysisErrorBase_js_1.AnalysisError));
exports.UnknownRegistryError = UnknownRegistryError;
