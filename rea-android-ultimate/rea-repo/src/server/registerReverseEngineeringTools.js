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
exports.registerReverseEngineeringTools = void 0;
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var reverseEngineering_js_1 = require("../domain/reverseEngineering.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
/** Register objdump and Rizin operations against their exact named contracts. */
var registerReverseEngineeringTools = function (server, service, logger, delivery, recordEvidence, withAdmittedAnalysis, invalidateSnapshotForExternalMutation, withAdmittedExternalMutation) {
    var objdump = (0, toolContracts_js_1.toolContract)("inspect_with_objdump");
    var rizin = (0, toolContracts_js_1.toolContract)("execute_rizin_command");
    server.registerTool(objdump.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(objdump), function (input, context) {
        return runAdmitted(objdump, context, withAdmittedAnalysis, delivery, function () { return __awaiter(void 0, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, objdump.name, function () {
                            return service.inspectWithObjdump(input, {
                                signal: context.mcpReq.signal,
                            });
                        })];
                    case 1:
                        result = _a.sent();
                        if (!result.ok)
                            return [2 /*return*/, deliverFailure(result.error, objdump, delivery, recordEvidence)];
                        return [2 /*return*/, delivery.toEvidenceToolResult(result.value, objdump, recordEvidence === null || recordEvidence === void 0 ? void 0 : recordEvidence(result.value))];
                }
            });
        }); });
    });
    server.registerTool(rizin.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(rizin), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var parsed, cleanup, admitted, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    parsed = reverseEngineering_js_1.rizinInputSchema.safeParse(input);
                    if (!(parsed.success && withAdmittedExternalMutation !== undefined)) return [3 /*break*/, 3];
                    return [4 /*yield*/, service.retryCleanup(rizin.name)];
                case 1:
                    cleanup = _a.sent();
                    if (!cleanup.ok)
                        return [2 /*return*/, deliverFailure(cleanup.error, rizin, delivery, recordEvidence)];
                    return [4 /*yield*/, withAdmittedExternalMutation(parsed.data.path, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                invalidateSnapshotForExternalMutation === null || invalidateSnapshotForExternalMutation === void 0 ? void 0 : invalidateSnapshotForExternalMutation();
                                return [2 /*return*/, (0, toolLogging_js_1.logToolExecution)(logger, rizin.name, function () {
                                        return service.executeRizinCommand(parsed.data, {
                                            signal: context.mcpReq.signal,
                                        });
                                    })];
                            });
                        }); }, function (value, cause) {
                            if (!value.ok)
                                return value.error.retainSecondaryFailure(cause, {
                                    retirement_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(cause),
                                });
                            var observation = value.value;
                            return new analysisErrorCore_js_1.AnalysisOutputError(rizin.name, "Rizin may have changed the bound artifact, but the active analysis session could not be retired.", __assign(__assign(__assign({ cause: cause }, (cause.cleanup === undefined
                                ? {}
                                : { cleanup: cause.cleanup })), (cause.capturedOutput === undefined
                                ? {}
                                : { capturedOutput: cause.capturedOutput })), (observation === undefined
                                ? {}
                                : { partialObservation: observation })));
                        })];
                case 2:
                    admitted = _a.sent();
                    if (!admitted.ok)
                        return [2 /*return*/, deliverFailure(admitted.error, rizin, delivery, recordEvidence)];
                    result = admitted.value;
                    if (!result.ok)
                        return [2 /*return*/, deliverFailure(result.error, rizin, delivery, recordEvidence)];
                    return [2 /*return*/, delivery.toEvidenceToolResult(result.value, rizin, recordEvidence === null || recordEvidence === void 0 ? void 0 : recordEvidence(result.value))];
                case 3: return [2 /*return*/, runAdmitted(rizin, context, withAdmittedAnalysis, delivery, function () { return __awaiter(void 0, void 0, void 0, function () {
                        var result;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    if (invalidateSnapshotForExternalMutation !== undefined &&
                                        reverseEngineering_js_1.rizinInputSchema.safeParse(input).success)
                                        invalidateSnapshotForExternalMutation();
                                    return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, rizin.name, function () {
                                            return service.executeRizinCommand(input, {
                                                signal: context.mcpReq.signal,
                                            });
                                        })];
                                case 1:
                                    result = _a.sent();
                                    if (!result.ok)
                                        return [2 /*return*/, deliverFailure(result.error, rizin, delivery, recordEvidence)];
                                    return [2 /*return*/, delivery.toEvidenceToolResult(result.value, rizin, recordEvidence === null || recordEvidence === void 0 ? void 0 : recordEvidence(result.value))];
                            }
                        });
                    }); })];
            }
        });
    }); });
};
exports.registerReverseEngineeringTools = registerReverseEngineeringTools;
var runAdmitted = function (contract, context, admission, delivery, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var admitted;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (admission === undefined)
                    return [2 /*return*/, operation()];
                return [4 /*yield*/, admission(contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
                        return [2 /*return*/, operation()];
                    }); }); })];
            case 1:
                admitted = _a.sent();
                return [2 /*return*/, admitted.ok
                        ? admitted.value
                        : delivery.toErrorToolResult(admitted.error, contract.returnsTargetContent)];
        }
    });
}); };
var deliverFailure = function (error, contract, delivery, recordEvidence) {
    var partial = error.partialObservation;
    if (isEvidence(partial) && recordEvidence !== undefined)
        return delivery.toRecordedPartialErrorToolResult(error, partial.evidence_id, recordEvidence(partial), contract.returnsTargetContent);
    return delivery.toErrorToolResult(error, contract.returnsTargetContent);
};
var isEvidence = function (value) {
    return typeof value === "object" &&
        value !== null &&
        "evidence_id" in value &&
        typeof value.evidence_id === "string";
};
