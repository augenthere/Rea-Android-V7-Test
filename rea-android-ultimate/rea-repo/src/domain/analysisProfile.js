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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisProfilesEqual = exports.createAnalysisProfile = exports.analysisProfileSchema = exports.committedProviderSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var jsonValue_js_1 = require("./jsonValue.js");
var digests_js_1 = require("./../domain/digests.js");
/** Concrete provider identity committed by an analysis profile. */
exports.committedProviderSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().min(1),
});
var unsignedAnalysisProfileSchema = zod_1.z.strictObject({
    provider: exports.committedProviderSchema,
    parameters: jsonValue_js_1.jsonObjectSchema,
});
/** Canonical, provider-neutral commitment to analysis-affecting semantics. */
exports.analysisProfileSchema = unsignedAnalysisProfileSchema
    .extend({ digest: digests_js_1.digestSchema })
    .superRefine(function (profile, context) {
    var _digest = profile.digest, unsigned = __rest(profile, ["digest"]);
    if (profileDigest(unsigned) !== profile.digest)
        context.addIssue({
            code: "custom",
            path: ["digest"],
            message: "Analysis profile digest does not match its parameters",
        });
});
/** Create a validated RFC 8785 profile commitment at a provider boundary. */
var createAnalysisProfile = function (provider, parameters) {
    var unsigned = unsignedAnalysisProfileSchema.parse({
        provider: {
            id: provider.id,
            name: provider.name,
            version: provider.version,
        },
        parameters: parameters,
    });
    return exports.analysisProfileSchema.parse(__assign(__assign({}, unsigned), { digest: profileDigest(unsigned) }));
};
exports.createAnalysisProfile = createAnalysisProfile;
/** Compare two already-validated commitments without interpreting parameters. */
var analysisProfilesEqual = function (left, right) {
    return left.digest === right.digest &&
        left.provider.id === right.provider.id &&
        left.provider.name === right.provider.name &&
        left.provider.version === right.provider.version;
};
exports.analysisProfilesEqual = analysisProfilesEqual;
var profileDigest = function (profile) { return (0, node_crypto_1.createHash)("sha256").update(canonicalJson(profile)).digest("hex"); };
var canonicalJson = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("RFC 8785 canonicalization rejected analysis profile");
    return encoded;
};
