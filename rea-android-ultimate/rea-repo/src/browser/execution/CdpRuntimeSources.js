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
var _CdpRuntimeSources_contexts, _CdpRuntimeSources_changed, _CdpRuntimeSources_changedContexts, _CdpRuntimeSources_sources, _CdpRuntimeSources_retainedBytes, _CdpRuntimeSources_sourceBytes, _CdpRuntimeSources_failure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpRuntimeSources = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var browserObservation_js_1 = require("../../domain/browserObservation.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var webRuntime_js_1 = require("../../domain/webRuntime.js");
var CdpRuntimeProtocol_js_1 = require("./CdpRuntimeProtocol.js");
var scriptIdentitySchema = CdpRuntimeProtocol_js_1.runtimeScriptParsedSchema.pick({ scriptId: true });
var contextIdentitySchema = zod_1.z.object({
    context: CdpRuntimeProtocol_js_1.runtimeContextSchema.shape.context.pick({ id: true }),
});
/** Source ownership is proven by execution context/frame metadata, independently of URL aliases. */
var CdpRuntimeSources = /** @class */ (function () {
    function CdpRuntimeSources(session) {
        this.session = session;
        this.scripts = new Map();
        _CdpRuntimeSources_contexts.set(this, new Map());
        _CdpRuntimeSources_changed.set(this, new Set());
        _CdpRuntimeSources_changedContexts.set(this, new Set());
        _CdpRuntimeSources_sources.set(this, new Map());
        _CdpRuntimeSources_retainedBytes.set(this, 0);
        _CdpRuntimeSources_sourceBytes.set(this, 0);
        _CdpRuntimeSources_failure.set(this, void 0);
    }
    /** Subscribe before enabling Debugger; existing uncollected scripts are replayed by the producer. */
    CdpRuntimeSources.prototype.ingest = function (event, retainNewMetadata) {
        if (retainNewMetadata === void 0) { retainNewMetadata = true; }
        if (event.sessionId !== this.session.transport.sessionId ||
            __classPrivateFieldGet(this, _CdpRuntimeSources_failure, "f") !== undefined)
            return;
        try {
            if (event.method === "Runtime.executionContextCreated") {
                __classPrivateFieldSet(this, _CdpRuntimeSources_retainedBytes, __classPrivateFieldGet(this, _CdpRuntimeSources_retainedBytes, "f") + Buffer.byteLength(JSON.stringify(event.params)), "f");
                if (__classPrivateFieldGet(this, _CdpRuntimeSources_retainedBytes, "f") > webRuntime_js_1.WEB_RUNTIME_LIMITS.retainedEventBytes)
                    throw new Error("Context/script metadata exceeds the complete 8 MiB event budget.");
                var context = CdpRuntimeProtocol_js_1.runtimeContextSchema.parse(event.params).context;
                var previous = __classPrivateFieldGet(this, _CdpRuntimeSources_contexts, "f").get(context.id);
                if (previous !== undefined &&
                    JSON.stringify(previous) !== JSON.stringify(context)) {
                    __classPrivateFieldGet(this, _CdpRuntimeSources_changedContexts, "f").add(context.id);
                    for (var _i = 0, _a = __classPrivateFieldGet(this, _CdpRuntimeSources_sources, "f").values(); _i < _a.length; _i++) {
                        var item = _a[_i];
                        if (item.execution_context_id === context.id)
                            this.revalidate(item);
                    }
                }
                if (retainNewMetadata)
                    __classPrivateFieldGet(this, _CdpRuntimeSources_contexts, "f").set(context.id, context);
            }
            else if (event.method === "Debugger.scriptParsed") {
                __classPrivateFieldSet(this, _CdpRuntimeSources_retainedBytes, __classPrivateFieldGet(this, _CdpRuntimeSources_retainedBytes, "f") + Buffer.byteLength(JSON.stringify(event.params)), "f");
                if (__classPrivateFieldGet(this, _CdpRuntimeSources_retainedBytes, "f") > webRuntime_js_1.WEB_RUNTIME_LIMITS.retainedEventBytes)
                    throw new Error("Script metadata exceeds the complete 8 MiB event budget.");
                var script = CdpRuntimeProtocol_js_1.runtimeScriptParsedSchema.parse(event.params);
                var previous = this.scripts.get(script.scriptId);
                if (previous !== undefined &&
                    JSON.stringify(previous) !== JSON.stringify(script)) {
                    __classPrivateFieldGet(this, _CdpRuntimeSources_changed, "f").add(script.scriptId);
                    var retained = __classPrivateFieldGet(this, _CdpRuntimeSources_sources, "f").get(script.scriptId);
                    if (retained !== undefined)
                        this.revalidate(retained);
                }
                if (retainNewMetadata)
                    this.scripts.set(script.scriptId, script);
            }
        }
        catch (cause) {
            __classPrivateFieldSet(this, _CdpRuntimeSources_failure, new analysisErrorCore_js_1.AnalysisOutputError(this.session.operation, cause instanceof Error ? cause.message : String(cause)), "f");
        }
    };
    /** Producer parse/resource failures are surfaced outside the transport event callback. */
    CdpRuntimeSources.prototype.check = function () {
        if (__classPrivateFieldGet(this, _CdpRuntimeSources_failure, "f") !== undefined)
            throw __classPrivateFieldGet(this, _CdpRuntimeSources_failure, "f");
    };
    /** Frozen inventories still monitor known identities through asynchronous source reads. */
    CdpRuntimeSources.prototype.verifyKnownIdentity = function (event) {
        if (event.method === "Debugger.scriptParsed") {
            var id = scriptIdentitySchema.safeParse(event.params);
            if (id.success && this.scripts.has(id.data.scriptId))
                this.ingest(event, false);
        }
        else if (event.method === "Runtime.executionContextCreated") {
            var id = contextIdentitySchema.safeParse(event.params);
            if (id.success && __classPrivateFieldGet(this, _CdpRuntimeSources_contexts, "f").has(id.data.context.id))
                this.ingest(event, false);
        }
    };
    /** Only proven default worlds of the selected main frame establish website source ownership. */
    CdpRuntimeSources.prototype.belongsToDocument = function (scriptId) {
        var _a;
        var script = this.scripts.get(scriptId);
        if (script === undefined ||
            __classPrivateFieldGet(this, _CdpRuntimeSources_changed, "f").has(scriptId) ||
            __classPrivateFieldGet(this, _CdpRuntimeSources_changedContexts, "f").has(script.executionContextId))
            return false;
        var scriptContext = script.executionContextAuxData;
        var context = (_a = __classPrivateFieldGet(this, _CdpRuntimeSources_contexts, "f").get(script.executionContextId)) === null || _a === void 0 ? void 0 : _a.auxData;
        var worlds = [scriptContext, context];
        if (worlds.some(function (world) {
            return (world === null || world === void 0 ? void 0 : world.isDefault) === false ||
                ((world === null || world === void 0 ? void 0 : world.type) !== undefined && world.type !== "default");
        }) ||
            !worlds.some(function (world) { return (world === null || world === void 0 ? void 0 : world.isDefault) === true || (world === null || world === void 0 ? void 0 : world.type) === "default"; }))
            return false;
        var reported = scriptContext === null || scriptContext === void 0 ? void 0 : scriptContext.frameId;
        var contextFrame = context === null || context === void 0 ? void 0 : context.frameId;
        return ((reported === undefined ||
            contextFrame === undefined ||
            reported === contextFrame) &&
            (reported !== null && reported !== void 0 ? reported : contextFrame) === this.session.target.frame_id);
    };
    /** Retain complete script text and compute a digest distinct from the producer hash. */
    CdpRuntimeSources.prototype.read = function (scriptIds) {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, scriptId, script, owned, context, item, _b;
            var _c, _d, _e, _f, _g, _h;
            return __generator(this, function (_j) {
                switch (_j.label) {
                    case 0:
                        this.check();
                        _i = 0, _a = new Set(scriptIds);
                        _j.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 6];
                        scriptId = _a[_i];
                        if (__classPrivateFieldGet(this, _CdpRuntimeSources_sources, "f").has(scriptId))
                            return [3 /*break*/, 5];
                        script = this.scripts.get(scriptId);
                        owned = this.belongsToDocument(scriptId);
                        context = script === undefined
                            ? undefined
                            : __classPrivateFieldGet(this, _CdpRuntimeSources_contexts, "f").get(script.executionContextId);
                        item = {
                            script_id: scriptId,
                            url: this.sourceUrl(scriptId, (_c = script === null || script === void 0 ? void 0 : script.url) !== null && _c !== void 0 ? _c : ""),
                            execution_context_id: (_d = script === null || script === void 0 ? void 0 : script.executionContextId) !== null && _d !== void 0 ? _d : null,
                            reported_execution_context: context === undefined ? null : jsonValue_js_1.jsonObjectSchema.parse(context),
                            reported_script_context_aux_data: (script === null || script === void 0 ? void 0 : script.executionContextAuxData) === undefined
                                ? null
                                : jsonValue_js_1.jsonObjectSchema.parse(script.executionContextAuxData),
                            frame_id: owned ? this.session.target.frame_id : null,
                            producer_hash: (_e = script === null || script === void 0 ? void 0 : script.hash) !== null && _e !== void 0 ? _e : null,
                            source_map_url: (_f = script === null || script === void 0 ? void 0 : script.sourceMapURL) !== null && _f !== void 0 ? _f : null,
                            has_source_url: (_g = script === null || script === void 0 ? void 0 : script.hasSourceURL) !== null && _g !== void 0 ? _g : null,
                            language: (_h = script === null || script === void 0 ? void 0 : script.scriptLanguage) !== null && _h !== void 0 ? _h : null,
                            resource_start: script !== undefined
                                ? {
                                    line_number: script.startLine,
                                    column_number: script.startColumn,
                                }
                                : null,
                            source: {
                                state: "excluded",
                                reason: __classPrivateFieldGet(this, _CdpRuntimeSources_changed, "f").has(scriptId)
                                    ? "The script changed identity during observation; source attribution is unknown."
                                    : "Selected main-document default-world ownership was not established.",
                            },
                        };
                        if (!(owned && (script === null || script === void 0 ? void 0 : script.scriptLanguage) !== "WebAssembly")) return [3 /*break*/, 3];
                        _b = item;
                        return [4 /*yield*/, this.capture(scriptId)];
                    case 2:
                        _b.source = _j.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        if (owned)
                            item.source = {
                                state: "excluded",
                                reason: "WebAssembly bytecode is outside this JavaScript source operation.",
                            };
                        _j.label = 4;
                    case 4:
                        this.revalidate(item);
                        __classPrivateFieldGet(this, _CdpRuntimeSources_sources, "f").set(scriptId, item);
                        _j.label = 5;
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6:
                        this.check();
                        return [2 /*return*/, __spreadArray([], __classPrivateFieldGet(this, _CdpRuntimeSources_sources, "f").values(), true)];
                }
            });
        });
    };
    /** Resolve an exact producer script ID; URL equality is never an identity fallback. */
    CdpRuntimeSources.prototype.location = function (scriptId, url, line, column, functionName) {
        if (functionName === void 0) { functionName = null; }
        return {
            script_id: scriptId,
            url: url === null ? null : this.sourceUrl(scriptId, url),
            line_number: line,
            column_number: column,
            function_name: functionName,
            source_association: this.belongsToDocument(scriptId)
                ? "script_id"
                : "unknown",
        };
    };
    /** Declared script names are inert evidence; known resource URLs omit transport userinfo. */
    CdpRuntimeSources.prototype.sourceUrl = function (scriptId, url) {
        var _a;
        return !__classPrivateFieldGet(this, _CdpRuntimeSources_changed, "f").has(scriptId) &&
            ((_a = this.scripts.get(scriptId)) === null || _a === void 0 ? void 0 : _a.hasSourceURL) === false
            ? (0, browserObservation_js_1.sanitizeBrowserUrl)(url).url
            : url;
    };
    CdpRuntimeSources.prototype.revalidate = function (item) {
        if (item.frame_id === null || this.belongsToDocument(item.script_id))
            return;
        var previous = item.source.state === "unavailable"
            ? " Previous source read failure: ".concat(item.source.reason)
            : "";
        item.frame_id = null;
        item.source = {
            state: "excluded",
            reason: "The script or context changed identity during source collection; attribution is unknown.".concat(previous),
        };
    };
    CdpRuntimeSources.prototype.capture = function (scriptId) {
        return __awaiter(this, void 0, void 0, function () {
            var raw, cause_1, source, text, bytes;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.session.command("Debugger.getScriptSource", {
                                scriptId: scriptId,
                            })];
                    case 1:
                        raw = _c.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _c.sent();
                        if (((_a = this.session.options.signal) === null || _a === void 0 ? void 0 : _a.aborted) ||
                            !(cause_1 instanceof analysisErrorBase_js_1.AnalysisError))
                            throw cause_1;
                        return [2 /*return*/, {
                                state: "unavailable",
                                reason: (_b = cause_1.userMessage) !== null && _b !== void 0 ? _b : cause_1.message,
                            }];
                    case 3:
                        source = zod_1.z.object({ scriptSource: zod_1.z.string() }).safeParse(raw);
                        if (!source.success)
                            throw new analysisErrorCore_js_1.AnalysisOutputError(this.session.operation, "Debugger.getScriptSource returned malformed source text.");
                        text = source.data.scriptSource;
                        bytes = Buffer.byteLength(text);
                        __classPrivateFieldSet(this, _CdpRuntimeSources_sourceBytes, __classPrivateFieldGet(this, _CdpRuntimeSources_sourceBytes, "f") + bytes, "f");
                        if (__classPrivateFieldGet(this, _CdpRuntimeSources_sourceBytes, "f") > webRuntime_js_1.WEB_RUNTIME_LIMITS.sourceBytes)
                            throw new analysisErrorCore_js_1.AnalysisOutputError(this.session.operation, "Complete runtime source evidence exceeds its 32 MiB budget; no partial evidence is returned.");
                        return [2 /*return*/, {
                                state: "captured",
                                text: text,
                                sha256: (0, node_crypto_1.createHash)("sha256").update(text).digest("hex"),
                                utf8_bytes: bytes,
                                utf16_units: text.length,
                            }];
                }
            });
        });
    };
    return CdpRuntimeSources;
}());
exports.CdpRuntimeSources = CdpRuntimeSources;
_CdpRuntimeSources_contexts = new WeakMap(), _CdpRuntimeSources_changed = new WeakMap(), _CdpRuntimeSources_changedContexts = new WeakMap(), _CdpRuntimeSources_sources = new WeakMap(), _CdpRuntimeSources_retainedBytes = new WeakMap(), _CdpRuntimeSources_sourceBytes = new WeakMap(), _CdpRuntimeSources_failure = new WeakMap();
