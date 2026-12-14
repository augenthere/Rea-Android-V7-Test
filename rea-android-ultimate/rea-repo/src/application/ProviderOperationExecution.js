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
exports.completeProviderEvidence = exports.executeProviderOperation = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
/**
 * Shared CLI/MCP admission, execution, and Evidence composition for
 * single-request providers. The caller retains its operation vocabulary and
 * confidence; this normalizes cancellation, input validation, and Evidence
 * assembly once instead of per provider.
 */
var executeProviderOperation = function (operation, input, options, schema, provider, confidence) { return __awaiter(void 0, void 0, void 0, function () {
    var request, executed, execution, evidence;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: options.signal.reason }))];
                request = schema.safeParse({ operation: operation, input: input });
                if (!request.success)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: request.error }))];
                return [4 /*yield*/, provider.execute(request.data, options)];
            case 1:
                executed = _c.sent();
                if (!executed.ok)
                    return [2 /*return*/, executed];
                execution = executed.value;
                evidence = (0, evidence_js_1.createEvidence)((_b = execution.subject) !== null && _b !== void 0 ? _b : undefined, execution.provider, {
                    operation: operation,
                    parameters: jsonValue_js_1.jsonObjectSchema.parse(request.data.input),
                    result: execution.result,
                    rawResult: execution.rawResult,
                    limitations: execution.limitations,
                    locations: execution.locations,
                    confidence: confidence,
                });
                return [2 /*return*/, (0, exports.completeProviderEvidence)(evidence, options === null || options === void 0 ? void 0 : options.signal)];
        }
    });
}); };
exports.executeProviderOperation = executeProviderOperation;
/** Classify completion after Evidence assembly, preserving facts on late abort. */
var completeProviderEvidence = function (evidence, signal, capturedOutput) {
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(evidence.operation, __assign({ cause: signal.reason, partialObservation: evidence }, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }))));
    return (0, result_js_1.ok)(evidence);
};
exports.completeProviderEvidence = completeProviderEvidence;
