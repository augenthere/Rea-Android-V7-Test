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
exports.inspectDartAot = void 0;
var AnalysisViewService_js_1 = require("../analysisView/AnalysisViewService.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var flutterBuildAnalysis_js_1 = require("../../domain/flutter/flutterBuildAnalysis.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
/** Keep the caller's ABI choice and complete analysis; select only its delivery. */
var inspectDartAot = function (service, rawInput, retention, options) { return __awaiter(void 0, void 0, void 0, function () {
    var operation, parsed, ready, _a, detail, providerInput, executed;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                operation = "inspect_dart_aot";
                if (((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                parsed = flutterBuildAnalysis_js_1.dartAotInspectionInputSchema.safeParse(rawInput);
                if (!parsed.success)
                    return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, parsed.error.issues, rawInput, {
                            cause: parsed.error,
                        }))];
                if (parsed.data.detail === "summary") {
                    ready = (0, AnalysisViewService_js_1.requireAnalysisViewRetention)(operation, retention);
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                }
                _a = parsed.data, detail = _a.detail, providerInput = __rest(_a, ["detail"]);
                return [4 /*yield*/, service.execute(operation, providerInput, options)];
            case 1:
                executed = _c.sent();
                if (!executed.ok || detail !== "summary")
                    return [2 /*return*/, executed];
                return [2 /*return*/, (0, AnalysisViewService_js_1.summarizeRetainedAnalysis)(executed.value, retention)];
        }
    });
}); };
exports.inspectDartAot = inspectDartAot;
