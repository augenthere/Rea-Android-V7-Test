"use strict";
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
var _CdpExecutionCollection_unsubscribers, _CdpExecutionCollection_metadataOpen;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpExecutionCollection = void 0;
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var CdpTargetEvents_js_1 = require("../CdpTargetEvents.js");
var CdpExecutionWindow_js_1 = require("./CdpExecutionWindow.js");
var CdpRuntimeRequests_js_1 = require("./CdpRuntimeRequests.js");
/** Own source/request collection and failure subscriptions through a precise-sample cutoff. */
var CdpExecutionCollection = /** @class */ (function () {
    function CdpExecutionCollection(sources) {
        var _this = this;
        this.sources = sources;
        _CdpExecutionCollection_unsubscribers.set(this, void 0);
        _CdpExecutionCollection_metadataOpen.set(this, true);
        var session = sources.session;
        this.window = new CdpExecutionWindow_js_1.CdpExecutionWindow(session);
        this.requests = new CdpRuntimeRequests_js_1.CdpRuntimeRequests(sources);
        __classPrivateFieldSet(this, _CdpExecutionCollection_unsubscribers, [
            session.transport.connection.onEvent(function (event) {
                if (!(0, CdpTargetEvents_js_1.cdpTargetEventMatches)(event, session.transport.sessionId))
                    return;
                try {
                    if (__classPrivateFieldGet(_this, _CdpExecutionCollection_metadataOpen, "f") &&
                        (_this.window.reason === undefined ||
                            _this.window.reason === "window_elapsed"))
                        sources.ingest(event);
                    else if (_this.window.reason === "window_elapsed")
                        sources.verifyKnownIdentity(event);
                    if (_this.window.active)
                        _this.requests.ingest(event);
                    sources.check();
                    _this.requests.check();
                }
                catch (cause) {
                    _this.window.fail(cause instanceof analysisErrorBase_js_1.AnalysisError
                        ? cause
                        : new analysisErrorCore_js_1.AnalysisOutputError(session.operation, String(cause)));
                }
                _this.window.ingest(event);
            }),
            session.transport.connection.onDisconnect(function () {
                return _this.window.end("target_terminated");
            }),
            session.transport.connection.onProtocolFailure(function (error) {
                return _this.window.fail(error);
            }),
        ], "f");
    }
    /** Freeze metadata after receiving the final sample so source joins use one fixed inventory. */
    CdpExecutionCollection.prototype.freezeMetadata = function () {
        __classPrivateFieldSet(this, _CdpExecutionCollection_metadataOpen, false, "f");
        this.sources.check();
    };
    /** Remove every owned subscription and local timer on success, cancellation or failure. */
    CdpExecutionCollection.prototype.close = function () {
        __classPrivateFieldSet(this, _CdpExecutionCollection_metadataOpen, false, "f");
        this.window.dispose();
        for (var _i = 0, _a = __classPrivateFieldGet(this, _CdpExecutionCollection_unsubscribers, "f"); _i < _a.length; _i++) {
            var unsubscribe = _a[_i];
            unsubscribe();
        }
    };
    return CdpExecutionCollection;
}());
exports.CdpExecutionCollection = CdpExecutionCollection;
_CdpExecutionCollection_unsubscribers = new WeakMap(), _CdpExecutionCollection_metadataOpen = new WeakMap();
