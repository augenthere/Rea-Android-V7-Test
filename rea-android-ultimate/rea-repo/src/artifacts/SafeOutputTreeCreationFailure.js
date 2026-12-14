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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SafeOutputTreeCreationFailure = void 0;
var ArtifactReader_js_1 = require("./ArtifactReader.js");
/** Setup failed after this tree was acquired; callers still own this exact tree. */
var SafeOutputTreeCreationFailure = /** @class */ (function (_super) {
    __extends(SafeOutputTreeCreationFailure, _super);
    function SafeOutputTreeCreationFailure(cause, tree) {
        var _this = this;
        var primary = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure
            ? cause
            : new ArtifactReader_js_1.ArtifactReaderFailure("io", errorMessage(cause), { cause: cause });
        _this = _super.call(this, primary.reason, primary.message, __assign(__assign({ cause: primary, cancellation: primary.cancellation }, (primary.cleanup === undefined ? {} : { cleanup: primary.cleanup })), (primary.partialObservation === undefined
            ? {}
            : { partialObservation: primary.partialObservation })), primary.details) || this;
        _this.name = "SafeOutputTreeCreationFailure";
        _this.tree = tree;
        return _this;
    }
    return SafeOutputTreeCreationFailure;
}(ArtifactReader_js_1.ArtifactReaderFailure));
exports.SafeOutputTreeCreationFailure = SafeOutputTreeCreationFailure;
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
