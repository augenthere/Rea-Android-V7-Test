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
exports.startMcpTransport = void 0;
var android_js_1 = require("../composition/android.js");
var createServer_js_1 = require("../server/createServer.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var messages_js_1 = require("./messages.js");
var startMcpTransport = function (dependencies, session, serverContext) { return __awaiter(void 0, void 0, void 0, function () {
    var serverLogger, optionalProviders, cause_1, _i, _a, failure, androidProviders, servers, closeServers, closeAndroid, optionalProvidersToClose, optionalProviderClose, closeOptionalProviders, handle, cause_2, _b, binaryCleanup, androidCleanup, serverCleanup, optionalProviderCleanup, cleanupError, _c, _d, cleanup, reason;
    var _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                serverLogger = serverContext.serverLogger;
                optionalProviders = {};
                _f.label = 1;
            case 1:
                _f.trys.push([1, 3, , 4]);
                return [4 /*yield*/, serverContext.loadOptionalProviders()];
            case 2:
                optionalProviders = _f.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _f.sent();
                serverLogger.warn({
                    error: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                }, "Optional MCP providers could not load; affected tools remain unavailable");
                return [3 /*break*/, 4];
            case 4:
                for (_i = 0, _a = Object.values((_e = optionalProviders.optionalProviderLoadFailures) !== null && _e !== void 0 ? _e : {}); _i < _a.length; _i++) {
                    failure = _a[_i];
                    serverLogger.warn({ providerId: failure.providerId, error: failure.reason }, "Optional MCP adapter could not load; its peers remain available");
                }
                androidProviders = [];
                servers = new Set();
                closeServers = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var results, failures;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, Promise.allSettled(__spreadArray([], servers, true).map(function (server) { return server.close(); }))];
                            case 1:
                                results = _a.sent();
                                failures = results.flatMap(function (result) {
                                    return result.status === "rejected" ? [result.reason] : [];
                                });
                                if (failures.length > 0)
                                    throw new AggregateError(failures, "REA server cleanup failed");
                                return [2 /*return*/];
                        }
                    });
                }); };
                closeAndroid = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var results, _i, results_1, result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, Promise.allSettled(androidProviders.map(function (provider) { return provider.close(); }))];
                            case 1:
                                results = _a.sent();
                                for (_i = 0, results_1 = results; _i < results_1.length; _i++) {
                                    result = results_1[_i];
                                    if (result.status === "rejected")
                                        throw result.reason;
                                }
                                return [2 /*return*/];
                        }
                    });
                }); };
                optionalProvidersToClose = new Set([
                    optionalProviders.browserObservation,
                    optionalProviders.browserScenarioCapture,
                    optionalProviders.electronObservation,
                ].filter(function (provider) { return provider !== undefined; }));
                closeOptionalProviders = function () { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                optionalProviderClose !== null && optionalProviderClose !== void 0 ? optionalProviderClose : (optionalProviderClose = (function () { return __awaiter(void 0, void 0, void 0, function () {
                                    var results, failures;
                                    return __generator(this, function (_a) {
                                        switch (_a.label) {
                                            case 0: return [4 /*yield*/, Promise.allSettled(__spreadArray([], optionalProvidersToClose, true).map(function (provider) { return __awaiter(void 0, void 0, void 0, function () {
                                                    var _a;
                                                    return __generator(this, function (_b) {
                                                        switch (_b.label) {
                                                            case 0: return [4 /*yield*/, ((_a = provider.close) === null || _a === void 0 ? void 0 : _a.call(provider))];
                                                            case 1:
                                                                _b.sent();
                                                                optionalProvidersToClose.delete(provider);
                                                                return [2 /*return*/];
                                                        }
                                                    });
                                                }); }))];
                                            case 1:
                                                results = _a.sent();
                                                failures = results.flatMap(function (result) {
                                                    return result.status === "rejected" ? [result.reason] : [];
                                                });
                                                if (failures.length > 0)
                                                    throw new AggregateError(failures, "Optional provider cleanup failed");
                                                return [2 /*return*/];
                                        }
                                    });
                                }); })().catch(function (cause) {
                                    optionalProviderClose = undefined;
                                    throw cause;
                                }));
                                return [4 /*yield*/, optionalProviderClose];
                            case 1:
                                _a.sent();
                                return [2 /*return*/];
                        }
                    });
                }); };
                _f.label = 5;
            case 5:
                _f.trys.push([5, 6, , 8]);
                handle = dependencies.serve(function () {
                    var _a;
                    // The SDK can discard a discovery probe and construct a replacement server.
                    var android = (0, android_js_1.createAndroidAnalysisProvider)(serverContext.environment);
                    androidProviders.push(android);
                    var server = ((_a = dependencies.createServer) !== null && _a !== void 0 ? _a : createServer_js_1.createServer)({ kind: "session", session: session }, __assign(__assign({ logger: serverContext.logger, environment: serverContext.environment, delivery: serverContext.delivery }, optionalProviders), { optionalObservationProviderOwner: "caller", androidAnalysis: android }));
                    // The SDK can discard a server even when its provider cleanup failed.
                    servers.add(server);
                    var closeServer = server.close.bind(server);
                    server.close = function () { return __awaiter(void 0, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, closeServer()];
                                case 1:
                                    _a.sent();
                                    servers.delete(server);
                                    return [2 /*return*/];
                            }
                        });
                    }); };
                    return server;
                }, {
                    onerror: function () {
                        serverLogger.error(messages_js_1.MCP_CONNECTION_LOST);
                        dependencies.writeStderr("".concat(messages_js_1.MCP_CONNECTION_LOST, "\n"));
                    },
                });
                return [3 /*break*/, 8];
            case 6:
                cause_2 = _f.sent();
                return [4 /*yield*/, Promise.allSettled([
                        session.close(),
                        closeAndroid(),
                        closeServers(),
                        closeOptionalProviders(),
                    ])];
            case 7:
                _b = _f.sent(), binaryCleanup = _b[0], androidCleanup = _b[1], serverCleanup = _b[2], optionalProviderCleanup = _b[3];
                serverLogger.error({
                    error: cause_2 instanceof Error ? cause_2.message : String(cause_2),
                }, messages_js_1.MCP_CONNECTION_START_FAILED);
                dependencies.writeStderr("".concat(messages_js_1.MCP_CONNECTION_START_FAILED, "\n"));
                if (binaryCleanup.status === "fulfilled" && !binaryCleanup.value.ok) {
                    cleanupError = (0, analysisErrorProjection_js_1.projectAnalysisError)(binaryCleanup.value.error);
                    serverLogger.error({ cleanup_error: cleanupError }, "Binary provider cleanup failed after MCP startup");
                    dependencies.writeStderr("".concat(cleanupError.message, "\n"));
                }
                for (_c = 0, _d = [
                    binaryCleanup,
                    androidCleanup,
                    serverCleanup,
                    optionalProviderCleanup,
                ]; _c < _d.length; _c++) {
                    cleanup = _d[_c];
                    if (cleanup.status === "rejected") {
                        reason = cleanup.reason instanceof Error
                            ? cleanup.reason.message
                            : String(cleanup.reason);
                        serverLogger.error({ cleanup_error: reason }, "Provider cleanup rejected after MCP startup");
                        dependencies.writeStderr("Provider cleanup failed: ".concat(reason, "\n"));
                    }
                }
                return [2 /*return*/, { ok: false }];
            case 8: return [2 /*return*/, {
                    ok: true,
                    handle: {
                        close: function () { return __awaiter(void 0, void 0, void 0, function () {
                            var results, failures;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, Promise.allSettled([
                                            handle.close(),
                                            closeServers(),
                                        ])];
                                    case 1:
                                        results = _a.sent();
                                        failures = results.flatMap(function (result) {
                                            return result.status === "rejected" ? [result.reason] : [];
                                        });
                                        if (failures.length === 1)
                                            throw failures[0];
                                        if (failures.length > 1)
                                            throw new AggregateError(failures, "REA transport cleanup failed");
                                        return [2 /*return*/];
                                }
                            });
                        }); },
                    },
                    closeAndroid: closeAndroid,
                    closeOptionalProviders: closeOptionalProviders,
                }];
        }
    });
}); };
exports.startMcpTransport = startMcpTransport;
