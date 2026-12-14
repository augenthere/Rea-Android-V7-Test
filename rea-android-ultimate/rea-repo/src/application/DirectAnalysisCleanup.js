"use strict";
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.managedAnalysisCleanupFailure = exports.directAnalysisCleanupFailure = exports.withSessionCleanup = void 0;
var errorSchemas_js_1 = require("../contracts/errorSchemas.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
/** Await one-shot cleanup and retain either the outcome or both failures. */
var withSessionCleanup = function (session, operation, onCleanupFailure) { return __awaiter(void 0, void 0, void 0, function () {
    var value, cause_1, closed_1, closed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 4]);
                return [4 /*yield*/, operation()];
            case 1:
                value = _a.sent();
                return [3 /*break*/, 4];
            case 2:
                cause_1 = _a.sent();
                return [4 /*yield*/, session.close()];
            case 3:
                closed_1 = _a.sent();
                if (!closed_1.ok)
                    throw new AggregateError([cause_1, closed_1.error], "Analysis and provider cleanup both failed", { cause: cause_1 });
                throw cause_1;
            case 4: return [4 /*yield*/, session.close()];
            case 5:
                closed = _a.sent();
                return [2 /*return*/, closed.ok ? value : onCleanupFailure(value, closed.error)];
        }
    });
}); };
exports.withSessionCleanup = withSessionCleanup;
/** Keep the primary CLI failure or completed Evidence alongside cleanup failure. */
var directAnalysisCleanupFailure = function (output, error) {
    var _a;
    var cleanup = (0, analysisErrorProjection_js_1.projectAnalysisError)(error);
    if (typeof output === "object" && output !== null && !Array.isArray(output)) {
        var label = output.error, projection = __rest(output, ["error"]);
        var primary = errorSchemas_js_1.analysisErrorProjectionSchema.safeParse(projection);
        if (typeof label === "string" && primary.success)
            return __assign(__assign({ error: label }, primary.data), { code: "cleanup_incomplete", retryable: false, remediation: cleanup.remediation, details: __assign(__assign({ 
                    // Primary fields describe the original failure; the later close
                    // assessment, including its resources, belongs to cleanup_error.
                    resources: error.cleanupResources.slice() }, primary.data.details), { cleanup: "incomplete", execution_failure: primary.data.details !== undefined &&
                        "execution_failure" in primary.data.details
                        ? ((_a = primary.data.details.execution_failure) !== null && _a !== void 0 ? _a : primary.data.code)
                        : primary.data.code, cleanup_error: cleanup }) });
    }
    return __assign(__assign({ error: "Analysis failed" }, cleanup), { code: "cleanup_incomplete", retryable: false, details: __assign(__assign({}, cleanup.details), { cleanup: "incomplete", partial_observation: output }) });
};
exports.directAnalysisCleanupFailure = directAnalysisCleanupFailure;
/** Preserve managed observations or the original typed failure in diagnostics. */
var managedAnalysisCleanupFailure = function (result, error) {
    if (!result.ok)
        return (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, error));
    var cleanup = (0, analysisErrorProjection_js_1.projectAnalysisError)(error);
    return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(error instanceof providerAdapterError_js_1.ProviderAdapterError ? error.providerId : "rea", "close_binary", {
        cause: error,
        remediationAction: cleanup.remediation.action,
        cleanup: { reason: cleanup.message, resources: error.cleanupResources },
        diagnostics: {
            cleanup_error: cleanup,
            partial_observation: jsonValue_js_1.jsonValueSchema.parse(result.value),
        },
    }));
};
exports.managedAnalysisCleanupFailure = managedAnalysisCleanupFailure;
