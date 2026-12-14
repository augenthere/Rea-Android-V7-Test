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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _PlaywrightScenarioServiceWorkers_initialization, _PlaywrightScenarioServiceWorkers_restoration, _PlaywrightScenarioServiceWorkers_session, _PlaywrightScenarioServiceWorkers_targets, _PlaywrightScenarioServiceWorkers_closed, _PlaywrightScenarioServiceWorkers_released, _PlaywrightScenarioServiceWorkers_detached, _PlaywrightScenarioServiceWorkers_loadingStopped, _PlaywrightScenarioServiceWorkers_removeListener, _PlaywrightScenarioServiceWorkers_setup;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaywrightScenarioServiceWorkers = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var CdpConnection_js_1 = require("./CdpConnection.js");
var CdpEndpoint_js_1 = require("./CdpEndpoint.js");
var CdpTargetSession_js_1 = require("./CdpTargetSession.js");
var PlaywrightExecutionBoundary_js_1 = require("./PlaywrightExecutionBoundary.js");
var OPERATION = "capture_browser_scenario";
// Restoration performs several sequential CDP mutations before the transport's
// own bounded close. A single round-trip deadline is too short for the complete
// chain on a loaded Windows browser, while retries must still stay bounded.
var POLICY_CLEANUP_CONFIRMATION_TIMEOUT_MS = 5000;
var scriptResponse = zod_1.z.object({ identifier: zod_1.z.string() });
var restorationResponse = zod_1.z.object({
    result: zod_1.z.object({ value: zod_1.z.literal("policy_owned").nullable() }),
});
var attachedEvent = zod_1.z.object({
    sessionId: zod_1.z.string(),
    targetInfo: zod_1.z.object({ type: zod_1.z.string() }),
});
var detachedEvent = zod_1.z.object({ sessionId: zod_1.z.string() });
/** Owns only its frame scripts and registration wrappers, never caller-owned workers. */
var PlaywrightScenarioServiceWorkers = /** @class */ (function () {
    function PlaywrightScenarioServiceWorkers(page, endpoint, targetId) {
        this.page = page;
        this.endpoint = endpoint;
        this.targetId = targetId;
        this.marker = JSON.stringify("rea-service-workers-".concat((0, node_crypto_1.randomUUID)()));
        this.restoreKey = JSON.stringify("rea-restore-".concat((0, node_crypto_1.randomUUID)()));
        this.secret = JSON.stringify((0, node_crypto_1.randomUUID)());
        _PlaywrightScenarioServiceWorkers_initialization.set(this, void 0);
        _PlaywrightScenarioServiceWorkers_restoration.set(this, void 0);
        _PlaywrightScenarioServiceWorkers_session.set(this, void 0);
        _PlaywrightScenarioServiceWorkers_targets.set(this, new Map());
        _PlaywrightScenarioServiceWorkers_closed.set(this, false);
        _PlaywrightScenarioServiceWorkers_released.set(this, false);
        _PlaywrightScenarioServiceWorkers_detached.set(this, false);
        _PlaywrightScenarioServiceWorkers_loadingStopped.set(this, false);
        _PlaywrightScenarioServiceWorkers_removeListener.set(this, void 0);
        _PlaywrightScenarioServiceWorkers_setup.set(this, new AbortController());
    }
    PlaywrightScenarioServiceWorkers.prototype.initialize = function () {
        var _a;
        return (__classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_initialization, (_a = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_initialization, "f")) !== null && _a !== void 0 ? _a : this.install(), "f"));
    };
    PlaywrightScenarioServiceWorkers.prototype.install = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, connection, id;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = [this, _PlaywrightScenarioServiceWorkers_session];
                        return [4 /*yield*/, (0, CdpEndpoint_js_1.withCdpDiscoveryDeadline)(OPERATION, __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_setup, "f").signal, function (signal) { return __awaiter(_this, void 0, void 0, function () {
                                var opened, target, connection, _a;
                                var _this = this;
                                var _b, _c;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0: return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return _this.assertBlocked(); }, undefined, signal)];
                                        case 1:
                                            _d.sent();
                                            return [4 /*yield*/, (0, CdpTargetSession_js_1.openCdpEndpoint)(browserObservation_js_1.browserObservationEndpointSchema.parse(this.endpoint), OPERATION, signal)];
                                        case 2:
                                            opened = _d.sent();
                                            target = opened.discovery.targets.find(function (_a) {
                                                var id = _a.id;
                                                return id === _this.targetId;
                                            });
                                            if (!(target === undefined)) return [3 /*break*/, 4];
                                            return [4 /*yield*/, ((_b = opened.connection) === null || _b === void 0 ? void 0 : _b.close())];
                                        case 3:
                                            _d.sent();
                                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "target_not_found");
                                        case 4:
                                            if (!((_c = opened.connection) !== null && _c !== void 0)) return [3 /*break*/, 5];
                                            _a = _c;
                                            return [3 /*break*/, 7];
                                        case 5: return [4 /*yield*/, CdpConnection_js_1.CdpConnection.connect(opened.discovery.webSocket.url, OPERATION, signal)];
                                        case 6:
                                            _a = (_d.sent());
                                            _d.label = 7;
                                        case 7:
                                            connection = _a;
                                            return [4 /*yield*/, (0, CdpTargetSession_js_1.attachCdpTargetSession)(connection, target, OPERATION, signal)];
                                        case 8: return [2 /*return*/, _d.sent()];
                                    }
                                });
                            }); })];
                    case 1:
                        __classPrivateFieldSet.apply(void 0, _a.concat([_b.sent(), "f"]));
                        connection = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f").connection;
                        __classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_removeListener, connection.onEvent(function (event) {
                            var _a, _b, _c;
                            if (event.method === "Target.attachedToTarget" &&
                                __classPrivateFieldGet(_this, _PlaywrightScenarioServiceWorkers_targets, "f").has((_a = event.sessionId) !== null && _a !== void 0 ? _a : "")) {
                                var _d = attachedEvent.parse(event.params), sessionId = _d.sessionId, targetInfo = _d.targetInfo;
                                if (targetInfo.type === "iframe")
                                    _this.addTarget(sessionId);
                            }
                            else if (event.method === "Target.detachedFromTarget") {
                                var id_1 = detachedEvent.parse(event.params).sessionId;
                                (_b = __classPrivateFieldGet(_this, _PlaywrightScenarioServiceWorkers_targets, "f").get(id_1)) === null || _b === void 0 ? void 0 : _b.markDetached();
                                __classPrivateFieldGet(_this, _PlaywrightScenarioServiceWorkers_targets, "f").delete(id_1);
                                if (id_1 === ((_c = __classPrivateFieldGet(_this, _PlaywrightScenarioServiceWorkers_session, "f")) === null || _c === void 0 ? void 0 : _c.sessionId))
                                    __classPrivateFieldSet(_this, _PlaywrightScenarioServiceWorkers_detached, true, "f");
                            }
                        }), "f");
                        id = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f").sessionId;
                        if (id === undefined)
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "protocol_error");
                        this.addTarget(id);
                        return [4 /*yield*/, this.settle()];
                    case 2:
                        _b.sent();
                        // CDP returns an identifier even when an init script throws in a realm.
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return _this.assertBlocked(); }, undefined, __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_setup, "f").signal)];
                    case 3:
                        // CDP returns an identifier even when an init script throws in a realm.
                        _b.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.addTarget = function (id) {
        var _a;
        (_a = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").get(id)) === null || _a === void 0 ? void 0 : _a.markDetached();
        var markDetached = function () { return undefined; };
        var detached = new Promise(function (resolve) {
            markDetached = resolve;
        });
        var target = {
            id: id,
            detached: detached,
            markDetached: markDetached,
            ready: Promise.resolve(),
        };
        __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").set(id, target);
        var ready = this.initializeTarget(target);
        target.ready = ready;
        void ready.catch(function () { return undefined; });
    };
    PlaywrightScenarioServiceWorkers.prototype.initializeTarget = function (target) {
        return __awaiter(this, void 0, void 0, function () {
            var added, _a, _b;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, , 5, 8]);
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_closed, "f"))
                            return [2 /*return*/];
                        return [4 /*yield*/, this.send(target.id, "Page.enable")];
                    case 1:
                        _d.sent();
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_closed, "f"))
                            return [2 /*return*/];
                        _b = (_a = scriptResponse).parse;
                        return [4 /*yield*/, this.send(target.id, "Page.addScriptToEvaluateOnNewDocument", {
                                runImmediately: true,
                                source: "(() => {\n          if (!(\"serviceWorker\" in navigator)) return;\n          const prototype = ServiceWorkerContainer.prototype;\n          const descriptor = Object.getOwnPropertyDescriptor(prototype, \"register\");\n          if (typeof descriptor?.value === \"function\" && Object.hasOwn(descriptor.value, Symbol.for(".concat(this.marker, "))) return;\n          const register = () => Promise.reject(new Error(\"service workers are blocked by scenario policy\"));\n          Object.defineProperty(register, Symbol.for(").concat(this.marker, "), { value: true });\n          const secret = ").concat(this.secret, ";\n          Object.defineProperty(globalThis, ").concat(this.restoreKey, ", { configurable: true, value: (provided) => {\n            if (provided !== secret) return false;\n            if (Object.getOwnPropertyDescriptor(prototype, \"register\")?.value === register) {\n              if (descriptor === undefined) delete prototype.register;\n              else Object.defineProperty(prototype, \"register\", descriptor);\n            }\n            delete globalThis[").concat(this.restoreKey, "];\n            return true;\n          }});\n          Object.defineProperty(prototype, \"register\", { ...descriptor, configurable: true, value: register });\n        })()"),
                            })];
                    case 2:
                        added = _b.apply(_a, [_d.sent()]);
                        target.identifier = added.identifier;
                        if (!!__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_closed, "f")) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.send(target.id, "Target.setAutoAttach", {
                                autoAttach: true,
                                waitForDebuggerOnStart: true,
                                flatten: true,
                                filter: [{ type: "iframe", exclude: false }, { exclude: true }],
                            })];
                    case 3:
                        _d.sent();
                        _d.label = 4;
                    case 4: return [3 /*break*/, 8];
                    case 5:
                        if (!(__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").has(target.id) &&
                            target.id !== ((_c = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f")) === null || _c === void 0 ? void 0 : _c.sessionId))) return [3 /*break*/, 7];
                        return [4 /*yield*/, this.send(target.id, "Runtime.runIfWaitingForDebugger")];
                    case 6:
                        _d.sent();
                        _d.label = 7;
                    case 7: return [7 /*endfinally*/];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.send = function (id, method, params) {
        if (params === void 0) { params = {}; }
        if (__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f") === undefined)
            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "disconnected");
        return __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f").connection.send(method, params, id);
    };
    PlaywrightScenarioServiceWorkers.prototype.settle = function () {
        return __awaiter(this, void 0, void 0, function () {
            var targets;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        targets = __spreadArray([], __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").values(), true);
                        return [4 /*yield*/, Promise.all(targets.map(function (target) { return _this.settleTarget(target); }))];
                    case 1:
                        _a.sent();
                        if (targets.length === __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").size &&
                            targets.every(function (target) { return __classPrivateFieldGet(_this, _PlaywrightScenarioServiceWorkers_targets, "f").get(target.id) === target; }))
                            return [2 /*return*/];
                        _a.label = 2;
                    case 2: return [3 /*break*/, 0];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.settleTarget = function (target) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, Promise.race([target.ready, target.detached])];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _a.sent();
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").get(target.id) === target)
                            throw cause_1;
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.settleTargetForRestore = function (target) {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, Promise.race([target.ready, target.detached])];
                    case 1:
                        _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        _a = _b.sent();
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.restorationScript = function () {
        return "(() => {\n      const restore = globalThis[".concat(this.restoreKey, "];\n      if (typeof restore === \"function\" && restore(").concat(this.secret, ") === true) return null;\n      const register = globalThis.ServiceWorkerContainer?.prototype.register;\n      return typeof register === \"function\" && Object.hasOwn(register, Symbol.for(").concat(this.marker, "))\n        ? \"policy_owned\"\n        : null;\n    })()");
    };
    PlaywrightScenarioServiceWorkers.prototype.restoreMainFrame = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var result, _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _b = (_a = restorationResponse).parse;
                        return [4 /*yield*/, this.send(id, "Runtime.evaluate", {
                                expression: this.restorationScript(),
                                returnByValue: true,
                            })];
                    case 1:
                        result = _b.apply(_a, [_c.sent()]).result;
                        if (result.value === "policy_owned")
                            throw new Error("service-worker policy restoration could not be confirmed");
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.restorePlaywrightFrame = function (frame) {
        return __awaiter(this, void 0, void 0, function () {
            var failure, cause_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, frame.evaluate(this.restorationScript())];
                    case 1:
                        failure = _a.sent();
                        if (failure === "policy_owned")
                            throw new Error("service-worker policy restoration could not be confirmed");
                        if (failure !== null)
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "protocol_error");
                        return [3 /*break*/, 3];
                    case 2:
                        cause_2 = _a.sent();
                        if (!this.page.isClosed() && !frame.isDetached())
                            throw cause_2;
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.stopMainFrame = function (frame) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, frame.evaluate("globalThis.stop()")];
                    case 1:
                        _a.sent();
                        __classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_loadingStopped, true, "f");
                        return [3 /*break*/, 3];
                    case 2:
                        cause_3 = _a.sent();
                        if (!this.page.isClosed() && !frame.isDetached())
                            throw cause_3;
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.assertBlocked = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, frame, failure, cause_4;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f") !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.settle()];
                    case 1:
                        _b.sent();
                        _b.label = 2;
                    case 2:
                        _i = 0, _a = this.page.frames();
                        _b.label = 3;
                    case 3:
                        if (!(_i < _a.length)) return [3 /*break*/, 9];
                        frame = _a[_i];
                        failure = void 0;
                        _b.label = 4;
                    case 4:
                        _b.trys.push([4, 6, , 7]);
                        return [4 /*yield*/, frame.evaluate("(async () => {\n          if (!(\"serviceWorker\" in navigator)) return null;\n          const serviceWorker = navigator.serviceWorker;\n          if (".concat(__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f") !== undefined, " &&\n              (!Object.hasOwn(serviceWorker.register, Symbol.for(").concat(this.marker, ")) ||\n               typeof globalThis[").concat(this.restoreKey, "] !== \"function\")) return \"policy_unprotected\";\n          if (serviceWorker.controller !== null) return \"service_worker_blocked\";\n          return (await serviceWorker.getRegistrations()).length > 0\n            ? \"service_worker_blocked\"\n            : null;\n        })()"))];
                    case 5:
                        failure = _b.sent();
                        return [3 /*break*/, 7];
                    case 6:
                        cause_4 = _b.sent();
                        if (frame.isDetached())
                            return [3 /*break*/, 8];
                        throw cause_4;
                    case 7:
                        if (failure === "policy_unprotected")
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "target_not_allowed");
                        if (failure === "service_worker_blocked")
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "service_worker_blocked");
                        if (failure !== null)
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "protocol_error");
                        _b.label = 8;
                    case 8:
                        _i++;
                        return [3 /*break*/, 3];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioServiceWorkers.prototype.close = function (stopLoading) {
        var _this = this;
        var _a;
        if (stopLoading === void 0) { stopLoading = false; }
        __classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_closed, true, "f");
        // Abort discovery/handshakes and reads, never an already-sent page mutation.
        __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_setup, "f").abort();
        var restoration = (__classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_restoration, (_a = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_restoration, "f")) !== null && _a !== void 0 ? _a : this.restore(stopLoading), "f"));
        void restoration.then(function () {
            if (__classPrivateFieldGet(_this, _PlaywrightScenarioServiceWorkers_restoration, "f") === restoration)
                __classPrivateFieldSet(_this, _PlaywrightScenarioServiceWorkers_restoration, undefined, "f");
        }, function () {
            if (__classPrivateFieldGet(_this, _PlaywrightScenarioServiceWorkers_restoration, "f") === restoration)
                __classPrivateFieldSet(_this, _PlaywrightScenarioServiceWorkers_restoration, undefined, "f");
        });
        return (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return restoration; }, POLICY_CLEANUP_CONFIRMATION_TIMEOUT_MS);
    };
    PlaywrightScenarioServiceWorkers.prototype.restore = function (stopLoading) {
        return __awaiter(this, void 0, void 0, function () {
            var session, mainFrame, _i, _a, target, cause_5, _b, _c, frame;
            var _this = this;
            var _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0: return [4 /*yield*/, ((_d = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_initialization, "f")) === null || _d === void 0 ? void 0 : _d.catch(function () { return undefined; }))];
                    case 1:
                        _f.sent();
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_released, "f"))
                            return [2 /*return*/];
                        session = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_session, "f");
                        if (session === undefined)
                            return [2 /*return*/];
                        if (!!this.page.isClosed()) return [3 /*break*/, 21];
                        mainFrame = this.page.mainFrame();
                        if (!(stopLoading && !__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_loadingStopped, "f"))) return [3 /*break*/, 5];
                        if (!(!__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_detached, "f") && session.sessionId !== undefined)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.send(session.sessionId, "Page.stopLoading")];
                    case 2:
                        _f.sent();
                        __classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_loadingStopped, true, "f");
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, this.stopMainFrame(mainFrame)];
                    case 4:
                        _f.sent();
                        _f.label = 5;
                    case 5: return [4 /*yield*/, Promise.all(__spreadArray([], __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").values(), true).map(function (target) {
                            return _this.settleTargetForRestore(target);
                        }))];
                    case 6:
                        _f.sent();
                        _i = 0, _a = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").values();
                        _f.label = 7;
                    case 7:
                        if (!(_i < _a.length)) return [3 /*break*/, 13];
                        target = _a[_i];
                        if (!(!__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_detached, "f") && target.identifier !== undefined)) return [3 /*break*/, 12];
                        _f.label = 8;
                    case 8:
                        _f.trys.push([8, 10, , 11]);
                        return [4 /*yield*/, this.send(target.id, "Page.removeScriptToEvaluateOnNewDocument", { identifier: target.identifier })];
                    case 9:
                        _f.sent();
                        return [3 /*break*/, 11];
                    case 10:
                        cause_5 = _f.sent();
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_targets, "f").get(target.id) === target)
                            throw cause_5;
                        return [3 /*break*/, 11];
                    case 11:
                        delete target.identifier;
                        _f.label = 12;
                    case 12:
                        _i++;
                        return [3 /*break*/, 7];
                    case 13:
                        if (!(!__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_detached, "f") && session.sessionId !== undefined)) return [3 /*break*/, 15];
                        return [4 /*yield*/, this.restoreMainFrame(session.sessionId)];
                    case 14:
                        _f.sent();
                        return [3 /*break*/, 17];
                    case 15: return [4 /*yield*/, this.restorePlaywrightFrame(mainFrame)];
                    case 16:
                        _f.sent();
                        _f.label = 17;
                    case 17:
                        _b = 0, _c = this.page.frames();
                        _f.label = 18;
                    case 18:
                        if (!(_b < _c.length)) return [3 /*break*/, 21];
                        frame = _c[_b];
                        // The owned CDP session evaluates the selected main realm directly,
                        // without Playwright waiting on an in-flight document transition.
                        if (frame === mainFrame)
                            return [3 /*break*/, 20];
                        if (frame.isDetached())
                            return [3 /*break*/, 20];
                        // An empty URL has no committed document realm to restore. Future
                        // documents cannot install the wrapper after the script removals.
                        if (frame.url().length === 0)
                            return [3 /*break*/, 20];
                        return [4 /*yield*/, this.restorePlaywrightFrame(frame)];
                    case 19:
                        _f.sent();
                        _f.label = 20;
                    case 20:
                        _b++;
                        return [3 /*break*/, 18];
                    case 21:
                        if (!(!this.page.isClosed() &&
                            !__classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_detached, "f") &&
                            session.sessionId !== undefined)) return [3 /*break*/, 23];
                        return [4 /*yield*/, session.connection.send("Target.detachFromTarget", {
                                sessionId: session.sessionId,
                            })];
                    case 22:
                        _f.sent();
                        __classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_detached, true, "f");
                        _f.label = 23;
                    case 23:
                        (_e = __classPrivateFieldGet(this, _PlaywrightScenarioServiceWorkers_removeListener, "f")) === null || _e === void 0 ? void 0 : _e.call(this);
                        return [4 /*yield*/, session.connection.close()];
                    case 24:
                        _f.sent();
                        __classPrivateFieldSet(this, _PlaywrightScenarioServiceWorkers_released, true, "f");
                        return [2 /*return*/];
                }
            });
        });
    };
    return PlaywrightScenarioServiceWorkers;
}());
exports.PlaywrightScenarioServiceWorkers = PlaywrightScenarioServiceWorkers;
_PlaywrightScenarioServiceWorkers_initialization = new WeakMap(), _PlaywrightScenarioServiceWorkers_restoration = new WeakMap(), _PlaywrightScenarioServiceWorkers_session = new WeakMap(), _PlaywrightScenarioServiceWorkers_targets = new WeakMap(), _PlaywrightScenarioServiceWorkers_closed = new WeakMap(), _PlaywrightScenarioServiceWorkers_released = new WeakMap(), _PlaywrightScenarioServiceWorkers_detached = new WeakMap(), _PlaywrightScenarioServiceWorkers_loadingStopped = new WeakMap(), _PlaywrightScenarioServiceWorkers_removeListener = new WeakMap(), _PlaywrightScenarioServiceWorkers_setup = new WeakMap();
