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
exports.projectHarmonyApplication = exports.harmonyApplicationProjectionResultSchema = exports.harmonyApplicationProjectionInputSchema = void 0;
var zod_1 = require("zod");
var artifactInventoryEvidence_js_1 = require("../artifactInventoryEvidence.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var nativeConvention_js_1 = require("../nativeConvention.js");
var mobileApplicationGraphProjection_js_1 = require("../mobileApplicationGraphProjection.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var evidenceIdSchema = mobileApplicationGraphProjection_js_1.projectionEvidenceIdSchema;
var componentSchema = mobileApplicationGraphProjection_js_1.projectedComponentSchema;
var HARMONY_ROOT_FORMATS = ["hap", "hsp", "app-pack"];
/** Authenticated HarmonyOS inventory pages projected as one application. */
exports.harmonyApplicationProjectionInputSchema = mobileApplicationGraphProjection_js_1.applicationInventoryProjectionInputSchema;
/** Deterministic, execution-free HarmonyOS application inventory projection. */
exports.harmonyApplicationProjectionResultSchema = zod_1.z.strictObject({
    projection_id: (0, digests_js_2.prefixedDigestSchema)("hmp"),
    root_sha256: digests_js_1.digestSchema,
    root_format: zod_1.z.enum(HARMONY_ROOT_FORMATS),
    source_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
    packaging_model: zod_1.z.enum(["stage", "fa", "unknown"]),
    components: zod_1.z.strictObject({
        manifests: zod_1.z.array(componentSchema),
        bytecode: zod_1.z.array(componentSchema),
        resources: zod_1.z.array(componentSchema),
        native_libraries: zod_1.z.array(componentSchema),
        javascript: zod_1.z.array(componentSchema),
        signing: zod_1.z.array(componentSchema),
    }),
    unavailable_components: zod_1.z.array(mobileApplicationGraphProjection_js_1.unavailableComponentSchema),
    app_pack_children: zod_1.z.array(componentSchema),
    runtime_families: zod_1.z.array(zod_1.z.enum(["ark", "native", "javascript", "react-native", "flutter", "unity"])),
    bridge_candidates: zod_1.z.array((0, mobileApplicationGraphProjection_js_1.projectedBridgeCandidateSchema)([
        "managed-and-native-content",
        "napi-library-convention",
    ])),
    bridge_candidate_coverage: mobileApplicationGraphProjection_js_1.bridgeCandidateCoverageSchema,
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inventory", "partial"]),
        // Count completeness is separate from the declared coverage status.
        inventory_complete: zod_1.z.boolean(),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Project exact HarmonyOS package paths and hashes without decoding or executing target code. */
var projectHarmonyApplication = function (input) {
    var parsed = exports.harmonyApplicationProjectionInputSchema.parse(input);
    var _a = (0, artifactInventoryEvidence_js_1.parseArtifactInventoryEvidence)(parsed.inventory_evidence), evidence = _a.evidence, inventory = _a.inventory;
    var rootFormat = harmonyRootFormat(inventory.manifest.root_format);
    var all = (0, mobileApplicationGraphProjection_js_1.projectedComponents)(inventory);
    var unavailable = (0, mobileApplicationGraphProjection_js_1.unavailableComponents)(inventory);
    var classified = classify(all);
    var bridgeProjection = bridgeCandidates(classified.bytecode, classified.native_libraries);
    var limitations = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], inventory.limitations, true), (!(0, artifactInventoryEvidence_js_1.hasCompleteInventoryCoverage)(inventory, "container-entries")
        ? ["Source inventory coverage is partial; absence is unknown."]
        : []), true), (unavailable.length > 0
        ? [
            "Some inventoried occurrences have no authenticated content identity. Their paths and limitations are retained in unavailable_components; component and runtime absence is unknown.",
        ]
        : []), true), [
        "Manifest, module, resource, and signing semantics require a dedicated HarmonyOS provider; this projection reports exact inventory paths and hashes only.",
        "The packaging model is a path-presence heuristic: a Stage model is claimed only from module.json and a FA model only from config.json; both can coexist with unusual layouts.",
        "Runtime families are inferred from inventory formats and paths; filename suffixes do not establish valid Ark bytecode.",
        "The signing component lists META-INF certificate-entry suffixes only; signatures applied by the packaging tool live in the ZIP signing block rather than archive entries, so an empty signing list does not mean the package is unsigned.",
        "Bridge candidates are path-based hypotheses, not decoded N-API declarations or observed runtime calls."
    ], false), (rootFormat === "app-pack"
        ? [
            "App Pack child packages are listed by inventory path only; their contents are not recursively inventoried by this projection.",
            "The app-pack root classification is a verified-ZIP-magic plus .app suffix rule; the projection does not require pack.info or child packages before reporting the root format.",
        ]
        : []), true), [
        "HarmonyOS .har shared libraries are not identified by this projection; the .har suffix also names HTTP Archive JSON, so that classification requires verified ZIP bytes."
    ], false), (bridgeProjection.coverage.status === "partial"
        ? [
            "Bridge candidate pairs exceeded the projection safety budget; ".concat(bridgeProjection.coverage.omitted_candidates, " hypotheses are omitted. Component arrays still include every component from the supplied inventory pages."),
        ]
        : []), true);
    var withoutId = {
        root_sha256: inventory.manifest.root_sha256,
        root_format: rootFormat,
        source_evidence_ids: evidence
            .map(function (_a) {
            var id = _a.evidence_id;
            return id;
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        packaging_model: packagingModel(classified.manifests),
        components: classified,
        unavailable_components: unavailable,
        app_pack_children: rootFormat === "app-pack"
            ? all.filter(function (_a) {
                var path = _a.path;
                return /\.(?:hap|hsp)$/iu.test(path);
            })
            : [],
        runtime_families: runtimeFamilies(all),
        bridge_candidates: bridgeProjection.candidates,
        bridge_candidate_coverage: bridgeProjection.coverage,
        coverage: (0, mobileApplicationGraphProjection_js_1.projectionCoverage)(inventory, bridgeProjection.coverage.status === "complete" &&
            unavailable.length === 0),
        limitations: limitations,
    };
    return exports.harmonyApplicationProjectionResultSchema.parse(__assign(__assign({}, withoutId), { projection_id: "hmp_".concat((0, mobileApplicationGraphProjection_js_1.projectionDigest)(withoutId, "HarmonyOS application projection")) }));
};
exports.projectHarmonyApplication = projectHarmonyApplication;
var harmonyRootFormat = function (format) {
    var root = HARMONY_ROOT_FORMATS.find(function (candidate) { return candidate === format; });
    if (root === undefined)
        throw new TypeError("HarmonyOS application projection requires HAP, HSP, or App Pack inventory Evidence (got ".concat(format, ")"));
    return root;
};
var packagingModel = function (manifests) {
    var stage = manifests.some(function (_a) {
        var path = _a.path;
        return /(?:^|\/)module\.json$/iu.test(path);
    });
    var fa = manifests.some(function (_a) {
        var path = _a.path;
        return /(?:^|\/)config\.json$/iu.test(path);
    });
    if (stage)
        return "stage";
    if (fa)
        return "fa";
    return "unknown";
};
var classify = function (all) { return ({
    manifests: all.filter(function (_a) {
        var path = _a.path;
        return /(?:^|\/)(?:module\.json|config\.json|pack\.info)$/iu.test(path);
    }),
    bytecode: all.filter(function (_a) {
        var path = _a.path;
        return /\.(?:abc|pa)$/iu.test(path);
    }),
    resources: all.filter(function (_a) {
        var path = _a.path;
        return /(?:^|\/)resources\.index$/iu.test(path) ||
            /^(?:resources\/|assets\/[^/]+\/resources\/)/iu.test(path);
    }),
    native_libraries: all.filter(function (_a) {
        var path = _a.path, format = _a.format;
        return format === "elf" || /(?:^|\/)libs\/[^/]+\/[^/]+\.so$/iu.test(path);
    }),
    javascript: all.filter(function (_a) {
        var path = _a.path, format = _a.format;
        return format === "javascript-bundle" || /\.(?:m?js|cjs)$/iu.test(path);
    }),
    signing: all.filter(function (_a) {
        var path = _a.path;
        return /^META-INF\/[^/]+\.(?:p7b|sig|cer|crt|pem|provision)$/iu.test(path);
    }),
}); };
var runtimeFamilies = function (all) {
    var paths = all.map(function (_a) {
        var path = _a.path;
        return path.toLowerCase();
    });
    var families = new Set();
    if (paths.some(function (path) { return path.endsWith(".abc") || path.endsWith(".pa"); }))
        families.add("ark");
    if (all.some(function (_a) {
        var format = _a.format;
        return format === "elf";
    }))
        families.add("native");
    if (paths.some(function (path) { return /\.(?:m?js|cjs)$/.test(path); }))
        families.add("javascript");
    for (var _i = 0, all_1 = all; _i < all_1.length; _i++) {
        var path = all_1[_i].path;
        var convention = (0, nativeConvention_js_1.nativeRuntimeConvention)(path);
        if (convention !== null)
            families.add(convention);
    }
    return __spreadArray([], families, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
var bridgeCandidates = function (managed, native) {
    return (0, mobileApplicationGraphProjection_js_1.projectCartesianCandidates)({
        groups: [{ left: managed, right: native }],
        createCandidate: function (managed_path, target) { return ({
            managed_path: managed_path,
            native_path: target.path,
            basis: napiBasis(target.path),
        }); },
    });
};
var napiBasis = function (path) {
    return /(?:^|\/)libs\/[^/]+\/lib[^/]+\.so$/iu.test(path)
        ? "napi-library-convention"
        : "managed-and-native-content";
};
