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
exports.EvmInterfaceService = void 0;
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var evmInterface_js_1 = require("../../domain/evm/evmInterface.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
var ProviderOperationExecution_js_1 = require("../ProviderOperationExecution.js");
var OPERATION = "inspect_evm_interface";
var diagnosticsSchema = zod_1.z.object({
    diagnostics: evmInterface_js_1.evmInterfaceSchema.shape.diagnostics,
});
/** Shared carrier validation and typed inline Evidence for CLI/MCP. */
var EvmInterfaceService = /** @class */ (function () {
    function EvmInterfaceService(provider) {
        this.provider = provider;
    }
    EvmInterfaceService.prototype.close = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : Promise.resolve();
    };
    /** Preserve selected byte identity while clearly labeling recovered ABI candidates as inferences. */
    EvmInterfaceService.prototype.inspect = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var input, inspected, diagnostics, outputOptions, execution, report;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        input = evmInterface_js_1.inspectEvmInterfaceInputSchema.safeParse(rawInput);
                        if (!input.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, input.error.issues, rawInput, {
                                    cause: input.error,
                                }))];
                        if (!(0, node_path_1.isAbsolute)(input.data.path))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["path"],
                                        reason: "invalid_format",
                                        message: "Expected an absolute filesystem path on this host.",
                                    },
                                ]))];
                        return [4 /*yield*/, this.provider.inspect(input.data, options)];
                    case 1:
                        inspected = _d.sent();
                        if (!inspected.ok)
                            return [2 /*return*/, inspected];
                        diagnostics = diagnosticsSchema.safeParse(inspected.value.result);
                        outputOptions = diagnostics.success
                            ? { capturedOutput: diagnostics.data.diagnostics }
                            : undefined;
                        execution = inspected.value;
                        report = evmInterface_js_1.evmInterfaceSchema.safeParse(execution.result);
                        if (!report.success ||
                            report.data.artifact.path !== input.data.path ||
                            report.data.artifact.encoding !== input.data.encoding ||
                            ((_b = execution.subject) === null || _b === void 0 ? void 0 : _b.format) !== "file" ||
                            ((_c = execution.subject) === null || _c === void 0 ? void 0 : _c.path) !== input.data.path ||
                            execution.subject.sha256 !== report.data.artifact.sha256)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Interface adapter returned malformed data or changed the selected carrier identity/encoding.", outputOptions))];
                        return [2 /*return*/, (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, evidence_js_1.createEvidence)(execution.subject, execution.provider, __assign(__assign({ operation: OPERATION, parameters: input.data, result: report.data }, (execution.rawResult === null
                                ? {}
                                : { rawResult: execution.rawResult })), { confidence: "inferred", locations: execution.locations, limitations: execution.limitations })), options === null || options === void 0 ? void 0 : options.signal, outputOptions === null || outputOptions === void 0 ? void 0 : outputOptions.capturedOutput)];
                }
            });
        });
    };
    return EvmInterfaceService;
}());
exports.EvmInterfaceService = EvmInterfaceService;
