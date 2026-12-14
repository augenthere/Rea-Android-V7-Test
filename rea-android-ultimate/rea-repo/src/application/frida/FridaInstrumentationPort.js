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
exports.FridaScriptLoadCancelledError = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var FridaScriptLoadCancelledError = /** @class */ (function (_super) {
    __extends(FridaScriptLoadCancelledError, _super);
    function FridaScriptLoadCancelledError(script, options) {
        var _this = _super.call(this, "load_frida_script", options) || this;
        _this.script = script;
        return _this;
    }
    return FridaScriptLoadCancelledError;
}(analysisErrorCore_js_1.AnalysisCancelledError));
exports.FridaScriptLoadCancelledError = FridaScriptLoadCancelledError;
