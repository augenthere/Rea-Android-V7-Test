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
exports.SqliteInspectionFailure = exports.SQLITE_DATABASE_LIMITS = void 0;
/** Bound frozen input, retained JSON and worker allocation before parsing untrusted files. */
exports.SQLITE_DATABASE_LIMITS = {
    concurrentInspections: 2,
    inputBytes: 256 * 1024 * 1024,
    outputBytes: 16 * 1024 * 1024,
    timeoutMs: 30000,
    diagnosticBytes: 1024 * 1024,
};
/** Internal rejection retains the failed boundary without returning partial success. */
var SqliteInspectionFailure = /** @class */ (function (_super) {
    __extends(SqliteInspectionFailure, _super);
    function SqliteInspectionFailure(reason, message) {
        var _this = _super.call(this, message) || this;
        _this.reason = reason;
        return _this;
    }
    return SqliteInspectionFailure;
}(Error));
exports.SqliteInspectionFailure = SqliteInspectionFailure;
