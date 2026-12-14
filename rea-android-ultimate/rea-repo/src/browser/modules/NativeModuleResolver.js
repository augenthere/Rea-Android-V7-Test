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
var _NativeModuleResolver_instances, _NativeModuleResolver_tail, _NativeModuleResolver_closing, _NativeModuleResolver_closePromise, _NativeModuleResolver_pendingBrowser, _NativeModuleResolver_resolve, _NativeModuleResolver_closedError, _NativeModuleResolver_retryCleanup;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NativeModuleResolver = void 0;
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../../domain/browserObservationError.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var result_js_1 = require("../../domain/result.js");
var webModuleTrace_js_1 = require("../../domain/webModuleTrace.js");
var ProviderDeadline_js_1 = require("../../process/ProviderDeadline.js");
var OPERATION = "trace_web_module_imports";
var TIMEOUT_MS = 20000;
var reportSchema = zod_1.z.strictObject({
    importer_url: zod_1.z.string(),
    entries: zod_1.z.array(zod_1.z.strictObject({
        specifier: zod_1.z.string(),
        resolution: webModuleTrace_js_1.webModuleResolutionSchema,
    })),
});
var launch = function (options) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
    switch (_a.label) {
        case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("playwright-core"); })];
        case 1: return [2 /*return*/, (_a.sent()).chromium.launch(options)];
    }
}); }); };
/** Use native import.meta.resolve in an owned context with locally fulfilled requests. */
var NativeModuleResolver = /** @class */ (function () {
    function NativeModuleResolver(environment, launcher) {
        if (launcher === void 0) { launcher = launch; }
        _NativeModuleResolver_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        _NativeModuleResolver_tail.set(this, Promise.resolve());
        _NativeModuleResolver_closing.set(this, false);
        _NativeModuleResolver_closePromise.set(this, void 0);
        _NativeModuleResolver_pendingBrowser.set(this, void 0);
    }
    NativeModuleResolver.prototype.resolve = function (input, options) {
        var _this = this;
        if (__classPrivateFieldGet(this, _NativeModuleResolver_closing, "f"))
            return Promise.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _NativeModuleResolver_instances, "m", _NativeModuleResolver_closedError).call(this)));
        var operation = __classPrivateFieldGet(this, _NativeModuleResolver_tail, "f").then(function () {
            return __classPrivateFieldGet(_this, _NativeModuleResolver_closing, "f") ? (0, result_js_1.err)(__classPrivateFieldGet(_this, _NativeModuleResolver_instances, "m", _NativeModuleResolver_closedError).call(_this)) : __classPrivateFieldGet(_this, _NativeModuleResolver_instances, "m", _NativeModuleResolver_resolve).call(_this, input, options);
        });
        __classPrivateFieldSet(this, _NativeModuleResolver_tail, operation.then(function () { return undefined; }, function () { return undefined; }), "f");
        return operation;
    };
    NativeModuleResolver.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _NativeModuleResolver_closing, true, "f");
                __classPrivateFieldSet(this, _NativeModuleResolver_closePromise, (_a = __classPrivateFieldGet(this, _NativeModuleResolver_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _NativeModuleResolver_tail, "f")
                    .then(function () { return __awaiter(_this, void 0, void 0, function () {
                    var failure;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _NativeModuleResolver_instances, "m", _NativeModuleResolver_retryCleanup).call(this)];
                            case 1:
                                failure = _a.sent();
                                if (failure !== undefined)
                                    throw failure;
                                return [2 /*return*/];
                        }
                    });
                }); })
                    .catch(function (cause) {
                    __classPrivateFieldSet(_this, _NativeModuleResolver_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _NativeModuleResolver_closePromise, "f")];
            });
        });
    };
    return NativeModuleResolver;
}());
exports.NativeModuleResolver = NativeModuleResolver;
_NativeModuleResolver_tail = new WeakMap(), _NativeModuleResolver_closing = new WeakMap(), _NativeModuleResolver_closePromise = new WeakMap(), _NativeModuleResolver_pendingBrowser = new WeakMap(), _NativeModuleResolver_instances = new WeakSet(), _NativeModuleResolver_resolve = function _NativeModuleResolver_resolve(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, executable, deadline, browser, cleanup, close, onAbort, result, _a, cause_1, cause_2, failure;
        var _this = this;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _NativeModuleResolver_instances, "m", _NativeModuleResolver_retryCleanup).call(this)];
                case 1:
                    pending = _d.sent();
                    if (pending !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(pending)];
                    executable = this.environment.REA_BROWSER_EXECUTABLE;
                    if (executable === undefined || !(0, node_path_1.isAbsolute)(executable))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("native-module-resolver", OPERATION, "missing_browser_executable", {
                                userMessage: "Provide an absolute REA_BROWSER_EXECUTABLE for a caller-supplied Chromium browser supporting import.meta.resolve. REA installs no browser.",
                            }))];
                    deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(TIMEOUT_MS, options === null || options === void 0 ? void 0 : options.signal);
                    close = function () {
                        if (cleanup === undefined && browser !== undefined) {
                            var owned_1 = browser;
                            cleanup = Promise.resolve().then(function () { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, owned_1.close()];
                                        case 1:
                                            _a.sent();
                                            __classPrivateFieldSet(this, _NativeModuleResolver_pendingBrowser, undefined, "f");
                                            return [2 /*return*/];
                                    }
                                });
                            }); });
                        }
                        return cleanup !== null && cleanup !== void 0 ? cleanup : Promise.resolve();
                    };
                    onAbort = function () {
                        if (browser !== undefined) {
                            var pending_1 = close();
                            void pending_1.catch(function () { return undefined; });
                        }
                    };
                    deadline.signal.addEventListener("abort", onAbort, { once: true });
                    _d.label = 2;
                case 2:
                    _d.trys.push([2, 5, 6, 7]);
                    deadline.signal.throwIfAborted();
                    return [4 /*yield*/, this.launcher({
                            executablePath: executable,
                            headless: true,
                            timeout: Math.max(1, deadline.remainingMs()),
                            handleSIGINT: false,
                            handleSIGTERM: false,
                            handleSIGHUP: false,
                            args: __spreadArray([
                                "--disable-dev-shm-usage",
                                "--disable-background-networking",
                                "--renderer-process-limit=1",
                                "--js-flags=--max-old-space-size=128"
                            ], (this.environment.REA_BROWSER_NO_SANDBOX === "true"
                                ? ["--no-sandbox"]
                                : []), true),
                        })];
                case 3:
                    browser = _d.sent();
                    __classPrivateFieldSet(this, _NativeModuleResolver_pendingBrowser, browser, "f");
                    deadline.signal.throwIfAborted();
                    _a = result_js_1.ok;
                    return [4 /*yield*/, resolveInBrowser(browser, input, deadline, executable)];
                case 4:
                    result = _a.apply(void 0, [_d.sent()]);
                    return [3 /*break*/, 7];
                case 5:
                    cause_1 = _d.sent();
                    result = (0, result_js_1.err)(deadline.interruption === "cancelled"
                        ? new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION)
                        : deadline.interruption === "timeout"
                            ? new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, TIMEOUT_MS)
                            : cause_1 instanceof analysisErrorCore_js_1.AnalysisOutputError ||
                                cause_1 instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError ||
                                cause_1 instanceof browserObservationError_js_1.BrowserObservationError
                                ? cause_1
                                : new providerAdapterError_js_1.ProviderAdapterError("native-module-resolver", OPERATION, {
                                    cause: cause_1,
                                    diagnostics: {
                                        executable: executable,
                                        error_message: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                                    },
                                }));
                    return [3 /*break*/, 7];
                case 6:
                    deadline.signal.removeEventListener("abort", onAbort);
                    deadline.dispose();
                    return [7 /*endfinally*/];
                case 7:
                    _d.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, close()];
                case 8:
                    _d.sent();
                    return [3 /*break*/, 10];
                case 9:
                    cause_2 = _d.sent();
                    failure = cleanupFailure(cause_2, result.ok ? result.value.rawResult : undefined);
                    return [2 /*return*/, (0, result_js_1.err)(result.ok
                            ? failure
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, failure, OPERATION))];
                case 10:
                    if (result.ok && ((_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.aborted))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    return [2 /*return*/, result];
            }
        });
    });
}, _NativeModuleResolver_closedError = function _NativeModuleResolver_closedError() {
    return new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", {
        detail: "Native module resolver is closing.",
    });
}, _NativeModuleResolver_retryCleanup = function _NativeModuleResolver_retryCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var browser, cause_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    browser = __classPrivateFieldGet(this, _NativeModuleResolver_pendingBrowser, "f");
                    if (browser === undefined)
                        return [2 /*return*/, undefined];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, browser.close()];
                case 2:
                    _a.sent();
                    __classPrivateFieldSet(this, _NativeModuleResolver_pendingBrowser, undefined, "f");
                    return [2 /*return*/, undefined];
                case 3:
                    cause_3 = _a.sent();
                    return [2 /*return*/, cleanupFailure(cause_3)];
                case 4: return [2 /*return*/];
            }
        });
    });
};
var resolveInBrowser = function (browser, input, deadline, executable) { return __awaiter(void 0, void 0, void 0, function () {
    var context, page, diagnostics, diagnosticBytes, requests, importerUrl, documentUrl, transportUrl, stubSent, unsupported, raw, failure, parsed, engine;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, browser.newContext({
                    serviceWorkers: "block",
                    acceptDownloads: false,
                })];
            case 1:
                context = _a.sent();
                return [4 /*yield*/, context.newPage()];
            case 2:
                page = _a.sent();
                diagnostics = [];
                diagnosticBytes = 0;
                page.on("console", function (message) {
                    var text = message.text();
                    diagnosticBytes += Buffer.byteLength(text);
                    if (diagnosticBytes <= 1024 * 1024)
                        diagnostics.push("".concat(message.type(), ": ").concat(text));
                });
                requests = [];
                importerUrl = new URL(input.importerUrl).href;
                documentUrl = new URL("/.rea-module-resolver/document", importerUrl)
                    .href;
                transportUrl = new URL(importerUrl);
                transportUrl.hash = "";
                stubSent = false;
                return [4 /*yield*/, context.route("**/*", function (route) { return __awaiter(void 0, void 0, void 0, function () {
                        var request;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    request = route.request();
                                    if (!(request.resourceType() === "document" &&
                                        request.url() === documentUrl.split("#")[0])) return [3 /*break*/, 2];
                                    requests.push({
                                        url: request.url(),
                                        resource_type: "document",
                                        effect: "fulfilled",
                                    });
                                    return [4 /*yield*/, route.fulfill({
                                            status: 200,
                                            contentType: "text/html",
                                            body: "<!doctype html>".concat(input.importMap === null ? "" : "<base href=\"".concat(htmlAttribute(new URL(input.importMap.baseUrl).href), "\"><script type=\"importmap\">").concat(scriptJson(input.importMap.value), "</script>")),
                                        })];
                                case 1:
                                    _a.sent();
                                    return [3 /*break*/, 6];
                                case 2:
                                    if (!(!stubSent &&
                                        request.resourceType() === "script" &&
                                        request.url() === transportUrl.href)) return [3 /*break*/, 4];
                                    stubSent = true;
                                    requests.push({
                                        url: request.url(),
                                        resource_type: "script",
                                        effect: "fulfilled",
                                    });
                                    return [4 /*yield*/, route.fulfill({
                                            status: 200,
                                            contentType: "text/javascript",
                                            headers: { "Access-Control-Allow-Origin": "*" },
                                            body: "if (typeof import.meta.resolve !== \"function\") {globalThis.__reaModuleUnsupported = true;} else {globalThis.__reaModuleResult = {importer_url: import.meta.url, entries: ".concat(scriptJson(input.specifiers), ".map(specifier => {try {return {specifier, resolution: {state: \"resolved\", url: import.meta.resolve(specifier)}}} catch (error) {return {specifier, resolution: {state: \"rejected\", message: String(error)}}}})};}"),
                                        })];
                                case 3:
                                    _a.sent();
                                    return [3 /*break*/, 6];
                                case 4:
                                    requests.push({
                                        url: request.url(),
                                        resource_type: request.resourceType(),
                                        effect: "blocked",
                                    });
                                    return [4 /*yield*/, route.abort()];
                                case 5:
                                    _a.sent();
                                    _a.label = 6;
                                case 6: return [2 /*return*/];
                            }
                        });
                    }); })];
            case 3:
                _a.sent();
                return [4 /*yield*/, page.goto(documentUrl, {
                        timeout: Math.max(1, deadline.remainingMs()),
                    })];
            case 4:
                _a.sent();
                return [4 /*yield*/, page.evaluate("{const script = document.createElement(\"script\"); script.type = \"module\"; script.src = ".concat(scriptJson(importerUrl), "; script.onerror = () => {globalThis.__reaModuleFailure = \"Trusted resolver stub could not be loaded in the selected context.\";}; document.head.append(script);}"))];
            case 5:
                _a.sent();
                return [4 /*yield*/, page.waitForFunction(function () {
                        return Reflect.has(globalThis, "__reaModuleResult") ||
                            Reflect.has(globalThis, "__reaModuleUnsupported") ||
                            Reflect.has(globalThis, "__reaModuleFailure");
                    }, undefined, { timeout: Math.max(1, deadline.remainingMs()) })];
            case 6:
                _a.sent();
                return [4 /*yield*/, page.evaluate(function () { return Reflect.get(globalThis, "__reaModuleUnsupported"); })];
            case 7:
                unsupported = _a.sent();
                if (unsupported === true)
                    throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("native-module-resolver", OPERATION, "native_resolution_unsupported", {
                        userMessage: "Configured Chromium ".concat(browser.version(), " does not supply import.meta.resolve; use a browser supporting native module resolution."),
                    });
                return [4 /*yield*/, page.evaluate(function () { return Reflect.get(globalThis, "__reaModuleResult"); })];
            case 8:
                raw = _a.sent();
                return [4 /*yield*/, page.evaluate(function () { return Reflect.get(globalThis, "__reaModuleFailure"); })];
            case 9:
                failure = _a.sent();
                if (typeof failure === "string")
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "".concat(failure, " Native diagnostics: ").concat(diagnostics.join("\n")));
                parsed = reportSchema.safeParse(raw);
                if (!parsed.success ||
                    parsed.data.importer_url !== importerUrl ||
                    parsed.data.entries.length !== input.specifiers.length ||
                    parsed.data.entries.some(function (entry, index) { return entry.specifier !== input.specifiers[index]; }))
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Native resolver report has invalid shape or does not match the selected importer/specifiers.");
                if (diagnosticBytes > 1024 * 1024)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "payload_limit");
                deadline.signal.throwIfAborted();
                engine = {
                    id: "chromium-native-module-resolver",
                    version: browser.version(),
                };
                return [2 /*return*/, {
                        engine: engine,
                        resolutions: parsed.data.entries.map(function (entry) { return entry.resolution; }),
                        diagnostics: diagnostics,
                        rawResult: jsonValue_js_1.jsonObjectSchema.parse({
                            native_report: parsed.data,
                            requests: requests,
                            diagnostics: diagnostics,
                            engine: engine,
                            executable_path: executable,
                        }),
                    }];
        }
    });
}); };
var cleanupFailure = function (cause, observation) {
    return new providerCleanupError_js_1.ProviderCleanupError("native-module-resolver", ["chromium-browser"], __assign({ reason: cause instanceof Error ? cause.message : String(cause) }, (observation === undefined
        ? {}
        : { partial_observation: observation })), { cause: cause, operation: OPERATION });
};
var scriptJson = function (value) {
    return JSON.stringify(value).replaceAll("<", "\\u003c");
};
var htmlAttribute = function (value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
};
