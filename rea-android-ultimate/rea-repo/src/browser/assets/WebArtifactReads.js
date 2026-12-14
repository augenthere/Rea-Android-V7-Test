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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.webArtifactReadError = exports.readWebArtifactJson = exports.decodeWebArtifact = exports.WebArtifactFormatFailure = void 0;
var zod_1 = require("zod");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var artifactOperationError_js_1 = require("../../domain/artifactOperationError.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var safeJson_js_1 = require("../../domain/safeJson.js");
/** A malformed producer document, distinct from host I/O failures. */
var WebArtifactFormatFailure = /** @class */ (function (_super) {
    __extends(WebArtifactFormatFailure, _super);
    function WebArtifactFormatFailure() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return WebArtifactFormatFailure;
}(Error));
exports.WebArtifactFormatFailure = WebArtifactFormatFailure;
/** Decode exact UTF-8 content, preserving a BOM for digest verification. */
var decodeWebArtifact = function (bytes) {
    try {
        return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    }
    catch (cause) {
        throw new WebArtifactFormatFailure("Selected artifact is not valid UTF-8.", { cause: cause });
    }
};
exports.decodeWebArtifact = decodeWebArtifact;
/** Read one stable JSON artifact with a documented byte budget. */
var readWebArtifactJson = function (path, maximumBytes, signal, resourceScope) { return __awaiter(void 0, void 0, void 0, function () {
    var data, value;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(path, maximumBytes, signal, undefined, resourceScope)];
            case 1:
                data = _a.sent();
                value = (0, safeJson_js_1.safeParseJson)((0, exports.decodeWebArtifact)(data.bytes));
                if (!value.ok)
                    throw new WebArtifactFormatFailure(value.error);
                return [2 /*return*/, __assign(__assign({}, data), { value: value.value })];
        }
    });
}); };
exports.readWebArtifactJson = readWebArtifactJson;
/** Preserve artifact format, integrity, OS I/O, and cancellation reasons. */
var webArtifactReadError = function (cause, context, signal) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined) {
        var primary = (signal === null || signal === void 0 ? void 0 : signal.aborted) === true
            ? new analysisErrorCore_js_1.AnalysisCancelledError(context.operation, {
                cause: signal.reason,
            })
            : new artifactOperationError_js_1.ArtifactOperationError(context.operation, cause.reason, cause.details, cause.message, { cause: cause });
        return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, new providerCleanupError_js_1.ProviderCleanupError("captured-web-artifacts", cause.cleanup.resources, { reason: cause.cleanup.reason }, { cause: cause, operation: context.operation }), context.operation);
    }
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return new analysisErrorCore_js_1.AnalysisCancelledError(context.operation, {
            cause: signal.reason,
        });
    var selection = context.callerSelected
        ? selectedFileError(cause, context)
        : undefined;
    if (selection !== undefined)
        return selection;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return new artifactOperationError_js_1.ArtifactOperationError(context.operation, cause.reason, cause.details, cause.message);
    if (cause instanceof Error &&
        "code" in cause &&
        typeof cause.code === "string" &&
        "syscall" in cause &&
        typeof cause.syscall === "string")
        return new artifactOperationError_js_1.ArtifactOperationError(context.operation, "io", undefined, "".concat(context.field.join("."), ": ").concat(cause.code, ": ").concat(cause.message));
    if (cause instanceof WebArtifactFormatFailure || cause instanceof zod_1.z.ZodError)
        return new analysisErrorCore_js_1.AnalysisInputError(context.operation, { cause: cause }, [
            {
                path: context.field,
                reason: "invalid_format",
                message: "".concat(context.targetPath, ": ").concat(cause.message),
            },
        ]);
    return new providerAdapterError_js_1.ProviderAdapterError("captured-web-artifacts", context.operation, {
        cause: cause,
        diagnostics: {
            target_path: context.targetPath,
            field: context.field.join("."),
            error_message: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
exports.webArtifactReadError = webArtifactReadError;
/**
 * Report a missing, non-regular or unreadable caller-selected file as the
 * caller's selection or a host permission denial, not an artifact fault.
 */
var selectedFileError = function (cause, context) {
    var selected = function (message) {
        return new analysisErrorCore_js_1.AnalysisInputError(context.operation, { cause: cause }, [
            { path: context.field, reason: "invalid_value", message: message },
        ]);
    };
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return cause.reason === "path" ? selected(cause.message) : undefined;
    var code = cause instanceof Error && "code" in cause ? String(cause.code) : "";
    if (code === "EACCES" || code === "EPERM")
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError(context.operation, context.targetPath, code, { cause: cause });
    if (code === "ENOENT" || code === "ENOTDIR")
        return selected("Selected file could not be read (".concat(code, "): ").concat(context.targetPath));
    return undefined;
};
