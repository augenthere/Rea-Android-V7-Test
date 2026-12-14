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
var _CdpRuntimeRequests_bytes, _CdpRuntimeRequests_failure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpRuntimeRequests = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var browserObservation_js_1 = require("../../domain/browserObservation.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var webRuntime_js_1 = require("../../domain/webRuntime.js");
var CdpRuntimeProtocol_js_1 = require("./CdpRuntimeProtocol.js");
var CdpRuntimeInitiator_js_1 = require("./CdpRuntimeInitiator.js");
/** Join producer initiators by script ID while preserving unresolved async parent identities. */
var CdpRuntimeRequests = /** @class */ (function () {
    function CdpRuntimeRequests(sources) {
        this.sources = sources;
        this.items = [];
        this.excluded = 0;
        _CdpRuntimeRequests_bytes.set(this, 0);
        _CdpRuntimeRequests_failure.set(this, void 0);
    }
    /** Retain only armed-window requests from the selected main frame and selected origins. */
    CdpRuntimeRequests.prototype.ingest = function (event) {
        var _a, _b;
        if (event.method !== "Network.requestWillBeSent" ||
            __classPrivateFieldGet(this, _CdpRuntimeRequests_failure, "f") !== undefined)
            return;
        try {
            var request = CdpRuntimeProtocol_js_1.runtimeRequestSchema.parse(event.params);
            var url = (0, browserObservation_js_1.sanitizeBrowserUrl)(request.request.url);
            if (request.frameId !== this.sources.session.target.frame_id ||
                url.origin === null ||
                !this.sources.session.allowedOrigins.has(url.origin)) {
                this.excluded += 1;
                return;
            }
            __classPrivateFieldSet(this, _CdpRuntimeRequests_bytes, __classPrivateFieldGet(this, _CdpRuntimeRequests_bytes, "f") + Buffer.byteLength(JSON.stringify(event.params)), "f");
            if (__classPrivateFieldGet(this, _CdpRuntimeRequests_bytes, "f") > webRuntime_js_1.WEB_RUNTIME_LIMITS.retainedEventBytes)
                throw new Error("Request initiator evidence exceeds its complete 8 MiB event budget.");
            var callsites = [];
            var parents = [];
            var current = request.initiator.stack;
            while (current !== undefined) {
                var stack = CdpRuntimeProtocol_js_1.runtimeStackSchema.parse(current);
                for (var _i = 0, _c = stack.callFrames; _i < _c.length; _i++) {
                    var frame = _c[_i];
                    callsites.push(this.sources.location(frame.scriptId, frame.url, frame.lineNumber, frame.columnNumber, frame.functionName));
                }
                if (stack.parentId !== undefined)
                    parents.push({
                        id: stack.parentId.id,
                        debugger_id: (_a = stack.parentId.debuggerId) !== null && _a !== void 0 ? _a : null,
                    });
                current = stack.parent;
            }
            if (request.initiator.url !== undefined &&
                request.initiator.lineNumber !== undefined)
                callsites.push(this.sources.location("", (0, browserObservation_js_1.sanitizeBrowserUrl)(request.initiator.url).url, request.initiator.lineNumber, (_b = request.initiator.columnNumber) !== null && _b !== void 0 ? _b : null));
            this.items.push({
                request_id: request.requestId,
                url: url.url,
                method: request.request.method,
                timestamp_seconds: request.timestamp,
                initiator_type: request.initiator.type,
                reported_initiator: (0, CdpRuntimeInitiator_js_1.sanitizeRuntimeInitiator)(jsonValue_js_1.jsonObjectSchema.parse(request.initiator), this.sources),
                callsites: callsites,
                async_parent_ids: parents,
                causal_attribution: "unknown",
            });
        }
        catch (cause) {
            __classPrivateFieldSet(this, _CdpRuntimeRequests_failure, new analysisErrorCore_js_1.AnalysisOutputError(this.sources.session.operation, cause instanceof Error ? cause.message : String(cause)), "f");
        }
    };
    /** Preserve all repeated/redirect requests and bind callsites after metadata collection ends. */
    CdpRuntimeRequests.prototype.result = function () {
        var _this = this;
        this.check();
        return this.items.map(function (request) { return (__assign(__assign({}, request), { reported_initiator: (0, CdpRuntimeInitiator_js_1.sanitizeRuntimeInitiator)(jsonValue_js_1.jsonObjectSchema.parse(request.reported_initiator), _this.sources), callsites: request.callsites.map(function (site) {
                return _this.sources.location(site.script_id, site.url, site.line_number, site.column_number, site.function_name);
            }) })); });
    };
    /** Report malformed or oversized producer evidence without partial success. */
    CdpRuntimeRequests.prototype.check = function () {
        if (__classPrivateFieldGet(this, _CdpRuntimeRequests_failure, "f") !== undefined)
            throw __classPrivateFieldGet(this, _CdpRuntimeRequests_failure, "f");
    };
    return CdpRuntimeRequests;
}());
exports.CdpRuntimeRequests = CdpRuntimeRequests;
_CdpRuntimeRequests_bytes = new WeakMap(), _CdpRuntimeRequests_failure = new WeakMap();
