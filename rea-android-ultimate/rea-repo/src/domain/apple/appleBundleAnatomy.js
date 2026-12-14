"use strict";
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
exports.platformsOf = exports.detectBundles = exports.applicationRoots = exports.anatomyTailMatches = exports.anatomyChild = exports.anatomyNameIs = exports.isWithin = exports.isSidecar = exports.isMachOFormat = exports.appleBundleSchema = exports.appleComponentSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var pathSchema = zod_1.z.string().min(1);
var BUNDLE_EXTENSION = /\.(?:app|appex|xpc|framework|systemextension|dext|bundle|plugin|qlgenerator|mdimporter)$/iu;
var MACH_O_FORMATS = ["mach-o", "mach-o-universal"];
/** One inventoried file or directory with its content identity. */
exports.appleComponentSchema = zod_1.z.strictObject({
    path: pathSchema,
    artifact_id: (0, digests_js_1.prefixedDigestSchema)("art"),
    sha256: digests_js_1.digestSchema,
    format: zod_1.z.string().min(1),
});
/** One application root or nested bundle classified by path convention. */
exports.appleBundleSchema = zod_1.z.strictObject({
    path: pathSchema,
    parent_path: pathSchema.nullable(),
    layout: zod_1.z.enum(["shallow", "macos-deep", "versioned-framework"]),
    role: zod_1.z.enum([
        "application",
        "app-extension",
        "xpc-service",
        "framework",
        "login-item",
        "system-extension",
        "driver-extension",
        "plug-in",
        "resource-bundle",
        "bundle",
        "helper-application",
        "nested-application",
    ]),
    role_basis: zod_1.z.literal("path-convention"),
    info_plist_path: pathSchema.nullable(),
    executable_candidates: zod_1.z.array(pathSchema),
    signing_paths: zod_1.z.array(pathSchema),
});
/** Report whether an inventory format is a thin or universal Mach-O. */
var isMachOFormat = function (format) {
    return MACH_O_FORMATS.includes(format);
};
exports.isMachOFormat = isMachOFormat;
/** AppleDouble metadata written beside archived files (`._name`, `__MACOSX/`). */
var isSidecar = function (path) {
    var _a;
    var segments = path.split("/");
    return (segments.includes("__MACOSX") || ((_a = segments.at(-1)) !== null && _a !== void 0 ? _a : "").startsWith("._"));
};
exports.isSidecar = isSidecar;
var isWithin = function (path, root) {
    return root === "." || path === root || path.startsWith("".concat(root, "/"));
};
exports.isWithin = isWithin;
/**
 * English (en-US) case fold used only for Apple's fixed anatomy vocabulary.
 * Reported paths keep the archive spelling. Inventory identity stays case-sensitive.
 */
