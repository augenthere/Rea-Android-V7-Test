"use strict";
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
exports.finishAnalysisCommand = void 0;
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
/** Finish a one-shot CLI operation while retaining primary results through close. */
var finishAnalysisCommand = function (run, service, providerId, canonicalOperation, fallbackResource, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var result, cause_1, cause_2, cleanup, observation;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, run()];
            case 1:
                result = _a.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_1 = _a.sent();
                result = {
                    ok: false,
                    error: cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                        ? cause_1
                        : new providerAdapterError_js_1.ProviderAdapterError(providerId, canonicalOperation, { cause: cause_1 }),
                };
                return [3 /*break*/, 3];
            case 3:
                _a.trys.push([3, 5, , 6]);
                // Resource owners may resolve their retained errors during close. This
                // adapter cannot infer resolution of a producer's earlier cleanup failure.
                return [4 /*yield*/, service.close()];
            case 4:
                // Resource owners may resolve their retained errors during close. This
                // adapter cannot infer resolution of a producer's earlier cleanup failure.
                _a.sent();
                return [3 /*break*/, 6];
            case 5:
                cause_2 = _a.sent();
                cleanup = void 0;
                if (cause_2 instanceof analysisErrorBase_js_1.AnalysisError)
                    cleanup = cause_2;
                else {
                    observation = cause_2 instanceof ArtifactReader_js_1.ArtifactReaderFailure
                        ? ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_2, fallbackResource !== null && fallbackResource !== void 0 ? fallbackResource : "".concat(canonicalOperation, " resources"))
                        : {
                            reason: cause_2 instanceof Error ? cause_2.message : String(cause_2),
                            resources: [],
                        };
                    cleanup = new providerCleanupError_js_1.ProviderCleanupError(providerId, observation.resources, { reason: observation.reason }, { cause: cause_2, operation: canonicalOperation });
                }
                if (result.ok)
                    cleanup.retainPartialObservation(result.value);
                return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(result.ok
                        ? cleanup
                        : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanup, canonicalOperation))];
            case 6:
                if (result.ok && (signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisCancelledError(canonicalOperation, {
                            cause: signal.reason,
                            partialObservation: result.value,
                        }))];
                return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
        }
    });
}); };
exports.finishAnalysisCommand = finishAnalysisCommand;
