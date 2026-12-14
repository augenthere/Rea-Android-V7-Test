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
exports.FirmwareAnalysisService = void 0;
var firmwareAnalysis_js_1 = require("../../domain/firmware/firmwareAnalysis.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var result_js_1 = require("../../domain/result.js");
var ProviderOperationExecution_js_1 = require("../ProviderOperationExecution.js");
/** Shared CLI/MCP validation and Evidence composition for arbitrary firmware files. */
var FirmwareAnalysisService = /** @class */ (function () {
    function FirmwareAnalysisService(provider) {
        this.provider = provider;
    }
    FirmwareAnalysisService.prototype.close = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : Promise.resolve();
    };
    /** Execute an explicit inspection or extraction and preserve its producing identity. */
    FirmwareAnalysisService.prototype.execute = function (operation, input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var parsed, executed, execution;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        parsed = firmwareAnalysis_js_1.firmwareRequestSchema.safeParse({ operation: operation, input: input });
                        if (!parsed.success)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: parsed.error }))];
                        return [4 /*yield*/, this.provider.execute(parsed.data, options)];
                    case 1:
                        executed = _b.sent();
                        if (!executed.ok)
                            return [2 /*return*/, executed];
                        execution = executed.value;
                        if (execution.subject === null)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Firmware execution did not bind its source artifact"))];
                        return [2 /*return*/, (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, evidence_js_1.createEvidence)(execution.subject, execution.provider, {
                                operation: operation,
                                parameters: jsonValue_js_1.jsonObjectSchema.parse(parsed.data.input),
                                result: execution.result,
                                rawResult: execution.rawResult,
                                locations: execution.locations,
                                limitations: execution.limitations,
                                confidence: "observed",
                            }), options === null || options === void 0 ? void 0 : options.signal)];
                }
            });
        });
    };
    return FirmwareAnalysisService;
}());
exports.FirmwareAnalysisService = FirmwareAnalysisService;
