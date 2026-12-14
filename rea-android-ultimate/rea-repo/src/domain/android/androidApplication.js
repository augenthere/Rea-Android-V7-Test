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
exports.projectAndroidApplication = exports.androidApplicationProjectionResultSchema = exports.androidApplicationProjectionInputSchema = void 0;
var zod_1 = require("zod");
var artifactInventoryEvidence_js_1 = require("../artifactInventoryEvidence.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var nativeConvention_js_1 = require("../nativeConvention.js");
var mobileApplicationGraphProjection_js_1 = require("../mobileApplicationGraphProjection.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var evidenceIdSchema = mobileApplicationGraphProjection_js_1.projectionEvidenceIdSchema;
var componentSchema = mobileApplicationGraphProjection_js_1.projectedComponentSchema;
/** Authenticated APK inventory pages projected as one Android application. */
exports.androidApplicationProjectionInputSchema = mobileApplicationGraphProjection_js_1.applicationInventoryProjectionInputSchema;
/** Deterministic, execution-free Android application inventory projection. */
exports.androidApplicationProjectionResultSchema = zod_1.z.strictObject({
    projection_id: (0, digests_js_2.prefixedDigestSchema)("adp"),
    root_sha256: digests_js_1.digestSchema,
    root_format: zod_1.z.literal("apk"),
    source_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
    components: zod_1.z.strictObject({
        manifests: zod_1.z.array(componentSchema),
        resources: zod_1.z.array(componentSchema),
        dex: zod_1.z.array(componentSchema),
        jvm_classes: zod_1.z.array(componentSchema),
        native_libraries: zod_1.z.array(componentSchema),
        javascript: zod_1.z.array(componentSchema),
        signing: zod_1.z.array(componentSchema),
    }),
    unavailable_components: zod_1.z.array(mobileApplicationGraphProjection_js_1.unavailableComponentSchema),
    runtime_families: zod_1.z.array(zod_1.z.enum([
        "dalvik-art",
        "java-kotlin",
        "native",
        "javascript",
        "react-native",
        "flutter",
        "unity",
    ])),
    bridge_candidates: zod_1.z.array((0, mobileApplicationGraphProjection_js_1.projectedBridgeCandidateSchema)([
        "managed-and-native-content",
        "jni-library-convention",
        "react-native-convention",
        "flutter-convention",
        "unity-convention",
    ])),
    bridge_candidate_coverage: mobileApplicationGraphProjection_js_1.bridgeCandidateCoverageSchema,
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inventory", "partial"]),
        // Count completeness is separate from the declared coverage status.
        inventory_complete: zod_1.z.boolean(),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Project exact APK paths and hashes without decoding or executing target code. */
var projectAndroidApplication = function (input) {
    var parsed = exports.androidApplicationProjectionInputSchema.parse(input);
    var _a = (0, artifactInventoryEvidence_js_1.parseArtifactInventoryEvidence)(parsed.inventory_evidence), evidence = _a.evidence, inventory = _a.inventory;
    if (inventory.manifest.root_format !== "apk")
        throw new TypeError("Android application projection requires APK inventory Evidence; the inventory root format is ".concat(inventory.manifest.root_format, ". APK is chosen for a ZIP archive whose name ends in .apk."));
    var all = (0, mobileApplicationGraphProjection_js_1.projectedComponents)(inventory);
    var unavailable = (0, mobileApplicationGraphProjection_js_1.unavailableComponents)(inventory);
    var classified = classify(all);
    var bridgeProjection = bridgeCandidates(__spreadArray(__spreadArray([], classified.dex, true), classified.jvm_classes, true), classified.native_libraries);
    var components = classified;
    var limitations = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], inventory.limitations, true), (!(0, artifactInventoryEvidence_js_1.hasCompleteInventoryCoverage)(inventory, "container-entries")
        ? ["Source inventory coverage is partial; absence is unknown."]
        : []), true), [
        "Manifest, resource, signing, and bytecode semantics require a dedicated Android provider; this projection reports exact inventory paths and hashes only.",
        "Runtime families are inferred from inventory formats and paths; filename suffixes do not establish valid DEX or JVM class bytes.",
        "Bridge candidates are path-based hypotheses, not decoded JNI declarations or observed runtime calls.",
        "A bridge basis is inferred from the native path and is repeated for every managed component.",
        "ZIP inventory cannot see the APK Signing Block, so an empty signing array does not mean the APK is unsigned."
    ], false), (all.some(function (_a) {
        var path = _a.path;
        return path === "AndroidManifest.xml";
    })
        ? []
        : [
            "No root AndroidManifest.xml occurrence was observed. The APK family comes from the .apk suffix of a ZIP archive, so these bytes may not be an APK.",
        ]), true), (bridgeProjection.coverage.status === "partial"
        ? [
            "Bridge candidate pairs exceeded the projection safety budget; ".concat(bridgeProjection.coverage.omitted_candidates, " hypotheses are omitted. Component arrays still include every component from the supplied inventory pages."),
        ]
        : []), true), (unavailable.length > 0
        ? [
            "Some inventoried occurrences have no authenticated content identity. Their paths and limitations are retained in unavailable_components; component absence is unknown.",
        ]
        : []), true);
    var withoutId = {
        root_sha256: inventory.manifest.root_sha256,
        root_format: "apk",
        source_evidence_ids: evidence
            .map(function (_a) {
            var id = _a.evidence_id;
            return id;
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        components: components,
        unavailable_components: unavailable,
        runtime_families: runtimeFamilies(all),
        bridge_candidates: bridgeProjection.candidates,
        bridge_candidate_coverage: bridgeProjection.coverage,
        coverage: (0, mobileApplicationGraphProjection_js_1.projectionCoverage)(inventory, bridgeProjection.coverage.status === "complete" &&
            unavailable.length === 0),
        limitations: limitations,
    };
    return exports.androidApplicationProjectionResultSchema.parse(__assign(__assign({}, withoutId), { projection_id: "adp_".concat((0, mobileApplicationGraphProjection_js_1.projectionDigest)(withoutId, "Android application projection")) }));
};
exports.projectAndroidApplication = projectAndroidApplication;
var classify = function (all) { return ({
    manifests: all.filter(function (_a) {
        var path = _a.path;
        return /(?:^|\/)AndroidManifest\.xml$/u.test(path);
    }),
    resources: all.filter(function (_a) {
        var path = _a.path;
        return /(?:^|\/)resources\.arsc$/u.test(path);
    }),
    dex: all.filter(function (_a) {
        var path = _a.path;
        return /(?:^|\/)[^/]+\.dex$/iu.test(path);
    }),
    jvm_classes: all.filter(function (_a) {
        var path = _a.path;
        return /(?:^|\/)[^/]+\.class$/iu.test(path);
    }),
    native_libraries: all.filter(function (_a) {
        var path = _a.path, format = _a.format;
        return format === "elf" || /(?:^|\/)lib\/[^/]+\/[^/]+\.so$/iu.test(path);
    }),
    javascript: all.filter(function (_a) {
        var format = _a.format;
        return format === "javascript-bundle";
    }),
    signing: all.filter(function (_a) {
        var path = _a.path;
        return /^META-INF\/[^/]+\.(?:MF|RSA|DSA|EC|SF)$/iu.test(path);
    }),
}); };
var runtimeFamilies = function (all) {
    var families = new Set();
    if (all.some(function (_a) {
        var path = _a.path;
        return path.toLowerCase().endsWith(".dex");
    }))
        families.add("dalvik-art");
    if (all.some(function (_a) {
        var path = _a.path;
        return path.toLowerCase().endsWith(".class");
    }))
        families.add("java-kotlin");
    if (all.some(function (_a) {
        var format = _a.format;
        return format === "elf";
    }))
        families.add("native");
    if (all.some(function (_a) {
        var format = _a.format;
        return format === "javascript-bundle";
    }))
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
            basis: bridgeBasis(target.path),
        }); },
    });
};
var bridgeBasis = function (path) {
    var convention = (0, nativeConvention_js_1.nativeRuntimeConvention)(path);
    if (convention === "react-native")
        return "react-native-convention";
    if (convention === "flutter")
        return "flutter-convention";
    if (convention === "unity")
        return "unity-convention";
    if (/(?:^|\/)lib\/[^/]+\/lib[^/]+\.so$/iu.test(path))
        return "jni-library-convention";
    return "managed-and-native-content";
};
