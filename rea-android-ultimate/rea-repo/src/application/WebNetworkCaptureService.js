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
exports.WebNetworkCaptureService = void 0;
var explicitSensitiveFailure_js_1 = require("../domain/explicitSensitiveFailure.js");
var webNetworkCaptureCoordinates_js_1 = require("../domain/webNetworkCaptureCoordinates.js");
var explicitSensitiveValues_js_1 = require("../domain/explicitSensitiveValues.js");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var evidence_js_1 = require("../domain/evidence.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var webNetworkCapture_js_1 = require("../domain/webNetworkCapture.js");
var ProviderOperationExecution_js_1 = require("./ProviderOperationExecution.js");
var OPERATION = "inspect_web_network_capture";
/** Shared CLI/MCP historical inspection preserves caller selection and producer record identity. */
var WebNetworkCaptureService = /** @class */ (function () {
    function WebNetworkCaptureService(port) {
        this.port = port;
    }
    /** Release resources retained by the selected capture adapter. */
    WebNetworkCaptureService.prototype.close = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.port).close) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : Promise.resolve();
    };
    /** Return selected complete records inline, without inventing live browser attribution. */
    WebNetworkCaptureService.prototype.inspect = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var failure, parsed, input, loaded, report, value, artifactSha256, safeValue, redactText, selected, records, _i, selected_1, ordinal, record, safePath, safeSha256, subjectUnavailableReason, limitations, parameters;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        failure = function (error) {
                            return (0, result_js_1.err)((0, explicitSensitiveFailure_js_1.redactExplicitFailure)(error, (0, webNetworkCapture_js_1.captureSensitiveValues)(rawInput)));
                        };
                        parsed = webNetworkCapture_js_1.inspectWebNetworkCaptureInputSchema.safeParse(rawInput);
                        if (!parsed.success)
                            return [2 /*return*/, failure((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, parsed.error.issues, rawInput, {
                                    cause: parsed.error,
                                }))];
                        input = parsed.data;
                        if (!(0, node_path_1.isAbsolute)(input.capture_path))
                            return [2 /*return*/, failure(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["capture_path"],
                                        reason: "invalid_format",
                                        message: "Expected an absolute filesystem path on this host.",
                                    },
                                ]))];
                        if (input.record_ordinals !== undefined &&
                            new Set(input.record_ordinals).size !== input.record_ordinals.length)
                            return [2 /*return*/, failure(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["record_ordinals"],
                                        reason: "invalid_format",
                                        message: "Each requested producer ordinal must occur once.",
                                    },
                                ]))];
                        return [4 /*yield*/, this.port.inspect(input, options)];
                    case 1:
                        loaded = _c.sent();
                        if (!loaded.ok)
                            return [2 /*return*/, failure(loaded.error)];
                        report = webNetworkCapture_js_1.webNetworkCaptureSchema.safeParse(loaded.value);
                        if (!report.success)
                            return [2 /*return*/, failure(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Capture adapter returned malformed historical evidence."))];
                        value = report.data;
                        artifactSha256 = value.artifact.sha256;
                        if (artifactSha256 === null)
                            return [2 /*return*/, failure(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Capture adapter omitted its observed artifact digest before explicit projection."))];
                        if (value.artifact.path !== input.capture_path ||
                            value.format !== input.format ||
                            value.total_records !== value.records.length ||
                            value.records.some(function (record, index) { return record.ordinal !== index; }))
                            return [2 /*return*/, failure(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Capture adapter changed the selected artifact, format or original record sequence."))];
                        safeValue = (0, webNetworkCaptureCoordinates_js_1.excludeCaptureCoordinates)(value, input.sensitive_values);
                        redactText = function (text) {
                            return (0, explicitSensitiveValues_js_1.redactExplicitText)(text, input.sensitive_values);
                        };
                        selected = (_b = input.record_ordinals) !== null && _b !== void 0 ? _b : value.records.map(function (_a) {
                            var ordinal = _a.ordinal;
                            return ordinal;
                        });
                        records = [];
                        for (_i = 0, selected_1 = selected; _i < selected_1.length; _i++) {
                            ordinal = selected_1[_i];
                            record = safeValue.records[ordinal];
                            if (record === undefined)
                                return [2 /*return*/, failure(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                        {
                                            path: ["record_ordinals"],
                                            reason: "invalid_format",
                                            message: "Producer ordinal ".concat(ordinal, " is outside the retained capture (").concat(value.total_records, " records)."),
                                        },
                                    ]))];
                            records.push(__assign(__assign({}, record), { limitations: record.limitations.map(redactText) }));
                        }
                        safePath = input.sensitive_values.some(function (literal) {
                            return input.capture_path.includes(literal);
                        })
                            ? ""
                            : input.capture_path;
                        safeSha256 = input.sensitive_values.some(function (literal) {
                            return artifactSha256.includes(literal);
                        })
                            ? null
                            : artifactSha256;
                        subjectUnavailableReason = redactText("The explicitly sensitive artifact digest is excluded; its cryptographic identity is unknown in this Evidence.");
                        limitations = __spreadArray(__spreadArray([], safeValue.limitations, true), (safePath === ""
                            ? [
                                "The explicitly sensitive artifact path is excluded; its size remains available.",
                            ]
                            : []), true).map(redactText);
                        parameters = jsonValue_js_1.jsonObjectSchema.parse(__assign(__assign({ capture_path: safePath }, (input.sensitive_values.some(function (literal) {
                            return input.format.includes(literal);
                        })
                            ? {}
                            : { format: input.format })), { record_ordinals: selected, sensitive_value_count: input.sensitive_values.length }));
                        return [2 /*return*/, (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, evidence_js_1.createEvidence)(safeSha256 === null
                                ? undefined
                                : {
                                    path: safePath,
                                    sha256: safeSha256,
                                    format: "file",
                                }, value.decoder, __assign(__assign(__assign(__assign({ operation: OPERATION, parameters: parameters, result: __assign(__assign({}, safeValue), { artifact: __assign(__assign({}, value.artifact), { path: safePath, sha256: safeSha256 }), records: records, limitations: safeSha256 === null
                                        ? __spreadArray(__spreadArray([], limitations, true), [subjectUnavailableReason], false) : limitations }) }, (safeValue.format !== "qlog"
                                ? {}
                                : {
                                    analysisProfile: (0, analysisProfile_js_1.createAnalysisProfile)(value.decoder, {
                                        qlog_profile: safeValue.qlog.profile,
                                        clock: safeValue.qlog.clock,
                                        scope: safeValue.qlog.scope,
                                    }),
                                })), { confidence: "observed", authority: "historical-reference", limitations: limitations }), (safeSha256 === null ? { subjectUnavailableReason: subjectUnavailableReason } : {})), { locations: safePath === "" ? [] : [{ kind: "artifact-path", path: safePath }] })), options === null || options === void 0 ? void 0 : options.signal)];
                }
            });
        });
    };
    return WebNetworkCaptureService;
}());
exports.WebNetworkCaptureService = WebNetworkCaptureService;
