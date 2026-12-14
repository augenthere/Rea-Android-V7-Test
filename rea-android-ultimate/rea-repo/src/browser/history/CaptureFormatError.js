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
exports.CaptureFormatError = void 0;
/** Expected malformed, unsupported or oversized producer data at a historical decoder boundary. */
var CaptureFormatError = /** @class */ (function (_super) {
    __extends(CaptureFormatError, _super);
    function CaptureFormatError(reason, message, pointer, cause) {
        if (pointer === void 0) { pointer = ""; }
        var _this = _super.call(this, message, cause === undefined ? undefined : { cause: cause }) || this;
        _this.reason = reason;
        _this.pointer = pointer;
        return _this;
    }
    return CaptureFormatError;
}(Error));
exports.CaptureFormatError = CaptureFormatError;
