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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionProviderRouter = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var CompositeProvider_js_1 = require("./CompositeProvider.js");
/** Resolve one registry-selected deep provider and disjoint auxiliary families. */
var SessionProviderRouter = /** @class */ (function () {
    function SessionProviderRouter(registry, auxiliaryProviders, route) {
        this.registry = registry;
        this.auxiliaryProviders = auxiliaryProviders;
        this.route = route;
    }
    /** Create selection-aware routing while keeping auxiliary families disjoint. */
    SessionProviderRouter.selectable = function (registry, auxiliaryProviders) {
        var identities = __spreadArray(__spreadArray([], registry.identities(), true), auxiliaryProviders.map(function (provider) { return provider.identity(); }), true);
        assertUniqueProviderIds(identities);
        var auxiliaryOperations = assertDisjoint(auxiliaryProviders);
        for (var _i = 0, _a = registry.declaredOperations(); _i < _a.length; _i++) {
            var operation = _a[_i];
            if (auxiliaryOperations.has(operation))
                throw new TypeError("Deep and auxiliary providers both declare operation ".concat(operation));
        }
        var initialRoute = selectableRoute(auxiliaryProviders, undefined);
        return new SessionProviderRouter(registry, __spreadArray([], auxiliaryProviders, true), initialRoute);
    };
    /** Target-free routes and discovery metadata. */
    SessionProviderRouter.prototype.initialRoute = function () {
        return this.route;
    };
    /** Close provider owners not represented by the currently bound client. */
    SessionProviderRouter.prototype.closeOwnedResources = function () {
        return this.registry.closeOwnedResources();
    };
    /** Report retained candidate cleanup without performing cleanup work. */
    SessionProviderRouter.prototype.hasPendingOwnedResources = function () {
        return this.registry.hasPendingOwnedResources();
    };
    /** Resolve target routes before any provider client is created. */
    SessionProviderRouter.prototype.resolve = function (target, providerId, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var resolutionOptions, selected;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        resolutionOptions = signal === undefined ? undefined : { signal: signal };
                        return [4 /*yield*/, this.registry.select(target, providerId, resolutionOptions)];
                    case 1:
                        selected = _a.sent();
                        return [2 /*return*/, selected.ok
                                ? (0, result_js_1.ok)(selectableRoute(this.auxiliaryProviders, selected.value))
                                : selected];
                }
            });
        });
    };
    /** Candidate status authoritative for the active or target-free route. */
    SessionProviderRouter.prototype.candidateStatuses = function (route, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b;
            return __generator(this, function (_c) {
                return [2 /*return*/, ((_b = (_a = route.selection) === null || _a === void 0 ? void 0 : _a.candidates) !== null && _b !== void 0 ? _b : this.registry.candidates(undefined, signal === undefined ? {} : { signal: signal }))];
            });
        });
    };
    /** Produce exact candidate rejections for an intentionally unbound route. */
    SessionProviderRouter.prototype.unboundOperationError = function (operation, route) {
        if (route.binding !== null ||
            route.selection === undefined ||
            !this.registry.declaredOperations().includes(operation))
            return undefined;
        return this.registry.unboundOperationError(operation, route.selection);
    };
    return SessionProviderRouter;
}());
exports.SessionProviderRouter = SessionProviderRouter;
var selectableRoute = function (auxiliaryProviders, selection) {
    var _a, _b, _c, _d;
    var binding = (_a = selection === null || selection === void 0 ? void 0 : selection.binding) !== null && _a !== void 0 ? _a : null;
    var providers = __spreadArray(__spreadArray([], auxiliaryProviders, true), (binding === null ? [] : [binding.provider]), true);
    var provider = binding === null && providers.length === 1
        ? providers[0]
        : providers.length === 0
            ? undefined
            : new CompositeProvider_js_1.CompositeProvider(providers);
    var identity = (_b = provider === null || provider === void 0 ? void 0 : provider.identity()) !== null && _b !== void 0 ? _b : emptyProviderIdentity();
    // The binding attributes deep-provider capabilities to the resolved version.
    var capabilities = capabilityMap(__spreadArray(__spreadArray([], auxiliaryProviders.flatMap(function (auxiliary) { return auxiliary.capabilities(); }), true), ((_c = binding === null || binding === void 0 ? void 0 : binding.capabilities) !== null && _c !== void 0 ? _c : []), true));
    return {
        identity: identity,
        capabilities: capabilities,
        profile: (_d = binding === null || binding === void 0 ? void 0 : binding.profile) !== null && _d !== void 0 ? _d : null,
        binding: binding,
        selection: selection,
        createClient: function (target, context) {
            var _a;
            return (_a = provider === null || provider === void 0 ? void 0 : provider.createClient(target, binding === null || binding === void 0 ? void 0 : binding.profile, context)) !== null && _a !== void 0 ? _a : emptyClient(identity);
        },
    };
};
var emptyClient = function (identity) { return ({
    execute: function (operation) {
        return operation === "health"
            ? Promise.resolve((0, result_js_1.ok)({
                result: null,
                rawResult: null,
                provider: identity,
                limitations: [],
                locations: [],
                subject: null,
            }))
            : Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(identity.id, operation, "operation is not declared by this provider set")));
    },
    close: function () { return Promise.resolve((0, result_js_1.ok)(null)); },
}); };
var emptyProviderIdentity = function () { return ({
    id: "composite:none",
    name: "REA composite analysis provider",
    version: null,
}); };
var capabilityMap = function (capabilities) {
    return new Map(capabilities.map(function (descriptor) { return [descriptor.operation, descriptor]; }));
};
var assertDisjoint = function (providers) {
    var routes = new Set();
    for (var _i = 0, providers_1 = providers; _i < providers_1.length; _i++) {
        var provider = providers_1[_i];
        for (var _a = 0, _b = provider.capabilities(); _a < _b.length; _a++) {
            var operation = _b[_a].operation;
            if (routes.has(operation))
                throw new TypeError("Multiple auxiliary providers declare operation ".concat(operation));
            routes.add(operation);
        }
    }
    return routes;
};
var assertUniqueProviderIds = function (identities) {
    var ids = new Set();
    for (var _i = 0, identities_1 = identities; _i < identities_1.length; _i++) {
        var identity = identities_1[_i];
        if (ids.has(identity.id))
            throw new TypeError("Duplicate configured provider ID: ".concat(identity.id));
        ids.add(identity.id);
    }
};
