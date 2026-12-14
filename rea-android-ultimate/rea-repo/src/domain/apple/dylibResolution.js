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
exports.traceDylibLoading = exports.dylibResolutionResultSchema = exports.machoSliceSchema = exports.dylibResolutionInputSchema = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var dyldPaths_js_1 = require("./dyldPaths.js");
var digests_js_1 = require("../digests.js");
var dyldEnvironment_js_1 = require("./dyldEnvironment.js");
var dylibResolutionFindings_js_1 = require("./dylibResolutionFindings.js");
/**
 * Normalized path below the analyzed root: nonempty segments joined by single
 * `/`, none of them `.` or `..`, without backslash or NUL. Advertised schema
 * patterns avoid look-around, which RE2 and Rust validators reject.
 */
var ROOT_RELATIVE_PATH = /^(?:[^\x2f\\\x00.][^\x2f\\\x00]*|\.[^\x2f\\\x00.][^\x2f\\\x00]*|\.\.[^\x2f\\\x00]+)(?:\x2f(?:[^\x2f\\\x00.][^\x2f\\\x00]*|\.[^\x2f\\\x00.][^\x2f\\\x00]*|\.\.[^\x2f\\\x00]+))*$/u;
var rootRelativePathSchema = zod_1.z
    .string()
    .min(1)
    .regex(ROOT_RELATIVE_PATH, "Use a normalized path relative to the analyzed root, without a leading or trailing '/', '//', or '.' and '..' segments");
/** Caller selection of process roots and one CPU slice. */
exports.dylibResolutionInputSchema = zod_1.z.strictObject({
    roots: zod_1.z.array(rootRelativePathSchema).min(1).optional(),
    architecture: zod_1.z.enum(["arm64", "arm64e", "x86_64"]).optional(),
});
var dependencyCommandSchema = zod_1.z.enum([
    "LC_LOAD_DYLIB",
    "LC_LOAD_WEAK_DYLIB",
    "LC_REEXPORT_DYLIB",
    "LC_LAZY_LOAD_DYLIB",
    "LC_LOAD_UPWARD_DYLIB",
]);
var dependencySchema = zod_1.z.strictObject({
    command: dependencyCommandSchema,
    encoding: zod_1.z.enum(["dylib_command", "dylib_use_command"]),
    install_name: zod_1.z.string(),
    weak: zod_1.z.boolean(),
    upward: zod_1.z.boolean(),
    reexport: zod_1.z.boolean(),
    delayed_init: zod_1.z.boolean(),
    current_version: zod_1.z.string(),
    compatibility_version: zod_1.z.string(),
});
/** Observed dylib-loading facts of one Mach-O slice. */
exports.machoSliceSchema = zod_1.z.strictObject({
    architecture: zod_1.z.string().min(1),
    /** Physical identity observed in the thin header and, for FAT, its table. */
    slice_offset: zod_1.z.number().int().nonnegative(),
    slice_size: zod_1.z.number().int().positive(),
    cpu_type: zod_1.z.number().int().nonnegative(),
    cpu_subtype: zod_1.z.number().int().nonnegative(),
    fat_cpu_type: zod_1.z.number().int().nonnegative().nullable(),
    fat_cpu_subtype: zod_1.z.number().int().nonnegative().nullable(),
    fat_alignment_exponent: zod_1.z.number().int().nonnegative().nullable(),
    file_type: zod_1.z.enum(["execute", "dylib", "bundle", "other"]),
    file_type_code: zod_1.z.number().int().nonnegative(),
    /** Raw LC_BUILD_VERSION platform number; null means no such command was observed. */
    platform: zod_1.z.number().int().nonnegative().nullable(),
    /** Every distinct build platform declared by LC_BUILD_VERSION/version-min commands. */
    platforms: zod_1.z.array(zod_1.z.number().int().nonnegative()),
    install_name: zod_1.z.string().nullable(),
    dependencies: zod_1.z.array(dependencySchema),
    rpaths: zod_1.z.array(zod_1.z.string()),
    dyld_environment: zod_1.z.array(zod_1.z.string()),
    code_signature_present: zod_1.z.boolean(),
});
var candidateSchema = zod_1.z.strictObject({
    path: zod_1.z.string(),
    source: zod_1.z.enum([
        "literal",
        "executable_path",
        "loader_path",
        "rpath",
        "already-loaded",
    ]),
    rpath: zod_1.z.string().nullable(),
    rpath_owner: zod_1.z.string().nullable(),
    outcome: zod_1.z.enum([
        "resolved",
        "absent",
        "not-mach-o",
        "malformed",
        "unsupported",
        "architecture-missing",
        "not-loadable",
        "platform-mismatch",
        "outside-target",
        "escapes-target",
        "undetermined",
    ]),
    resolved_path: zod_1.z.string().nullable(),
});
var edgeSchema = zod_1.z.strictObject(__assign(__assign({ root: zod_1.z.string(), architecture: zod_1.z.string(), loader: zod_1.z.string(), via: zod_1.z.array(zod_1.z.string()) }, dependencySchema.shape), { candidates: zod_1.z.array(candidateSchema), resolution: zod_1.z.strictObject({
        status: zod_1.z.enum(["resolved", "conditional", "unresolved", "undetermined"]),
        image: zod_1.z.string().nullable(),
    }), install_name_matches: zod_1.z.boolean().nullable(), 
    /**
     * The loader was reached through a conditional edge, so it might not load;
     * this edge describes what happens only if it does.
     */
    loader_conditional: zod_1.z.boolean() }));
