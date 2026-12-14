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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebScriptExportError = void 0;
var artifactOperationError_js_1 = require("./artifactOperationError.js");
/** Publication failure retaining its input/output target and cleanup state. */
var WebScriptExportError = /** @class */ (function (_super) {
    __extends(WebScriptExportError, _super);
    function WebScriptExportError(reason, target, diagnostic, options) {
        if (options === void 0) { options = {}; }
        var _a, _b, _c, _d, _e;
        var _this = _super.call(this, "export_web_scripts", reason, undefined, undefined, options) || this;
        _this.userMessage = "Script export failed for ".concat(target, ": ").concat(diagnostic);
        _this.setCleanupResources(__spreadArray([], new Set(__spreadArray(__spreadArray([], ((_b = (_a = options.cleanup) === null || _a === void 0 ? void 0 : _a.resources) !== null && _b !== void 0 ? _b : []), true), ((_c = options.residualPaths) !== null && _c !== void 0 ? _c : []), true)), true));
        _this.cleanupIncomplete =
            options.cleanup !== undefined || ((_e = (_d = options.residualPaths) === null || _d === void 0 ? void 0 : _d.length) !== null && _e !== void 0 ? _e : 0) > 0;
        return _this;
    }
    return WebScriptExportError;
}(artifactOperationError_js_1.ArtifactOperationError));
exports.WebScriptExportError = WebScriptExportError;
