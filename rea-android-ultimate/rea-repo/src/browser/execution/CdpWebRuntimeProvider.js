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
var _CdpWebRuntimeProvider_owner;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpWebRuntimeProvider = void 0;
var zod_1 = require("zod");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var result_js_1 = require("../../domain/result.js");
var webExecution_js_1 = require("../../domain/webExecution.js");
var webEventListeners_js_1 = require("../../domain/webEventListeners.js");
var providerIdentities_js_1 = require("../providerIdentities.js");
var CdpTargetSessionOwner_js_1 = require("../CdpTargetSessionOwner.js");
var CdpRuntimeSession_js_1 = require("./CdpRuntimeSession.js");
var CdpRuntimeSources_js_1 = require("./CdpRuntimeSources.js");
var CdpExecutionCapture_js_1 = require("./CdpExecutionCapture.js");
var CdpEventListeners_js_1 = require("./CdpEventListeners.js");
/** Native CDP integration with distinct inspection/instrumentation authority and confirmed cleanup. */
var CdpWebRuntimeProvider = /** @class */ (function () {
    function CdpWebRuntimeProvider() {
        _CdpWebRuntimeProvider_owner.set(this, new CdpTargetSessionOwner_js_1.CdpTargetSessionOwner());
    }
    CdpWebRuntimeProvider.prototype.close = function () {
        return __classPrivateFieldGet(this, _CdpWebRuntimeProvider_owner, "f").close();
    };
    /** Identify this adapter independently of the captured browser version. */
    CdpWebRuntimeProvider.prototype.identity = function () {
        return providerIdentities_js_1.CDP_BROWSER_PROVIDER_IDENTITY;
    };
    /** Observe one instrumented window while preserving the externally owned page. */
    CdpWebRuntimeProvider.prototype.observeExecution = function (input, options) {
        if (options === void 0) { options = {}; }
        return this.run(input, "observe_web_execution", options, webExecution_js_1.webExecutionSchema, function (sources) { return (0, CdpExecutionCapture_js_1.captureWebExecution)(input, sources); });
    };
    /** Inspect one selected node's registered callback locations. */
    CdpWebRuntimeProvider.prototype.inspectEventListeners = function (input, options) {
        if (options === void 0) { options = {}; }
        var group = (0, CdpEventListeners_js_1.eventListenerObjectGroup)();
        return this.run(input, "inspect_web_event_listeners", options, webEventListeners_js_1.webEventListenersSchema, function (sources) { return (0, CdpEventListeners_js_1.captureWebEventListeners)(input, sources, group); }, group);
    };
    CdpWebRuntimeProvider.prototype.run = function (input, operation, options, schema, capture, group) {
        return __awaiter(this, void 0, void 0, function () {
            var session, result, _a, _b, _c, cause_1, failure;
            var _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        _f.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, CdpRuntimeSession_js_1.CdpRuntimeSession.open(input, operation, options, __classPrivateFieldGet(this, _CdpWebRuntimeProvider_owner, "f"))];
                    case 1:
                        session = _f.sent();
                        _a = result_js_1.ok;
                        _c = (_b = schema).parse;
                        return [4 /*yield*/, capture(new CdpRuntimeSources_js_1.CdpRuntimeSources(session))];
                    case 2:
                        result = _a.apply(void 0, [_c.apply(_b, [_f.sent()])]);
                        return [3 /*break*/, 4];
                    case 3:
                        cause_1 = _f.sent();
                        result = (0, result_js_1.err)(cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_1
                            : cause_1 instanceof zod_1.z.ZodError
                                ? new analysisErrorCore_js_1.AnalysisOutputError(operation, cause_1.message)
                                : new providerAdapterError_js_1.ProviderAdapterError(this.identity().id, operation, {
                                    cause: cause_1,
                                }));
                        return [3 /*break*/, 4];
                    case 4:
                        if (!(session !== undefined)) return [3 /*break*/, 6];
                        return [4 /*yield*/, session.close(result.ok ? undefined : result.error, group)];
                    case 5:
                        failure = _f.sent();
                        if (failure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(result.ok
                                    ? ((_d = options.signal) === null || _d === void 0 ? void 0 : _d.aborted) === true
                                        ? (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                                            cause: options.signal.reason,
                                            partialObservation: result.value,
                                        }), failure, operation)
                                        : failure.retainPartialObservation(result.value)
                                    : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, failure, operation))];
                        _f.label = 6;
                    case 6:
                        if (result.ok && ((_e = options.signal) === null || _e === void 0 ? void 0 : _e.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                                    cause: options.signal.reason,
                                    partialObservation: result.value,
                                }))];
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return CdpWebRuntimeProvider;
}());
exports.CdpWebRuntimeProvider = CdpWebRuntimeProvider;
_CdpWebRuntimeProvider_owner = new WeakMap();
