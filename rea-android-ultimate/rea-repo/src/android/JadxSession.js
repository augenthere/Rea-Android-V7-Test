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
var _JadxSession_instances, _JadxSession_client, _JadxSession_loaded, _JadxSession_connected, _JadxSession_partialContext, _JadxSession_observedCalls, _JadxSession_serverName, _JadxSession_serverVersion, _JadxSession_engineVersion, _JadxSession_tools;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JadxSession = void 0;
var client_1 = require("@modelcontextprotocol/client");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var JadxAnalysis_js_1 = require("./JadxAnalysis.js");
var JadxMcpTransport_js_1 = require("./JadxMcpTransport.js");
var JadxProtocol_js_1 = require("./JadxProtocol.js");
var JadxRelease_js_1 = require("./JadxRelease.js");
/** One owned engine connection; its wire protocol stays inside the Android adapter. */
var JadxSession = /** @class */ (function () {
    function JadxSession(options, launcher) {
        _JadxSession_instances.add(this);
        _JadxSession_client.set(this, new client_1.Client({ name: "rea-android-adapter", version: "1" }));
        _JadxSession_loaded.set(this, void 0);
        _JadxSession_connected.set(this, false);
        _JadxSession_partialContext.set(this, void 0);
        _JadxSession_observedCalls.set(this, []);
        _JadxSession_serverName.set(this, null);
        _JadxSession_serverVersion.set(this, null);
        _JadxSession_engineVersion.set(this, null);
        this.transport = new JadxMcpTransport_js_1.JadxMcpTransport(options, launcher);
    }
    /** Analyze one admitted immutable APK, checking producer identity and selectors. */
    JadxSession.prototype.execute = function (context) {
        return __awaiter(this, void 0, void 0, function () {
            var request, target, snapshot, jarHash, signal, timeoutMs, abort, server, tools, runtime, _a, _b, loaded, _c, _d, _e, engine, result;
            var _this = this;
            var _f, _g, _h, _j, _k;
            return __generator(this, function (_l) {
                switch (_l.label) {
                    case 0:
                        request = context.request, target = context.target, snapshot = context.snapshot, jarHash = context.jarHash, signal = context.signal, timeoutMs = context.timeoutMs;
                        __classPrivateFieldSet(this, _JadxSession_partialContext, {
                            operation: request.operation,
                            selectedPath: request.input.path,
                            target: target,
                            jarHash: jarHash,
                            bridgeHash: context.bridgeHash,
                        }, "f");
                        __classPrivateFieldSet(this, _JadxSession_observedCalls, [], "f");
                        __classPrivateFieldSet(this, _JadxSession_serverName, null, "f");
                        __classPrivateFieldSet(this, _JadxSession_serverVersion, null, "f");
                        __classPrivateFieldSet(this, _JadxSession_engineVersion, null, "f");
                        abort = function () {
                            void _this.transport.close().catch(function () { return undefined; });
                        };
                        signal.addEventListener("abort", abort, { once: true });
                        _l.label = 1;
                    case 1:
                        _l.trys.push([1, , 9, 10]);
                        signal.throwIfAborted();
                        this.transport.beginOperation();
                        if (!!__classPrivateFieldGet(this, _JadxSession_connected, "f")) return [3 /*break*/, 3];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JadxSession_client, "f").connect(this.transport, { timeout: 30000 })];
                    case 2:
                        _l.sent();
                        __classPrivateFieldSet(this, _JadxSession_connected, true, "f");
                        _l.label = 3;
                    case 3:
                        server = __classPrivateFieldGet(this, _JadxSession_client, "f").getServerVersion();
                        __classPrivateFieldSet(this, _JadxSession_serverName, (_f = server === null || server === void 0 ? void 0 : server.name) !== null && _f !== void 0 ? _f : null, "f");
                        __classPrivateFieldSet(this, _JadxSession_serverVersion, (_g = server === null || server === void 0 ? void 0 : server.version) !== null && _g !== void 0 ? _g : null, "f");
                        if ((server === null || server === void 0 ? void 0 : server.name) !== JadxRelease_js_1.JADX_BRIDGE_IDENTITY.name ||
                            server.version !== JadxRelease_js_1.JADX_BRIDGE_IDENTITY.version)
                            throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", request.operation, "Expected ".concat(JadxRelease_js_1.JADX_BRIDGE_IDENTITY.name, " ").concat(JadxRelease_js_1.JADX_BRIDGE_IDENTITY.version, "; server reported ").concat((_h = server === null || server === void 0 ? void 0 : server.name) !== null && _h !== void 0 ? _h : "unknown", " ").concat((_j = server === null || server === void 0 ? void 0 : server.version) !== null && _j !== void 0 ? _j : "unknown", "."));
                        tools = __classPrivateFieldGet(this, _JadxSession_instances, "m", _JadxSession_tools).call(this, request, target, signal, timeoutMs);
                        _b = (_a = JadxProtocol_js_1.jadxRuntimeSchema).parse;
                        return [4 /*yield*/, tools.json("rea_jvm_status", {})];
                    case 4:
                        runtime = _b.apply(_a, [_l.sent()]);
                        __classPrivateFieldSet(this, _JadxSession_engineVersion, runtime.engine_reported_version, "f");
                        if (runtime.engine_reported_version !== JadxRelease_js_1.JADX_RELEASE.version)
                            throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", request.operation, "Expected engine ".concat(JadxRelease_js_1.JADX_RELEASE.version, "; JAR reported ").concat(runtime.engine_reported_version, "."));
                        if (!((_k = __classPrivateFieldGet(this, _JadxSession_loaded, "f")) !== null && _k !== void 0)) return [3 /*break*/, 5];
                        _c = _k;
                        return [3 /*break*/, 7];
                    case 5:
                        _e = (_d = JadxProtocol_js_1.jadxLoadSchema).parse;
                        return [4 /*yield*/, tools.json("load_apk", {
                                path: snapshot,
                                threads: 1,
                                resources: "full",
                            })];
                    case 6:
                        _c = _e.apply(_d, [_l.sent()]);
                        _l.label = 7;
                    case 7:
                        loaded = _c;
                        if (loaded.apk_path !== snapshot)
                            throw new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX loaded a different APK path than the admitted snapshot");
                        __classPrivateFieldSet(this, _JadxSession_loaded, loaded, "f");
                        engine = {
                            name: "jadx-headless-mcp",
                            version: runtime.engine_reported_version,
                            artifact_sha256: jarHash,
                            source_revision: jarHash === JadxRelease_js_1.JADX_RELEASE.sha256 ? JadxRelease_js_1.JADX_RELEASE.revision : null,
                            worker_count: 1,
                            heap_limit_mib: Math.floor(runtime.max_heap_bytes / (1024 * 1024)) || null,
                        };
                        return [4 /*yield*/, (0, JadxAnalysis_js_1.analyzeJadxRequest)(tools, request, loaded, engine)];
                    case 8:
                        result = _l.sent();
                        return [2 /*return*/, (0, AnalysisProvider_js_1.createAnalysisExecution)(result, JadxRelease_js_1.JADX_PROVIDER_IDENTITY, {
                                rawResult: {
                                    server: server,
                                    bridge_sha256: context.bridgeHash,
                                    jar_sha256: jarHash,
                                    loaded: loaded,
                                    calls: __classPrivateFieldGet(this, _JadxSession_observedCalls, "f"),
                                },
                                subject: target,
                                limitations: JadxRelease_js_1.JADX_LIMITATIONS,
                                locations: request.operation === "inspect_android_package"
                                    ? [{ kind: "artifact-path", path: "AndroidManifest.xml" }]
                                    : [],
                            })];
                    case 9:
                        signal.removeEventListener("abort", abort);
                        return [7 /*endfinally*/];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    /** Facts and upstream replies retained if a later request step fails. */
    JadxSession.prototype.partialObservation = function () {
        var context = __classPrivateFieldGet(this, _JadxSession_partialContext, "f");
        if (context === undefined)
            return undefined;
        return {
            provider_id: "jadx",
            operation: context.operation,
            target: {
                selected_path: context.selectedPath,
                path: context.target.path,
                sha256: context.target.sha256,
                format: "apk",
            },
            provider_facts: {
                jar_sha256: context.jarHash,
                bridge_sha256: context.bridgeHash,
                bridge_name: JadxRelease_js_1.JADX_BRIDGE_IDENTITY.name,
                bridge_version: JadxRelease_js_1.JADX_BRIDGE_IDENTITY.version,
                server_name: __classPrivateFieldGet(this, _JadxSession_serverName, "f"),
                server_version: __classPrivateFieldGet(this, _JadxSession_serverVersion, "f"),
                engine_version: __classPrivateFieldGet(this, _JadxSession_engineVersion, "f"),
            },
            calls: __classPrivateFieldGet(this, _JadxSession_observedCalls, "f"),
        };
    };
    /** Whether the selected Java runtime established the REA bridge protocol. */
    JadxSession.prototype.initialized = function () {
        return __classPrivateFieldGet(this, _JadxSession_connected, "f");
    };
    /** Join owned cleanup even if SDK connection teardown itself fails. */
    JadxSession.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, , 2, 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JadxSession_client, "f").close()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, this.transport.close()];
                    case 3:
                        _a.sent();
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    return JadxSession;
}());
exports.JadxSession = JadxSession;
_JadxSession_client = new WeakMap(), _JadxSession_loaded = new WeakMap(), _JadxSession_connected = new WeakMap(), _JadxSession_partialContext = new WeakMap(), _JadxSession_observedCalls = new WeakMap(), _JadxSession_serverName = new WeakMap(), _JadxSession_serverVersion = new WeakMap(), _JadxSession_engineVersion = new WeakMap(), _JadxSession_instances = new WeakSet(), _JadxSession_tools = function _JadxSession_tools(request, target, signal, timeoutMs) {
    var _this = this;
    var call = function (name, input) { return __awaiter(_this, void 0, void 0, function () {
        var response, observedResponse, call, envelope, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    signal.throwIfAborted();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JadxSession_client, "f").callTool({ name: name, arguments: input }, { timeout: timeoutMs, signal: signal })];
                case 1:
                    response = _a.sent();
                    observedResponse = jsonValue_js_1.jsonValueSchema.parse(response);
                    call = { operation: name, input: input, response: observedResponse };
                    __classPrivateFieldGet(this, _JadxSession_observedCalls, "f").push(call);
                    envelope = (0, JadxProtocol_js_1.parseJadxEnvelope)(response, request.operation);
                    if (envelope.failed) {
                        if (envelope.text.startsWith("{")) {
                            failure = JadxProtocol_js_1.jadxInputFailureSchema.safeParse((0, JadxProtocol_js_1.parseJadxJson)(envelope.text, request.operation));
                            if (failure.success)
                                throw new analysisErrorCore_js_1.AnalysisInputError(request.operation, undefined, [
                                    {
                                        path: [failure.data.field],
                                        reason: "invalid_value",
                                        message: failure.data.message,
                                    },
                                ]);
                        }
                        throw new providerAdapterError_js_1.ProviderAdapterError("jadx", request.operation, {
                            diagnostics: {
                                upstream_operation: name,
                                reason: envelope.text,
                                target_path: target.path,
                                target_sha256: target.sha256,
                            },
                        });
                    }
                    return [2 /*return*/, envelope.text];
            }
        });
    }); };
    return {
        text: call,
        json: function (name, input) { return __awaiter(_this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = JadxProtocol_js_1.parseJadxJson;
                    return [4 /*yield*/, call(name, input)];
                case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent(), request.operation])];
            }
        }); }); },
    };
};
