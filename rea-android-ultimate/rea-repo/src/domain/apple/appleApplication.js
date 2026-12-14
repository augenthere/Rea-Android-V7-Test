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
exports.appleProjectionId = exports.projectAppleApplication = exports.appleApplicationProjectionResultSchema = exports.appleApplicationProjectionInputSchema = void 0;
var zod_1 = require("zod");
var appleBundleAnatomy_js_1 = require("./appleBundleAnatomy.js");
var nativeConvention_js_1 = require("../nativeConvention.js");
var artifactInventoryEvidence_js_1 = require("../artifactInventoryEvidence.js");
var evidence_js_1 = require("../evidence.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var bridgeCandidateProjection_js_1 = require("../bridgeCandidateProjection.js");
var mobileApplicationGraphProjection_js_1 = require("../mobileApplicationGraphProjection.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var pathSchema = zod_1.z.string().min(1);
var APPLE_ROOT_FORMATS = ["ipa", "directory", "zip", "dmg"];
/** Authenticated artifact inventory pages projected as one Apple application. */
exports.appleApplicationProjectionInputSchema = zod_1.z.strictObject({
    inventory_evidence: zod_1.z.array(evidence_js_1.evidenceSchema).min(1),
});
/** Deterministic, execution-free Apple application inventory projection. */
exports.appleApplicationProjectionResultSchema = zod_1.z.strictObject({
    projection_id: (0, digests_js_2.prefixedDigestSchema)("aap"),
    root_sha256: digests_js_1.digestSchema,
    root_format: zod_1.z.enum(APPLE_ROOT_FORMATS),
    platforms: zod_1.z.array(zod_1.z.enum(["ios", "macos"])),
    source_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
    application_roots: zod_1.z.array(pathSchema),
    bundles: zod_1.z.array(appleBundleAnatomy_js_1.appleBundleSchema),
    components: zod_1.z.strictObject({
        bundle_metadata: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
        executables: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
        frameworks: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
        native_libraries: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
        javascript: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
        signing: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
        privileged_helpers: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
        launchd_plists: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema.extend({ domain: zod_1.z.enum(["agent", "daemon"]) })),
        helpers: zod_1.z.array(appleBundleAnatomy_js_1.appleComponentSchema),
    }),
    symlinks: zod_1.z.array(pathSchema),
    runtime_families: zod_1.z.array(zod_1.z.enum([
        "native",
        "swift-objective-c",
        "javascript",
        "react-native",
        "flutter",
        "unity",
    ])),
    bridge_candidates: zod_1.z.array(zod_1.z.strictObject({
        source_path: pathSchema,
        native_path: pathSchema,
        basis: zod_1.z.enum([
            "javascript-and-native-content",
            "react-native-convention",
            "flutter-convention",
            "unity-convention",
        ]),
    })),
    bridge_candidate_coverage: bridgeCandidateProjection_js_1.bridgeCandidateCoverageSchema,
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inventory", "partial"]),
        // Count completeness is separate from the declared coverage status.
        inventory_complete: zod_1.z.boolean(),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Project exact Apple application paths and hashes without parsing or executing target code. */
var projectAppleApplication = function (input) {
    var _a, _b, _c;
    var parsed = exports.appleApplicationProjectionInputSchema.parse(input);
    var _d = (0, artifactInventoryEvidence_js_1.parseArtifactInventoryEvidence)(parsed.inventory_evidence), evidence = _d.evidence, inventory = _d.inventory;
    var rootFormat = appleRootFormat(inventory.manifest.root_format);
    var nodes = new Map(inventory.nodes.map(function (node) { return [node.artifact_id, node]; }));
    var entries = inventory.occurrences
        .filter(function (_a) {
        var path = _a.logical_path;
        return path !== ".";
    })
        .map(function (occurrence) {
        if (occurrence.artifact_id === null)
            return {
                path: occurrence.logical_path,
                kind: occurrence.entry_kind,
                component: undefined,
            };
        var node = nodes.get(occurrence.artifact_id);
        if (node === undefined)
            throw new TypeError("Apple application occurrence has no artifact node");
        return {
            path: occurrence.logical_path,
            kind: occurrence.entry_kind,
            component: {
                path: occurrence.logical_path,
                artifact_id: node.artifact_id,
                sha256: node.sha256,
                format: occurrence.artifact_format,
            },
        };
    });
    var inventoried = entries.flatMap(function (_a) {
        var component = _a.component;
        return component === undefined ? [] : [component];
    });
    var roots = (0, appleBundleAnatomy_js_1.applicationRoots)(entries, {
        name: (_c = (_b = (_a = evidence[0]) === null || _a === void 0 ? void 0 : _a.subject) === null || _b === void 0 ? void 0 : _b.name) !== null && _c !== void 0 ? _c : "",
        format: rootFormat,
    });
    var _e = attributeComponents(inventoried, roots, rootFormat), all = _e.all, unattributed = _e.unattributed;
    var bundles = (0, appleBundleAnatomy_js_1.detectBundles)(entries, roots);
    var classified = classifyComponents(entries, all, roots);
    var runtimeFamilies = identifyRuntimeFamilies(all);
    var bridgeProjection = identifyBridgeCandidates(classified.javascript, deduplicateComponents(__spreadArray(__spreadArray([], classified.executables, true), classified.native_libraries, true)), roots);
    var uninventoriedImage = rootFormat === "dmg" && inventory.occurrences.length === 1;
    var inventoryComplete = (0, artifactInventoryEvidence_js_1.hasCompleteInventoryCoverage)(inventory, "container-entries");
    var complete = inventoryComplete && !uninventoriedImage;
    var limitations = __spreadArray(__spreadArray([], inventory.limitations, true), projectionLimitations({
        complete: inventoryComplete,
        uninventoriedImage: uninventoriedImage,
        roots: roots,
        bundles: bundles,
        sidecars: entries.some(function (_a) {
            var path = _a.path;
            return (0, appleBundleAnatomy_js_1.isSidecar)(path);
        }),
        symlinks: entries.some(function (_a) {
            var kind = _a.kind;
            return kind === "symlink";
        }),
        unattributed: unattributed,
        bridgeCandidateCoverage: bridgeProjection.coverage,
    }), true);
    var withoutId = {
        root_sha256: inventory.manifest.root_sha256,
        root_format: rootFormat,
        platforms: (0, appleBundleAnatomy_js_1.platformsOf)(bundles),
        source_evidence_ids: evidence
            .map(function (_a) {
            var id = _a.evidence_id;
            return id;
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        application_roots: roots,
        bundles: bundles,
        components: classified,
        symlinks: entries
            .filter(function (_a) {
            var kind = _a.kind;
            return kind === "symlink";
        })
            .map(function (_a) {
            var path = _a.path;
            return path;
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        runtime_families: runtimeFamilies,
        bridge_candidates: bridgeProjection.candidates,
        bridge_candidate_coverage: bridgeProjection.coverage,
        coverage: {
            status: complete && bridgeProjection.coverage.status === "complete"
                ? "complete-within-inventory"
                : "partial",
            inventory_complete: inventory.complete,
        },
        limitations: limitations,
    };
    return exports.appleApplicationProjectionResultSchema.parse(__assign(__assign({}, withoutId), { projection_id: (0, exports.appleProjectionId)(withoutId) }));
};
exports.projectAppleApplication = projectAppleApplication;
/** Identify the complete projection, including source Evidence provenance. */
var appleProjectionId = function (projection) {
    return "aap_".concat(digest(projection));
};
exports.appleProjectionId = appleProjectionId;
/**
 * AppleDouble sidecars describe neighbouring files and are never components.
 * IPA projection keeps every other archive component, as before. Directory,
 * ZIP, and DMG inventories can hold installers and other siblings, so only
 * components inside an application root are attributed to it.
 */
var attributeComponents = function (inventoried, roots, rootFormat) {
    var visible = inventoried.filter(function (_a) {
        var path = _a.path;
        return !(0, appleBundleAnatomy_js_1.isSidecar)(path);
    });
    if (rootFormat === "ipa")
        return { all: visible, unattributed: 0 };
    var all = visible.filter(function (_a) {
        var path = _a.path;
        return roots.some(function (root) { return (0, appleBundleAnatomy_js_1.isWithin)(path, root); });
    });
    return { all: all, unattributed: visible.length - all.length };
};
var appleRootFormat = function (format) {
    var root = APPLE_ROOT_FORMATS.find(function (candidate) { return candidate === format; });
    if (root === undefined)
        throw new TypeError("Apple application projection requires IPA, directory, ZIP, or DMG inventory Evidence (got ".concat(format, ")"));
    return root;
};
var isNativeLibrary = function (path) {
    return /\.(?:dylib|so)$/iu.test(path);
};
var classifyComponents = function (entries, all, roots) {
    var withinApp = function (path) {
        return roots.some(function (root) { return (0, appleBundleAnatomy_js_1.isWithin)(path, root); });
    };
    var matching = function (predicate) {
        return entries.flatMap(function (_a) {
            var path = _a.path, kind = _a.kind, component = _a.component;
            return kind === "file" &&
                component !== undefined &&
                !(0, appleBundleAnatomy_js_1.isSidecar)(path) &&
                withinApp(path) &&
                predicate(path)
                ? [component]
                : [];
        });
    };
    var lastSegment = function (path) { var _a; return (_a = path.split("/").at(-1)) !== null && _a !== void 0 ? _a : ""; };
    return {
        bundle_metadata: all.filter(function (_a) {
            var path = _a.path;
            return (0, appleBundleAnatomy_js_1.anatomyNameIs)(lastSegment(path), "Info.plist");
        }),
        // An unrooted IPA library is listed only under native_libraries.
        executables: all.filter(function (_a) {
            var path = _a.path, format = _a.format;
            return (0, appleBundleAnatomy_js_1.isMachOFormat)(format) && (withinApp(path) || !isNativeLibrary(path));
        }),
        frameworks: all.filter(function (_a) {
            var path = _a.path;
            return /\.framework\//u.test(path);
        }),
        native_libraries: all.filter(function (_a) {
            var path = _a.path;
            return isNativeLibrary(path);
        }),
        javascript: all.filter(function (_a) {
            var format = _a.format;
            return format === "javascript-bundle";
        }),
        signing: all.filter(function (_a) {
            var path = _a.path;
            return (0, appleBundleAnatomy_js_1.anatomyTailMatches)(path, ["_CodeSignature", "CodeResources"]) ||
                (0, appleBundleAnatomy_js_1.anatomyNameIs)(lastSegment(path), "embedded.mobileprovision") ||
                (0, appleBundleAnatomy_js_1.anatomyNameIs)(lastSegment(path), "embedded.provisionprofile");
        }),
        privileged_helpers: matching(function (path) {
            return (0, appleBundleAnatomy_js_1.anatomyTailMatches)(path, ["Contents", "Library", "LaunchServices", "*"]);
        }),
        launchd_plists: matching(function (path) {
            return path.endsWith(".plist") &&
                ((0, appleBundleAnatomy_js_1.anatomyTailMatches)(path, [
                    "Contents",
                    "Library",
                    "LaunchAgents",
                    "*",
                ]) ||
                    (0, appleBundleAnatomy_js_1.anatomyTailMatches)(path, [
                        "Contents",
                        "Library",
                        "LaunchDaemons",
                        "*",
                    ]));
        }).map(function (component) { return (__assign(__assign({}, component), { domain: component.path
                .split("/")
                .some(function (segment) { return (0, appleBundleAnatomy_js_1.anatomyNameIs)(segment, "LaunchDaemons"); })
                ? "daemon"
                : "agent" })); }),
        helpers: matching(function (path) {
            return (0, appleBundleAnatomy_js_1.anatomyTailMatches)(path, ["Contents", "Helpers", "*"]);
        }),
    };
};
var deduplicateComponents = function (values) {
    return __spreadArray([], new Map(values.map(function (value) { return [value.path, value]; })).values(), true).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path); });
};
var identifyRuntimeFamilies = function (all) {
    var families = new Set();
    if (all.some(function (_a) {
        var format = _a.format;
        return ["mach-o", "mach-o-universal"].includes(format);
    }))
        families.add("native");
    if (all.some(function (_a) {
        var path = _a.path;
        return (0, nativeConvention_js_1.isSwiftRuntimeLibrary)(path);
    }))
        families.add("swift-objective-c");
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
/** Pair scripts and native code within matching application-root groups. */
var identifyBridgeCandidates = function (scripts, native, roots) {
    var _a;
    var owner = function (path) { var _a; return (_a = roots.find(function (root) { return (0, appleBundleAnatomy_js_1.isWithin)(path, root); })) !== null && _a !== void 0 ? _a : null; };
    var scriptGroups = [];
    for (var _i = 0, scripts_1 = scripts; _i < scripts_1.length; _i++) {
        var script = scripts_1[_i];
        var root = owner(script.path);
        var last = scriptGroups.at(-1);
        if ((last === null || last === void 0 ? void 0 : last.root) === root)
            last.left.push(script);
        else
            scriptGroups.push({ root: root, left: [script] });
    }
    var nativeByRoot = new Map();
    for (var _b = 0, native_1 = native; _b < native_1.length; _b++) {
        var item = native_1[_b];
        var root = owner(item.path);
        var scoped = (_a = nativeByRoot.get(root)) !== null && _a !== void 0 ? _a : [];
        scoped.push(item);
        nativeByRoot.set(root, scoped);
    }
    var groups = scriptGroups.map(function (_a) {
        var _b;
        var root = _a.root, left = _a.left;
        return ({
            left: left,
            right: (_b = nativeByRoot.get(root)) !== null && _b !== void 0 ? _b : [],
        });
    });
    return (0, bridgeCandidateProjection_js_1.projectCartesianCandidates)({
        groups: groups,
        createCandidate: function (source_path, item) { return ({
            source_path: source_path,
            native_path: item.path,
            basis: bridgeBasis(item.path),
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
    return "javascript-and-native-content";
};
var projectionLimitations = function (facts) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (!facts.complete
    ? ["Source inventory coverage is partial; absence is unknown."]
    : []), true), (facts.uninventoriedImage
    ? [
        "The DMG's contents were not inventoried on this host; bundle absence is unknown.",
    ]
    : []), true), (facts.roots.length === 0
    ? [
        "No application bundle (Payload/*.app or *.app/Contents) was present in the supplied inventory pages.",
    ]
    : []), true), (facts.bundles.some(function (_a) {
    var layout = _a.layout, plist = _a.info_plist_path;
    return layout === "versioned-framework" && plist === null;
})
    ? [
        "A versioned framework has several version directories or no Versions/*/Resources/Info.plist; the Info.plist that Versions/Current selects is unknown because symlink targets are not inventoried.",
    ]
    : []), true), (facts.symlinks
    ? [
        "Symlinks are reported by path only; their targets are not inventoried, so bundles are reported at their real paths.",
    ]
    : []), true), (facts.unattributed > 0
    ? [
        "".concat(facts.unattributed, " inventoried entries outside every application root are not attributed to the application."),
    ]
    : []), true), (facts.sidecars
    ? [
        "AppleDouble sidecar entries (._* files and __MACOSX/) describe neighbouring files and are excluded from bundle roles.",
    ]
    : []), true), (facts.bridgeCandidateCoverage.status === "partial"
    ? [
        "Bridge candidate pairs exceeded the projection safety budget; ".concat(facts.bridgeCandidateCoverage.omitted_candidates, " hypotheses are omitted. Component arrays still include every component from the supplied inventory pages."),
    ]
    : []), true), [
    "Bundle roles follow path conventions. Read each info_plist_path with inspect_plist for CFBundleExecutable, identifiers, and declared services.",
    "Bundle identifiers and signing claims require dedicated plist and CMS parsing; this projection reports only exact paths and hashes.",
    "Runtime families are inferred from inventory formats and bounded framework path conventions, not observed runtime loading.",
    "Generic framework and dylib paths do not establish Swift or Objective-C; this inventory projection does not decode language metadata.",
    "Bridge candidates are path-based hypotheses, not observed runtime calls.",
    "A bridge basis is inferred from the native path and is repeated for every managed component.",
], false); };
var digest = function (value) {
    return (0, mobileApplicationGraphProjection_js_1.projectionDigest)(value, "Apple application projection");
};
