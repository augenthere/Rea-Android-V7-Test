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
exports.CdpCommandRejection = void 0;
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
/** Preserve a producer's command rejection independently from fatal transport parsing errors. */
var CdpCommandRejection = /** @class */ (function (_super) {
    __extends(CdpCommandRejection, _super);
    function CdpCommandRejection(operation, command, code, reportedMessage) {
        var _this = _super.call(this, operation, "protocol_error", {
            detail: reportedMessage === null
                ? "CDP returned a malformed command error."
                : "CDP ".concat(command, " failed (").concat(code === null ? "unknown code" : String(code), "): ").concat(reportedMessage),
        }) || this;
        _this.command = command;
        _this.code = code;
        _this.reportedMessage = reportedMessage;
        return _this;
    }
    return CdpCommandRejection;
}(browserObservationError_js_1.BrowserObservationError));
exports.CdpCommandRejection = CdpCommandRejection;
