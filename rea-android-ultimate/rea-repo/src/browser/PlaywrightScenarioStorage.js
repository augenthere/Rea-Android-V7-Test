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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _PlaywrightScenarioStorage_seeds, _PlaywrightScenarioStorage_initializedLocal, _PlaywrightScenarioStorage_initializedSession, _PlaywrightScenarioStorage_targets, _PlaywrightScenarioStorage_replies, _PlaywrightScenarioStorage_sourceUrl, _PlaywrightScenarioStorage_listeners, _PlaywrightScenarioStorage_sequence, _PlaywrightScenarioStorage_generation, _PlaywrightScenarioStorage_closed, _PlaywrightScenarioStorage_cleanupCompleted, _PlaywrightScenarioStorage_loadingStopped, _PlaywrightScenarioStorage_failure, _PlaywrightScenarioStorage_closePromise, _PlaywrightScenarioStorage_detachPromise, _PlaywrightScenarioStorage_rootInitialization, _PlaywrightScenarioStorage_work, _PlaywrightScenarioStorage_removeListeners;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaywrightScenarioStorage = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var PlaywrightExecutionBoundary_js_1 = require("./PlaywrightExecutionBoundary.js");
var breakpointResponse = zod_1.z.object({ breakpointId: zod_1.z.string() });
var scriptIdentifierResponse = zod_1.z.object({ identifier: zod_1.z.string() });
var storageKeyResponse = zod_1.z.object({ storageKey: zod_1.z.string() });
var targetInfoResponse = zod_1.z.object({
    targetInfo: zod_1.z.object({ targetId: zod_1.z.string() }),
});
var STORAGE_EVENT_METHODS = new Set([
    "Runtime.executionContextCreated",
    "Runtime.executionContextDestroyed",
    "Runtime.executionContextsCleared",
    "Debugger.scriptParsed",
    "Debugger.paused",
    "Target.attachedToTarget",
    "Target.detachedFromTarget",
    "Target.receivedMessageFromTarget",
]);
var attachedTargetEvent = zod_1.z.object({
    sessionId: zod_1.z.string(),
    targetInfo: zod_1.z.object({ type: zod_1.z.string(), targetId: zod_1.z.string() }),
});
var targetSessionEvent = zod_1.z.object({ sessionId: zod_1.z.string() });
var nestedMessageEvent = zod_1.z.object({
    sessionId: zod_1.z.string(),
    message: zod_1.z.string(),
});
var nestedProtocolMessage = zod_1.z.object({
    id: zod_1.z.number().optional(),
    method: zod_1.z.string().optional(),
    params: zod_1.z.unknown().optional(),
    result: zod_1.z.unknown().optional(),
    error: zod_1.z.object({ message: zod_1.z.string() }).optional(),
});
var executionContextEvent = zod_1.z.object({
    context: zod_1.z.object({
        id: zod_1.z.number(),
        origin: zod_1.z.string(),
        name: zod_1.z.string(),
        auxData: zod_1.z.object({ frameId: zod_1.z.string().optional() }).optional(),
    }),
});
var scriptParsedEvent = zod_1.z.object({
    scriptId: zod_1.z.string(),
    executionContextId: zod_1.z.number(),
    url: zod_1.z.string(),
});
var pausedEvent = zod_1.z.object({
    callFrames: zod_1.z.array(zod_1.z.object({
        callFrameId: zod_1.z.string(),
        location: zod_1.z.object({ scriptId: zod_1.z.string() }),
    })),
});
var evaluationResponse = zod_1.z.object({
    exceptionDetails: zod_1.z.unknown().optional(),
});
var STORAGE_CLEANUP_TIMEOUT_MS = 1000;
/** Owns pre-script storage seeding and its CDP instrumentation for one scenario. */
var PlaywrightScenarioStorage = /** @class */ (function () {
    function PlaywrightScenarioStorage(cdp, signal) {
        this.cdp = cdp;
        this.signal = signal;
        _PlaywrightScenarioStorage_seeds.set(this, new Map());
        _PlaywrightScenarioStorage_initializedLocal.set(this, new Set());
        _PlaywrightScenarioStorage_initializedSession.set(this, new Set());
        _PlaywrightScenarioStorage_targets.set(this, new Map());
        _PlaywrightScenarioStorage_replies.set(this, new Map());
        _PlaywrightScenarioStorage_sourceUrl.set(this, "rea-storage-".concat((0, node_crypto_1.randomUUID)()));
        _PlaywrightScenarioStorage_listeners.set(this, []);
        _PlaywrightScenarioStorage_sequence.set(this, 0);
        _PlaywrightScenarioStorage_generation.set(this, 0);
        _PlaywrightScenarioStorage_closed.set(this, false);
        _PlaywrightScenarioStorage_cleanupCompleted.set(this, false);
        _PlaywrightScenarioStorage_loadingStopped.set(this, false);
        _PlaywrightScenarioStorage_failure.set(this, void 0);
        _PlaywrightScenarioStorage_closePromise.set(this, void 0);
        _PlaywrightScenarioStorage_detachPromise.set(this, void 0);
        _PlaywrightScenarioStorage_rootInitialization.set(this, void 0);
        _PlaywrightScenarioStorage_work.set(this, Promise.resolve());
        _PlaywrightScenarioStorage_removeListeners.set(this, function () { return undefined; });
    }
    PlaywrightScenarioStorage.create = function (storagePage_1, scenario_1, secrets_1) {
        return __awaiter(this, arguments, void 0, function (storagePage, scenario, secrets, options) {
            var signal, retainCleanup, context, page, connection, cdp, cause_1, detached_1, lateCleanup, owner;
            var _this = this;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        signal = options.signal, retainCleanup = options.retainCleanup;
                        context = storagePage.context, page = storagePage.page;
                        if (scenario.storage.local_storage.length === 0 &&
                            scenario.storage.session_storage.length === 0)
                            return [2 /*return*/, undefined];
                        connection = context.newCDPSession(page);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return connection; }, undefined, signal)];
                    case 2:
                        cdp = _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_1 = _a.sent();
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
                            detached_1 = false;
                            lateCleanup = function () { return __awaiter(_this, void 0, void 0, function () {
                                var session, _a;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            _b.trys.push([0, 2, , 3]);
                                            return [4 /*yield*/, connection];
                                        case 1:
                                            session = _b.sent();
                                            return [3 /*break*/, 3];
                                        case 2:
                                            _a = _b.sent();
                                            return [2 /*return*/];
                                        case 3:
                                            if (!!detached_1) return [3 /*break*/, 5];
                                            return [4 /*yield*/, session.detach()];
                                        case 4:
                                            _b.sent();
                                            detached_1 = true;
                                            _b.label = 5;
                                        case 5: return [2 /*return*/];
                                    }
                                });
                            }); };
                            retainCleanup === null || retainCleanup === void 0 ? void 0 : retainCleanup(lateCleanup);
                            void (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(lateCleanup, STORAGE_CLEANUP_TIMEOUT_MS).catch(function () { return undefined; });
                        }
                        throw cause_1;
                    case 4:
                        owner = new PlaywrightScenarioStorage(cdp, signal);
                        owner.addSeeds(scenario.storage.local_storage, "local", secrets);
                        owner.addSeeds(scenario.storage.session_storage, "session", secrets);
                        return [2 /*return*/, owner];
                }
            });
        });
    };
    PlaywrightScenarioStorage.prototype.initialize = function (page, context) {
        return __awaiter(this, void 0, void 0, function () {
            var initialization;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        initialization = this.initializeRoot(page, context);
                        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_rootInitialization, initialization, "f");
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return initialization; }, undefined, this.signal)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioStorage.prototype.initializeRoot = function (page, context) {
        return __awaiter(this, void 0, void 0, function () {
            var rootInfo, _a, _b, root, ready;
            var _this = this;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _b = (_a = targetInfoResponse).parse;
                        return [4 /*yield*/, this.cdp.send("Target.getTargetInfo")];
                    case 1:
                        rootInfo = _b.apply(_a, [_c.sent()]);
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
                            return [2 /*return*/];
                        root = this.createTarget(undefined, rootInfo.targetInfo.targetId, function (method, params) {
                            return _this.cdp.send(method, params);
                        });
                        __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").set("", root);
                        this.listen(page, context);
                        ready = this.initializeTarget(root);
                        root.ready = ready;
                        return [4 /*yield*/, ready];
                    case 2:
                        _c.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioStorage.prototype.addSeeds = function (blocks, kind, secrets) {
        var _a;
        var _b;
        for (var _i = 0, blocks_1 = blocks; _i < blocks_1.length; _i++) {
            var _c = blocks_1[_i], origin_1 = _c.origin, entries = _c.entries;
            var seed = (_b = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_seeds, "f").get(origin_1)) !== null && _b !== void 0 ? _b : { local: [], session: [] };
            (_a = seed[kind]).push.apply(_a, entries.map(function (_a) {
                var name = _a.name, value = _a.value;
                return [
                    name,
                    secrets.value(value),
                ];
            }));
            __classPrivateFieldGet(this, _PlaywrightScenarioStorage_seeds, "f").set(origin_1, seed);
        }
    };
    PlaywrightScenarioStorage.prototype.listen = function (page, context) {
        var _this = this;
        var browser = context.browser();
        var detached = function () { return _this.targetDetached(""); };
        page.on("close", detached);
        context.on("close", detached);
        browser === null || browser === void 0 ? void 0 : browser.on("disconnected", detached);
        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_removeListeners, function () {
            page.off("close", detached);
            context.off("close", detached);
            browser === null || browser === void 0 ? void 0 : browser.off("disconnected", detached);
        }, "f");
        var _loop_1 = function (method) {
            var listener = function (params) {
                return _this.event("", method, params);
            };
            __classPrivateFieldGet(this_1, _PlaywrightScenarioStorage_listeners, "f").push({ method: method, listener: listener });
            this_1.cdp.on(method, listener);
        };
        var this_1 = this;
        for (var _i = 0, _a = [
            "Runtime.executionContextCreated",
            "Runtime.executionContextDestroyed",
            "Runtime.executionContextsCleared",
            "Debugger.scriptParsed",
            "Debugger.paused",
            "Target.attachedToTarget",
            "Target.detachedFromTarget",
            "Target.receivedMessageFromTarget",
        ]; _i < _a.length; _i++) {
            var method = _a[_i];
            _loop_1(method);
        }
    };
    PlaywrightScenarioStorage.prototype.createTarget = function (parentId, topLevelTargetId, send) {
        return {
            parentId: parentId,
            topLevelTargetId: topLevelTargetId,
            send: send,
            contexts: new Map(),
            scripts: new Map(),
            ready: Promise.resolve(),
            waitingForDebugger: false,
        };
    };
    PlaywrightScenarioStorage.prototype.initializeTarget = function (target) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
                            return [2 /*return*/];
                        return [4 /*yield*/, target.send("Page.enable")];
                    case 1:
                        _e.sent();
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
                            return [2 /*return*/];
                        return [4 /*yield*/, target.send("Runtime.enable")];
                    case 2:
                        _e.sent();
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
                            return [2 /*return*/];
                        return [4 /*yield*/, target.send("Debugger.enable")];
                    case 3:
                        _e.sent();
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
                            return [2 /*return*/];
                        _b = (_a = breakpointResponse).parse;
                        return [4 /*yield*/, target.send("Debugger.setBreakpointByUrl", {
                                url: __classPrivateFieldGet(this, _PlaywrightScenarioStorage_sourceUrl, "f"),
                                lineNumber: 1,
                            })];
                    case 4:
                        _b.apply(_a, [_e.sent()]);
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
                            return [2 /*return*/];
                        _d = (_c = scriptIdentifierResponse).parse;
                        return [4 /*yield*/, target.send("Page.addScriptToEvaluateOnNewDocument", {
                                worldName: __classPrivateFieldGet(this, _PlaywrightScenarioStorage_sourceUrl, "f"),
                                source: "(() => {\n  void 0;\n})()\n//# sourceURL=".concat(__classPrivateFieldGet(this, _PlaywrightScenarioStorage_sourceUrl, "f")),
                            })];
                    case 5:
                        _d.apply(_c, [_e.sent()]);
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
                            return [2 /*return*/];
                        return [4 /*yield*/, target.send("Target.setAutoAttach", {
                                autoAttach: true,
                                waitForDebuggerOnStart: true,
                                flatten: false,
                            })];
                    case 6:
                        _e.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioStorage.prototype.sendObserved = function (target, method, params) {
        return (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return target.send(method, params); }, undefined, this.signal);
    };
    PlaywrightScenarioStorage.prototype.event = function (sessionId, method, params) {
        var _this = this;
        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f"))
            return;
        var target = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").get(sessionId);
        if (target === undefined)
            return;
        try {
            if (method === "Runtime.executionContextCreated") {
                var context = executionContextEvent.parse(params).context;
                if (context.name === __classPrivateFieldGet(this, _PlaywrightScenarioStorage_sourceUrl, "f"))
                    target.contexts.set(context.id, context);
            }
            else if (method === "Runtime.executionContextDestroyed") {
                var executionContextId = zod_1.z
                    .object({ executionContextId: zod_1.z.number() })
                    .parse(params).executionContextId;
                target.contexts.delete(executionContextId);
            }
            else if (method === "Runtime.executionContextsCleared") {
                target.contexts.clear();
                target.scripts.clear();
            }
            else if (method === "Debugger.scriptParsed") {
                var script = scriptParsedEvent.parse(params);
                if (script.url === __classPrivateFieldGet(this, _PlaywrightScenarioStorage_sourceUrl, "f"))
                    target.scripts.set(script.scriptId, script.executionContextId);
            }
            else if (method === "Debugger.paused") {
                var pause_1 = pausedEvent.parse(params);
                var frame = pause_1.callFrames[0];
                // CDP resume is target-wide, so identify our private seed frame before
                // doing any work that will resume the paused target.
                if (frame === undefined || !target.scripts.has(frame.location.scriptId))
                    return;
                __classPrivateFieldSet(this, _PlaywrightScenarioStorage_generation, __classPrivateFieldGet(this, _PlaywrightScenarioStorage_generation, "f") + 1, "f");
                __classPrivateFieldSet(this, _PlaywrightScenarioStorage_work, __classPrivateFieldGet(this, _PlaywrightScenarioStorage_work, "f")
                    .then(function () { return _this.seed(target, pause_1); })
                    .catch(function (cause) {
                    if (sessionId === "" || __classPrivateFieldGet(_this, _PlaywrightScenarioStorage_targets, "f").get(sessionId) === target)
                        _this.fail(cause);
                }), "f");
            }
            else if (method === "Target.attachedToTarget") {
                __classPrivateFieldSet(this, _PlaywrightScenarioStorage_generation, __classPrivateFieldGet(this, _PlaywrightScenarioStorage_generation, "f") + 1, "f");
                this.attach(sessionId, attachedTargetEvent.parse(params));
            }
            else if (method === "Target.detachedFromTarget") {
                __classPrivateFieldSet(this, _PlaywrightScenarioStorage_generation, __classPrivateFieldGet(this, _PlaywrightScenarioStorage_generation, "f") + 1, "f");
                this.targetDetached(targetSessionEvent.parse(params).sessionId);
            }
            else if (method === "Target.receivedMessageFromTarget") {
                this.nestedMessage(nestedMessageEvent.parse(params));
            }
        }
        catch (cause) {
            this.fail(cause);
        }
    };
    PlaywrightScenarioStorage.prototype.nestedMessage = function (event) {
        var reply = nestedProtocolMessage.parse(JSON.parse(event.message));
        if (reply.id !== undefined) {
            var waiter = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_replies, "f").get(reply.id);
            if ((waiter === null || waiter === void 0 ? void 0 : waiter.sessionId) !== event.sessionId)
                return;
            __classPrivateFieldGet(this, _PlaywrightScenarioStorage_replies, "f").delete(reply.id);
            if (reply.error !== undefined)
                waiter.reject(new Error(reply.error.message));
            else
                waiter.resolve(reply.result);
            return;
        }
        if (reply.method !== undefined && STORAGE_EVENT_METHODS.has(reply.method))
            this.event(event.sessionId, reply.method, reply.params);
    };
    PlaywrightScenarioStorage.prototype.fail = function (cause) {
        var _a;
        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_generation, __classPrivateFieldGet(this, _PlaywrightScenarioStorage_generation, "f") + 1, "f");
        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_failure, (_a = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_failure, "f")) !== null && _a !== void 0 ? _a : new browserObservationError_js_1.BrowserObservationError("capture_browser_scenario", "protocol_error", { cause: cause }), "f");
    };
    PlaywrightScenarioStorage.prototype.seedPausedFrame = function (target, frame) {
        return __awaiter(this, void 0, void 0, function () {
            var contextId, context, seed, storageKey, _a, _b, sessionKey, local, session, payload, response, _c, _d;
            var _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        contextId = target.scripts.get(frame.location.scriptId);
                        context = contextId === undefined ? undefined : target.contexts.get(contextId);
                        seed = context === undefined ? undefined : __classPrivateFieldGet(this, _PlaywrightScenarioStorage_seeds, "f").get(context.origin);
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f") ||
                            seed === undefined ||
                            ((_e = context === null || context === void 0 ? void 0 : context.auxData) === null || _e === void 0 ? void 0 : _e.frameId) === undefined)
                            return [2 /*return*/];
                        _b = (_a = storageKeyResponse).parse;
                        return [4 /*yield*/, this.sendObserved(target, "Storage.getStorageKey", {
                                frameId: context.auxData.frameId,
                            })];
                    case 1:
                        storageKey = _b.apply(_a, [_f.sent()]).storageKey;
                        sessionKey = JSON.stringify([target.topLevelTargetId, storageKey]);
                        local = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_initializedLocal, "f").has(storageKey) || seed.local.length === 0
                            ? []
                            : seed.local;
                        session = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_initializedSession, "f").has(sessionKey) || seed.session.length === 0
                            ? []
                            : seed.session;
                        if (local.length === 0 && session.length === 0)
                            return [2 /*return*/];
                        payload = JSON.stringify({ local: local, session: session }).replaceAll("<", "\\u003c");
                        _d = (_c = evaluationResponse).parse;
                        return [4 /*yield*/, this.sendObserved(target, "Debugger.evaluateOnCallFrame", {
                                callFrameId: frame.callFrameId,
                                expression: "(() => { const seed = ".concat(payload, "; for (const [name, value] of seed.local) localStorage.setItem(name, value); for (const [name, value] of seed.session) sessionStorage.setItem(name, value); })()"),
                                returnByValue: true,
                            })];
                    case 2:
                        response = _d.apply(_c, [_f.sent()]);
                        if (response.exceptionDetails !== undefined)
                            throw new browserObservationError_js_1.BrowserObservationError("capture_browser_scenario", "protocol_error", { detail: "The browser denied initial storage initialization." });
                        if (local.length > 0)
                            __classPrivateFieldGet(this, _PlaywrightScenarioStorage_initializedLocal, "f").add(storageKey);
                        if (session.length > 0)
                            __classPrivateFieldGet(this, _PlaywrightScenarioStorage_initializedSession, "f").add(sessionKey);
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioStorage.prototype.seed = function (target, pause) {
        return __awaiter(this, void 0, void 0, function () {
            var frame, primaryFailure, hasPrimaryFailure, cause_2, resumeFailure, cause_3;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        frame = pause.callFrames[0];
                        if (frame === undefined)
                            return [2 /*return*/];
                        hasPrimaryFailure = false;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.seedPausedFrame(target, frame)];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_2 = _b.sent();
                        primaryFailure = cause_2;
                        hasPrimaryFailure = true;
                        return [3 /*break*/, 4];
                    case 4:
                        _b.trys.push([4, 6, , 7]);
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return target.send("Debugger.resume"); }, STORAGE_CLEANUP_TIMEOUT_MS)];
                    case 5:
                        _b.sent();
                        return [3 /*break*/, 7];
                    case 6:
                        cause_3 = _b.sent();
                        resumeFailure = cause_3;
                        return [3 /*break*/, 7];
                    case 7:
                        if (hasPrimaryFailure && resumeFailure !== undefined)
                            throw new AggregateError([primaryFailure, resumeFailure], "Storage initialization and debugger resume both failed", { cause: primaryFailure });
                        if (((_a = this.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true && resumeFailure === undefined)
                            return [2 /*return*/];
                        if (hasPrimaryFailure)
                            throw primaryFailure;
                        if (resumeFailure !== undefined)
                            throw resumeFailure;
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioStorage.prototype.attach = function (parentId, event) {
        var _this = this;
        var parent = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").get(parentId);
        if (parent === undefined)
            return;
        var sessionId = event.sessionId, targetInfo = event.targetInfo;
        var target = this.createTarget(parentId, event.targetInfo.type === "iframe"
            ? parent.topLevelTargetId
            : event.targetInfo.targetId, function (method_1) {
            var args_1 = [];
            for (var _i = 1; _i < arguments.length; _i++) {
                args_1[_i - 1] = arguments[_i];
            }
            return __awaiter(_this, __spreadArray([method_1], args_1, true), void 0, function (method, params) {
                var id, reply, sent, _a, result;
                var _this = this;
                var _b;
                if (params === void 0) { params = {}; }
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            id = __classPrivateFieldSet(this, _PlaywrightScenarioStorage_sequence, (_b = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_sequence, "f"), ++_b), "f");
                            reply = new Promise(function (resolve, reject) {
                                return __classPrivateFieldGet(_this, _PlaywrightScenarioStorage_replies, "f").set(id, { sessionId: sessionId, resolve: resolve, reject: reject });
                            });
                            _c.label = 1;
                        case 1:
                            _c.trys.push([1, , 3, 4]);
                            sent = parent.send("Target.sendMessageToTarget", {
                                sessionId: sessionId,
                                message: JSON.stringify({ id: id, method: method, params: params }),
                            });
                            return [4 /*yield*/, Promise.all([sent, reply])];
                        case 2:
                            _a = _c.sent(), result = _a[1];
                            return [2 /*return*/, result];
                        case 3:
                            __classPrivateFieldGet(this, _PlaywrightScenarioStorage_replies, "f").delete(id);
                            return [7 /*endfinally*/];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        });
        target.waitingForDebugger = true;
        __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").set(sessionId, target);
        target.ready = (function () { return __awaiter(_this, void 0, void 0, function () {
            var cause_4, cause_5;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 3, , 4]);
                        if (!(!__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f") &&
                            (targetInfo.type === "iframe" || targetInfo.type === "page"))) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.initializeTarget(target)];
                    case 1:
                        _c.sent();
                        _c.label = 2;
                    case 2: return [3 /*break*/, 4];
                    case 3:
                        cause_4 = _c.sent();
                        if (((_a = this.signal) === null || _a === void 0 ? void 0 : _a.aborted) !== true &&
                            !__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f") &&
                            __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").get(sessionId) === target)
                            this.fail(cause_4);
                        return [3 /*break*/, 4];
                    case 4:
                        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").get(sessionId) !== target)
                            return [2 /*return*/];
                        _c.label = 5;
                    case 5:
                        _c.trys.push([5, 7, , 8]);
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return target.send("Runtime.runIfWaitingForDebugger"); }, STORAGE_CLEANUP_TIMEOUT_MS)];
                    case 6:
                        _c.sent();
                        target.waitingForDebugger = false;
                        return [3 /*break*/, 8];
                    case 7:
                        cause_5 = _c.sent();
                        if (((_b = this.signal) === null || _b === void 0 ? void 0 : _b.aborted) !== true &&
                            !__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closed, "f") &&
                            __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").get(sessionId) === target)
                            this.fail(cause_5);
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/];
                }
            });
        }); })();
    };
    PlaywrightScenarioStorage.prototype.targetDetached = function (sessionId) {
        for (var _i = 0, _a = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f"); _i < _a.length; _i++) {
            var _b = _a[_i], id = _b[0], target = _b[1];
            if (target.parentId === sessionId)
                this.targetDetached(id);
        }
        __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").delete(sessionId);
        for (var _c = 0, _d = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_replies, "f"); _c < _d.length; _c++) {
            var _e = _d[_c], id = _e[0], reply = _e[1];
            if (reply.sessionId === sessionId) {
                __classPrivateFieldGet(this, _PlaywrightScenarioStorage_replies, "f").delete(id);
                reply.reject(new browserObservationError_js_1.BrowserObservationError("capture_browser_scenario", "disconnected"));
            }
        }
        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_generation, __classPrivateFieldGet(this, _PlaywrightScenarioStorage_generation, "f") + 1, "f");
    };
    PlaywrightScenarioStorage.prototype.settle = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _loop_2, this_2, state_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _loop_2 = function () {
                            var generation, work, targets;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        generation = __classPrivateFieldGet(this_2, _PlaywrightScenarioStorage_generation, "f");
                                        work = __classPrivateFieldGet(this_2, _PlaywrightScenarioStorage_work, "f");
                                        targets = __spreadArray([], __classPrivateFieldGet(this_2, _PlaywrightScenarioStorage_targets, "f").entries(), true);
                                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return Promise.all(targets.map(function (_a) {
                                                var target = _a[1];
                                                return target.ready;
                                            })); }, undefined, this_2.signal)];
                                    case 1:
                                        _b.sent();
                                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return work; }, undefined, this_2.signal)];
                                    case 2:
                                        _b.sent();
                                        return [4 /*yield*/, Promise.resolve()];
                                    case 3:
                                        _b.sent();
                                        if (__classPrivateFieldGet(this_2, _PlaywrightScenarioStorage_failure, "f") !== undefined)
                                            throw __classPrivateFieldGet(this_2, _PlaywrightScenarioStorage_failure, "f");
                                        if (generation === __classPrivateFieldGet(this_2, _PlaywrightScenarioStorage_generation, "f") &&
                                            work === __classPrivateFieldGet(this_2, _PlaywrightScenarioStorage_work, "f") &&
                                            targets.every(function (_a) {
                                                var id = _a[0], target = _a[1];
                                                return __classPrivateFieldGet(_this, _PlaywrightScenarioStorage_targets, "f").get(id) === target;
                                            }))
                                            return [2 /*return*/, { value: void 0 }];
                                        return [2 /*return*/];
                                }
                            });
                        };
                        this_2 = this;
                        _a.label = 1;
                    case 1: return [5 /*yield**/, _loop_2()];
                    case 2:
                        state_1 = _a.sent();
                        if (typeof state_1 === "object")
                            return [2 /*return*/, state_1.value];
                        _a.label = 3;
                    case 3: return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioStorage.prototype.close = function (stopLoading) {
        var _this = this;
        if (stopLoading === void 0) { stopLoading = false; }
        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_cleanupCompleted, "f"))
            return Promise.resolve({ loadingStopped: __classPrivateFieldGet(this, _PlaywrightScenarioStorage_loadingStopped, "f") });
        if (__classPrivateFieldGet(this, _PlaywrightScenarioStorage_closePromise, "f") !== undefined)
            return __classPrivateFieldGet(this, _PlaywrightScenarioStorage_closePromise, "f");
        var closing = this.closeResources(stopLoading).catch(function (cause) {
            throw new browserObservationError_js_1.BrowserObservationError("capture_browser_scenario", "cleanup_failed", {
                cause: cause,
                cleanup: {
                    reason: cause instanceof Error ? cause.message : String(cause),
                    resources: ["browser_transport", "browser_storage_bootstrap"],
                },
            });
        });
        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_closePromise, closing, "f");
        void closing.catch(function () {
            if (__classPrivateFieldGet(_this, _PlaywrightScenarioStorage_closePromise, "f") === closing)
                __classPrivateFieldSet(_this, _PlaywrightScenarioStorage_closePromise, undefined, "f");
        });
        return closing;
    };
    PlaywrightScenarioStorage.prototype.closeResources = function (stopLoading) {
        return __awaiter(this, void 0, void 0, function () {
            var stopLoadingFailure, root_1, cause_6, work, rootInitialization, targets, _a, detach, _i, _b, _c, method, listener, _d, _e, reply;
            var _this = this;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_closed, true, "f");
                        if (!(stopLoading && !__classPrivateFieldGet(this, _PlaywrightScenarioStorage_loadingStopped, "f"))) return [3 /*break*/, 5];
                        _f.label = 1;
                    case 1:
                        _f.trys.push([1, 4, , 5]);
                        root_1 = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").get("");
                        if (!(root_1 !== undefined)) return [3 /*break*/, 3];
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return root_1.send("Page.stopLoading"); }, STORAGE_CLEANUP_TIMEOUT_MS)];
                    case 2:
                        _f.sent();
                        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_loadingStopped, true, "f");
                        _f.label = 3;
                    case 3: return [3 /*break*/, 5];
                    case 4:
                        cause_6 = _f.sent();
                        stopLoadingFailure = { cause: cause_6 };
                        return [3 /*break*/, 5];
                    case 5:
                        work = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_work, "f");
                        rootInitialization = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_rootInitialization, "f");
                        targets = __spreadArray([], __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").values(), true);
                        _f.label = 6;
                    case 6:
                        _f.trys.push([6, 8, , 9]);
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () {
                                return Promise.all(__spreadArray(__spreadArray([
                                    work.catch(function () { return undefined; })
                                ], (rootInitialization === undefined
                                    ? []
                                    : [rootInitialization.catch(function () { return undefined; })]), true), targets.map(function (target) { return target.ready.catch(function () { return undefined; }); }), true));
                            }, STORAGE_CLEANUP_TIMEOUT_MS)];
                    case 7:
                        _f.sent();
                        return [3 /*break*/, 9];
                    case 8:
                        _a = _f.sent();
                        return [3 /*break*/, 9];
                    case 9:
                        detach = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_detachPromise, "f");
                        if (detach === undefined) {
                            detach = Promise.resolve().then(function () { return _this.cdp.detach(); });
                            __classPrivateFieldSet(this, _PlaywrightScenarioStorage_detachPromise, detach, "f");
                            void detach.catch(function () {
                                if (__classPrivateFieldGet(_this, _PlaywrightScenarioStorage_detachPromise, "f") === detach)
                                    __classPrivateFieldSet(_this, _PlaywrightScenarioStorage_detachPromise, undefined, "f");
                            });
                        }
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return detach; }, STORAGE_CLEANUP_TIMEOUT_MS)];
                    case 10:
                        _f.sent();
                        for (_i = 0, _b = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_listeners, "f"); _i < _b.length; _i++) {
                            _c = _b[_i], method = _c.method, listener = _c.listener;
                            this.cdp.off(method, listener);
                        }
                        __classPrivateFieldGet(this, _PlaywrightScenarioStorage_removeListeners, "f").call(this);
                        for (_d = 0, _e = __classPrivateFieldGet(this, _PlaywrightScenarioStorage_replies, "f").values(); _d < _e.length; _d++) {
                            reply = _e[_d];
                            reply.reject(new browserObservationError_js_1.BrowserObservationError("capture_browser_scenario", "disconnected"));
                        }
                        __classPrivateFieldGet(this, _PlaywrightScenarioStorage_targets, "f").clear();
                        __classPrivateFieldGet(this, _PlaywrightScenarioStorage_replies, "f").clear();
                        __classPrivateFieldSet(this, _PlaywrightScenarioStorage_cleanupCompleted, true, "f");
                        if (stopLoadingFailure !== undefined)
                            throw stopLoadingFailure.cause;
                        return [2 /*return*/, { loadingStopped: __classPrivateFieldGet(this, _PlaywrightScenarioStorage_loadingStopped, "f") }];
                }
            });
        });
    };
    return PlaywrightScenarioStorage;
}());
exports.PlaywrightScenarioStorage = PlaywrightScenarioStorage;
_PlaywrightScenarioStorage_seeds = new WeakMap(), _PlaywrightScenarioStorage_initializedLocal = new WeakMap(), _PlaywrightScenarioStorage_initializedSession = new WeakMap(), _PlaywrightScenarioStorage_targets = new WeakMap(), _PlaywrightScenarioStorage_replies = new WeakMap(), _PlaywrightScenarioStorage_sourceUrl = new WeakMap(), _PlaywrightScenarioStorage_listeners = new WeakMap(), _PlaywrightScenarioStorage_sequence = new WeakMap(), _PlaywrightScenarioStorage_generation = new WeakMap(), _PlaywrightScenarioStorage_closed = new WeakMap(), _PlaywrightScenarioStorage_cleanupCompleted = new WeakMap(), _PlaywrightScenarioStorage_loadingStopped = new WeakMap(), _PlaywrightScenarioStorage_failure = new WeakMap(), _PlaywrightScenarioStorage_closePromise = new WeakMap(), _PlaywrightScenarioStorage_detachPromise = new WeakMap(), _PlaywrightScenarioStorage_rootInitialization = new WeakMap(), _PlaywrightScenarioStorage_work = new WeakMap(), _PlaywrightScenarioStorage_removeListeners = new WeakMap();