var findingSchema = zod_1.z.strictObject({
    kind: zod_1.z.enum([
        "required-load-unresolved",
        "weak-load-unresolved",
        "lazy-load-unresolved",
        "earlier-rpath-candidate-absent",
        "dyld-environment-present",
    ]),
    edge_index: zod_1.z.number().int().nonnegative().nullable(),
    image: zod_1.z.string().nullable(),
    basis: zod_1.z.literal("derived"),
    explanation: zod_1.z.string().min(1),
});
var imageSchema = zod_1.z.strictObject({
    path: zod_1.z.string(),
    sha256: digests_js_1.digestSchema,
    parse_status: zod_1.z.enum(["parsed", "malformed", "unsupported"]),
    reason: zod_1.z.string().nullable(),
    slices: zod_1.z.array(exports.machoSliceSchema.omit({ dependencies: true })),
});
/** Static dyld load-path resolution for every selected process root. */
exports.dylibResolutionResultSchema = zod_1.z.strictObject({
    root_path: zod_1.z.string(),
    target_sha256: digests_js_1.digestSchema,
    roots: zod_1.z.array(zod_1.z.strictObject({ image: zod_1.z.string(), architecture: zod_1.z.string() })),
    images: zod_1.z.array(imageSchema),
    edges: zod_1.z.array(edgeSchema),
    findings: zod_1.z.array(findingSchema),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete", "partial"]),
        unparsed_images: zod_1.z.array(zod_1.z.string()),
        roots_without_architecture: zod_1.z.array(zod_1.z.string()),
    }),
    limitations: zod_1.z.array(zod_1.z.string().min(1)),
});
var candidateTemplates = function (dependency, loader, context) {
    var _a, _b;
    var name = dependency.install_name;
    if (!name.startsWith("@rpath/")) {
        var source = name.startsWith("@executable_path")
            ? "executable_path"
            : name.startsWith("@loader_path")
                ? "loader_path"
                : "literal";
        return [
            {
                expansion: (0, dyldPaths_js_1.expandPrefix)(name, {
                    ownerDirectory: (0, dyldPaths_js_1.directoryOf)(loader),
                    executable: context.executable,
                }),
                source: source,
                rpath: null,
                rpathOwner: null,
            },
        ];
    }
    var rest = name.slice("@rpath/".length);
    var owners = __spreadArray([], ((_b = (_a = context.loaded.get(loader)) === null || _a === void 0 ? void 0 : _a.chain) !== null && _b !== void 0 ? _b : [loader]), true).reverse();
    return owners.flatMap(function (owner) {
        var _a, _b;
        return ((_b = (_a = context.loaded.get(owner)) === null || _a === void 0 ? void 0 : _a.slice.rpaths) !== null && _b !== void 0 ? _b : []).map(function (rpath) {
            var base = (0, dyldPaths_js_1.expandPrefix)(rpath, {
                ownerDirectory: (0, dyldPaths_js_1.directoryOf)(owner),
                executable: context.executable,
            });
            var expansion = {
                scope: base.scope,
                path: base.scope === "outside"
                    ? "".concat(base.path.replace(/\/+$/u, ""), "/").concat(rest)
                    : "".concat(base.path).concat(base.path === "" ? "" : "/").concat(rest),
            };
            return { expansion: expansion, source: "rpath", rpath: rpath, rpathOwner: owner };
        });
    });
};
var evaluateCandidate = function (template, context) { return __awaiter(void 0, void 0, void 0, function () {
    var base, lookup, facts, outcome, slice, platformResult;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                base = {
                    path: template.expansion.path,
                    source: template.source,
                    rpath: template.rpath,
                    rpath_owner: template.rpathOwner,
                };
                if (template.expansion.scope === "outside")
                    return [2 /*return*/, __assign(__assign({}, base), { outcome: "outside-target", resolved_path: null })];
                if (template.expansion.scope === "undetermined")
                    return [2 /*return*/, __assign(__assign({}, base), { outcome: "undetermined", resolved_path: null })];
                return [4 /*yield*/, (0, dyldPaths_js_1.resolveTreePath)(context.view, template.expansion.path)];
            case 1:
                lookup = _a.sent();
                if (lookup.kind === "escapes")
                    return [2 /*return*/, __assign(__assign({}, base), { outcome: "escapes-target", resolved_path: null })];
                if (lookup.kind !== "file")
                    return [2 /*return*/, __assign(__assign({}, base), { outcome: "absent", resolved_path: null })];
                return [4 /*yield*/, imageFacts(context, lookup.path)];
            case 2:
                facts = _a.sent();
                if (facts.status !== "parsed")
                    outcome = facts.status;
                else {
                    slice = (0, dyldPaths_js_1.compatibleSlice)(facts.slices, context.processIdentity);
                    if (slice === undefined)
                        outcome = "architecture-missing";
                    // Dependency commands require a dylib; generic dyld image loadability
                    // also admits main executables and bundles for different operations.
                    else if (slice.file_type_code !== 6)
                        outcome = "not-loadable";
                    else {
                        platformResult = platformLoadability(context.platforms, slice.platforms, slice.file_type_code, context.processIdentity.architecture);
                        outcome =
                            platformResult === "compatible"
                                ? "resolved"
                                : platformResult === "incompatible"
                                    ? "platform-mismatch"
                                    : "undetermined";
                    }
                }
                return [2 /*return*/, __assign(__assign({}, base), { outcome: outcome, resolved_path: lookup.path })];
        }
    });
}); };
/** Apply dyld's documented cross-platform load cases and retain uncertain host cases. */
var platformLoadability = function (processPlatforms, imagePlatforms, fileType, architecture) {
    if (processPlatforms.length === 0 || imagePlatforms.length === 0)
        return "unknown";
    var outcomes = processPlatforms.map(function (processPlatform) {
        return imageLoadabilityForPlatform(processPlatform, imagePlatforms, fileType, architecture);
    });
    if (outcomes.every(function (outcome) { return outcome === "compatible"; }))
        return "compatible";
    if (outcomes.every(function (outcome) { return outcome === "incompatible"; }))
        return "incompatible";
    return "unknown";
};
var imageLoadabilityForPlatform = function (processPlatform, imagePlatforms, fileType, architecture) {
    if (imagePlatforms.includes(processPlatform))
        return "compatible";
    // These are explicit dyld loadableIntoProcess cross-platform cases.
    if (processPlatform === 6 && imagePlatforms.includes(1))
        return "compatible"; // macOS dylibs in Mac Catalyst processes
    if (processPlatform === 2 && imagePlatforms.includes(6))
        return "compatible"; // Catalyst dylibs in iOS processes
    if (processPlatform === 2 && imagePlatforms.includes(11))
        return "compatible"; // visionOS dylibs in iOS processes
    if (processPlatform === 7 && imagePlatforms.includes(12))
        return "compatible"; // visionOS simulator dylibs in iOS simulator processes
    if (processPlatform === 1 && fileType === 2 && imagePlatforms.includes(6))
        return "compatible"; // Catalyst main executables run on macOS
    // dyld's remaining exceptions depend on host architecture or a special path.
    if ((processPlatform === 2 &&
        imagePlatforms.includes(1) &&
        architecture.startsWith("arm64")) ||
        ([7, 8, 9].includes(processPlatform) && imagePlatforms.includes(1)))
        return "unknown";
    if (isKnownPlatform(processPlatform) && imagePlatforms.every(isKnownPlatform))
        return "incompatible";
    return "unknown";
};
var isKnownPlatform = function (platform) {
    return platform >= 1 && platform <= 12;
};
var imageFacts = function (context, path) { return __awaiter(void 0, void 0, void 0, function () {
    var known, facts;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                known = context.images.get(path);
                if (known !== undefined)
                    return [2 /*return*/, known];
                return [4 /*yield*/, context.view.image(path)];
            case 1:
                facts = _a.sent();
                context.images.set(path, facts);
                return [2 /*return*/, facts];
        }
    });
}); };
var resolution = function (candidates) {
    var external = false;
    for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
        var candidate = candidates_1[_i];
        if (candidate.outcome === "resolved")
            return {
                status: external ? "conditional" : "resolved",
                image: candidate.resolved_path,
            };
        // dyld might load these; REA cannot decide them from the analyzed root.
        if (candidate.outcome === "outside-target" ||
            candidate.outcome === "escapes-target" ||
            candidate.outcome === "unsupported" ||
            candidate.outcome === "undetermined")
            external = true;
    }
    return { status: external ? "undetermined" : "unresolved", image: null };
};
var resolveDependency = function (dependency, loader, context) { return __awaiter(void 0, void 0, void 0, function () {
    var current, chain, loaded, candidates, _i, _a, template, candidate, modeled, searchUnknown, searched, resolved, image, slice;
    var _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                current = context.loaded.get(loader);
                chain = (_b = current === null || current === void 0 ? void 0 : current.chain) !== null && _b !== void 0 ? _b : [loader];
                loaded = dependency.install_name.startsWith("@rpath/")
                    ? context.byInstallName.get(dependency.install_name)
                    : undefined;
                candidates = [];
                if (!(loaded !== undefined)) return [3 /*break*/, 1];
                candidates.push({
                    path: dependency.install_name,
                    source: "already-loaded",
                    rpath: null,
                    rpath_owner: null,
                    outcome: "resolved",
                    resolved_path: loaded,
                });
                return [3 /*break*/, 5];
            case 1:
                _i = 0, _a = candidateTemplates(dependency, loader, context);
                _e.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                template = _a[_i];
                return [4 /*yield*/, evaluateCandidate(template, context)];
            case 3:
                candidate = _e.sent();
                candidates.push(candidate);
                // dyld stops at the first loadable candidate.
                if (candidate.outcome === "resolved")
                    return [3 /*break*/, 5];
                _e.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5:
                modeled = resolution(candidates);
                searchUnknown = loaded === undefined &&
                    (0, dyldEnvironment_js_1.hasApplicableDyldOverrides)(context.searchOverrides, dependency.install_name, modeled.image !== null);
                if (searchUnknown)
                    context.environmentRoots.add(context.root);
                searched = searchUnknown
                    ? __assign(__assign({}, modeled), { status: modeled.image === null ? "undetermined" : "conditional" }) : modeled;
                resolved = loaded !== undefined &&
                    ((_c = context.loaded.get(loaded)) === null || _c === void 0 ? void 0 : _c.conditional) === true &&
                    searched.status === "resolved"
                    ? __assign(__assign({}, searched), { status: "conditional" }) : searched;
                image = resolved.image === null ? undefined : context.images.get(resolved.image);
                slice = (image === null || image === void 0 ? void 0 : image.status) === "parsed"
                    ? (0, dyldPaths_js_1.compatibleSlice)(image.slices, context.processIdentity)
                    : undefined;
                return [2 /*return*/, __assign(__assign({ root: context.root, architecture: context.processIdentity.architecture, loader: loader, via: __spreadArray([], chain, true) }, dependency), { candidates: candidates, resolution: resolved, install_name_matches: slice === undefined || slice.install_name === null
                            ? null
                            : slice.install_name === dependency.install_name, loader_conditional: (_d = current === null || current === void 0 ? void 0 : current.conditional) !== null && _d !== void 0 ? _d : false })];
        }
    });
}); };
/**
 * Follow dyld4's dependents-first order: resolve every dependency of one
 * image, then recurse into the images it newly loaded, in load-command order.
 */