var anatomyNameIs = function (actual, expected) {
    return actual.toLocaleLowerCase("en-US") === expected.toLocaleLowerCase("en-US");
};
exports.anatomyNameIs = anatomyNameIs;
/** Directory entry that folds to one vocabulary word. The exact spelling wins. */
var anatomyChild = function (names, expected) {
    var _a;
    if (names === undefined)
        return null;
    var exact;
    var folded;
    for (var _i = 0, names_1 = names; _i < names_1.length; _i++) {
        var name_1 = names_1[_i];
        if (name_1 === expected)
            exact = name_1;
        else if ((0, exports.anatomyNameIs)(name_1, expected) &&
            (folded === undefined || (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(name_1, folded) < 0))
            folded = name_1;
    }
    return (_a = exact !== null && exact !== void 0 ? exact : folded) !== null && _a !== void 0 ? _a : null;
};
exports.anatomyChild = anatomyChild;
/**
 * Whether `path`'s tail matches anatomy vocabulary. `*` matches one segment
 * that is not itself a vocabulary comparison.
 */
var anatomyTailMatches = function (path, expected) {
    var actual = path.split("/");
    if (actual.length < expected.length)
        return false;
    var tail = actual.slice(-expected.length);
    return expected.every(function (name, index) {
        var segment = tail[index];
        if (segment === undefined || segment.length === 0)
            return false;
        return name === "*" || (0, exports.anatomyNameIs)(segment, name);
    });
};
exports.anatomyTailMatches = anatomyTailMatches;
/**
 * Outermost iOS (`Payload/X.app`) and macOS (`X.app/Contents/…`) applications.
 * An inventoried `.app` directory is its own root, `.`.
 */
var applicationRoots = function (entries, subject) {
    var _a;
    // A selected `.app` directory is the application, even when its inventory
    // is partial or lacks Contents/; coverage and limitations describe that.
    if (subject.format === "directory" && /\.app$/iu.test(subject.name))
        return ["."];
    var found = new Set();
    var _loop_1 = function (path) {
        if ((0, exports.isSidecar)(path))
            return "continue";
        var segments = path.split("/");
        var app = segments[1];
        if ((0, exports.anatomyNameIs)((_a = segments[0]) !== null && _a !== void 0 ? _a : "", "Payload") &&
            app !== undefined &&
            /\.app$/iu.test(app)) {
            found.add("".concat(segments[0], "/").concat(app));
            return "continue";
        }
        var index = segments.findIndex(function (segment, position) {
            var _a;
            return /\.app$/iu.test(segment) &&
                (0, exports.anatomyNameIs)((_a = segments[position + 1]) !== null && _a !== void 0 ? _a : "", "Contents");
        });
        if (index >= 0)
            found.add(segments.slice(0, index + 1).join("/"));
    };
    for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
        var path = entries_1[_i].path;
        _loop_1(path);
    }
    var roots = __spreadArray([], found, true);
    return roots
        .filter(function (root) { return !roots.some(function (other) { return other !== root && (0, exports.isWithin)(root, other); }); })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.applicationRoots = applicationRoots;
var detectBundles = function (entries, roots) {
    var _a;
    var paths = new Set(roots);
    var _loop_2 = function (path, kind) {
        if ((0, exports.isSidecar)(path))
            return "continue";
        var root = roots.find(function (candidate) { return (0, exports.isWithin)(path, candidate); });
        if (root === undefined)
            return "continue";
        var segments = path.split("/");
        var start = root === "." ? 0 : root.split("/").length;
        for (var index = start; index < segments.length; index++) {
            var segment = (_a = segments[index]) !== null && _a !== void 0 ? _a : "";
            var leaf = index === segments.length - 1;
            // A symlink or file named like a bundle has no observed contents.
            if (BUNDLE_EXTENSION.test(segment) && (!leaf || kind === "directory"))
                paths.add(segments.slice(0, index + 1).join("/"));
        }
    };
    for (var _i = 0, entries_2 = entries; _i < entries_2.length; _i++) {
        var _b = entries_2[_i], path = _b.path, kind = _b.kind;
        _loop_2(path, kind);
    }
    var tree = indexTree(entries);
    return __spreadArray([], paths, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints).map(function (path) {
        var layout = bundleLayout(path, tree);
        return {
            path: path,
            parent_path: enclosingBundle(path, paths),
            layout: layout,
            role: roots.includes(path) ? "application" : bundleRole(path),
            role_basis: "path-convention",
            info_plist_path: infoPlistPath(path, layout, tree),
            executable_candidates: executableCandidates(path, layout, tree),
            signing_paths: signingPaths(path, layout, tree),
        };
    });
};
exports.detectBundles = detectBundles;
var indexTree = function (entries) {
    var _a;
    var children = new Map();
    var files = new Map();
    var directories = new Set();
    for (var _i = 0, entries_3 = entries; _i < entries_3.length; _i++) {
        var _b = entries_3[_i], path = _b.path, kind = _b.kind, component = _b.component;
        if ((0, exports.isSidecar)(path))
            continue;
        if (kind === "file" && component !== undefined)
            files.set(path, component);
        if (kind === "directory")
            directories.add(path);
        var segments = path.split("/");
        var parent_1 = "";
        for (var _c = 0, segments_1 = segments; _c < segments_1.length; _c++) {
            var segment = segments_1[_c];
            var names = (_a = children.get(parent_1)) !== null && _a !== void 0 ? _a : new Set();
            names.add(segment);
            children.set(parent_1, names);
            parent_1 = joinPath(parent_1, segment);
            if (parent_1 !== path)
                directories.add(parent_1);
        }
    }
    return { children: children, files: files, directories: directories };
};
var joinPath = function (directory, name) {
    return directory === "" ? name : "".concat(directory, "/").concat(name);
};
var directoryOf = function (bundle) { return (bundle === "." ? "" : bundle); };
var enclosingBundle = function (path, bundles) {
    if (path === ".")
        return null;
    var segments = path.split("/");
    for (var length_1 = segments.length - 1; length_1 > 0; length_1--) {
        var candidate = segments.slice(0, length_1).join("/");
        if (bundles.has(candidate))
            return candidate;
    }
    return bundles.has(".") ? "." : null;
};
var bundleLayout = function (bundle, tree) {
    var names = tree.children.get(directoryOf(bundle));
    if ((0, exports.anatomyChild)(names, "Contents") !== null)
        return "macos-deep";
    if ((0, exports.anatomyChild)(names, "Versions") !== null)
        return "versioned-framework";
    return "shallow";
};
var bundleRole = function (bundle) {
    var _a, _b;
    var segments = bundle.split("/");
    var name = ((_a = segments.at(-1)) !== null && _a !== void 0 ? _a : "").toLowerCase();
    var container = segments.at(-2);
    if (name.endsWith(".appex"))
        return "app-extension";
    if (name.endsWith(".xpc"))
        return "xpc-service";
    if (name.endsWith(".framework"))
        return "framework";
    if (name.endsWith(".systemextension"))
        return "system-extension";
    if (name.endsWith(".dext"))
        return "driver-extension";
    if (name.endsWith(".bundle")) {
        if ((0, exports.anatomyNameIs)(container !== null && container !== void 0 ? container : "", "PlugIns"))
            return "plug-in";
        return (0, exports.anatomyNameIs)(container !== null && container !== void 0 ? container : "", "Resources")
            ? "resource-bundle"
            : "bundle";
    }
    if (!name.endsWith(".app"))
        return "plug-in";
    if ((0, exports.anatomyNameIs)(container !== null && container !== void 0 ? container : "", "LoginItems") &&
        (0, exports.anatomyNameIs)((_b = segments.at(-3)) !== null && _b !== void 0 ? _b : "", "Library"))
        return "login-item";
    if ((0, exports.anatomyNameIs)(container !== null && container !== void 0 ? container : "", "Helpers"))
        return "helper-application";
    return "nested-application";
};
/** Files directly inside one directory; nested bundles are deeper paths. */
var directFiles = function (directory, tree) {
    var _a;
    return __spreadArray([], ((_a = tree.children.get(directory)) !== null && _a !== void 0 ? _a : []), true).map(function (name) { return joinPath(directory, name); })
        .filter(function (path) { return tree.files.has(path); })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
/** Content directories; `Versions/Current` is a symlink outside the inventory. */
var contentDirectories = function (bundle, layout, tree) {
    var _a;
    var directory = directoryOf(bundle);
    if (layout === "macos-deep") {
        var contents = namedChild(tree, directory, "Contents");
        return contents === null ? [] : [contents];
    }
    if (layout === "shallow")
        return [directory];
    var versions = namedChild(tree, directory, "Versions");
    if (versions === null)
        return [];
    // Only real version directories count: Current is a symlink, and files
    // such as .DS_Store are not versions.
    return __spreadArray([], ((_a = tree.children.get(versions)) !== null && _a !== void 0 ? _a : []), true).filter(function (version) { return !(0, exports.anatomyNameIs)(version, "Current"); })
        .map(function (version) { return joinPath(versions, version); })
        .filter(function (version) { return tree.directories.has(version); })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
/** Child path using the archive's spelling of one anatomy name. */
var namedChild = function (tree, directory, expected) {
    var name = (0, exports.anatomyChild)(tree.children.get(directory), expected);
    return name === null ? null : joinPath(directory, name);
};
var infoPlistPath = function (bundle, layout, tree) {
    var directories = contentDirectories(bundle, layout, tree);
    // With several real versions, Versions/Current (a symlink outside the
    // inventory) decides which plist applies, so the plist stays unknown.
    if (directories.length !== 1)
        return null;
    var directory = directories[0];
    if (directory === undefined)
        return null;
    var parent = layout === "versioned-framework"
        ? namedChild(tree, directory, "Resources")
        : directory;
    if (parent === null)
        return null;
    var info = namedChild(tree, parent, "Info.plist");
    return info !== null && tree.files.has(info) ? info : null;
};
var executableCandidates = function (bundle, layout, tree) {
    return contentDirectories(bundle, layout, tree)
        .flatMap(function (directory) {
        var executableDirectory = layout === "macos-deep"
            ? namedChild(tree, directory, "MacOS")
            : directory;
        return executableDirectory === null
            ? []
            : directFiles(executableDirectory, tree);
    })
        .filter(function (path) { var _a, _b; return MACH_O_FORMATS.includes((_b = (_a = tree.files.get(path)) === null || _a === void 0 ? void 0 : _a.format) !== null && _b !== void 0 ? _b : ""); });
};
var signingPaths = function (bundle, layout, tree) {
    return contentDirectories(bundle, layout, tree)
        .flatMap(function (directory) {
        var signature = namedChild(tree, directory, "_CodeSignature");
        return [
            signature === null
                ? null
                : namedChild(tree, signature, "CodeResources"),
            namedChild(tree, directory, "embedded.provisionprofile"),
            namedChild(tree, directory, "embedded.mobileprovision"),
        ];
    })
        .filter(function (path) { return path !== null && tree.files.has(path); })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
/** Platforms of application roots whose layout was observed, not assumed. */
var platformsOf = function (bundles) {
    return __spreadArray([], new Set(bundles.flatMap(function (_a) {
        var role = _a.role, layout = _a.layout, plist = _a.info_plist_path;
        if (role !== "application")
            return [];
        if (layout === "macos-deep")
            return ["macos"];
        // An empty or partial root has no Contents/ either; require Info.plist.
        if (layout === "shallow" && plist !== null)
            return ["ios"];
        return [];
    })), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.platformsOf = platformsOf;
