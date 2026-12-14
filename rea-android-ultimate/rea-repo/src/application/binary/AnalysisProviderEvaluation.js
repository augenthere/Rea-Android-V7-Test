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
exports.evaluateAnalysisProviderCandidate = void 0;
var analysisProfile_js_1 = require("../../domain/analysisProfile.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var result_js_1 = require("../../domain/result.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
/** Resolve and validate one provider profile without starting its client. */
var evaluateAnalysisProviderCandidate = function (candidate_1, status_1, target_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([candidate_1, status_1, target_1], args_1, true), void 0, function (candidate, status, target, options) {
        var signal, resolved, cause_1, error, rejection, profile, identity;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    signal = options.signal;
                    if (signalIsAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", { cause: signal === null || signal === void 0 ? void 0 : signal.reason }))];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, candidate.resolveAnalysisProfile(target, options)];
                case 2:
                    resolved = _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _a.sent();
                    resolved = (0, result_js_1.err)(cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                        ? cause_1
                        : new providerAdapterError_js_1.ProviderAdapterError(status.provider.id, "resolve_analysis_profile", {
                            cause: cause_1,
                            diagnostics: { reason: "Provider profile resolution threw" },
                        }));
                    return [3 /*break*/, 4];
                case 4:
                    if (!resolved.ok && resolved.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                        return [2 /*return*/, (0, result_js_1.err)(resolved.error)];
                    if (!resolved.ok) {
                        error = resolved.error;
                        rejection = error instanceof analysisErrorCore_js_1.AnalysisUnsupportedTargetError
                            ? {
                                candidate: candidate,
                                status: __assign(__assign({}, status), { targetSupport: {
                                        status: "unsupported",
                                        code: "target_format_unsupported",
                                        reason: error.reason,
                                        diagnostics: { path: error.path, error_tag: error._tag },
                                    } }),
                            }
                            : rejectedProfile(candidate, status, error.message, {
                                error_tag: error._tag,
                            });
                        return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, rejection), { profileError: error }))];
                    }
                    if (signalIsAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", { cause: signal === null || signal === void 0 ? void 0 : signal.reason }))];
                    try {
                        if (resolved.value.profile === null)
                            return [2 /*return*/, (0, result_js_1.ok)(rejectedProfile(candidate, status, "Provider version or analysis profile could not be resolved"))];
                        profile = analysisProfile_js_1.analysisProfileSchema.parse(resolved.value.profile);
                        identity = candidate.identity();
                        if (profile.provider.id !== identity.id ||
                            profile.provider.name !== identity.name ||
                            (identity.version !== null &&
                                profile.provider.version !== identity.version))
                            return [2 /*return*/, (0, result_js_1.ok)(rejectedProfile(candidate, status, "Resolved analysis profile has mismatched provider identity"))];
                        return [2 /*return*/, (0, result_js_1.ok)({ candidate: candidate, status: status, profile: profile })];
                    }
                    catch (cause) {
                        void cause;
                        return [2 /*return*/, (0, result_js_1.ok)(rejectedProfile(candidate, status, "Provider returned an invalid analysis profile"))];
                    }
                    return [2 /*return*/];
            }
        });
    });
};
exports.evaluateAnalysisProviderCandidate = evaluateAnalysisProviderCandidate;
var signalIsAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
var rejectedProfile = function (candidate, status, reason, diagnostics) {
    if (diagnostics === void 0) { diagnostics = {}; }
    return ({
        candidate: candidate,
        status: __assign(__assign({}, status), { availability: {
                status: "unavailable",
                code: "version_unresolved",
                reason: reason,
                diagnostics: jsonValue_js_1.jsonObjectSchema.parse(__assign(__assign({}, status.availability.diagnostics), diagnostics)),
            } }),
    });
};
