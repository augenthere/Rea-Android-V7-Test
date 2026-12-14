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
exports.registerEvidenceTools = void 0;
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Register provider-backed contracts that return atomic Evidence observations. */
var registerEvidenceTools = function (server, contracts, options) {
    var _loop_1 = function (contract) {
        server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
            var ready, admitted;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        ready = (_a = options.preflight) === null || _a === void 0 ? void 0 : _a.call(options, contract.name, jsonValue_js_1.jsonObjectSchema.parse(input));
                        if (ready !== undefined && !ready.ok)
                            return [2 /*return*/, server.delivery.toCallToolResult(ready, contract)];
                        return [4 /*yield*/, options.withAdmittedAnalysis(contract.name, context.mcpReq.signal, function (admittedAnalysis) { return __awaiter(void 0, void 0, void 0, function () {
                                var analysis, progress, parameters, executionParameters, execution, sourceEvidence, evidence, _i, sourceEvidence_1, source, sourceRecorded, projected, recorded;
                                var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
                                return __generator(this, function (_q) {
                                    switch (_q.label) {
                                        case 0:
                                            analysis = (_b = (_a = options.analysisForAdmission) === null || _a === void 0 ? void 0 : _a.call(options, admittedAnalysis)) !== null && _b !== void 0 ? _b : admittedAnalysis;
                                            progress = (0, mcpProgress_js_1.mcpProgressReporter)(context);
                                            return [4 /*yield*/, progress.report({
                                                    phase: contract.name,
                                                    completed: 0,
                                                    total: 1,
                                                    message: "started",
                                                })];
                                        case 1:
                                            _q.sent();
                                            parameters = jsonValue_js_1.jsonObjectSchema.parse(input);
                                            executionParameters = (_d = (_c = options.parametersForExecution) === null || _c === void 0 ? void 0 : _c.call(options, contract.name, parameters)) !== null && _d !== void 0 ? _d : parameters;
                                            return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(options.logger, contract.name, function () {
                                                    return analysis.execute(contract.name, executionParameters, {
                                                        signal: context.mcpReq.signal,
                                                        progress: progress,
                                                    });
                                                })];
                                        case 2:
                                            execution = _q.sent();
                                            return [4 /*yield*/, progress.report({
                                                    phase: contract.name,
                                                    completed: 1,
                                                    total: 1,
                                                    message: execution.ok ? "completed" : "failed",
                                                    terminal: true,
                                                })];
                                        case 3:
                                            _q.sent();
                                            if (!execution.ok)
                                                return [2 /*return*/, server.delivery.toCallToolResult(execution, contract)];
                                            sourceEvidence = (_f = (_e = options.sourceEvidence) === null || _e === void 0 ? void 0 : _e.call(options, contract.name, execution.value.result)) !== null && _f !== void 0 ? _f : [];
                                            evidence = (0, evidence_js_1.createEvidence)((_g = execution.value.subject) !== null && _g !== void 0 ? _g : (_h = options.activeTarget) === null || _h === void 0 ? void 0 : _h.call(options), execution.value.provider, __assign(__assign({ operation: contract.name, parameters: (_k = (_j = options.parametersForEvidence) === null || _j === void 0 ? void 0 : _j.call(options, contract.name, parameters)) !== null && _k !== void 0 ? _k : parameters, result: execution.value.result }, (execution.value.analysisProfile === undefined
                                                ? {}
                                                : { analysisProfile: execution.value.analysisProfile })), { rawResult: execution.value.rawResult, limitations: execution.value.limitations, locations: execution.value.locations, evidenceLinks: sourceEvidence.map(function (_a) {
                                                    var id = _a.evidence_id;
                                                    return id;
                                                }) }));
                                            for (_i = 0, sourceEvidence_1 = sourceEvidence; _i < sourceEvidence_1.length; _i++) {
                                                source = sourceEvidence_1[_i];
                                                sourceRecorded = (_l = options.recordEvidence) === null || _l === void 0 ? void 0 : _l.call(options, source);
                                                if (sourceRecorded !== undefined && !sourceRecorded.ok)
                                                    return [2 /*return*/, server.delivery.toCallToolResult(sourceRecorded, contract)];
                                            }
                                            projected = (_o = (_m = options.projectEvidence) === null || _m === void 0 ? void 0 : _m.call(options, contract.name, parameters, evidence)) !== null && _o !== void 0 ? _o : (0, result_js_1.ok)(evidence);
                                            if (!projected.ok)
                                                return [2 /*return*/, server.delivery.toCallToolResult(projected, contract)];
                                            recorded = (_p = options.recordEvidence) === null || _p === void 0 ? void 0 : _p.call(options, projected.value);
                                            return [2 /*return*/, server.delivery.toEvidenceToolResult(projected.value, contract, recorded)];
                                    }
                                });
                            }); })];
                    case 1:
                        admitted = _b.sent();
                        return [2 /*return*/, admitted.ok
                                ? admitted.value
                                : server.delivery.toCallToolResult(admitted, contract)];
                }
            });
        }); });
    };
    for (var _i = 0, contracts_1 = contracts; _i < contracts_1.length; _i++) {
        var contract = contracts_1[_i];
        _loop_1(contract);
    }
};
exports.registerEvidenceTools = registerEvidenceTools;
