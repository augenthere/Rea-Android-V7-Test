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
exports.ArtifactOperationError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** Artifact inventory or extraction failed a typed safety boundary. */
var ArtifactOperationError = /** @class */ (function (_super) {
    __extends(ArtifactOperationError, _super);
    function ArtifactOperationError(operation, reason, artifactDetails, 
    /** The specific constraint that failed, such as the colliding path. */
    detail, options) {
        var _a, _b;
        var _this = _super.call(this, artifactDetails === undefined
            ? "Artifact ".concat(operation, " failed: ").concat(reason)
            : "Artifact ".concat(operation, " failed: ").concat(reason, " at ").concat(artifactDetails.logicalPath, " (declared_sha256=").concat((_a = artifactDetails.declaredSha256) !== null && _a !== void 0 ? _a : "unavailable", ", calculated_sha256=").concat((_b = artifactDetails.calculatedSha256) !== null && _b !== void 0 ? _b : "unavailable", ", unpacked=").concat(String(artifactDetails.unpacked), ")"), options) || this;
        _this.operation = operation;
        _this.reason = reason;
        _this.artifactDetails = artifactDetails;
        _this.detail = detail;
        _this._tag = "ArtifactOperationError";
        return _this;
    }
    return ArtifactOperationError;
}(analysisErrorBase_js_1.AnalysisError));
exports.ArtifactOperationError = ArtifactOperationError;
