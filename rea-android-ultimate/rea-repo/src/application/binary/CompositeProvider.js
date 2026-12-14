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
var _CompositeProvider_identity, _CompositeProvider_capabilities, _CompositeProvider_providerByOperation;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompositeProvider = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var analysisErrorProjection_js_1 = require("../../domain/analysisErrorProjection.js");
var result_js_1 = require("../../domain/result.js");
var AnalysisClientCleanup_js_1 = require("../../providers/AnalysisClientCleanup.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/** Synthetic identity for a deterministic provider set. */
var compositeProviderIdentity = function (identities) { return ({
    id: "composite:".concat(identities
        .map(function (_a) {
        var id = _a.id;
        return id;
    })
        .sort()
        .join("+")),
    name: "REA composite analysis provider",
    version: null,
}); };
var closeCompositeClients = function (identity, clients) {
    var completed = new Set();
    return function (options) { return __awaiter(void 0, void 0, void 0, function () {
        var outcomes, failures, failure, resources;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, Promise.all(__spreadArray([], clients.entries(), true).map(function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
                        var providerId, result;
                        var provider = _b[0], client = _b[1];
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    providerId = provider.identity().id;
                                    if (completed.has(client))
                                        return [2 /*return*/, { providerId: providerId, result: (0, result_js_1.ok)(null) }];
                                    return [4 /*yield*/, (0, AnalysisClientCleanup_js_1.closeAnalysisClient)(client, providerId, options)];
                                case 1:
                                    result = _c.sent();
                                    if (result.ok)
                                        completed.add(client);
                                    return [2 /*return*/, { providerId: providerId, result: result }];
                            }
                        });
                    }); }))];
                case 1:
                    outcomes = _a.sent();
                    failures = outcomes.flatMap(function (_a) {
                        var providerId = _a.providerId, result = _a.result;
                        return result.ok ? [] : [{ providerId: providerId, error: result.error }];
                    });
                    if (failures.length === 0)
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    if (failures.length === 1) {
                        failure = failures[0];
                        if (failure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(failure.error)];
                    }
                    resources = __spreadArray([], new Set(failures.flatMap(function (_a) {
                        var error = _a.error;
                        return error.cleanupResources;
                    })), true);
                    return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(identity.id, resources, {
                            reason: "Multiple composed provider clients could not be confirmed closed.",
                            failures: failures.map(function (_a) {
                                var providerId = _a.providerId, error = _a.error;
                                return (__assign({ provider_id: providerId, message: error.message, resources: __spreadArray([], error.cleanupResources, true) }, (error.diagnostics === undefined
                                    ? {}
                                    : { diagnostics: error.diagnostics })));
                            }),
                        }, {
                            remediationAction: __spreadArray([], new Set(failures.map(function (_a) {
                                var error = _a.error;
                                return (0, analysisErrorProjection_js_1.projectAnalysisError)(error).remediation.action;
                            })), true).join("\n"),
                            cause: new AggregateError(failures.map(function (_a) {
                                var error = _a.error;
                                return error;
                            }), "Composed provider cleanup failed."),
                        }).bindCleanupDependencies(failures
                            .map(function (_a) {
                            var error = _a.error;
                            return error;
                        })
                            .filter(function (error) { return error.cleanupIncomplete; })))];
            }
        });
    }); };
};
var executeCompositeHealth = function (identity, clients, options) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, clients_1, _a, provider, client, health, checked;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _i = 0, clients_1 = clients;
                _c.label = 1;
            case 1:
                if (!(_i < clients_1.length)) return [3 /*break*/, 4];
                _a = clients_1[_i], provider = _a[0], client = _a[1];
                health = (_b = client.operationHealthSnapshot) === null || _b === void 0 ? void 0 : _b.call(client);
                if (health !== undefined &&
                    health.state !== "idle" &&
                    health.state !== "busy")
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(provider.identity().id, "health", {
                            diagnostics: {
                                reason: "instantiated provider client is ".concat(health.state),
                            },
                        }))];
                return [4 /*yield*/, client.execute("health", {}, options)];
            case 2:
                checked = _c.sent();
                if (!checked.ok)
                    return [2 /*return*/, checked];
                _c.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, (0, result_js_1.ok)({
                    result: null,
                    rawResult: null,
                    provider: identity,
                    limitations: [],
                    locations: [],
                    subject: null,
                })];
        }
    });
}); };
/** Deterministically route disjoint operations without eagerly starting children. */
var CompositeProvider = /** @class */ (function () {
    function CompositeProvider(providers) {
        this.providers = providers;
        _CompositeProvider_identity.set(this, void 0);
        _CompositeProvider_capabilities.set(this, void 0);
        _CompositeProvider_providerByOperation.set(this, void 0);
        if (providers.length === 0)
            throw new RangeError("CompositeProvider requires at least one provider");
        __classPrivateFieldSet(this, _CompositeProvider_identity, Object.freeze(compositeProviderIdentity(providers.map(function (provider) { return provider.identity(); }))), "f");
        var routes = new Map();
        var capabilities = [];
        for (var _i = 0, providers_1 = providers; _i < providers_1.length; _i++) {
            var provider = providers_1[_i];
            for (var _a = 0, _b = provider.capabilities(); _a < _b.length; _a++) {
                var descriptor = _b[_a];
                if (routes.has(descriptor.operation))
                    throw new TypeError("Multiple providers declare operation ".concat(descriptor.operation));
                routes.set(descriptor.operation, provider);
                capabilities.push(descriptor);
            }
        }
        __classPrivateFieldSet(this, _CompositeProvider_providerByOperation, routes, "f");
        __classPrivateFieldSet(this, _CompositeProvider_capabilities, Object.freeze(capabilities.sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.operation, right.operation) ||
                (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.provider.id, right.provider.id);
        })), "f");
    }
    CompositeProvider.prototype.identity = function () {
        return __classPrivateFieldGet(this, _CompositeProvider_identity, "f");
    };
    CompositeProvider.prototype.capabilities = function () {
        return __classPrivateFieldGet(this, _CompositeProvider_capabilities, "f");
    };
    CompositeProvider.prototype.createClient = function (target, profile, context) {
        var _this = this;
        var clients = new Map();
        var clientFor = function (provider) {
            var existing = clients.get(provider);
            if (existing !== undefined)
                return existing;
            var created = provider.createClient(target, (profile === null || profile === void 0 ? void 0 : profile.provider.id) === provider.identity().id ? profile : undefined, context);
            clients.set(provider, created);
            return created;
        };
        var closed = false;
        var closeClients = closeCompositeClients(__classPrivateFieldGet(this, _CompositeProvider_identity, "f"), clients);
        var close = function (options) {
            closed = true;
            return closeClients(options);
        };
        return {
            executeIfReady: function (operation, parameters, options) {
                var _a, _b;
                var provider = __classPrivateFieldGet(_this, _CompositeProvider_providerByOperation, "f").get(operation);
                var client = provider === undefined || closed ? undefined : clients.get(provider);
                return ((_b = (_a = client === null || client === void 0 ? void 0 : client.executeIfReady) === null || _a === void 0 ? void 0 : _a.call(client, operation, parameters, options)) !== null && _b !== void 0 ? _b : Promise.resolve(undefined));
            },
            execute: function (operation, parameters, options) { return __awaiter(_this, void 0, void 0, function () {
                var provider;
                return __generator(this, function (_a) {
                    if (closed)
                        return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(__classPrivateFieldGet(this, _CompositeProvider_identity, "f").id, operation, {
                                diagnostics: { reason: "client_closed" },
                            }))];
                    if (operation === "health")
                        return [2 /*return*/, executeCompositeHealth(__classPrivateFieldGet(this, _CompositeProvider_identity, "f"), clients, options)];
                    provider = __classPrivateFieldGet(this, _CompositeProvider_providerByOperation, "f").get(operation);
                    return [2 /*return*/, provider === undefined
                            ? Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(__classPrivateFieldGet(this, _CompositeProvider_identity, "f").id, operation, "operation is not declared by this provider set")))
                            : clientFor(provider).execute(operation, parameters, options)];
                });
            }); },
            runtimeLineageSnapshots: function () {
                return __spreadArray([], clients.values(), true).flatMap(function (client) { var _a, _b; return (_b = (_a = client.runtimeLineageSnapshots) === null || _a === void 0 ? void 0 : _a.call(client)) !== null && _b !== void 0 ? _b : []; })
                    .sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.provider.id, right.provider.id);
                });
            },
            requestActivitySnapshots: function () {
                return __spreadArray([], clients.values(), true).flatMap(function (client) { var _a, _b; return (_b = (_a = client.requestActivitySnapshots) === null || _a === void 0 ? void 0 : _a.call(client)) !== null && _b !== void 0 ? _b : []; })
                    .sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.provider.id, right.provider.id);
                });
            },
            reuseReadiness: function () {
                if (closed)
                    return "blocked";
                var states = __spreadArray([], clients.values(), true).map(function (client) { var _a, _b; return (_b = (_a = client.reuseReadiness) === null || _a === void 0 ? void 0 : _a.call(client)) !== null && _b !== void 0 ? _b : "unknown"; });
                if (states.some(function (state) { return state === "blocked"; }))
                    return "blocked";
                return states.some(function (state) { return state === "unknown"; })
                    ? "unknown"
                    : "ready";
            },
            operationHealthSnapshot: function () {
                var snapshots = __spreadArray([], clients.values(), true).map(function (client) { var _a; return (_a = client.operationHealthSnapshot) === null || _a === void 0 ? void 0 : _a.call(client); });
                var failed = snapshots.find(function (snapshot) {
                    return snapshot !== undefined &&
                        (snapshot.state === "exited" ||
                            snapshot.state === "unreachable" ||
                            snapshot.state === "not_started");
                });
                if (failed !== undefined)
                    return failed;
                var nonIdle = snapshots.find(function (snapshot) { return snapshot !== undefined && snapshot.state !== "idle"; });
                if (nonIdle !== undefined)
                    return nonIdle;
                if (snapshots.some(function (snapshot) { return snapshot === undefined; }))
                    return undefined;
                return snapshots[0];
            },
            close: close,
        };
    };
    return CompositeProvider;
}());
exports.CompositeProvider = CompositeProvider;
_CompositeProvider_identity = new WeakMap(), _CompositeProvider_capabilities = new WeakMap(), _CompositeProvider_providerByOperation = new WeakMap();
