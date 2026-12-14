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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SignalRecordingService_instances, _SignalRecordingService_evidence;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SignalRecordingService = void 0;
var signalDecoders_js_1 = require("../../domain/signals/signalDecoders.js");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var signalRecording_js_1 = require("../../domain/signals/signalRecording.js");
var result_js_1 = require("../../domain/result.js");
/** One shared validation and Evidence owner for CLI and MCP. */
var SignalRecordingService = /** @class */ (function () {
    function SignalRecordingService(provider) {
        _SignalRecordingService_instances.add(this);
        this.provider = provider;
    }
    SignalRecordingService.prototype.close = function () {
        return this.provider.close();
    };
    SignalRecordingService.prototype.decode = function (raw, options) {
        return __awaiter(this, void 0, void 0, function () {
            var operation, input, decoded, execution, report;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        operation = "decode_signal_recording";
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        input = signalRecording_js_1.decodeSignalRecordingInputSchema.safeParse(raw);
                        if (!input.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, input.error.issues, raw, {
                                    cause: input.error,
                                }))];
                        if (!(0, node_path_1.isAbsolute)(input.data.path))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
                                    {
                                        path: ["path"],
                                        reason: "invalid_format",
                                        message: "Expected an absolute local path.",
                                    },
                                ]))];
                        return [4 /*yield*/, this.provider.decode(input.data, options)];
                    case 1:
                        decoded = _c.sent();
                        if (!decoded.ok)
                            return [2 /*return*/, decoded];
                        execution = decoded.value;
                        report = signalRecording_js_1.signalRecordingSchema.safeParse(execution.result);
                        if (!report.success ||
                            report.data.artifact.path !== input.data.path ||
                            ((_b = execution.subject) === null || _b === void 0 ? void 0 : _b.path) !== input.data.path ||
                            execution.subject.sha256 !== report.data.artifact.sha256 ||
                            JSON.stringify(report.data.selection) !== JSON.stringify(input.data))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Decoder returned malformed data or changed the selected recording identity/options."))];
                        return [2 /*return*/, __classPrivateFieldGet(this, _SignalRecordingService_instances, "m", _SignalRecordingService_evidence).call(this, operation, input.data, execution, options)];
                }
            });
        });
    };
    SignalRecordingService.prototype.inspectDecoders = function (raw, options) {
        return __awaiter(this, void 0, void 0, function () {
            var operation, input, decoded, execution, report;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        operation = "inspect_signal_decoders";
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                        input = signalDecoders_js_1.inspectSignalDecodersInputSchema.safeParse(raw);
                        if (!input.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, input.error.issues, raw, {
                                    cause: input.error,
                                }))];
                        return [4 /*yield*/, this.provider.inspectDecoders(input.data, options)];
                    case 1:
                        decoded = _c.sent();
                        if (!decoded.ok)
                            return [2 /*return*/, decoded];
                        execution = decoded.value;
                        report = signalDecoders_js_1.signalDecodersSchema.safeParse(execution.result);
                        if (!report.success ||
                            JSON.stringify(report.data.selection) !== JSON.stringify(input.data) ||
                            ((_b = execution.subject) === null || _b === void 0 ? void 0 : _b.path) !== report.data.tool.path ||
                            execution.subject.sha256 !== report.data.tool.sha256)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Decoder discovery returned malformed data or changed the selected installation/options."))];
                        return [2 /*return*/, __classPrivateFieldGet(this, _SignalRecordingService_instances, "m", _SignalRecordingService_evidence).call(this, operation, input.data, execution, options)];
                }
            });
        });
    };
    return SignalRecordingService;
}());
exports.SignalRecordingService = SignalRecordingService;
_SignalRecordingService_instances = new WeakSet(), _SignalRecordingService_evidence = function _SignalRecordingService_evidence(operation, parameters, execution, options) {
    var _a, _b;
    var evidence = (0, evidence_js_1.createEvidence)((_a = execution.subject) !== null && _a !== void 0 ? _a : undefined, execution.provider, {
        operation: operation,
        parameters: parameters,
        result: execution.result,
        confidence: "observed",
        locations: execution.locations,
        limitations: execution.limitations,
    });
    return ((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted)
        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            partialObservation: evidence,
        }))
        : (0, result_js_1.ok)(evidence);
};
