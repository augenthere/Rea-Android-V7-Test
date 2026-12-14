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
exports.logCliCommand = exports.isCliOperationFailure = exports.cliOperationFailurePayload = void 0;
var errorSchemas_js_1 = require("./contracts/errorSchemas.js");
var analysisErrorBase_js_1 = require("./domain/analysisErrorBase.js");
var analysisErrorProjection_js_1 = require("./domain/analysisErrorProjection.js");
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
var loggedFailures = new WeakMap();
/** Return the canonical failure projection owned by the CLI result boundary. */
var projectCliOperationFailure = function (value) {
    if (!isRecord(value))
        return undefined;
    var direct = errorSchemas_js_1.analysisErrorProjectionSchema.safeParse(value);
    if (direct.success)
        return value;
    var envelope = errorSchemas_js_1.analysisCliErrorEnvelopeSchema.safeParse(value);
    if (envelope.success) {
        var _label = value.error, inputPath = value.input_path, inputReason = value.input_reason, projection = __rest(value, ["error", "input_path", "input_reason"]);
        var parsed = projection;
        if (typeof inputPath !== "string" && typeof inputReason !== "string")
            return parsed;
        return __assign(__assign({}, parsed), { details: __assign(__assign(__assign({}, parsed.details), (typeof inputPath === "string" ? { input_path: inputPath } : {})), (typeof inputReason === "string"
                ? { input_reason: inputReason }
                : {})) });
    }
    if (isRecord(value.error)) {
        var nested = errorSchemas_js_1.analysisErrorProjectionSchema.safeParse(value.error);
        if (nested.success)
            return value.error;
    }
    return undefined;
};
/** Return the canonical projection or original record classified as failed. */
var inferCliOperationFailure = function (value) {
    var projection = projectCliOperationFailure(value);
    if (projection !== undefined)
        return projection;
    if (isRecord(value) && value.healthy === false)
        return value;
    return undefined;
};
var cliOperationFailurePayload = function (value) {
    if (isRecord(value) && loggedFailures.has(value))
        return loggedFailures.get(value);
    return inferCliOperationFailure(value);
};
exports.cliOperationFailurePayload = cliOperationFailurePayload;
/** Identify caller-visible CLI outcomes that mean the requested operation failed. */
var isCliOperationFailure = function (value) {
    return (0, exports.cliOperationFailurePayload)(value) !== undefined;
};
exports.isCliOperationFailure = isCliOperationFailure;
/** Log one CLI command with duration and a stable success or failure status. */
var logCliCommand = function (logger, command, execute, isCommandFailure) { return __awaiter(void 0, void 0, void 0, function () {
    var startedAt, value, inferredFailure, failed, cause_1;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                startedAt = performance.now();
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, execute()];
            case 2:
                value = _b.sent();
                inferredFailure = inferCliOperationFailure(value);
                failed = (_a = isCommandFailure === null || isCommandFailure === void 0 ? void 0 : isCommandFailure(value)) !== null && _a !== void 0 ? _a : inferredFailure !== undefined;
                if (isRecord(value))
                    loggedFailures.set(value, failed ? (inferredFailure !== null && inferredFailure !== void 0 ? inferredFailure : value) : undefined);
                logger[failed ? "error" : "info"]({
                    command: command,
                    durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
                    status: failed ? "error" : "ok",
                }, failed ? "CLI command failed" : "CLI command completed");
                if (failed)
                    process.exitCode = 1;
                return [2 /*return*/, value];
            case 3:
                cause_1 = _b.sent();
                process.exitCode = 1;
                logger.error({
                    command: command,
                    durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
                    status: "error",
                }, "CLI command failed");
                if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError) {
                    process.exitCode = 1;
                    return [2 /*return*/, (0, analysisErrorProjection_js_1.projectAnalysisError)(cause_1)];
                }
                throw cause_1;
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.logCliCommand = logCliCommand;
