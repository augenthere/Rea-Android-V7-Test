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
exports.createShutdown = void 0;
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var messages_js_1 = require("./messages.js");
var createShutdown = function (input) {
    var handle = input.handle, session = input.session, dependencies = input.dependencies, serverLogger = input.serverLogger;
    var shutdownAttempt;
    var cleanupOwners = __spreadArray(__spreadArray(__spreadArray([
        { close: function () { return handle.close(); }, closed: false }
    ], (input.closeAndroid === undefined
        ? []
        : [{ close: input.closeAndroid, closed: false }]), true), (input.closeOptionalProviders === undefined
        ? []
        : [{ close: input.closeOptionalProviders, closed: false }]), true), [
        {
            close: function () { return __awaiter(void 0, void 0, void 0, function () {
                var closed;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, session.close({ retainProviderDocuments: true })];
                        case 1:
                            closed = _a.sent();
                            if (!closed.ok)
                                throw closed.error;
                            return [2 /*return*/];
                    }
                });
            }); },
            closed: false,
        },
    ], false);
    var shutdownUnregistered = false;
    var unregisterShutdown = function () { return undefined; };
    var shutdown = function () { return __awaiter(void 0, void 0, void 0, function () {
        var pending, attempt;
        return __generator(this, function (_a) {
            if (shutdownAttempt !== undefined)
                return [2 /*return*/, shutdownAttempt];
            pending = cleanupOwners.filter(function (_a) {
                var closed = _a.closed;
                return !closed;
            });
            attempt = (function () { return __awaiter(void 0, void 0, void 0, function () {
                var results, failures, _i, results_1, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, Promise.allSettled(pending.map(function (owner) { return __awaiter(void 0, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, owner.close()];
                                        case 1:
                                            _a.sent();
                                            owner.closed = true;
                                            return [2 /*return*/];
                                    }
                                });
                            }); }))];
                        case 1:
                            results = _a.sent();
                            failures = [];
                            for (_i = 0, results_1 = results; _i < results_1.length; _i++) {
                                result = results_1[_i];
                                if (result.status === "rejected")
                                    failures.push(result.reason);
                            }
                            if (failures.length === 1)
                                throw failures[0];
                            if (failures.length > 1)
                                throw new AggregateError(failures, "Multiple MCP cleanup operations failed");
                            if (!shutdownUnregistered) {
                                unregisterShutdown();
                                shutdownUnregistered = true;
                            }
                            return [2 /*return*/];
                    }
                });
            }); })();
            shutdownAttempt = attempt;
            void attempt.catch(function () {
                if (shutdownAttempt === attempt)
                    shutdownAttempt = undefined;
            });
            return [2 /*return*/, attempt];
        });
    }); };
    var requestShutdown = function () {
        shutdown().catch(function (cause) {
            serverLogger.debug({ failure_cause: describeShutdownFailure(cause) }, "MCP shutdown rejected");
            dependencies.setExitCode(1);
            serverLogger.error(messages_js_1.MCP_SHUTDOWN_FAILED);
            dependencies.writeStderr("".concat(messages_js_1.MCP_SHUTDOWN_FAILED, "\n"));
            if (cause instanceof analysisErrorBase_js_1.AnalysisError)
                dependencies.writeStderr("".concat((0, analysisErrorProjection_js_1.projectAnalysisError)(cause).message, "\n"));
        });
    };
    unregisterShutdown = dependencies.registerShutdown(requestShutdown);
    return { shutdown: shutdown, request: requestShutdown };
};
exports.createShutdown = createShutdown;
var describeShutdownFailure = function (cause) {
    return describeShutdownFailureNode(cause, new WeakSet());
};
var describeShutdownFailureNode = function (cause, active) {
    if (typeof cause === "object" && cause !== null) {
        if (active.has(cause))
            return { type: "cyclic_error" };
        active.add(cause);
    }
    try {
        if (cause instanceof analysisErrorBase_js_1.AnalysisError)
            return { analysis_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(cause) };
        if (cause instanceof Error) {
            var code = "code" in cause ? cause.code : undefined;
            return __assign(__assign({ name: cause.name, message: cause.message }, (typeof code === "string" ||
                (typeof code === "number" && Number.isFinite(code))
                ? { code: code }
                : {})), (cause instanceof AggregateError
                ? {
                    errors: cause.errors.map(function (error) {
                        return describeShutdownFailureNode(error, active);
                    }),
                }
                : {}));
        }
        if (cause === null ||
            typeof cause === "string" ||
            typeof cause === "boolean" ||
            (typeof cause === "number" && Number.isFinite(cause)))
            return { type: cause === null ? "null" : typeof cause, value: cause };
        return { type: typeof cause };
    }
    finally {
        if (typeof cause === "object" && cause !== null)
            active.delete(cause);
    }
};
