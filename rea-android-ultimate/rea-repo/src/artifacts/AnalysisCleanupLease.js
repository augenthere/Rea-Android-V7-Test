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
var _AnalysisCleanupLease_instances, _AnalysisCleanupLease_released, _AnalysisCleanupLease_errors, _AnalysisCleanupLease_groups, _AnalysisCleanupLease_resolveBoundErrors, _AnalysisCleanupLeaseGroup_error, _AnalysisCleanupLeaseGroup_pending;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalysisCleanupLeaseGroup = exports.AnalysisCleanupLease = void 0;
/** Link one resource's confirmed release to its originating analysis error. */
var AnalysisCleanupLease = /** @class */ (function () {
    function AnalysisCleanupLease(cleanup, resources) {
        _AnalysisCleanupLease_instances.add(this);
        this.cleanup = cleanup;
        _AnalysisCleanupLease_released.set(this, false);
        _AnalysisCleanupLease_errors.set(this, []);
        _AnalysisCleanupLease_groups.set(this, new Set());
        this.cleanupResources =
            resources === undefined ? undefined : __spreadArray([], resources, true);
    }
    Object.defineProperty(AnalysisCleanupLease.prototype, "released", {
        /** Whether this exact owner has confirmed release. */
        get: function () {
            return __classPrivateFieldGet(this, _AnalysisCleanupLease_released, "f");
        },
        enumerable: false,
        configurable: true
    });
    AnalysisCleanupLease.prototype.release = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, group;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _AnalysisCleanupLease_released, "f"))
                            return [2 /*return*/];
                        return [4 /*yield*/, this.cleanup()];
                    case 1:
                        _b.sent();
                        __classPrivateFieldSet(this, _AnalysisCleanupLease_released, true, "f");
                        __classPrivateFieldGet(this, _AnalysisCleanupLease_instances, "m", _AnalysisCleanupLease_resolveBoundErrors).call(this);
                        for (_i = 0, _a = __classPrivateFieldGet(this, _AnalysisCleanupLease_groups, "f"); _i < _a.length; _i++) {
                            group = _a[_i];
                            group.ownerReleased(this);
                        }
                        __classPrivateFieldGet(this, _AnalysisCleanupLease_groups, "f").clear();
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Binding can follow a concurrent retry that already confirmed release. */
    AnalysisCleanupLease.prototype.bindCleanupError = function (error) {
        if (__classPrivateFieldGet(this, _AnalysisCleanupLease_released, "f")) {
            error.resolveCleanup();
            return;
        }
        __classPrivateFieldSet(this, _AnalysisCleanupLease_errors, __spreadArray(__spreadArray([], __classPrivateFieldGet(this, _AnalysisCleanupLease_errors, "f").filter(function (reference) { return reference.deref() !== undefined; }), true), [
            new WeakRef(error),
        ], false), "f");
    };
    /** Bind one aggregate error to every exact lease in a failed retry set. */
    AnalysisCleanupLease.prototype.bindCleanupGroup = function (group) {
        if (__classPrivateFieldGet(this, _AnalysisCleanupLease_released, "f")) {
            group.ownerReleased(this);
            return;
        }
        for (var _i = 0, _a = __classPrivateFieldGet(this, _AnalysisCleanupLease_groups, "f"); _i < _a.length; _i++) {
            var retained = _a[_i];
            if (!retained.hasLiveError)
                __classPrivateFieldGet(this, _AnalysisCleanupLease_groups, "f").delete(retained);
        }
        __classPrivateFieldGet(this, _AnalysisCleanupLease_groups, "f").add(group);
    };
    return AnalysisCleanupLease;
}());
exports.AnalysisCleanupLease = AnalysisCleanupLease;
_AnalysisCleanupLease_released = new WeakMap(), _AnalysisCleanupLease_errors = new WeakMap(), _AnalysisCleanupLease_groups = new WeakMap(), _AnalysisCleanupLease_instances = new WeakSet(), _AnalysisCleanupLease_resolveBoundErrors = function _AnalysisCleanupLease_resolveBoundErrors() {
    var _a;
    for (var _i = 0, _b = __classPrivateFieldGet(this, _AnalysisCleanupLease_errors, "f"); _i < _b.length; _i++) {
        var reference = _b[_i];
        (_a = reference.deref()) === null || _a === void 0 ? void 0 : _a.resolveCleanup();
    }
    __classPrivateFieldSet(this, _AnalysisCleanupLease_errors, [], "f");
};
/** Conjunctive cleanup binding for an error covering multiple exact owners. */
var AnalysisCleanupLeaseGroup = /** @class */ (function () {
    function AnalysisCleanupLeaseGroup(error, owners) {
        _AnalysisCleanupLeaseGroup_error.set(this, void 0);
        _AnalysisCleanupLeaseGroup_pending.set(this, void 0);
        __classPrivateFieldSet(this, _AnalysisCleanupLeaseGroup_error, new WeakRef(error), "f");
        __classPrivateFieldSet(this, _AnalysisCleanupLeaseGroup_pending, new Set(owners), "f");
        if (__classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_pending, "f").size === 0)
            return;
        error.bindCleanupResourceOwner(this);
        for (var _i = 0, _a = __classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_pending, "f"); _i < _a.length; _i++) {
            var owner = _a[_i];
            owner.bindCleanupGroup(this);
        }
    }
    Object.defineProperty(AnalysisCleanupLeaseGroup.prototype, "cleanupResources", {
        /** Unlabelled owners keep attribution unknown; never match resources by text. */
        get: function () {
            if (__spreadArray([], __classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_pending, "f"), true).some(function (owner) { return owner.cleanupResources === undefined; }))
                return undefined;
            return __spreadArray([], new Set(__spreadArray([], __classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_pending, "f"), true).flatMap(function (owner) { var _a; return (_a = owner.cleanupResources) !== null && _a !== void 0 ? _a : []; })), true);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AnalysisCleanupLeaseGroup.prototype, "hasLiveError", {
        get: function () {
            return __classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_error, "f").deref() !== undefined;
        },
        enumerable: false,
        configurable: true
    });
    AnalysisCleanupLeaseGroup.prototype.ownerReleased = function (owner) {
        var _a;
        if (!__classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_pending, "f").delete(owner) || __classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_pending, "f").size > 0)
            return;
        (_a = __classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_error, "f").deref()) === null || _a === void 0 ? void 0 : _a.resolveCleanup();
        __classPrivateFieldGet(this, _AnalysisCleanupLeaseGroup_pending, "f").clear();
    };
    return AnalysisCleanupLeaseGroup;
}());
exports.AnalysisCleanupLeaseGroup = AnalysisCleanupLeaseGroup;
_AnalysisCleanupLeaseGroup_error = new WeakMap(), _AnalysisCleanupLeaseGroup_pending = new WeakMap();
