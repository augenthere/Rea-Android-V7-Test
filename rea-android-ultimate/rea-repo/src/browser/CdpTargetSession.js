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
exports.closeCdpTargetSession = exports.attachCdpTargetSession = exports.openCdpTargetSession = exports.openCdpEndpoint = void 0;
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var CdpConnection_js_1 = require("./CdpConnection.js");
var CdpTargetSessionOwner_js_1 = require("./CdpTargetSessionOwner.js");
var CdpEndpoint_js_1 = require("./CdpEndpoint.js");
/**
 * Discover one passive browser endpoint through its selected transport. A
 * browser socket's handshake and discovery share one discovery deadline.
 */
var openCdpEndpoint = function (endpoint, operation, signal, timeoutMs, owner) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!(endpoint.transport === "http_discovery")) return [3 /*break*/, 2];
                _a = {};
                return [4 /*yield*/, (0, CdpEndpoint_js_1.discoverCdpEndpoint)(endpoint.url, operation, signal)];
            case 1: return [2 /*return*/, (_a.discovery = _b.sent(),
                    _a.connection = undefined,
                    _a)];
            case 2: return [4 /*yield*/, (0, CdpEndpoint_js_1.withCdpDiscoveryDeadline)(operation, signal, function (deadlineSignal) { return __awaiter(void 0, void 0, void 0, function () {
                    var connection, _a, cause_1, cleanupCause_1;
                    var _b;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                if (!(owner === undefined)) return [3 /*break*/, 2];
                                return [4 /*yield*/, CdpConnection_js_1.CdpConnection.connect(endpoint.url, operation, deadlineSignal)];
                            case 1:
                                _a = _c.sent();
                                return [3 /*break*/, 4];
                            case 2: return [4 /*yield*/, owner.connect(endpoint.url, operation, { signal: deadlineSignal }, "browser-endpoint")];
                            case 3:
                                _a = _c.sent();
                                _c.label = 4;
                            case 4:
                                connection = _a;
                                _c.label = 5;
                            case 5:
                                _c.trys.push([5, 7, , 13]);
                                _b = {};
                                return [4 /*yield*/, (0, CdpEndpoint_js_1.discoverCdpBrowserSocket)(connection, endpoint.url, operation, deadlineSignal)];
                            case 6: return [2 /*return*/, (_b.discovery = _c.sent(),
                                    _b.connection = connection,
                                    _b)];
                            case 7:
                                cause_1 = _c.sent();
                                if (!(owner === undefined)) return [3 /*break*/, 9];
                                return [4 /*yield*/, connection.close()];
                            case 8:
                                _c.sent();
                                throw cause_1;
                            case 9:
                                _c.trys.push([9, 11, , 12]);
                                return [4 /*yield*/, owner.finish(connection)];
                            case 10:
                                _c.sent();
                                return [3 /*break*/, 12];
                            case 11:
                                cleanupCause_1 = _c.sent();
                                throw combineOpenFailure(cause_1, cleanupCause_1, operation);
                            case 12: throw cause_1;
                            case 13: return [2 /*return*/];
                        }
                    });
                }); }, timeoutMs)];
            case 3: return [2 /*return*/, _b.sent()];
        }
    });
}); };
exports.openCdpEndpoint = openCdpEndpoint;
/** Open one authorized target through its supported browser or page transport. */
var openCdpTargetSession = function (discovery, target, operation, signal, limits, owner) { return __awaiter(void 0, void 0, void 0, function () {
    var webSocket, connection, _a, cause_2, cleanupCause_2;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                webSocket = (0, CdpEndpoint_js_1.cdpTargetWebSocket)(discovery, target, operation);
                if (!(owner === undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, CdpConnection_js_1.CdpConnection.connect(webSocket.url, operation, signal, limits)];
            case 1:
                _a = _b.sent();
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, owner.connect(webSocket.url, operation, signal === undefined ? {} : { signal: signal }, target.id, limits)];
            case 3:
                _a = _b.sent();
                _b.label = 4;
            case 4:
                connection = _a;
                if (webSocket.scope === "page")
                    return [2 /*return*/, { connection: connection, sessionId: undefined }];
                _b.label = 5;
            case 5:
                _b.trys.push([5, 7, , 12]);
                return [4 /*yield*/, (0, exports.attachCdpTargetSession)(connection, target, operation, signal, owner)];
            case 6: return [2 /*return*/, _b.sent()];
            case 7:
                cause_2 = _b.sent();
                if (owner === undefined)
                    throw cause_2;
                _b.label = 8;
            case 8:
                _b.trys.push([8, 10, , 11]);
                return [4 /*yield*/, owner.finish(connection)];
            case 9:
                _b.sent();
                return [3 /*break*/, 11];
            case 10:
                cleanupCause_2 = _b.sent();
                throw combineOpenFailure(cause_2, cleanupCause_2, operation);
            case 11: throw cause_2;
            case 12: return [2 /*return*/];
        }
    });
}); };
exports.openCdpTargetSession = openCdpTargetSession;
/** Attach one target through an open browser socket, which the session then owns. */
var attachCdpTargetSession = function (connection, target, operation, signal, owner) { return __awaiter(void 0, void 0, void 0, function () {
    var attached, cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 5]);
                return [4 /*yield*/, connection.send("Target.attachToTarget", { targetId: target.id, flatten: true }, undefined, signal)];
            case 1:
                attached = _a.sent();
                return [2 /*return*/, { connection: connection, sessionId: attachedSessionId(attached, operation) }];
            case 2:
                cause_3 = _a.sent();
                if (!(owner === undefined)) return [3 /*break*/, 4];
                return [4 /*yield*/, connection.close()];
            case 3:
                _a.sent();
                throw cause_3;
            case 4: throw cause_3;
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.attachCdpTargetSession = attachCdpTargetSession;
var combineOpenFailure = function (primary, cleanup, operation) {
    return primary instanceof analysisErrorBase_js_1.AnalysisError && cleanup instanceof analysisErrorBase_js_1.AnalysisError
        ? (0, CdpTargetSessionOwner_js_1.bindCdpTransportCleanup)(cleanup, (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, operation))
        : new AggregateError([primary, cleanup], "CDP operation ".concat(operation, " failed and its transport cleanup is incomplete."), { cause: primary });
};
/** Disable enabled domains, detach browser sessions, and close REA's socket. */
var closeCdpTargetSession = function (targetSession, enabledDomains, signal, owner) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(owner !== undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, owner.finish(targetSession.connection, function () {
                        return cleanupCdpTargetCommands(targetSession, enabledDomains, signal);
                    })];
            case 1:
                _a.sent();
                return [2 /*return*/];
            case 2: return [4 /*yield*/, cleanupCdpTargetCommands(targetSession, enabledDomains, signal)];
            case 3:
                _a.sent();
                return [4 /*yield*/, targetSession.connection.close()];
            case 4:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
exports.closeCdpTargetSession = closeCdpTargetSession;
var cleanupCdpTargetCommands = function (targetSession, enabledDomains, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var connection, sessionId, cleanup, domainSignal, timeout, _i, enabledDomains_1, domain, _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                connection = targetSession.connection, sessionId = targetSession.sessionId;
                cleanup = new AbortController();
                domainSignal = signal === undefined
                    ? cleanup.signal
                    : AbortSignal.any([cleanup.signal, signal]);
                timeout = setTimeout(function () { return cleanup.abort(); }, 1000);
                timeout.unref();
                _c.label = 1;
            case 1:
                _c.trys.push([1, , 12, 13]);
                if (!((signal === null || signal === void 0 ? void 0 : signal.aborted) !== true)) return [3 /*break*/, 7];
                _i = 0, enabledDomains_1 = enabledDomains;
                _c.label = 2;
            case 2:
                if (!(_i < enabledDomains_1.length)) return [3 /*break*/, 7];
                domain = enabledDomains_1[_i];
                if (domainSignal.aborted)
                    return [3 /*break*/, 7];
                _c.label = 3;
            case 3:
                _c.trys.push([3, 5, , 6]);
                return [4 /*yield*/, connection.send("".concat(domain, ".disable"), {}, sessionId, domainSignal)];
            case 4:
                _c.sent();
                return [3 /*break*/, 6];
            case 5:
                _a = _c.sent();
                return [3 /*break*/, 6];
            case 6:
                _i++;
                return [3 /*break*/, 2];
            case 7:
                if (!(!cleanup.signal.aborted && sessionId !== undefined)) return [3 /*break*/, 11];
                _c.label = 8;
            case 8:
                _c.trys.push([8, 10, , 11]);
                return [4 /*yield*/, connection.send("Target.detachFromTarget", { sessionId: sessionId }, undefined, cleanup.signal)];
            case 9:
                _c.sent();
                return [3 /*break*/, 11];
            case 10:
                _b = _c.sent();
                return [3 /*break*/, 11];
            case 11: return [3 /*break*/, 13];
            case 12:
                clearTimeout(timeout);
                cleanup.abort();
                return [7 /*endfinally*/];
            case 13: return [2 /*return*/];
        }
    });
}); };
var attachedSessionId = function (value, operation) {
    if (typeof value !== "object" ||
        value === null ||
        !("sessionId" in value) ||
        typeof value.sessionId !== "string" ||
        value.sessionId.length === 0)
        throw new browserObservationError_js_1.BrowserObservationError(operation, "protocol_error");
    return value.sessionId;
};
