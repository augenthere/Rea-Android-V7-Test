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
exports.BinaryTargetError = exports.NoBinaryOpenError = exports.ConfigurationError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** Runtime configuration could not be parsed safely. */
var ConfigurationError = /** @class */ (function (_super) {
    __extends(ConfigurationError, _super);
    function ConfigurationError(message, options) {
        var _a;
        var _this = _super.call(this, message, options) || this;
        _this._tag = "ConfigurationError";
        _this.settings = ((_a = options === null || options === void 0 ? void 0 : options.settings) !== null && _a !== void 0 ? _a : []).map(function (_a) {
            var setting = _a.setting, constraint = _a.constraint;
            return ({ setting: setting, constraint: constraint });
        });
        return _this;
    }
    return ConfigurationError;
}(analysisErrorBase_js_1.AnalysisError));
exports.ConfigurationError = ConfigurationError;
/** No app or binary session exists for an analysis request. */
var NoBinaryOpenError = /** @class */ (function (_super) {
    __extends(NoBinaryOpenError, _super);
    function NoBinaryOpenError() {
        var _this = _super.call(this, "No app is open. Ask the user which app to investigate, then call open_binary with its local path.") || this;
        _this._tag = "NoBinaryOpenError";
        return _this;
    }
    return NoBinaryOpenError;
}(analysisErrorBase_js_1.AnalysisError));
exports.NoBinaryOpenError = NoBinaryOpenError;
/** A supplied target path could not be safely opened as a supported app or binary. */
var BinaryTargetError = /** @class */ (function (_super) {
    __extends(BinaryTargetError, _super);
    function BinaryTargetError(path, reason, options) {
        var _this = _super.call(this, "Cannot open artifact: ".concat(reason), options) || this;
        _this.path = path;
        _this.reason = reason;
        _this._tag = "BinaryTargetError";
        _this.constraint = options === null || options === void 0 ? void 0 : options.constraint;
        _this.systemCode = readPermissionCode(options === null || options === void 0 ? void 0 : options.cause);
        return _this;
    }
    return BinaryTargetError;
}(analysisErrorBase_js_1.AnalysisError));
exports.BinaryTargetError = BinaryTargetError;
var readPermissionCode = function (cause) {
    var code = cause instanceof Error ? Reflect.get(cause, "code") : undefined;
    return code === "EACCES" || code === "EPERM" ? code : undefined;
};
