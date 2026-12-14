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
exports.runCliJavaScriptApplicationAnalysis = void 0;
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var ProgressReporter_js_1 = require("../application/ProgressReporter.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
/** Execute the shared one-shot CLI boundary for static JavaScript analysis. */
var runCliJavaScriptApplicationAnalysis = function (input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var analyzeJavaScriptApplication, progress, resources, result, cause_1, cleanup, failure;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/JavaScriptApplicationService.js"); })];
            case 1:
                analyzeJavaScriptApplication = (_a.sent()).analyzeJavaScriptApplication;
                progress = (0, ProgressReporter_js_1.createProgressReporter)(function (update) { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        process.stderr.write("".concat(JSON.stringify({ rea_progress: update }), "\n"));
                        return [2 /*return*/];
                    });
                }); }, { minimumIntervalMs: 0 });
                resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
                return [4 /*yield*/, analyzeJavaScriptApplication(input, resources, __assign({ progress: progress }, (signal === undefined ? {} : { signal: signal })))];
            case 2:
                result = _a.sent();
                _a.label = 3;
            case 3:
                _a.trys.push([3, 5, , 6]);
                return [4 /*yield*/, resources.close()];
            case 4:
                _a.sent();
                return [3 /*break*/, 6];
            case 5:
                cause_1 = _a.sent();
                cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "JavaScript application resources");
                failure = new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_PROVIDER.id, cleanup.resources, { reason: cleanup.reason }, { cause: cause_1, operation: "analyze_javascript_application" });
                return [2 /*return*/, cliError(result.ok
                        ? failure
                        : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, failure, "analyze_javascript_application"))];
            case 6: return [2 /*return*/, result.ok ? result.value : cliError(result.error)];
        }
    });
}); };
exports.runCliJavaScriptApplicationAnalysis = runCliJavaScriptApplicationAnalysis;
var cliError = function (error) { return (__assign({ error: "JavaScript application analysis failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))); };
