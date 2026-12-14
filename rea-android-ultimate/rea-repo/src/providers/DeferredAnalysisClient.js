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
var _DeferredAnalysisClient_creation, _DeferredAnalysisClient_providerId;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeferredAnalysisClient = void 0;
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var AnalysisClientCreation_js_1 = require("./AnalysisClientCreation.js");
/** Expose a closeable client before deferred prerequisite work starts. */
var DeferredAnalysisClient = /** @class */ (function () {
    function DeferredAnalysisClient(loadClient, providerId) {
        var _this = this;
        _DeferredAnalysisClient_creation.set(this, void 0);
        _DeferredAnalysisClient_providerId.set(this, void 0);
        this.executeIfReady = function (operation, parameters, options) {
            var _a, _b, _c;
            return (_c = (_b = (_a = __classPrivateFieldGet(_this, _DeferredAnalysisClient_creation, "f").readyClient) === null || _a === void 0 ? void 0 : _a.executeIfReady) === null || _b === void 0 ? void 0 : _b.call(_a, operation, parameters, options)) !== null && _c !== void 0 ? _c : Promise.resolve(undefined);
        };
        this.execute = function (operation, parameters, options) { return __awaiter(_this, void 0, void 0, function () {
            var loaded, cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").acquire(operation, options === null || options === void 0 ? void 0 : options.signal)];
                    case 1:
                        loaded = _a.sent();
                        if (!loaded.ok)
                            return [2 /*return*/, loaded];
                        if (__classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").readyClient !== loaded.value)
                            return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(__classPrivateFieldGet(this, _DeferredAnalysisClient_providerId, "f"), operation, {
                                    diagnostics: { reason: "client_closed" },
                                }))];
                        return [4 /*yield*/, loaded.value.execute(operation, parameters, options)];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        cause_1 = _a.sent();
                        if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                            return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(__classPrivateFieldGet(this, _DeferredAnalysisClient_providerId, "f"), operation, {
                                cause: cause_1,
                            }))];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        this.close = function (options) { return __classPrivateFieldGet(_this, _DeferredAnalysisClient_creation, "f").close(options); };
        __classPrivateFieldSet(this, _DeferredAnalysisClient_creation, new AnalysisClientCreation_js_1.AnalysisClientCreation(providerId, loadClient), "f");
        __classPrivateFieldSet(this, _DeferredAnalysisClient_providerId, providerId, "f");
    }
    DeferredAnalysisClient.prototype.runtimeLineageSnapshots = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = __classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").ownedClient) === null || _a === void 0 ? void 0 : _a.runtimeLineageSnapshots) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : [];
    };
    DeferredAnalysisClient.prototype.requestActivitySnapshots = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = __classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").ownedClient) === null || _a === void 0 ? void 0 : _a.requestActivitySnapshots) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : [];
    };
    DeferredAnalysisClient.prototype.reuseReadiness = function () {
        var _a, _b, _c;
        if (!__classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").reusable || __classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").readyClient === undefined)
            return "blocked";
        return (_c = (_b = (_a = __classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").readyClient).reuseReadiness) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : "unknown";
    };
    DeferredAnalysisClient.prototype.operationHealthSnapshot = function () {
        var _a, _b;
        return (_b = (_a = __classPrivateFieldGet(this, _DeferredAnalysisClient_creation, "f").ownedClient) === null || _a === void 0 ? void 0 : _a.operationHealthSnapshot) === null || _b === void 0 ? void 0 : _b.call(_a);
    };
    return DeferredAnalysisClient;
}());
exports.DeferredAnalysisClient = DeferredAnalysisClient;
_DeferredAnalysisClient_creation = new WeakMap(), _DeferredAnalysisClient_providerId = new WeakMap();
