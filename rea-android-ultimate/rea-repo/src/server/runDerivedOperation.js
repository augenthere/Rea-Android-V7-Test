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
exports.runDerivedOperation = void 0;
var promises_1 = require("node:timers/promises");
var zod_1 = require("zod");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidenceBundle_js_1 = require("../domain/evidenceBundle.js");
var result_js_1 = require("../domain/result.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
/** Run synchronous derived work with transport yields and a publication guard. */
var runDerivedOperation = function (context, operation, compute) { return __awaiter(void 0, void 0, void 0, function () {
    var progress, value;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                progress = (0, mcpProgress_js_1.mcpProgressReporter)(context);
                return [4 /*yield*/, progress.report({
                        phase: "prepare",
                        completed: 0,
                        total: 2,
                        message: "Preparing ".concat(operation),
                    })];
            case 1:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 2:
                _a.sent();
                if (context.mcpReq.signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                try {
                    value = compute();
                }
                catch (cause) {
                    // Typed causes already name the failed constraint; keep their issues.
                    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
                        return [2 /*return*/, (0, result_js_1.err)(cause)];
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, cause instanceof TypeError || cause instanceof zod_1.z.ZodError
                            ? [
                                {
                                    path: [],
                                    reason: "invalid_value",
                                    message: (0, evidenceBundle_js_1.describeValidationFailure)(cause),
                                },
                            ]
                            : []))];
                }
                return [4 /*yield*/, progress.report({
                        phase: "compute",
                        completed: 1,
                        total: 2,
                        message: "Computed ".concat(operation),
                    })];
            case 3:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 4:
                _a.sent();
                if (context.mcpReq.signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                return [4 /*yield*/, progress.report({
                        phase: "complete",
                        completed: 2,
                        total: 2,
                        message: "Completed ".concat(operation),
                        terminal: true,
                    })];
            case 5:
                _a.sent();
                if (context.mcpReq.signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                return [2 /*return*/, (0, result_js_1.ok)(value)];
        }
    });
}); };
exports.runDerivedOperation = runDerivedOperation;
