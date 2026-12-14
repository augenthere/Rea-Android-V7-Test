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
var _LazyAnalysisProvider_instances, _LazyAnalysisProvider_providerIdentity, _LazyAnalysisProvider_capabilityDescriptors, _LazyAnalysisProvider_loadProvider, _LazyAnalysisProvider_provider, _LazyAnalysisProvider_load;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LazyAnalysisProvider = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var DeferredAnalysisClient_js_1 = require("../../providers/DeferredAnalysisClient.js");
/**
 * Preserve synchronous provider discovery while loading implementation modules
 * only when a target-bound client first executes.
 */
var LazyAnalysisProvider = /** @class */ (function () {
    function LazyAnalysisProvider(options) {
        _LazyAnalysisProvider_instances.add(this);
        _LazyAnalysisProvider_providerIdentity.set(this, void 0);
        _LazyAnalysisProvider_capabilityDescriptors.set(this, void 0);
        _LazyAnalysisProvider_loadProvider.set(this, void 0);
        _LazyAnalysisProvider_provider.set(this, void 0);
        __classPrivateFieldSet(this, _LazyAnalysisProvider_providerIdentity, options.identity, "f");
        __classPrivateFieldSet(this, _LazyAnalysisProvider_capabilityDescriptors, options.capabilities, "f");
        __classPrivateFieldSet(this, _LazyAnalysisProvider_loadProvider, options.load, "f");
    }
    /** Return source-declared provider identity without loading its implementation. */
    LazyAnalysisProvider.prototype.identity = function () {
        return __classPrivateFieldGet(this, _LazyAnalysisProvider_providerIdentity, "f");
    };
    /** Return source-declared capability metadata without loading its implementation. */
    LazyAnalysisProvider.prototype.capabilities = function () {
        return __classPrivateFieldGet(this, _LazyAnalysisProvider_capabilityDescriptors, "f");
    };
    /** Create a client whose implementation is loaded on first execution. */
    LazyAnalysisProvider.prototype.createClient = function (target, profile, context) {
        var _this = this;
        return new DeferredAnalysisClient_js_1.DeferredAnalysisClient(function (signal) { return __awaiter(_this, void 0, void 0, function () {
            var provider;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _LazyAnalysisProvider_instances, "m", _LazyAnalysisProvider_load).call(this)];
                    case 1:
                        provider = _a.sent();
                        if (signal.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError("create_analysis_client", {
                                cause: signal.reason,
                            });
                        return [2 /*return*/, provider.createClient(target, profile, context)];
                }
            });
        }); }, __classPrivateFieldGet(this, _LazyAnalysisProvider_providerIdentity, "f").id);
    };
    return LazyAnalysisProvider;
}());
exports.LazyAnalysisProvider = LazyAnalysisProvider;
_LazyAnalysisProvider_providerIdentity = new WeakMap(), _LazyAnalysisProvider_capabilityDescriptors = new WeakMap(), _LazyAnalysisProvider_loadProvider = new WeakMap(), _LazyAnalysisProvider_provider = new WeakMap(), _LazyAnalysisProvider_instances = new WeakSet(), _LazyAnalysisProvider_load = function _LazyAnalysisProvider_load() {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            __classPrivateFieldSet(this, _LazyAnalysisProvider_provider, (_a = __classPrivateFieldGet(this, _LazyAnalysisProvider_provider, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _LazyAnalysisProvider_loadProvider, "f").call(this).catch(function (cause) {
                __classPrivateFieldSet(_this, _LazyAnalysisProvider_provider, undefined, "f");
                throw cause;
            }), "f");
            return [2 /*return*/, __classPrivateFieldGet(this, _LazyAnalysisProvider_provider, "f")];
        });
    });
};
