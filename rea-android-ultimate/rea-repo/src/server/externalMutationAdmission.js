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
Object.defineProperty(exports, "__esModule", { value: true });
exports.runOwnedCleanupWithExternalMutationAdmission = exports.runWithExternalMutationAdmission = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var result_js_1 = require("../domain/result.js");
/** Shared MCP admission and failure preservation for unrestricted commands. */
var runWithExternalMutationAdmission = function (session, operationName, signal, operation, evidenceOf, cleanupRecovery, retainedDetails) { return __awaiter(void 0, void 0, void 0, function () {
    var recovered, admitted;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(session === undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, (cleanupRecovery === null || cleanupRecovery === void 0 ? void 0 : cleanupRecovery(undefined))];
            case 1:
                recovered = _a.sent();
                if (recovered !== undefined && !recovered.ok)
                    return [2 /*return*/, recovered];
                return [2 /*return*/, operation()];
            case 2: return [4 /*yield*/, session.withAdmittedExternalMutation(undefined, signal, operation, function (value, cause) {
                    return value.ok
                        ? new analysisErrorCore_js_1.AnalysisOutputError(operationName, "The external command may have changed the bound artifact, but the active analysis session could not be retired.", __assign(__assign(__assign(__assign({ cause: cause }, (evidenceOf === undefined
                            ? {}
                            : { partialObservation: evidenceOf(value.value) })), (cause.cleanup === undefined
                            ? {}
                            : { cleanup: cause.cleanup })), (cause.capturedOutput === undefined
                            ? {}
                            : { capturedOutput: cause.capturedOutput })), (retainedDetails === undefined
                            ? {}
                            : { diagnostics: retainedDetails(value.value) })))
                        : value.error.retainSecondaryFailure(cause, {
                            retirement_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(cause),
                        });
                }, operationName, cleanupRecovery)];
            case 3:
                admitted = _a.sent();
                return [2 /*return*/, admitted.ok ? admitted.value : (0, result_js_1.err)(admitted.error)];
        }
    });
}); };
exports.runWithExternalMutationAdmission = runWithExternalMutationAdmission;
/** Admit an owned close once, including when it is recovering its own blocker. */
var runOwnedCleanupWithExternalMutationAdmission = function (session, operationName, signal, resourceId, cleanup) { return __awaiter(void 0, void 0, void 0, function () {
    var completed, cleanupOnce, admitted;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                cleanupOnce = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                if (!(completed !== null && completed !== void 0)) return [3 /*break*/, 1];
                                _a = completed;
                                return [3 /*break*/, 3];
                            case 1: return [4 /*yield*/, cleanup()];
                            case 2:
                                _a = (completed = _b.sent());
                                _b.label = 3;
                            case 3:
                                _a;
                                return [2 /*return*/, completed];
                        }
                    });
                }); };
                return [4 /*yield*/, (0, exports.runWithExternalMutationAdmission)(session, operationName, signal, cleanupOnce, undefined, function (failure) { return __awaiter(void 0, void 0, void 0, function () {
                        var recovered;
                        var _a;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    if (failure === undefined ||
                                        !((_a = failure.cleanup) === null || _a === void 0 ? void 0 : _a.resources.includes(resourceId)))
                                        return [2 /*return*/, failure === undefined
                                                ? { ok: true, value: null }
                                                : { ok: false, error: failure }];
                                    return [4 /*yield*/, cleanupOnce()];
                                case 1:
                                    recovered = _b.sent();
                                    return [2 /*return*/, recovered.ok ? { ok: true, value: null } : recovered];
                            }
                        });
                    }); })];
            case 1:
                admitted = _a.sent();
                return [2 /*return*/, admitted];
        }
    });
}); };
exports.runOwnedCleanupWithExternalMutationAdmission = runOwnedCleanupWithExternalMutationAdmission;
