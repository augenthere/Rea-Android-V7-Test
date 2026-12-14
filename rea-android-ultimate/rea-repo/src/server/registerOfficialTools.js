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
exports.registerOfficialTools = void 0;
var officialToolContracts_js_1 = require("../contracts/officialToolContracts.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Register direct bridge proxies, preserving MCP cancellation and typed errors. */
var registerOfficialTools = function (server, options) {
    for (var _i = 0, OFFICIAL_TOOL_CONTRACTS_1 = officialToolContracts_js_1.OFFICIAL_TOOL_CONTRACTS; _i < OFFICIAL_TOOL_CONTRACTS_1.length; _i++) {
        var contract = OFFICIAL_TOOL_CONTRACTS_1[_i];
        registerOfficialTool(server, contract, {
            logger: options.logger,
            activeTarget: options.activeTarget,
            recordEvidence: options.recordEvidence,
            withAdmittedAnalysis: options.withAdmittedAnalysis,
        });
    }
};
exports.registerOfficialTools = registerOfficialTools;
var registerOfficialTool = function (server, contract, registration) {
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var admitted;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, registration.withAdmittedAnalysis(contract.name, context.mcpReq.signal, function (admittedAnalysis) { return __awaiter(void 0, void 0, void 0, function () {
                        var arguments_, progress, result, evidence, recorded;
                        var _a, _b, _c;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    arguments_ = jsonValue_js_1.jsonObjectSchema.parse(contract.inputSchema.parse(input));
                                    progress = (0, mcpProgress_js_1.mcpProgressReporter)(context);
                                    return [4 /*yield*/, runOfficialOperation(admittedAnalysis, contract, arguments_, {
                                            logger: registration.logger,
                                            signal: context.mcpReq.signal,
                                            progress: progress,
                                        })];
                                case 1:
                                    result = _d.sent();
                                    if (!result.ok) {
                                        return [2 /*return*/, server.delivery.toCallToolResult(result, contract)];
                                    }
                                    evidence = (0, evidence_js_1.createEvidence)((_a = result.value.subject) !== null && _a !== void 0 ? _a : (_b = registration.activeTarget) === null || _b === void 0 ? void 0 : _b.call(registration), result.value.provider, __assign(__assign(__assign(__assign({ operation: contract.name, parameters: arguments_, result: result.value.result }, (result.value.analysisProfile === undefined
                                        ? {}
                                        : { analysisProfile: result.value.analysisProfile })), { rawResult: result.value.rawResult, limitations: result.value.limitations }), (result.value.relationshipCoverage === undefined
                                        ? {}
                                        : {
                                            relationshipCoverage: result.value.relationshipCoverage,
                                        })), { locations: result.value.locations }));
                                    recorded = (_c = registration.recordEvidence) === null || _c === void 0 ? void 0 : _c.call(registration, evidence);
                                    return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, contract, recorded)];
                            }
                        });
                    }); })];
                case 1:
                    admitted = _a.sent();
                    return [2 /*return*/, admitted.ok
                            ? admitted.value
                            : server.delivery.toCallToolResult(admitted, contract)];
            }
        });
    }); });
};
var runOfficialOperation = function (analysis, contract, arguments_, execution) { return __awaiter(void 0, void 0, void 0, function () {
    var result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, execution.progress.report({
                    phase: contract.name,
                    completed: 0,
                    total: 1,
                    message: "started",
                })];
            case 1:
                _a.sent();
                return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(execution.logger, contract.name, function () {
                        return analysis.execute(contract.name, arguments_, {
                            signal: execution.signal,
                            progress: execution.progress,
                        });
                    })];
            case 2:
                result = _a.sent();
                return [4 /*yield*/, execution.progress.report({
                        phase: contract.name,
                        completed: 1,
                        total: 1,
                        message: result.ok ? "completed" : "failed",
                        terminal: true,
                    })];
            case 3:
                _a.sent();
                return [2 /*return*/, result];
        }
    });
}); };
