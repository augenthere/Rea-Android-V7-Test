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
exports.ArtifactReaderFailure = exports.sameArtifactEntry = exports.copyArtifactEntry = exports.sameArtifactSourceIdentity = void 0;
/** Compare captured filesystem identity and mutable metadata at a read boundary. */
var sameArtifactSourceIdentity = function (expected, observed) {
    return expected !== undefined &&
        observed.dev === expected.device &&
        observed.ino === expected.inode &&
        observed.size === expected.size &&
        observed.mode === expected.mode &&
        observed.mtimeNs === expected.mtimeNs &&
        observed.ctimeNs === expected.ctimeNs;
};
exports.sameArtifactSourceIdentity = sameArtifactSourceIdentity;
/** Snapshot mutable entry metadata before the producer later validates open(). */
var copyArtifactEntry = function (entry) { return (__assign(__assign(__assign({}, entry), { limitations: __spreadArray([], entry.limitations, true) }), (entry.sourceIdentity === undefined
    ? {}
    : { sourceIdentity: __assign({}, entry.sourceIdentity) }))); };
exports.copyArtifactEntry = copyArtifactEntry;
/** Compare every portable and adapter-owned fact supplied with an entry. */
var sameArtifactEntry = function (entry, produced) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    return entry.path === produced.path &&
        entry.kind === produced.kind &&
        entry.declaredSize === produced.declaredSize &&
        entry.compressedSize === produced.compressedSize &&
        entry.executable === produced.executable &&
        entry.encrypted === produced.encrypted &&
        entry.byteOffset === produced.byteOffset &&
        entry.declaredSha256 === produced.declaredSha256 &&
        entry.unpacked === produced.unpacked &&
        entry.adapterKey === produced.adapterKey &&
        entry.limitations.length === produced.limitations.length &&
        entry.limitations.every(function (limitation, index) { return limitation === produced.limitations[index]; }) &&
        ((_a = entry.sourceIdentity) === null || _a === void 0 ? void 0 : _a.device) === ((_b = produced.sourceIdentity) === null || _b === void 0 ? void 0 : _b.device) &&
        ((_c = entry.sourceIdentity) === null || _c === void 0 ? void 0 : _c.inode) === ((_d = produced.sourceIdentity) === null || _d === void 0 ? void 0 : _d.inode) &&
        ((_e = entry.sourceIdentity) === null || _e === void 0 ? void 0 : _e.size) === ((_f = produced.sourceIdentity) === null || _f === void 0 ? void 0 : _f.size) &&
        ((_g = entry.sourceIdentity) === null || _g === void 0 ? void 0 : _g.mode) === ((_h = produced.sourceIdentity) === null || _h === void 0 ? void 0 : _h.mode) &&
        ((_j = entry.sourceIdentity) === null || _j === void 0 ? void 0 : _j.mtimeNs) === ((_k = produced.sourceIdentity) === null || _k === void 0 ? void 0 : _k.mtimeNs) &&
        ((_l = entry.sourceIdentity) === null || _l === void 0 ? void 0 : _l.ctimeNs) === ((_m = produced.sourceIdentity) === null || _m === void 0 ? void 0 : _m.ctimeNs);
};
exports.sameArtifactEntry = sameArtifactEntry;
/** Typed adapter failure translated at provider boundary. */
var ArtifactReaderFailure = /** @class */ (function (_super) {
    __extends(ArtifactReaderFailure, _super);
    function ArtifactReaderFailure(reason, message, options, details) {
        var _a;
        var _this = _super.call(this, message, options) || this;
        _this.reason = reason;
        _this.details = details;
        _this.name = "ArtifactReaderFailure";
        _this.cancellation =
            reason === "cancelled"
                ? ((_a = options === null || options === void 0 ? void 0 : options.cancellation) !== null && _a !== void 0 ? _a : { reason: options === null || options === void 0 ? void 0 : options.cause })
                : undefined;
        _this.cleanup = options === null || options === void 0 ? void 0 : options.cleanup;
        _this.partialObservation = options === null || options === void 0 ? void 0 : options.partialObservation;
        _this.boundary = options === null || options === void 0 ? void 0 : options.boundary;
        return _this;
    }
    /** Preserve the primary failure while attaching cleanup and any complete observation. */
    ArtifactReaderFailure.withCleanup = function (cause, cleanup, partialObservation) {
        var primary = cause instanceof ArtifactReaderFailure
            ? cause
            : new ArtifactReaderFailure("io", errorMessage(cause), { cause: cause });
        var mergedObservation = partialObservation !== null && partialObservation !== void 0 ? partialObservation : primary.partialObservation;
        return new ArtifactReaderFailure(primary.reason, primary.message, __assign(__assign({ cause: primary, cancellation: primary.cancellation, cleanup: combineCleanup(primary.cleanup, cleanup) }, (primary.boundary === undefined
            ? {}
            : { boundary: primary.boundary })), (mergedObservation === undefined
            ? {}
            : { partialObservation: mergedObservation })), primary.details);
    };
    /** Give otherwise opaque cleanup failures a concrete owned resource. */
    ArtifactReaderFailure.cleanupObservation = function (cause, resource) {
        if (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined)
            return cause.cleanup;
        return { reason: errorMessage(cause), resources: [resource] };
    };
    return ArtifactReaderFailure;
}(Error));
exports.ArtifactReaderFailure = ArtifactReaderFailure;
var combineCleanup = function (primary, cleanup) {
    return primary === undefined || primary === cleanup
        ? cleanup
        : {
            reason: "".concat(primary.reason, "; ").concat(cleanup.reason),
            resources: __spreadArray([], new Set(__spreadArray(__spreadArray([], primary.resources, true), cleanup.resources, true)), true),
        };
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
