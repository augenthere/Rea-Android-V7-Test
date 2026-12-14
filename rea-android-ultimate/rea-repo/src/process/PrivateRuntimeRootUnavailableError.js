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
exports.PrivateRuntimeRootUnavailableError = void 0;
/** Expected failure when a runtime root's privacy boundary is unavailable. */
var PrivateRuntimeRootUnavailableError = /** @class */ (function (_super) {
    __extends(PrivateRuntimeRootUnavailableError, _super);
    function PrivateRuntimeRootUnavailableError(message, options) {
        var _a;
        var _this = _super.call(this, message, options) || this;
        _this.code = "private-runtime-root-authority-unavailable";
        _this.name = "PrivateRuntimeRootUnavailableError";
        _this.retryable = (_a = options === null || options === void 0 ? void 0 : options.retryable) !== null && _a !== void 0 ? _a : false;
        return _this;
    }
    return PrivateRuntimeRootUnavailableError;
}(Error));
exports.PrivateRuntimeRootUnavailableError = PrivateRuntimeRootUnavailableError;
