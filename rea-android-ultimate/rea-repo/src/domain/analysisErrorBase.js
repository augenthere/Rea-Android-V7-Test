"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var _AnalysisError_cleanupPrimary, _AnalysisError_cleanupDependencies, _AnalysisError_cleanupDependents, _AnalysisError_ownedCleanupResources, _AnalysisError_cleanupResourceOwner;
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvedAnalysisError = exports.AnalysisError = void 0;
/** Stable tags exposed by safe analysis-error projections. */
var ANALYSIS_ERROR_TAGS = [
    "AnalysisProtocolError",
    "AnalysisInputError",
    "AnalysisAccessDeniedError",
    "AnalysisArtifactChangedError",
    "AnalysisOutputError",
    "AnalysisCapabilityUnavailableError",
    "AnalysisUnsupportedTargetError",
    "AnalysisCancelledError",
    "AnalysisTimeoutError",
    "AnalysisResourceConstraintError",
    "ProviderSelectionError",
    "ProviderAdapterError",
    "BrowserObservationError",
    "ArtifactOperationError",
    "ProcessCaptureError",
    "EvidenceIntegrityError",
    "EvidenceFileError",
    "UnknownRegistryError",
    "HopperTimeoutError",
    "HopperCancelledError",
    "HopperProtocolError",
    "HopperRemoteError",
    "HopperProcessError",
    "HopperStartError",
    "ConfigurationError",
    "NoBinaryOpenError",
    "BinaryTargetError",
];
/** Base class for expected analysis, provider, and session failures. */
var AnalysisError = /** @class */ (function (_super) {
    __extends(AnalysisError, _super);
    function AnalysisError(message, options) {
        var _a, _b;
        var _this = _super.call(this, message, options) || this;
        _AnalysisError_cleanupPrimary.set(_this, void 0);
        _AnalysisError_cleanupDependencies.set(_this, new Set());
        _AnalysisError_cleanupDependents.set(_this, []);
        _AnalysisError_ownedCleanupResources.set(_this, void 0);
        _AnalysisError_cleanupResourceOwner.set(_this, void 0);
        _this.userMessage = undefined;
        _this.userCategory = undefined;
        _this.executionFailure = undefined;
        _this.cleanupReport = undefined;
        __classPrivateFieldSet(_this, _AnalysisError_cleanupPrimary, options === null || options === void 0 ? void 0 : options.cleanupPrimary, "f");
        _this.diagnostics =
            (options === null || options === void 0 ? void 0 : options.diagnostics) === undefined
                ? undefined
                : structuredClone(options.diagnostics);
        _this.capturedOutput =
            (options === null || options === void 0 ? void 0 : options.capturedOutput) === undefined
                ? undefined
                : __assign({}, options.capturedOutput);
        _this.cleanup = options === null || options === void 0 ? void 0 : options.cleanup;
        _this.cleanupIncomplete = (options === null || options === void 0 ? void 0 : options.cleanup) !== undefined;
        __classPrivateFieldSet(_this, _AnalysisError_ownedCleanupResources, __spreadArray([], ((_b = (_a = options === null || options === void 0 ? void 0 : options.cleanup) === null || _a === void 0 ? void 0 : _a.resources) !== null && _b !== void 0 ? _b : []), true), "f");
        _this.partialObservation = options === null || options === void 0 ? void 0 : options.partialObservation;
        return _this;
    }
    Object.defineProperty(AnalysisError.prototype, "cleanupPrimary", {
        get: function () {
            return __classPrivateFieldGet(this, _AnalysisError_cleanupPrimary, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AnalysisError.prototype, "cleanupResources", {
        /** Live dependencies own current resource attribution; cleanup keeps history. */
        get: function () {
            var _a, _b;
            if (__classPrivateFieldGet(this, _AnalysisError_cleanupDependencies, "f").size === 0)
                return ((_b = (_a = __classPrivateFieldGet(this, _AnalysisError_cleanupResourceOwner, "f")) === null || _a === void 0 ? void 0 : _a.cleanupResources) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _AnalysisError_ownedCleanupResources, "f"));
            return __spreadArray([], new Set(__spreadArray([], __classPrivateFieldGet(this, _AnalysisError_cleanupDependencies, "f"), true).filter(function (dependency) { return dependency.cleanupIncomplete; })
                .flatMap(function (dependency) { return dependency.cleanupResources; })), true);
        },
        enumerable: false,
        configurable: true
    });
    /** Bind attribution only to the producer that owns the complete cleanup set. */
    AnalysisError.prototype.bindCleanupResourceOwner = function (owner) {
        __classPrivateFieldSet(this, _AnalysisError_cleanupResourceOwner, owner, "f");
        return this;
    };
    /** Initialize resource facts supplied by a more specific error producer. */
    AnalysisError.prototype.setCleanupResources = function (resources) {
        __classPrivateFieldSet(this, _AnalysisError_ownedCleanupResources, __spreadArray([], resources, true), "f");
    };
    /** Retain a later lifecycle failure without replacing the original typed error. */
    AnalysisError.prototype.retainSecondaryFailure = function (failure, diagnostics) {
        // Secondary resources remain owned by their cleanup lifecycle; preserve
        // the primary error's live cleanup status and original output.
        Object.assign(this, {
            diagnostics: structuredClone(__assign(__assign({}, this.diagnostics), diagnostics)),
            cause: new AggregateError(this.cause === undefined ? [failure] : [this.cause, failure], "Analysis failed and a later lifecycle operation also failed.", { cause: this.cause }),
        });
        return this;
    };
    /** Keep a composed error incomplete until all explicitly owned source errors resolve. */
    AnalysisError.prototype.bindCleanupDependencies = function (dependencies) {
        for (var _i = 0, dependencies_1 = dependencies; _i < dependencies_1.length; _i++) {
            var dependency = dependencies_1[_i];
            if (!dependency.cleanupIncomplete ||
                __classPrivateFieldGet(this, _AnalysisError_cleanupDependencies, "f").has(dependency))
                continue;
            __classPrivateFieldGet(this, _AnalysisError_cleanupDependencies, "f").add(dependency);
            __classPrivateFieldSet(dependency, _AnalysisError_cleanupDependents, __spreadArray(__spreadArray([], __classPrivateFieldGet(dependency, _AnalysisError_cleanupDependents, "f").filter(function (reference) { return reference.deref() !== undefined; }), true), [
                new WeakRef(this),
            ], false), "f");
        }
        if (__classPrivateFieldGet(this, _AnalysisError_cleanupDependencies, "f").size === 0)
            this.resolveCleanup();
        return this;
    };
    /** Clear live cleanup status only after its owning resource confirms retry success. */
    AnalysisError.prototype.resolveCleanup = function () {
        var _a;
        if (__spreadArray([], __classPrivateFieldGet(this, _AnalysisError_cleanupDependencies, "f"), true).some(function (dependency) { return dependency.cleanupIncomplete; }))
            return this;
        __classPrivateFieldGet(this, _AnalysisError_cleanupDependencies, "f").clear();
        this.cleanupIncomplete = false;
        for (var _i = 0, _b = __classPrivateFieldGet(this, _AnalysisError_cleanupDependents, "f"); _i < _b.length; _i++) {
            var reference = _b[_i];
            (_a = reference.deref()) === null || _a === void 0 ? void 0 : _a.resolveCleanup();
        }
        __classPrivateFieldSet(this, _AnalysisError_cleanupDependents, [], "f");
        return this;
    };
    /** Retain a completed observation when a later step fails. */
    AnalysisError.prototype.retainPartialObservation = function (observation) {
        var _a;
        (_a = this.partialObservation) !== null && _a !== void 0 ? _a : (this.partialObservation = observation);
        return this;
    };
    return AnalysisError;
}(Error));
exports.AnalysisError = AnalysisError;
_AnalysisError_cleanupPrimary = new WeakMap(), _AnalysisError_cleanupDependencies = new WeakMap(), _AnalysisError_cleanupDependents = new WeakMap(), _AnalysisError_ownedCleanupResources = new WeakMap(), _AnalysisError_cleanupResourceOwner = new WeakMap();
/** Confirmed cleanup reveals the typed primary; unresolved ownership stays visible. */
var resolvedAnalysisError = function (error) {
    while (!error.cleanupIncomplete && error.cleanupPrimary !== undefined)
        error = error.cleanupPrimary;
    return error;
};
exports.resolvedAnalysisError = resolvedAnalysisError;
