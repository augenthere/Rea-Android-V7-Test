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
exports.serveJavaScriptAnalysisWorker = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_readline_1 = require("node:readline");
var node_v8_1 = require("node:v8");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var runtimeVersion_js_1 = require("../../domain/runtimeVersion.js");
var JavaScriptAnalysisTransfer_js_1 = require("./JavaScriptAnalysisTransfer.js");
var JavaScriptAnalysisWorkerSchemas_js_1 = require("./JavaScriptAnalysisWorkerSchemas.js");
var JavaScriptAnalysisWorkerProtocol_js_1 = require("./JavaScriptAnalysisWorkerProtocol.js");
var send = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var value, frame;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                value = JavaScriptAnalysisWorkerProtocol_js_1.javaScriptWorkerMessageSchema.parse(input);
                frame = "".concat(JSON.stringify(value), "\n");
                if (Buffer.byteLength(frame) > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.protocolBytes)
                    throw new RangeError("JavaScript worker control frame exceeds its byte budget");
                return [4 /*yield*/, new Promise(function (resolve, reject) {
                        process.stdout.write(frame, function (error) {
                            return error === null || error === undefined ? resolve() : reject(error);
                        });
                    })];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
/** Serve sequential inert-source requests from a parent-owned private runtime root. */
var serveJavaScriptAnalysisWorker = function (analyze) { return __awaiter(void 0, void 0, void 0, function () {
    var root, input, requests, next, line, raw, request;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                root = process.cwd();
                input = (0, node_readline_1.createInterface)({ input: process.stdin, crlfDelay: Infinity });
                requests = input[Symbol.asyncIterator]();
                return [4 /*yield*/, send({
                        kind: "ready",
                        heap_limit_bytes: (0, runtimeVersion_js_1.javaScriptRuntime)(process.versions).id === "node"
                            ? (0, node_v8_1.getHeapStatistics)().heap_size_limit
                            : null,
                    })];
            case 1:
                _b.sent();
                _b.label = 2;
            case 2:
                _b.trys.push([2, , 8, 9]);
                _b.label = 3;
            case 3: return [4 /*yield*/, requests.next()];
            case 4:
                next = _b.sent();
                if (next.done)
                    return [3 /*break*/, 7];
                line = next.value;
                if (Buffer.byteLength(line) > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.protocolBytes)
                    throw new RangeError("JavaScript worker request exceeds its byte budget");
                raw = JSON.parse(line);
                request = JavaScriptAnalysisWorkerProtocol_js_1.javaScriptWorkerRequestSchema.parse(raw);
                // Function scope releases source AST/IR/results before accepting another job.
                return [4 /*yield*/, analyzeJob(root, request, analyze, requests)];
            case 5:
                // Function scope releases source AST/IR/results before accepting another job.
                _b.sent();
                if (process.memoryUsage().heapUsed >
                    (0, node_v8_1.getHeapStatistics)().heap_size_limit / 2)
                    (_a = global.gc) === null || _a === void 0 ? void 0 : _a.call(global);
                _b.label = 6;
            case 6: return [3 /*break*/, 3];
            case 7: return [3 /*break*/, 9];
            case 8:
                input.close();
                return [7 /*endfinally*/];
            case 9: return [2 /*return*/];
        }
    });
}); };
exports.serveJavaScriptAnalysisWorker = serveJavaScriptAnalysisWorker;
var analyzeJob = function (root, request, analyze, requests) { return __awaiter(void 0, void 0, void 0, function () {
    var resultBudgetBytes_1, source, result, descriptor, _a, cause_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 8, , 10]);
                resultBudgetBytes_1 = 0;
                return [4 /*yield*/, (0, promises_1.readFile)((0, node_path_1.join)(root, "".concat(request.id, ".source")), "utf8")];
            case 1:
                source = _b.sent();
                if ((0, node_crypto_1.createHash)("sha256").update(source).digest("hex") !== request.text_sha256)
                    throw new TypeError("JavaScript worker source text digest does not match its request");
                return [4 /*yield*/, analyze(__assign(__assign({}, request.file), { text: { included: true, value: source } }), request.node_budget, {
                        phase: function (phase) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
                            return [2 /*return*/, send({ kind: "phase", id: request.id, phase: phase })];
                        }); }); },
                        checkpoint: function (facts) { return __awaiter(void 0, void 0, void 0, function () {
                            var value, text, bytes, next, raw, admission;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        value = JavaScriptAnalysisWorkerSchemas_js_1.javaScriptWorkerStaticAnalysisSchema.parse(facts);
                                        text = JSON.stringify(value);
                                        bytes = Buffer.byteLength(text);
                                        if (bytes > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.checkpointBytes)
                                            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("analyze_javascript_application", "transport", "JavaScript static checkpoint exceeds its complete-fact byte budget", {
                                                checkpoint_bytes: bytes,
                                                checkpoint_limit_bytes: JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.checkpointBytes,
                                            });
                                        return [4 /*yield*/, (0, promises_1.writeFile)((0, node_path_1.join)(root, "".concat(request.id, ".static.json")), text, {
                                                flag: "wx",
                                                mode: 384,
                                            })];
                                    case 1:
                                        _a.sent();
                                        return [4 /*yield*/, send({
                                                kind: "static",
                                                id: request.id,
                                                bytes: bytes,
                                                sha256: (0, node_crypto_1.createHash)("sha256").update(text).digest("hex"),
                                            })];
                                    case 2:
                                        _a.sent();
                                        return [4 /*yield*/, requests.next()];
                                    case 3:
                                        next = _a.sent();
                                        if (next.done ||
                                            Buffer.byteLength(next.value) > JavaScriptAnalysisWorkerProtocol_js_1.JAVASCRIPT_ANALYSIS_WORKER_DEFAULTS.protocolBytes)
                                            throw new TypeError("JavaScript worker admission frame is missing or oversized");
                                        raw = JSON.parse(next.value);
                                        admission = JavaScriptAnalysisWorkerProtocol_js_1.javaScriptWorkerAdmissionSchema.parse(raw);
                                        if (admission.id !== request.id)
                                            throw new TypeError("JavaScript worker admission names a different source job");
                                        resultBudgetBytes_1 = admission.semantic_result_budget_bytes;
                                        return [2 /*return*/, resultBudgetBytes_1];
                                }
                            });
                        }); },
                    })];
            case 2:
                result = _b.sent();
                return [4 /*yield*/, send({ kind: "phase", id: request.id, phase: "transfer" })];
            case 3:
                _b.sent();
                if (!(result === null)) return [3 /*break*/, 4];
                _a = null;
                return [3 /*break*/, 6];
            case 4: return [4 /*yield*/, (0, JavaScriptAnalysisTransfer_js_1.writeJavaScriptAnalysisTransfer)((0, node_path_1.join)(root, "".concat(request.id, ".records")), result.module, result.projection, (0, JavaScriptAnalysisTransfer_js_1.javaScriptTransferByteBudget)(resultBudgetBytes_1))];
            case 5:
                _a = _b.sent();
                _b.label = 6;
            case 6:
                descriptor = _a;
                return [4 /*yield*/, send({ kind: "complete", id: request.id, descriptor: descriptor })];
            case 7:
                _b.sent();
                return [3 /*break*/, 10];
            case 8:
                cause_1 = _b.sent();
                return [4 /*yield*/, send({
                        kind: "failure",
                        id: request.id,
                        reason: cause_1 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError ||
                            cause_1 instanceof RangeError
                            ? "resource"
                            : cause_1 instanceof TypeError
                                ? "output"
                                : "io",
                        resource: cause_1 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError
                            ? cause_1.resource
                            : cause_1 instanceof RangeError
                                ? "memory"
                                : null,
                        limits: cause_1 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError
                            ? cause_1.reportedLimits
                            : null,
                        // The parent owns resource-error formatting; send its canonical reason.
                        message: cause_1 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError
                            ? cause_1.reason
                            : cause_1 instanceof Error
                                ? cause_1.message
                                : String(cause_1),
                    })];
            case 9:
                _b.sent();
                return [3 /*break*/, 10];
            case 10: return [2 /*return*/];
        }
    });
}); };