var traceProcess = function (context, rootSlice, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var edges, pending, loader, current, created, _i, _a, dependency, edge, image, facts, slice;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                edges = [];
                context.loaded.set(context.root, {
                    slice: rootSlice,
                    chain: [context.root],
                    conditional: false,
                });
                if (rootSlice.install_name !== null &&
                    rootSlice.install_name.startsWith("@rpath/"))
                    context.byInstallName.set(rootSlice.install_name, context.root);
                pending = [context.root];
                _c.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 6];
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError("trace_dylib_resolution", {
                        cause: signal.reason,
                    });
                loader = (_b = pending.pop()) !== null && _b !== void 0 ? _b : "";
                current = context.loaded.get(loader);
                if (current === undefined)
                    return [3 /*break*/, 1];
                created = [];
                _i = 0, _a = current.slice.dependencies;
                _c.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                dependency = _a[_i];
                return [4 /*yield*/, resolveDependency(dependency, loader, context)];
            case 3:
                edge = _c.sent();
                edges.push(edge);
                // dyld loads LC_LAZY_LOAD_DYLIB images on first use, not at launch.
                if (dependency.command === "LC_LAZY_LOAD_DYLIB")
                    return [3 /*break*/, 4];
                image = edge.resolution.image;
                if (image === null || context.loaded.has(image))
                    return [3 /*break*/, 4];
                facts = context.images.get(image);
                slice = (facts === null || facts === void 0 ? void 0 : facts.status) === "parsed"
                    ? (0, dyldPaths_js_1.compatibleSlice)(facts.slices, context.processIdentity)
                    : undefined;
                if (slice === undefined)
                    return [3 /*break*/, 4];
                context.loaded.set(image, {
                    slice: slice,
                    chain: __spreadArray(__spreadArray([], current.chain, true), [image], false),
                    // dyld may load an unknown earlier candidate instead of this fallback.
                    conditional: current.conditional || edge.resolution.status === "conditional",
                });
                if (slice.install_name !== null &&
                    slice.install_name.startsWith("@rpath/") &&
                    !context.byInstallName.has(slice.install_name))
                    context.byInstallName.set(slice.install_name, image);
                created.push(image);
                _c.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5:
                pending.push.apply(pending, created.reverse());
                return [3 /*break*/, 1];
            case 6: return [2 /*return*/, edges];
        }
    });
}); };
/** Trace dyld load paths from each process root through the analyzed root. */
var traceDylibLoading = function (view, request) { return __awaiter(void 0, void 0, void 0, function () {
    var images, _i, _a, path, _b, _c, _d, roots, rootSlices, edges, withoutArchitecture, environmentRoots, _e, _f, root, facts, slices, _g, slices_1, slice, executable, searchOverrides, _h, _j, _k, reported, unparsed;
    var _l;
    return __generator(this, function (_m) {
        switch (_m.label) {
            case 0:
                images = new Map();
                _i = 0, _a = (_l = request.unclassified) !== null && _l !== void 0 ? _l : [];
                _m.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                path = _a[_i];
                _c = (_b = images).set;
                _d = [path];
                return [4 /*yield*/, view.image(path)];
            case 2:
                _c.apply(_b, _d.concat([_m.sent()]));
                _m.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4:
                roots = [];
                rootSlices = [];
                edges = [];
                withoutArchitecture = [];
                environmentRoots = new Set();
                _e = 0, _f = request.roots;
                _m.label = 5;
            case 5:
                if (!(_e < _f.length)) return [3 /*break*/, 11];
                root = _f[_e];
                return [4 /*yield*/, view.image(root)];
            case 6:
                facts = _m.sent();
                images.set(root, facts);
                if (facts.status !== "parsed")
                    return [3 /*break*/, 10];
                slices = facts.slices.filter(function (_a) {
                    var architecture = _a.architecture;
                    return request.architecture === undefined ||
                        architecture === request.architecture;
                });
                if (slices.length === 0)
                    withoutArchitecture.push(root);
                _g = 0, slices_1 = slices;
                _m.label = 7;
            case 7:
                if (!(_g < slices_1.length)) return [3 /*break*/, 10];
                slice = slices_1[_g];
                executable = slice.file_type === "execute" ? root : null;
                searchOverrides = executable === null
                    ? []
                    : (0, dyldEnvironment_js_1.embeddedDyldOverrides)(slice.dyld_environment, slice.platforms);
                // Inserted libraries introduce unexamined images even without dependencies.
                if (searchOverrides.some(function (_a) {
                    var variable = _a.variable, value = _a.value;
                    return variable === "DYLD_INSERT_LIBRARIES" && value !== "";
                }))
                    environmentRoots.add(root);
                roots.push({ image: root, architecture: slice.architecture });
                rootSlices.push({ image: root, slice: slice });
                _j = (_h = edges.push).apply;
                _k = [edges];
                return [4 /*yield*/, traceProcess({
                        view: view,
                        root: root,
                        processIdentity: {
                            architecture: slice.architecture,
                            cpu_type: slice.cpu_type,
                            cpu_subtype: slice.cpu_subtype,
                        },
                        searchOverrides: searchOverrides,
                        environmentRoots: environmentRoots,
                        platforms: slice.platforms,
                        executable: executable,
                        loaded: new Map(),
                        byInstallName: new Map(),
                        images: images,
                    }, slice, request.signal)];
            case 8:
                _j.apply(_h, _k.concat([(_m.sent())]));
                _m.label = 9;
            case 9:
                _g++;
                return [3 /*break*/, 7];
            case 10:
                _e++;
                return [3 /*break*/, 5];
            case 11:
                reported = __spreadArray([], images.entries(), true).filter(function (_a) {
                    var facts = _a[1];
                    return facts.status !== "not-mach-o";
                })
                    .sort(function (_a, _b) {
                    var left = _a[0];
                    var right = _b[0];
                    return compare(left, right);
                });
                unparsed = reported
                    .filter(function (_a) {
                    var facts = _a[1];
                    return facts.status !== "parsed";
                })
                    .map(function (_a) {
                    var path = _a[0];
                    return path;
                });
                return [2 /*return*/, {
                        roots: roots,
                        images: reported.map(function (_a) {
                            var path = _a[0], facts = _a[1];
                            return ({
                                path: path,
                                parse_status: facts.status === "not-mach-o" ? "unsupported" : facts.status,
                                reason: facts.status === "parsed" || facts.status === "not-mach-o"
                                    ? null
                                    : facts.reason,
                                slices: facts.status === "parsed" ? facts.slices.map(withoutDependencies) : [],
                            });
                        }),
                        edges: edges,
                        findings: (0, dylibResolutionFindings_js_1.deriveFindings)(edges, rootSlices),
                        coverage: {
                            status: unparsed.length === 0 &&
                                withoutArchitecture.length === 0 &&
                                environmentRoots.size === 0
                                ? "complete"
                                : "partial",
                            unparsed_images: unparsed,
                            roots_without_architecture: withoutArchitecture,
                        },
                        limitations: __spreadArray(__spreadArray([], dylibResolutionFindings_js_1.DYLIB_RESOLUTION_LIMITATIONS, true), (environmentRoots.size === 0
                            ? []
                            : [
                                "Roots ".concat(__spreadArray([], environmentRoots, true).join(", "), " request applicable image-selection inputs through LC_DYLD_ENVIRONMENT that are not modeled; affected dependencies or inserted images remain uncertain."),
                            ]), true),
                    }];
        }
    });
}); };
exports.traceDylibLoading = traceDylibLoading;
var withoutDependencies = function (slice) { return ({
    architecture: slice.architecture,
    slice_offset: slice.slice_offset,
    slice_size: slice.slice_size,
    cpu_type: slice.cpu_type,
    cpu_subtype: slice.cpu_subtype,
    fat_cpu_type: slice.fat_cpu_type,
    fat_cpu_subtype: slice.fat_cpu_subtype,
    fat_alignment_exponent: slice.fat_alignment_exponent,
    file_type: slice.file_type,
    file_type_code: slice.file_type_code,
    platform: slice.platform,
    platforms: slice.platforms,
    install_name: slice.install_name,
    rpaths: slice.rpaths,
    dyld_environment: slice.dyld_environment,
    code_signature_present: slice.code_signature_present,
}); };
var compare = function (left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
};
