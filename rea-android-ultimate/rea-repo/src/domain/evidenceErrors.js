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
exports.EvidenceFileError = exports.EvidenceReferenceError = exports.AnalysisSnapshotMismatchError = exports.EvidenceIntegrityError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** Evidence identity, schema, or bundle manifests failed integrity checks. */
var EvidenceIntegrityError = /** @class */ (function (_super) {
    __extends(EvidenceIntegrityError, _super);
    function EvidenceIntegrityError(message, options) {
        var _this = _super.call(this, message, options) || this;
        _this._tag = "EvidenceIntegrityError";
        _this.userMessage = options === null || options === void 0 ? void 0 : options.userMessage;
        return _this;
    }
    return EvidenceIntegrityError;
}(analysisErrorBase_js_1.AnalysisError));
exports.EvidenceIntegrityError = EvidenceIntegrityError;
/** A valid snapshot belongs to a different target, provider, or analysis profile. */
var AnalysisSnapshotMismatchError = /** @class */ (function (_super) {
    __extends(AnalysisSnapshotMismatchError, _super);
    function AnalysisSnapshotMismatchError() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return AnalysisSnapshotMismatchError;
}(EvidenceIntegrityError));
exports.AnalysisSnapshotMismatchError = AnalysisSnapshotMismatchError;
/** A session Evidence reference is missing or has the wrong semantic identity. */
var EvidenceReferenceError = /** @class */ (function (_super) {
    __extends(EvidenceReferenceError, _super);
    function EvidenceReferenceError(evidenceId, reason, expected, actual) {
        var _this = _super.call(this, "Evidence reference ".concat(reason, ": ").concat(evidenceId)) || this;
        _this.evidenceId = evidenceId;
        _this.reason = reason;
        _this.expected = expected;
        _this.actual = actual;
        return _this;
    }
    return EvidenceReferenceError;
}(EvidenceIntegrityError));
exports.EvidenceReferenceError = EvidenceReferenceError;
/** Evidence bundle filesystem access failed within the configured policy. */
var EvidenceFileError = /** @class */ (function (_super) {
    __extends(EvidenceFileError, _super);
    function EvidenceFileError(operation, reason, options) {
        var _this = _super.call(this, "Evidence bundle ".concat(operation, " failed: ").concat(reason), options) || this;
        _this.operation = operation;
        _this.reason = reason;
        _this._tag = "EvidenceFileError";
        _this.path = options === null || options === void 0 ? void 0 : options.path;
        _this.published = options === null || options === void 0 ? void 0 : options.published;
        _this.userMessage = options === null || options === void 0 ? void 0 : options.userMessage;
        return _this;
    }
    return EvidenceFileError;
}(analysisErrorBase_js_1.AnalysisError));
exports.EvidenceFileError = EvidenceFileError;
