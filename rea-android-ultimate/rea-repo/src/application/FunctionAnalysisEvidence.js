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
exports.executeFunctionAnalysisEvidence = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var evidence_js_1 = require("../domain/evidence.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
/** Preserve the provider's observations when presenting a validated function dossier. */
var executeFunctionAnalysisEvidence = function (analysis, parameters, target, options) { return __awaiter(void 0, void 0, void 0, function () {
    var input, arguments_, execution, dossier, observation;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                input = (0, toolContracts_js_1.toolContract)("analyze_function").inputSchema.safeParse(parameters);
                if (!input.success)
                    return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("analyze_function", input.error.issues, parameters, { cause: input.error }))];
                arguments_ = jsonValue_js_1.jsonObjectSchema.parse(input.data);
                return [4 /*yield*/, analysis.execute("analyze_function", arguments_, options)];
            case 1:
                execution = _b.sent();
                if (!execution.ok)
                    return [2 /*return*/, execution];
                dossier = (0, hopperValues_js_1.parseFunctionDossier)(execution.value.result);
                if (!dossier.ok)
                    return [2 /*return*/, dossier];
                observation = execution.value;
                return [2 /*return*/, (0, result_js_1.ok)((0, evidence_js_1.createEvidence)((_a = observation.subject) !== null && _a !== void 0 ? _a : target, observation.provider, __assign(__assign({ operation: "analyze_function", parameters: arguments_, result: dossier.value, rawResult: observation.rawResult, limitations: observation.limitations, locations: observation.locations }, (observation.relationshipCoverage === undefined
                        ? {}
                        : { relationshipCoverage: observation.relationshipCoverage })), (observation.analysisProfile === undefined
                        ? {}
                        : { analysisProfile: observation.analysisProfile }))))];
        }
    });
}); };
exports.executeFunctionAnalysisEvidence = executeFunctionAnalysisEvidence;
