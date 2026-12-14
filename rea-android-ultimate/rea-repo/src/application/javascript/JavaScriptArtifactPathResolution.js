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
exports.artifactPathResolutionProperties = exports.resolveArtifactPathByContext = exports.moduleResolutionModeProperties = void 0;
var node_module_1 = require("node:module");
var node_path_1 = require("node:path");
var artifactIdentity_js_1 = require("../../domain/artifactIdentity.js");
var artifactPathSyntax_js_1 = require("../../domain/artifactPathSyntax.js");
var javascriptPackageImportAliases_js_1 = require("../../domain/javascript/javascriptPackageImportAliases.js");
var TypeScriptEmittedSourceCandidates_js_1 = require("../TypeScriptEmittedSourceCandidates.js");
var javascriptModuleSpecifier_js_1 = require("../../domain/javascript/javascriptModuleSpecifier.js");
var result_js_1 = require("../../domain/result.js");
/** Preserve an explicitly retained loader mode on graph relationships. */
var moduleResolutionModeProperties = function (mode) {
    return mode === undefined ? {} : { resolution_mode: mode };
};
exports.moduleResolutionModeProperties = moduleResolutionModeProperties;
var EXTENSIONS = [
    ".js",
    ".cjs",
    ".mjs",
    ".ts",
    ".tsx",
    ".json",
    ".html",
    ".node",
];
// A private URL namespace for logical artifact paths, including root packages.
// Encode inventory segments so filename punctuation remains literal in the base.
var PACKAGE_ARTIFACT_ROOT_URL = new URL("file:///rea-artifact/");
var encodePackageMetadataUrl = function (path) {
    return new URL(path.split("/").map(encodeURIComponent).join("/"), PACKAGE_ARTIFACT_ROOT_URL);
};
// URL identity cannot represent lone UTF-16 surrogates. Use request-local
// opaque segments only for structural admission, never inventory lookup. A
// target cannot spell these identities after URL's tab/newline preprocessing.
var packageMetadataUrl = function (path, relativeTarget) {
    var _a;
    try {
        return (0, result_js_1.ok)(encodePackageMetadataUrl(path));
    }
    catch (cause) {
        if (!(cause instanceof URIError))
            throw cause;
        var reserved_1 = new Set((_a = "".concat(path, "\n").concat(relativeTarget.replace(/[\t\n\r]/gu, "")).match(/rea-opaque-\d+/gu)) !== null && _a !== void 0 ? _a : []);
        var structuralSegments_1 = new Set();
        var nextIdentity_1 = 0;
        var structuralPath = path
            .split("/")
            .map(function (segment) {
            try {
                return encodeURIComponent(segment);
            }
            catch (segmentCause) {
                if (!(segmentCause instanceof URIError))
                    throw segmentCause;
                var identity = void 0;
                do
                    identity = "rea-opaque-".concat(nextIdentity_1++);
                while (reserved_1.has(identity));
                reserved_1.add(identity);
                structuralSegments_1.add(identity);
                return identity;
            }
        })
            .join("/");
        return (0, result_js_1.err)({
            structuralUrl: new URL(structuralPath, PACKAGE_ARTIFACT_ROOT_URL),
            structuralSegments: structuralSegments_1,
            limitation: "Package metadata path ".concat(JSON.stringify(path), " contains an unpaired UTF-16 surrogate and cannot be represented as a URL."),
        });
    }
};
/** Resolve one declaration while preserving its original input identity. */
var resolveArtifactPathByContext = function (input) {
    var resolution = resolvePath(input);
    var facts = __assign(__assign({ declared_path: input.declaredPath, resolution_context: input.context, limitations: resolution.limitations }, (resolution.candidatePath === undefined
        ? {}
        : { candidate_path: resolution.candidatePath })), (resolution.conditionalResolutions === undefined
        ? {}
        : { conditional_resolutions: resolution.conditionalResolutions }));
    return resolution.status === "resolved"
        ? __assign(__assign({}, facts), { resolved_path: resolution.resolvedPath, resolution_status: resolution.status }) : __assign(__assign({}, facts), { resolved_path: null, resolution_status: resolution.status });
};
exports.resolveArtifactPathByContext = resolveArtifactPathByContext;
/** Project retained conditional identities without flattening them into display text. */
var artifactPathResolutionProperties = function (resolution) { return (__assign(__assign({}, ((resolution === null || resolution === void 0 ? void 0 : resolution.candidate_path) === undefined
    ? {}
    : { candidate_path: resolution.candidate_path })), ((resolution === null || resolution === void 0 ? void 0 : resolution.conditional_resolutions) === undefined
    ? {}
    : {
        conditional_resolutions: resolution.conditional_resolutions.map(function (branch) { return (__assign({ mode: branch.mode, resolution_status: branch.resolution_status, resolved_path: branch.resolved_path, limitations: __spreadArray([], branch.limitations, true) }, (branch.candidate_path === undefined
            ? {}
            : { candidate_path: branch.candidate_path }))); }),
    }))); };
exports.artifactPathResolutionProperties = artifactPathResolutionProperties;
var conditionalResolution = function (mode, result) { return (__assign({ mode: mode, resolution_status: result.status, resolved_path: result.resolvedPath, limitations: result.limitations }, (result.candidatePath === undefined
    ? {}
    : { candidate_path: result.candidatePath }))); };
var resolvePath = function (input) {
    var _a, _b;
    if (input.runtimePathKind === "node-entrypoint")
        return resolveNodeRuntimeEntrypoint(input);
    if (input.moduleKind === "compiler-dependent") {
        var imported = resolvePath(__assign(__assign({}, input), { moduleKind: "import" }));
        var required = resolvePath(__assign(__assign({}, input), { moduleKind: "require" }));
        var sameOutcome = imported.status === required.status &&
            imported.resolvedPath === required.resolvedPath &&
            imported.candidatePath === required.candidatePath;
        var limitation = "Static TypeScript loader mode is compiler-dependent without retained compiler options. " +
            (sameOutcome
                ? "Node import and require resolution agree on this outcome."
                : "Node import and require resolution disagree; neither branch is an established target.");
        return sameOutcome
            ? __assign(__assign({}, imported), { limitations: __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], imported.limitations, true), required.limitations, true), [
                    limitation,
                ], false)), true) }) : {
            resolvedPath: null,
            status: "unavailable",
            limitations: [limitation],
            conditionalResolutions: [
                conditionalResolution("import", imported),
                conditionalResolution("require", required),
            ],
        };
    }
    if (input.runtimePathKind === "url-resource")
        return resolveExactUrlResource(input);
    if (input.runtimePathKind === "exact-file" && isRuntimePathDeclaration(input))
        return resolveRuntimeEntrypoint(input);
    // Package import keys are literal lookup identities, not artifact paths.
    // The selected target is admitted separately by resolveExportTarget.
    if (input.context === "module-specifier" &&
        input.declaredPath.startsWith("#"))
        return resolvePackageImportAlias(input, input.declaredPath);
    var candidate = contextualCandidate(input);
    if (typeof candidate !== "string")
        return candidate;
    var confined = confineCandidate(candidate);
    if (typeof confined !== "string")
        return confined;
    if (input.context === "html-reference" || input.context === "url-reference")
        return ((_a = resolveFileCandidates(input, [confined])) !== null && _a !== void 0 ? _a : unresolvedCandidate("not-found", [
            "The exact ".concat(input.context === "html-reference" ? "HTML" : "URL", " resource ").concat(confined, " was not found among the selected application files."),
        ]));
    var isModuleUrlPath = input.context === "module-specifier" &&
        ((0, javascriptModuleSpecifier_js_1.isRelativeJavaScriptModuleSpecifier)(input.declaredPath) ||
            input.declaredPath.startsWith("/") ||
            fileUrlPath(input.declaredPath) !== undefined);
    var emittedSourceCandidates = isModuleUrlPath && input.moduleKind !== undefined
        ? (0, TypeScriptEmittedSourceCandidates_js_1.typescriptEmittedSourceCandidates)(input.sourcePath, confined)
        : [];
    if (isModuleUrlPath && input.moduleKind === "import")
        return ((_b = resolveRuntimeSourceCandidates(input, confined, emittedSourceCandidates)) !== null && _b !== void 0 ? _b : notFoundCandidate());
    return resolveCandidate(input, confined, new Set(), emittedSourceCandidates);
};
var resolveExactUrlResource = function (input) {
    var _a;
    // Electron loadURL requires a protocol. A scheme-less string is not relative
    // to the calling script; filesystem paths belong to loadFile.
    if (!(0, artifactPathSyntax_js_1.hasScheme)(input.declaredPath))
        return unresolvedCandidate("unavailable", [
            "Electron loadURL requires a URL protocol; relative filesystem paths belong to loadFile.",
        ]);
    if (!/^file:/iu.test(input.declaredPath))
        return unresolvedCandidate("external", [
            "Only file URLs can be mapped to selected local application artifacts.",
        ]);
    var urlContextCandidate = contextualCandidate(input);
    if (typeof urlContextCandidate !== "string")
        return urlContextCandidate;
    var confined = confineCandidate(urlContextCandidate);
    if (typeof confined !== "string")
        return confined;
    return ((_a = resolveFileCandidates(input, [confined])) !== null && _a !== void 0 ? _a : {
        resolvedPath: null,
        status: "not-found",
        candidatePath: confined,
        limitations: [
            "The exact URL resource ".concat(confined, " was not found among the selected application files."),
        ],
    });
};
var isRuntimePathDeclaration = function (input) {
    return input.context === "filesystem-expression" ||
        (input.context === "module-specifier" &&
            ((0, javascriptModuleSpecifier_js_1.isRelativeJavaScriptModuleSpecifier)(input.declaredPath) ||
                input.declaredPath.startsWith("/") ||
                fileUrlPath(input.declaredPath) !== undefined));
};
var resolveNodeRuntimeEntrypoint = function (input) {
    var _runtimePathKind = input.runtimePathKind, sourceInput = __rest(input, ["runtimePathKind"]);
    var runtimeInput = __assign(__assign({}, sourceInput), { moduleKind: "require" });
    if (!isRuntimePathDeclaration(runtimeInput))
        return resolvePath(runtimeInput);
    var candidate = contextualCandidate(runtimeInput);
    if (typeof candidate !== "string")
        return candidate;
    var confined = confineCandidate(candidate);
    if (typeof confined !== "string")
        return confined;
    // Node entrypoints use runtime file/directory probes. They do not originate
    // in emitted TypeScript import syntax and cannot select a source substitute.
    var resolution = resolveCandidate(runtimeInput, confined, new Set());
    // Runtime entrypoint analysis has no extension or directory fallback, but
    // retain the normalized loader path when that exact target is absent.
    return resolution.status === "not-found" &&
        resolution.candidatePath === undefined
        ? __assign(__assign({}, resolution), { candidatePath: confined }) : resolution;
};
var resolveRuntimeEntrypoint = function (input) {
    var _a;
    var rejected = rejectDeclaration(input.declaredPath);
    if (rejected !== null)
        return rejected;
    if ((0, artifactPathSyntax_js_1.hasScheme)(input.declaredPath) || (0, artifactPathSyntax_js_1.looksExternal)(input.declaredPath))
        return unresolvedCandidate("external", [
            "Electron runtime entrypoints must identify local paths, not external URLs.",
        ]);
    var candidate = confineCandidate(relativeCandidate(input.sourcePath, input.declaredPath));
    if (typeof candidate !== "string")
        return candidate;
    return ((_a = resolveFileCandidates(input, [candidate])) !== null && _a !== void 0 ? _a : {
        resolvedPath: null,
        status: "not-found",
        candidatePath: candidate,
        limitations: [
            "The declared Electron runtime entrypoint ".concat(candidate, " was not found as an exact file among the selected application files; extension and directory fallback were not attempted."),
        ],
    });
};
var resolveRuntimeSourceCandidates = function (input, exactPath, sourceCandidates) {
    var exactCandidate = {
        path: exactPath,
        kind: "implementation",
    };
    for (var _i = 0, _a = __spreadArray([exactCandidate], sourceCandidates, true); _i < _a.length; _i++) {
        var candidate = _a[_i];
        var selected = findFileCandidate(input, candidate.path);
        if (selected === null)
            continue;
        return candidate.kind === "declaration"
            ? {
                resolvedPath: null,
                status: "unavailable",
                candidatePath: candidate.path,
                limitations: [
                    "Only a TypeScript declaration fallback was found; it does not establish the requested runtime module.",
                ],
            }
            : selected;
    }
    return null;
};
var rejectDeclaration = function (declared, literalPercent, allowEmptyPath) {
    if (literalPercent === void 0) { literalPercent = false; }
    if (allowEmptyPath === void 0) { allowEmptyPath = false; }
    if (declared.length === 0 && !allowEmptyPath)
        return unresolvedCandidate("rejected", ["The declared path is empty."]);
    if (declared.includes("\0") || declared.includes("\\"))
        return unresolvedCandidate("rejected", [
            "NUL and backslash path syntax are not admitted for canonical artifact paths.",
        ]);
    if (!literalPercent && !(0, artifactPathSyntax_js_1.admitsCanonicalPathSyntax)(declared))
        return unresolvedCandidate("rejected", [
            "Encoded dot or separator bytes are rejected before artifact path resolution.",
        ]);
    return null;
};
/**
 * Node's CommonJS loader never percent-decodes a request or a legacy package
 * main, so `%2e` and `%2f` there are literal filename bytes, not encoded dots
 * or separators. Root confinement still applies to the joined candidate.
 */
var declaresLiteralPercent = function (input) {
    return input.moduleKind === "require" &&
        (input.context === "module-specifier" ||
            input.context === "package-entrypoint");
};
var contextualCandidate = function (input) {
    var context = input.context;
    if (context === "html-reference")
        return htmlCandidate(input);
    // URL suffixes are evidence, not pathname bytes. Admit only the path while
    // retaining the complete declaration on the resolution result.
    var declared = context === "url-reference"
        ? (0, artifactPathSyntax_js_1.stripQueryAndFragment)(input.declaredPath)
        : input.declaredPath;
    if (context === "url-reference" && declared.length === 0)
        return input.runtimePathKind === "url-resource"
            ? unresolvedCandidate("unavailable", [
                "A suffix-only runtime URL requires the window's current document URL; the calling script does not establish that base.",
            ])
            : unresolvedCandidate("rejected", [
                "The URL reference contains no pathname, and its base document is not established by this analysis.",
            ]);
    if (context === "module-specifier" && /^file:/iu.test(declared)) {
        var fileUrl = fileUrlPath(declared);
        if (fileUrl === null)
            return unresolvedCandidate("rejected", [
                "The file URL path contains syntax that cannot identify a canonical artifact path.",
            ]);
        if (fileUrl !== undefined)
            return input.moduleKind === "require"
                ? unresolvedCandidate("external", [
                    "Node CommonJS require specifiers do not resolve file URLs as local artifacts.",
                ])
                : fileUrl;
        return unresolvedCandidate("external", [
            "File URL authorities or invalid file URL forms cannot be mapped to artifact-local paths.",
        ]);
    }
    var hasUrlPathSemantics = context === "module-specifier" && input.moduleKind === "import";
    if (hasUrlPathSemantics)
        declared = (0, artifactPathSyntax_js_1.htmlUrlText)(declared);
    var rejected = rejectDeclaration(declared, declaresLiteralPercent(input) || hasUrlPathSemantics);
    if (rejected !== null)
        return rejected;
    if (context === "module-specifier") {
        if ((0, artifactPathSyntax_js_1.hasScheme)(declared))
            return unresolvedCandidate("external", [
                "URL and Node builtin schemes are outside static artifact module resolution.",
            ]);
        if (!(0, javascriptModuleSpecifier_js_1.isRelativeJavaScriptModuleSpecifier)(declared) &&
            !declared.startsWith("/"))
            return bareModuleCandidate(input);
        if (input.moduleKind !== "require") {
            if (/%(?:2f|5c)/iu.test((0, artifactPathSyntax_js_1.stripQueryAndFragment)(declared)))
                return unresolvedCandidate("rejected", [
                    "ES module URL paths cannot contain percent-encoded slash or backslash bytes.",
                ]);
            var decoded = decodeModuleUrlPath((0, artifactPathSyntax_js_1.stripQueryAndFragment)(declared));
            if (typeof decoded !== "string")
                return decoded;
            declared = decoded;
        }
    }
    else if ((0, artifactPathSyntax_js_1.looksExternal)(declared))
        return unresolvedCandidate("external", [
            "URL schemes and protocol-relative URLs are outside this local artifact path context.",
        ]);
    if (context === "url-reference") {
        // A file base gives raw drive-letter segments special meaning, including
        // after dot segments reach the root. Parse before percent decoding so an
        // encoded drive-like filename stays literal. The synthetic base establishes
        // only this ambiguity; it does not establish the source's runtime scheme.
        var sourceUrlPath = input.sourcePath
            .split("/")
            .map(encodeURIComponent)
            .join("/");
        var fileReference = URL.parse(declared, "file:///".concat(sourceUrlPath));
        if (fileReference === null)
            return unresolvedCandidate("rejected", [
                "The URL reference cannot be parsed as a URL.",
            ]);
        if (/^\/[A-Za-z]:(?:\/|$)/u.test(fileReference.pathname))
            return unresolvedCandidate("unavailable", [
                "Drive-letter URL paths cannot be mapped without the source URL scheme and filesystem root.",
            ]);
        var decoded = (0, artifactPathSyntax_js_1.percentDecodeUrlPath)(declared);
        if (decoded === null)
            return unresolvedCandidate("rejected", [
                "The URL reference path percent-decodes to NUL or to bytes that are not UTF-8.",
            ]);
        var candidate = urlRelativeCandidate(node_path_1.posix.dirname(input.sourcePath), decoded);
        return typeof candidate === "string"
            ? exactUrlPathCandidate(decoded, candidate, "URL")
            : candidate;
    }
    if (context === "module-specifier" && input.moduleKind === "import") {
        var candidate = urlRelativeCandidate(node_path_1.posix.dirname(input.sourcePath), declared);
        return typeof candidate === "string"
            ? exactUrlPathCandidate(declared, candidate, "module URL")
            : candidate;
    }
    return relativeCandidate(input.sourcePath, declared);
};
var decodeModuleUrlPath = function (declared) {
    var decoded;
    try {
        decoded = decodeURIComponent(declared);
    }
    catch (cause) {
        void cause;
        return unresolvedCandidate("rejected", [
            "The module URL path contains malformed percent encoding.",
        ]);
    }
    return decoded.includes("\0")
        ? unresolvedCandidate("rejected", [
            "The decoded module URL path contains NUL.",
        ])
        : decoded;
};
var relativeCandidate = function (sourcePath, declared) {
    return declared.startsWith("/")
        ? declared.slice(1)
        : node_path_1.posix.join(node_path_1.posix.dirname(sourcePath), declared);
};
var urlDirectoryState = function (directory) { return ({
    escapes: 0,
    segments: directory === "" || directory === "." ? [] : directory.split("/"),
}); };
/**
 * Apply URL dot segments: `..` removes the previous segment even when it is
 * empty, so `assets//../app.js` names `assets/app.js`. A final `.` or `..`
 * leaves directory form, as the URL parser does.
 */
var applyUrlReference = function (base, reference) {
    var absolute = reference.startsWith("/");
    var segments = absolute ? [] : __spreadArray([], base.segments, true);
    var escapes = absolute ? 0 : base.escapes;
    var parts = (absolute ? reference.slice(1) : reference).split("/");
    for (var _i = 0, _a = parts.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], part = _b[1];
        if (part !== "." && part !== "..") {
            segments.push(part);
            continue;
        }
        if (part === "..")
            if (segments.length > 0)
                segments.pop();
            else
                escapes += 1;
        if (index === parts.length - 1)
            segments.push("");
    }
    return { escapes: escapes, segments: segments };
};
/** A relative reference replaces the base URL's final path segment. */
var urlBaseDirectory = function (base) { return ({
    escapes: base.escapes,
    segments: base.segments.slice(0, -1),
}); };
/**
 * Form the artifact candidate. A remaining empty segment cannot name a
 * canonical artifact file; a trailing one is directory form. Confinement
 * rejects a candidate that keeps an above-root marker.
 */
var urlPathCandidate = function (path) {
    var segments = path.segments.at(-1) === "" ? path.segments.slice(0, -1) : path.segments;
    if (segments.includes(""))
        return unresolvedCandidate("unavailable", [
            "Repeated URL path separators cannot be mapped to an exact canonical artifact file.",
        ]);
    return __spreadArray(__spreadArray([], Array.from({ length: path.escapes }, function () { return ".."; }), true), segments, true).join("/");
};
/** Resolve a URL path reference against a canonical directory. */
var urlRelativeCandidate = function (directory, reference) {
    return urlPathCandidate(applyUrlReference(urlDirectoryState(directory), reference));
};
var bareModuleCandidate = function (input) {
    var request = parseBarePackageRequest(input.declaredPath, input.moduleKind);
    if (request === null || (0, node_module_1.isBuiltin)(input.declaredPath))
        return unresolvedCandidate("external", [
            "The bare specifier is a Node builtin or invalid package name.",
        ]);
    if (input.moduleKind === "import" &&
        (request.packageName.startsWith(".") || request.packageName.includes("%")))
        return unresolvedCandidate("rejected", [
            "ES module package names cannot start with a dot or contain percent signs.",
        ]);
    var self = packageSelfCandidate(input, request);
    if (self !== null)
        return self;
    // ESM constructs a package.json URL; its parsed identity is not a literal
    // dependency directory. Self resolution above still uses the exact name.
    var dependencyDirectory = node_path_1.posix.join("node_modules", request.packageName);
    if (input.moduleKind === "import") {
        var metadataUrl = new URL("./node_modules/".concat(request.packageName, "/package.json"), PACKAGE_ARTIFACT_ROOT_URL);
        if (!metadataUrl.pathname.endsWith("/package.json"))
            return unresolvedCandidate("external", [
                "ESM package name ".concat(JSON.stringify(request.packageName), " produces a dependency URL whose pathname does not name package.json; no literal or suffix-stripped package directory was searched."),
            ]);
        var decoded = decodeModuleUrlPath(metadataUrl.pathname.slice(PACKAGE_ARTIFACT_ROOT_URL.pathname.length));
        if (typeof decoded !== "string")
            return decoded;
        var confined = confineCandidate(decoded);
        if (typeof confined !== "string")
            return confined;
        dependencyDirectory = node_path_1.posix.dirname(confined);
    }
    var source = input.files.get(input.sourcePath);
    var nearestNotFound = null;
    for (var _i = 0, _a = packageLookupDirectories(input); _i < _a.length; _i++) {
        var directory = _a[_i];
        var candidate = node_path_1.posix.join(directory, dependencyDirectory);
        var metadata = readPackageMetadata(input, candidate);
        var continueCommonJsLookup = input.moduleKind === "require" &&
            (metadata.kind === "absent" ||
                (metadata.kind === "available" &&
                    (!request.dependencyExportsEligible ||
                        metadata.exports === undefined)));
        var packageResolution = metadata.kind !== "absent" ||
            hasContainerDirectory(input.files, candidate, source === null || source === void 0 ? void 0 : source.container_sha256, input.directoryPaths, input.unanalyzedFiles)
            ? resolvePackageDependency(input, candidate, request, metadata)
            : request.packageSubpath === "." && input.moduleKind !== "import"
                ? resolveFileCandidates(input, fileCandidates(candidate, input.moduleKind))
                : null;
        if (packageResolution !== null) {
            if (continueCommonJsLookup &&
                packageResolution.status === "not-found" &&
                packageResolution.stopsAncestorLookup !== true) {
                nearestNotFound !== null && nearestNotFound !== void 0 ? nearestNotFound : (nearestNotFound = packageResolution);
            }
            else
                return packageResolution;
        }
    }
    if (nearestNotFound !== null)
        return nearestNotFound;
    return unresolvedCandidate("external", [
        "No matching bare package was inventoried in an enclosing node_modules directory.",
    ]);
};
function packageLookupDirectories(input) {
    var directory;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                directory = node_path_1.posix.dirname(input.sourcePath);
                _a.label = 1;
            case 1:
                if (!true) return [3 /*break*/, 4];
                if (!(input.moduleKind !== "require" ||
                    node_path_1.posix.basename(directory) !== "node_modules")) return [3 /*break*/, 3];
                return [4 /*yield*/, directory];
            case 2:
                _a.sent();
                _a.label = 3;
            case 3:
                if (directory === "." || directory === "")
                    return [2 /*return*/];
                directory = node_path_1.posix.dirname(directory);
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
/**
 * Nearest same-container package.json, stopping at a `node_modules` directory
 * so a nested package cannot inherit an ancestor's map.
 */
var enclosingPackageMetadata = function (input) {
    var directory = node_path_1.posix.dirname(input.sourcePath);
    while (node_path_1.posix.basename(directory) !== "node_modules") {
        var metadata = readPackageMetadata(input, directory);
        if (metadata.kind !== "absent")
            return metadata;
        if (directory === "." || directory === "")
            break;
        directory = node_path_1.posix.dirname(directory);
    }
    return { kind: "none" };
};
/**
 * Resolve an exact `#alias` against the importer's enclosing `imports` map.
 * Selected relative targets are exact files; patterns, recursive aliases, and
 * external-package targets stay unresolved without falling through.
 */
var resolvePackageImportAlias = function (input, specifier) {
    var classified = (0, javascriptPackageImportAliases_js_1.classifyPackageImportSpecifier)(specifier);
    if (classified.kind === "invalid")
        return unresolvedCandidate("rejected", [
            "The package import specifier ".concat(JSON.stringify(specifier), " is invalid; \"#\" and specifiers that end with \"/\" are not valid import aliases."),
        ]);
    if (classified.kind === "pattern")
        return unresolvedCandidate("external", [
            "Wildcard and directory package import aliases remain unresolved; ".concat(JSON.stringify(specifier), " is not an exact imports key."),
        ]);
    var metadata = enclosingPackageMetadata(input);
    if (metadata.kind === "none")
        return unresolvedCandidate("external", [
            "No enclosing package.json defines package import alias ".concat(specifier, "; package import maps do not cross package scopes."),
        ]);
    if (metadata.kind === "unavailable")
        return unresolvedCandidate("unavailable", [metadata.limitation]);
    var lookup = (0, javascriptPackageImportAliases_js_1.lookupExactPackageImport)(metadata.imports, specifier);
    if (lookup.kind === "undefined-map")
        return unresolvedCandidate("external", [
            "Package metadata ".concat(metadata.path, " does not define package import alias ").concat(specifier, "."),
        ]);
    if (lookup.kind === "missing-key")
        return unresolvedCandidate("external", [
            "Package metadata ".concat(metadata.path, " does not define package import alias ").concat(specifier, "; it declares ").concat(lookup.declared.join(", ") || "no imports keys", "."),
        ]);
    if (lookup.kind === "pattern-unresolved")
        return unresolvedCandidate("external", [
            "Wildcard package import aliases remain unresolved; package metadata ".concat(metadata.path, " has no exact imports key ").concat(specifier, "."),
        ]);
    var selected = selectExportTarget(lookup.target, packageExportConditions(input.moduleKind), metadata.path, "imports");
    if (selected.kind === "invalid" || selected.kind === "invalid-config")
        return unresolvedCandidate("rejected", [
            "Package metadata ".concat(metadata.path, ": ").concat(selected.limitation),
        ]);
    if (selected.kind === "unmatched")
        return unresolvedCandidate("external", [
            "Package metadata ".concat(metadata.path, " declares no imports target for alias ").concat(specifier, " under the active conditions; it declares ").concat(selected.declared.join(", ") || "no conditions", "."),
        ]);
    if (selected.kind === "blocked")
        return unresolvedCandidate("external", [
            "Package metadata ".concat(metadata.path, " blocks import alias ").concat(specifier, " with ").concat(selected.cause === "null" ? "an explicit null imports target" : "an empty imports target array", "."),
        ]);
    if (selected.kind === "non-relative") {
        var target = (0, javascriptPackageImportAliases_js_1.classifyPackageImportTargetString)(selected.value);
        return unresolvedCandidate("external", [
            target.kind === "recursive"
                ? "Recursive package import aliases remain unresolved; package metadata ".concat(metadata.path, " maps ").concat(specifier, " to ").concat(JSON.stringify(target.target), ".")
                : "External-package import targets remain unresolved; package metadata ".concat(metadata.path, " maps ").concat(specifier, " to ").concat(JSON.stringify(target.target), "."),
        ]);
    }
    return resolveExportTarget(input, metadata.path, selected, "imports");
};
/** Self references use the nearest package scope before dependency lookup. */
var packageSelfCandidate = function (input, request) {
    if (input.moduleKind === undefined || !input.files.has(input.sourcePath))
        return null;
    var metadata = enclosingPackageMetadata(input);
    if (metadata.kind === "none")
        return null;
    if (metadata.kind === "unavailable")
        return unresolvedCandidate("unavailable", [metadata.limitation]);
    if (metadata.name === undefined || metadata.exports === undefined)
        return null;
    var subpath;
    if (input.moduleKind === "import") {
        if (metadata.name !== request.packageName)
            return null;
        subpath = request.packageSubpath;
    }
    else if (input.declaredPath === metadata.name) {
        subpath = ".";
    }
    else if (input.declaredPath.startsWith("".concat(metadata.name, "/"))) {
        subpath = ".".concat(input.declaredPath.slice(metadata.name.length));
    }
    else
        return null;
    // Self resolution does not apply the CommonJS dependency-name matcher.
    return resolvePackageExports(input, metadata.path, subpath, metadata.exports);
};
/** Resolve an installed dependency using one parsed request and its metadata. */
var resolvePackageDependency = function (input, directory, request, metadata) {
    var _a;
    var subpath = request.packageSubpath;
    if (request.dependencyExportsEligible && metadata.kind === "unavailable")
        return unresolvedCandidate("unavailable", [metadata.limitation]);
    var rawExports = request.dependencyExportsEligible && metadata.kind === "available"
        ? metadata.exports
        : undefined;
    if (rawExports === undefined) {
        if (subpath === ".")
            return ((_a = (input.moduleKind === "import"
                ? null
                : resolveFileCandidates(input, fileCandidates(directory, input.moduleKind)))) !== null && _a !== void 0 ? _a : resolveDirectory(input, directory, metadata, new Set()));
        if (input.moduleKind === "import")
            return resolveLegacyEsmSubpath(input, directory, subpath);
        var candidate = confineCandidate("".concat(directory, "/").concat(subpath.slice(2)));
        return typeof candidate === "string"
            ? resolveCandidate(input, candidate, new Set())
            : candidate;
    }
    return resolvePackageExports(input, node_path_1.posix.join(directory, "package.json"), subpath, rawExports);
};
/** Legacy ESM package subpaths are exact URLs, never extension or directory lookups. */
var resolveLegacyEsmSubpath = function (input, directory, subpath) {
    var declarationRejection = rejectDeclaration((0, artifactPathSyntax_js_1.stripQueryAndFragment)((0, artifactPathSyntax_js_1.htmlUrlText)(subpath)));
    if (declarationRejection !== null)
        return declarationRejection;
    var metadataUrl = packageMetadataUrl(node_path_1.posix.join(directory, "package.json"), subpath);
    var url = new URL(subpath, metadataUrl.ok ? metadataUrl.value : metadataUrl.error.structuralUrl);
    if (!url.pathname.startsWith(PACKAGE_ARTIFACT_ROOT_URL.pathname))
        return unresolvedCandidate("rejected", [
            "The resolved candidate escapes the canonical artifact root.",
        ]);
    var encodedPath = url.pathname.slice(PACKAGE_ARTIFACT_ROOT_URL.pathname.length);
    var rejected = rejectDeclaration(encodedPath);
    if (rejected !== null)
        return rejected;
    var decoded = decodeModuleUrlPath(encodedPath);
    if (typeof decoded !== "string")
        return decoded;
    var candidate = confineCandidate(decoded);
    if (typeof candidate !== "string")
        return candidate;
    if (urlPathIsDirectory(url.pathname))
        return unresolvedCandidate("rejected", [
            "ESM package subpath ".concat(JSON.stringify(input.declaredPath), " has URL directory form; directory imports are unsupported and no exact-file, package main or index lookup was attempted."),
        ]);
    var unrepresentableBase = metadataUrl.ok ? undefined : metadataUrl.error;
    if (unrepresentableBase !== undefined &&
        url.pathname
            .split("/")
            .some(function (segment) { return unrepresentableBase.structuralSegments.has(segment); }))
        return unresolvedCandidate("unavailable", [unrepresentableBase.limitation]);
    var file = resolveFileCandidates(input, [candidate]);
    if (file !== null)
        return file;
    var source = input.files.get(input.sourcePath);
    if (hasContainerDirectory(input.files, candidate, source === null || source === void 0 ? void 0 : source.container_sha256, input.directoryPaths, input.unanalyzedFiles))
        return unresolvedCandidate("rejected", [
            "ESM package subpath ".concat(candidate, " names a directory; directory imports are unsupported and package main or index lookup was not attempted."),
        ]);
    return exactPackageTargetNotFound(candidate, "ESM subpath");
};
var resolvePackageExports = function (input, packagePath, subpath, rawExports) {
    var exported = selectPackageExport(rawExports, subpath, input.moduleKind, packagePath);
    if (exported.status === "rejected")
        return unresolvedCandidate("rejected", [
            "Package metadata ".concat(packagePath, ": ").concat(exported.limitation),
        ]);
    if (exported.status === "unmatched")
        return unresolvedCandidate("external", [
            "Directory package metadata ".concat(packagePath, " declares no exports target ").concat(subpath === "." ? "for the active conditions" : "for subpath ".concat(subpath), "; exports encapsulation permits no file or index lookup. It declares ").concat(exported.declared.join(", ") || "a root target only", "."),
        ]);
    if (exported.status === "blocked")
        return unresolvedCandidate("external", [
            "Directory package metadata ".concat(packagePath, " blocks subpath ").concat(subpath, " with ").concat(exported.cause === "null" ? "an explicit null exports target" : "an empty exports target array", "."),
        ]);
    return resolveExportTarget(input, packagePath, exported);
};
/** An exports or import target is a URL naming one exact file for both Node loaders. */
var resolveExportTarget = function (input, packagePath, target, mapKind) {
    var _a;
    if (mapKind === void 0) { mapKind = "exports"; }
    var withTargetSource = function (outcome) { return (__assign(__assign({}, outcome), { limitations: outcome.limitations.map(function (reason) {
            return "Package metadata ".concat(packagePath, ", ").concat(mapKind, " target ").concat(JSON.stringify(target.value), ": ").concat(reason);
        }) })); };
    // Node's CommonJS finalizer checks the serialized URL, including suffixes;
    // its ESM finalizer checks only the pathname. Neither error retries arrays.
    if (input.moduleKind === "require" && /%(?:2f|5c)/iu.test(target.url.href))
        return withTargetSource(unresolvedCandidate("rejected", [
            "The selected package URL contains encoded separator bytes.",
        ]));
    var encodedPath = target.url.pathname.slice(PACKAGE_ARTIFACT_ROOT_URL.pathname.length);
    // Package targets are URLs for both loaders, so their percent bytes encode.
    var rejected = rejectDeclaration(encodedPath, false);
    if (rejected !== null)
        return withTargetSource(rejected);
    var decoded = decodeModuleUrlPath(encodedPath);
    if (typeof decoded !== "string")
        return withTargetSource(decoded);
    var candidate = confineCandidate(decoded);
    if (typeof candidate !== "string")
        return withTargetSource(candidate);
    if (target.lookupLimitation !== undefined)
        return unresolvedCandidate("unavailable", [target.lookupLimitation]);
    return ((_a = resolveFileCandidates(input, [candidate])) !== null && _a !== void 0 ? _a : withTargetSource(exactPackageTargetNotFound(candidate, mapKind)));
};
var parseBarePackageRequest = function (specifier, moduleKind) {
    var _a, _b;
    var segments = specifier.split("/");
    var packageName = (_a = segments[0]) !== null && _a !== void 0 ? _a : "";
    if (packageName === "")
        return null;
    if (specifier.startsWith("@")) {
        var packageSegment = segments[1];
        if (packageSegment === undefined || packageSegment === "")
            return null;
        packageName = "".concat(packageName, "/").concat(packageSegment);
    }
    // Node's CommonJS exports matcher excludes percent-containing package names.
    // Compare the captured name so a scoped name cannot fall back to its scope.
    var dependencyExportsEligible = moduleKind !== "require" ||
        ((_b = /^((?:@[^/\\%]+\/)?[^./\\%][^/\\%]*)(\/.*)?$/.exec(specifier)) === null || _b === void 0 ? void 0 : _b[1]) ===
            packageName;
    return {
        packageName: packageName,
        packageSubpath: ".".concat(specifier.slice(packageName.length)),
        dependencyExportsEligible: dependencyExportsEligible,
    };
};
var hasContainerDirectory = function (files, candidate, containerSha256, directoryPaths, unanalyzedFiles) {
    var _a;
    if ((directoryPaths === null || directoryPaths === void 0 ? void 0 : directoryPaths.has(candidate)) === true)
        return true;
    if (__spreadArray(__spreadArray([], indexCandidates(candidate), true), [node_path_1.posix.join(candidate, "package.json")], false).some(function (path) {
        var file = files.get(path);
        return (file !== undefined &&
            (containerSha256 === undefined ||
                file.container_sha256 === containerSha256));
    }))
        return true;
    // Inventory has files rather than directory entries. Any same-container
    // descendant establishes a package directory even without package.json.
    var prefix = "".concat(candidate, "/");
    for (var _i = 0, files_1 = files; _i < files_1.length; _i++) {
        var _b = files_1[_i], path = _b[0], file = _b[1];
        if (path.startsWith(prefix) &&
            (containerSha256 === undefined ||
                file.container_sha256 === containerSha256))
            return true;
    }
    return (_a = unanalyzedFiles === null || unanalyzedFiles === void 0 ? void 0 : unanalyzedFiles.hasDirectory(candidate, containerSha256)) !== null && _a !== void 0 ? _a : false;
};
var htmlCandidate = function (input) {
    var declared = (0, artifactPathSyntax_js_1.stripQueryAndFragment)((0, artifactPathSyntax_js_1.htmlUrlText)(input.declaredPath));
    // HTML owns URL-text normalization and pathname admission. A nonempty URL
    // reference may have no pathname; suffix bytes remain declaration evidence.
    // HTML references are URL text, so percent bytes still encode.
    var rejected = rejectDeclaration(declared, false, input.declaredPath !== "");
    if (rejected !== null)
        return rejected;
    if ((0, artifactPathSyntax_js_1.looksExternal)(declared))
        return unresolvedCandidate("external", [
            "External HTML references are not mapped to local artifact assets.",
        ]);
    var rawBase = input.htmlBaseHref;
    var base = rawBase === undefined || rawBase === null
        ? rawBase
        : (0, artifactPathSyntax_js_1.stripQueryAndFragment)((0, artifactPathSyntax_js_1.htmlUrlText)(rawBase));
    if (base !== undefined && base !== null && (0, artifactPathSyntax_js_1.looksExternal)(base))
        return unresolvedCandidate("external", [
            "The document base href is external, so its script reference is not a local artifact path.",
        ]);
    var declaredPath = (0, artifactPathSyntax_js_1.percentDecodeUrlPath)(declared);
    if (declaredPath === null)
        return unresolvedCandidate("rejected", [
            "The HTML reference path percent-decodes to NUL or to bytes that are not UTF-8.",
        ]);
    if (declaredPath.startsWith("/"))
        return urlRelativeCandidate("", declaredPath);
    if (base === undefined || base === null || base === "")
        return declaredPath === ""
            ? input.sourcePath
            : urlRelativeCandidate(node_path_1.posix.dirname(input.sourcePath), declaredPath);
    // A local base href is a second untrusted path input; apply the same
    // admission rules a declared path gets so it cannot smuggle traversal or
    // separator syntax past canonicalization.
    if (!(0, artifactPathSyntax_js_1.admitsCanonicalPathSyntax)(base))
        return unresolvedCandidate("rejected", [
            "The document base href uses NUL, backslash, or encoded dot and separator bytes that are not admitted for canonical artifact paths.",
        ]);
    var decodedBase = (0, artifactPathSyntax_js_1.percentDecodeUrlPath)(base);
    if (decodedBase === null)
        return unresolvedCandidate("rejected", [
            "The document base href path percent-decodes to NUL or to bytes that are not UTF-8.",
        ]);
    // Keep the base's empty segments and escapes until the reference is
    // applied; only the final path must name a canonical artifact file.
    var baseState = applyUrlReference(urlDirectoryState(node_path_1.posix.dirname(input.sourcePath)), decodedBase);
    if (declaredPath === "") {
        var basePath = urlPathCandidate(baseState);
        return typeof basePath === "string"
            ? exactUrlPathCandidate(decodedBase, basePath, "HTML")
            : basePath;
    }
    return urlPathCandidate(applyUrlReference(urlBaseDirectory(baseState), declaredPath));
};
var exactUrlPathCandidate = function (declared, candidate, kind) {
    if (!urlPathIsDirectory(declared))
        return candidate;
    var confined = confineCandidate(candidate);
    if (typeof confined !== "string")
        return confined;
    return unresolvedCandidate("not-found", [
        "The ".concat(kind, " reference resolves to directory ").concat(confined || ".", ", not an exact selected application file."),
    ]);
};
/** Whether a URL path retains directory form after dot-segment normalization. */
var urlPathIsDirectory = function (path) {
    return path.endsWith("/") ||
        path.endsWith("/.") ||
        path.endsWith("/..") ||
        path === "." ||
        path === "..";
};
var confineCandidate = function (candidate) {
    var normalized = (0, artifactIdentity_js_1.normalizeJoinedLogicalPath)(candidate);
    if ((0, artifactIdentity_js_1.logicalPathEscapesRoot)(normalized))
        return unresolvedCandidate("rejected", [
            "The resolved candidate escapes the canonical artifact root.",
        ]);
    return normalized === "." ? "" : normalized;
};
var readPackageMetadata = function (input, directory) {
    var _a, _b, _c;
    var path = node_path_1.posix.join(directory, "package.json");
    var file = input.files.get(path);
    var source = input.files.get(input.sourcePath);
    if (file === undefined) {
        var unavailable = (_a = input.unanalyzedFiles) === null || _a === void 0 ? void 0 : _a.get(path);
        if (source !== undefined &&
            (unavailable === null || unavailable === void 0 ? void 0 : unavailable.container_sha256) === source.container_sha256)
            return {
                kind: "unavailable",
                limitation: (_c = (_b = unavailable.limitations) === null || _b === void 0 ? void 0 : _b[0]) !== null && _c !== void 0 ? _c : "Directory package metadata ".concat(path, " was inventoried but its bytes are unavailable."),
            };
        return { kind: "absent" };
    }
    if (source !== undefined && file.container_sha256 !== source.container_sha256)
        return { kind: "absent" };
    if (!file.text.included)
        return {
            kind: "unavailable",
            limitation: "Directory package metadata ".concat(path, " was inventoried but its text is unavailable: ").concat(file.text.reason, "."),
        };
    var value;
    try {
        value = JSON.parse(file.text.value);
    }
    catch (cause) {
        void cause;
        return {
            kind: "unavailable",
            limitation: "Directory package metadata ".concat(path, " is not valid package JSON."),
        };
    }
    if (typeof value !== "object" || value === null)
        return {
            kind: "unavailable",
            limitation: "Directory package metadata ".concat(path, " is not valid package JSON."),
        };
    var name = Reflect.get(value, "name");
    var exports = Reflect.get(value, "exports");
    var imports = Reflect.get(value, "imports");
    var main = Reflect.get(value, "main");
    return {
        kind: "available",
        path: path,
        name: typeof name === "string" ? name : undefined,
        // Node's package reader ignores scalar root exports other than strings.
        // Nested targets retain their raw values for exports validation.
        exports: typeof exports === "string" ||
            (typeof exports === "object" && exports !== null)
            ? exports
            : undefined,
        // Import maps must be non-array objects; other shapes are not a map.
        imports: typeof imports === "object" && imports !== null && !Array.isArray(imports)
            ? imports
            : undefined,
        main: input.moduleKind !== undefined && typeof main !== "string"
            ? undefined
            : main,
        module: Reflect.get(value, "module"),
    };
};
/** File and directory lookup never interprets a nested directory's exports. */
var resolveCandidate = function (input, candidate, packageChain, emittedSourceCandidates) {
    var _a;
    if (emittedSourceCandidates === void 0) { emittedSourceCandidates = []; }
    if (!commonJsDirectoryRequest(input)) {
        var file = (_a = resolveFileCandidates(input, fileCandidates(candidate, input.moduleKind))) !== null && _a !== void 0 ? _a : resolveRuntimeSourceCandidates(input, candidate, emittedSourceCandidates);
        if (file !== null)
            return file;
    }
    return resolveDirectory(input, candidate, readPackageMetadata(input, candidate), packageChain);
};
var commonJsDirectoryRequest = function (input) {
    return input.context === "module-specifier" &&
        input.moduleKind === "require" &&
        (input.declaredPath.endsWith("/") ||
            /(?:^|\/)\.{1,2}$/u.test(input.declaredPath));
};
var resolveDirectory = function (input, directory, metadata, packageChain) {
    var _a, _b, _c;
    if (metadata.kind === "absent")
        return ((_a = resolveFileCandidates(input, indexCandidates(directory, input.moduleKind))) !== null && _a !== void 0 ? _a : notFoundCandidate());
    if (metadata.kind === "unavailable")
        return unresolvedCandidate("unavailable", [metadata.limitation]);
    if (packageChain.has(metadata.path))
        return unresolvedCandidate("unavailable", [
            "Directory package entrypoint cycle includes ".concat(metadata.path, "."),
        ]);
    var entry = metadata.main === ""
        ? undefined
        : metadata.main !== undefined
            ? metadata.main
            : input.moduleKind === undefined
                ? metadata.module
                : undefined;
    if (entry === undefined)
        return ((_b = resolveFileCandidates(input, indexCandidates(directory, input.moduleKind))) !== null && _b !== void 0 ? _b : notFoundCandidate());
    if (typeof entry !== "string" || entry.length === 0)
        return unresolvedCandidate("unavailable", [
            "Directory package metadata ".concat(metadata.path, " is not valid package JSON."),
        ]);
    var entryInput = __assign(__assign(__assign({ declaredPath: entry, sourcePath: metadata.path, context: "package-entrypoint", files: input.files }, (input.directoryPaths === undefined
        ? {}
        : { directoryPaths: input.directoryPaths })), (input.unanalyzedFiles === undefined
        ? {}
        : { unanalyzedFiles: input.unanalyzedFiles })), (input.moduleKind === undefined ? {} : { moduleKind: input.moduleKind }));
    var candidate = contextualCandidate(entryInput);
    if (typeof candidate !== "string")
        return candidate;
    var confined = confineCandidate(candidate);
    if (typeof confined !== "string")
        return confined;
    if (input.moduleKind !== undefined)
        return resolveNodePackageMain(entryInput, directory, confined);
    var selected = (_c = resolveFileCandidates(entryInput, __spreadArray(__spreadArray([], fileCandidates(confined, entryInput.moduleKind), true), indexCandidates(confined, entryInput.moduleKind), true))) !== null && _c !== void 0 ? _c : resolveFileCandidates(input, indexCandidates(directory, input.moduleKind));
    if (selected !== null)
        return selected;
    return resolveCandidate(entryInput, confined, new Set(__spreadArray(__spreadArray([], packageChain, true), [metadata.path], false)));
};
var resolveNodePackageMain = function (input, directory, mainPath) {
    var normalizedMain = mainPath.replace(/\/$/u, "");
    for (var _i = 0, NODE_PACKAGE_MAIN_SUFFIXES_1 = NODE_PACKAGE_MAIN_SUFFIXES; _i < NODE_PACKAGE_MAIN_SUFFIXES_1.length; _i++) {
        var suffix = NODE_PACKAGE_MAIN_SUFFIXES_1[_i];
        var isDirectoryIndex = suffix.startsWith("/");
        if (normalizedMain === "" && !isDirectoryIndex)
            continue;
        var selected = resolveFileCandidates(input, [
            isDirectoryIndex
                ? node_path_1.posix.join(normalizedMain, suffix.slice(1))
                : node_path_1.posix.normalize("".concat(normalizedMain).concat(suffix)),
        ]);
        if (selected === null)
            continue;
        if (input.moduleKind === "require")
            return selected;
        // ESM probes the normalized main, then appends the selected suffix to
        // the original declaration before finalizing the resulting file path.
        var finalized = confineCandidate(relativeCandidate(input.sourcePath, "".concat(input.declaredPath).concat(suffix)));
        if (typeof finalized !== "string")
            return finalized;
        var finalizedFile = resolveFileCandidates(input, [
            finalized.replace(/\/$/u, ""),
        ]);
        if (finalizedFile !== null)
            return finalizedFile;
        var source = input.files.get(input.sourcePath);
        if (hasContainerDirectory(input.files, finalized, source === null || source === void 0 ? void 0 : source.container_sha256, input.directoryPaths, input.unanalyzedFiles))
            return __assign(__assign({}, unresolvedCandidate("rejected", [
                "The selected legacy ESM package main finalizes to directory ".concat(finalized, "; directory imports are unsupported and no later main or index candidate was tried."),
            ])), { candidatePath: finalized });
        return unresolvedCandidate("not-found", [
            "The selected legacy ESM package main finalizes to ".concat(finalized, ", which is not an inventoried file; no later main or index candidate was tried."),
        ]);
    }
    var fallback = resolveFileCandidates(input, indexCandidates(directory, input.moduleKind));
    if (fallback !== null)
        return fallback;
    return input.moduleKind === "require"
        ? __assign(__assign({}, notFoundCandidate()), { stopsAncestorLookup: true }) : notFoundCandidate();
};
var resolveFileCandidates = function (input, candidates) {
    for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
        var path = candidates_1[_i];
        var selected = findFileCandidate(input, path);
        if (selected === null)
            continue;
        return selected.status === "resolved" &&
            isRuntimeDeclarationPath(input, path)
            ? {
                resolvedPath: null,
                status: "unavailable",
                candidatePath: path,
                limitations: [
                    "The TypeScript declaration ".concat(path, " is compile-time evidence and cannot identify a runtime module implementation."),
                ],
            }
            : selected;
    }
    return null;
};
/** Own candidate presence and container identity independently of loader policy. */
var findFileCandidate = function (input, path) {
    var _a, _b, _c, _d;
    var source = input.files.get(input.sourcePath);
    var target = input.files.get(path);
    if (target !== undefined &&
        (source === undefined ||
            target.container_sha256 === source.container_sha256))
        return { resolvedPath: path, status: "resolved", limitations: [] };
    var unanalyzed = (_a = input.unanalyzedFiles) === null || _a === void 0 ? void 0 : _a.get(path);
    if (unanalyzed !== undefined &&
        (source === undefined ||
            unanalyzed.container_sha256 === source.container_sha256))
        return {
            resolvedPath: null,
            status: "unavailable",
            candidatePath: path,
            limitations: __spreadArray(__spreadArray([], ((_b = unanalyzed.limitations) !== null && _b !== void 0 ? _b : []), true), [
                unanalyzed.kind === undefined
                    ? "".concat(path, " exists in the inventoried artifact container (sha256 ").concat((_c = unanalyzed.sha256) !== null && _c !== void 0 ? _c : "unknown", ", ").concat(unanalyzed.bytes === null ? "unknown size" : "".concat(String(unanalyzed.bytes), " bytes"), ") but is not a JavaScript, JSON, HTML, source map, or native add-on file; its contents were not analyzed.")
                    : "".concat(path, " is an inventoried ").concat(unanalyzed.kind, " file, but its bytes are unavailable (hash status ").concat((_d = unanalyzed.hash_status) !== null && _d !== void 0 ? _d : "unknown", "); resolution cannot be confirmed."),
            ], false),
        };
    return null;
};
var isRuntimeDeclarationPath = function (input, path) {
    return input.moduleKind !== undefined && /\.d\.(?:ts|mts|cts)$/iu.test(path);
};
var NODE_MODULE_EXTENSIONS = [".js", ".json", ".node"];
var NODE_PACKAGE_MAIN_SUFFIXES = __spreadArray(__spreadArray([
    ""
], NODE_MODULE_EXTENSIONS, true), NODE_MODULE_EXTENSIONS.map(function (extension) { return "/index".concat(extension); }), true);
var fileCandidates = function (candidate, moduleKind) { return __spreadArray([
    candidate
], (moduleKind === undefined ? EXTENSIONS : NODE_MODULE_EXTENSIONS).map(function (extension) { return "".concat(candidate).concat(extension); }), true); };
var indexCandidates = function (candidate, moduleKind) {
    return (moduleKind === undefined ? EXTENSIONS : NODE_MODULE_EXTENSIONS).map(function (extension) { return node_path_1.posix.join(candidate, "index".concat(extension)); });
};
/** Only exact non-directory keys participate; wildcard expansion is unsupported. */
var selectPackageExport = function (value, subpath, moduleKind, packagePath) {
    var target = value;
    var declared = [];
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        var keys = Object.keys(value);
        var hasSubpaths = keys.some(function (key) { return key.startsWith("."); });
        if (hasSubpaths && keys.some(function (key) { return !key.startsWith("."); }))
            return {
                status: "rejected",
                limitation: "The package exports configuration mixes subpath keys and condition keys.",
            };
        declared = keys;
        if (hasSubpaths) {
            if (subpath.endsWith("/") ||
                subpath.includes("*") ||
                !Object.hasOwn(value, subpath))
                return { status: "unmatched", declared: declared };
            target = Reflect.get(value, subpath);
        }
        else if (subpath !== ".")
            return { status: "unmatched", declared: declared };
    }
    else if (subpath !== ".")
        return { status: "unmatched", declared: declared };
    var selected = selectExportTarget(target, packageExportConditions(moduleKind), packagePath);
    if (selected.kind === "invalid" || selected.kind === "invalid-config")
        return { status: "rejected", limitation: selected.limitation };
    if (selected.kind === "unmatched")
        return {
            status: "unmatched",
            declared: selected.declared,
        };
    if (selected.kind === "blocked")
        return { status: "blocked", cause: selected.cause };
    if (selected.kind === "non-relative")
        return {
            status: "rejected",
            limitation: "The package exports target ".concat(JSON.stringify(selected.value), " must start with \"./\"."),
        };
    return __assign({ status: "value", value: selected.value, url: selected.url }, (selected.lookupLimitation === undefined
        ? {}
        : {
            lookupLimitation: selected.lookupLimitation,
        }));
};
var invalidExportTarget = function (value, reason, mapKind) {
    var _a;
    if (mapKind === void 0) { mapKind = "exports"; }
    return ({
        kind: "invalid",
        limitation: "The package ".concat(mapKind === "imports" ? "import" : "exports", " target ").concat((_a = JSON.stringify(value)) !== null && _a !== void 0 ? _a : String(value), " ").concat(reason, "."),
    });
};
// Node checks raw target segments before URL normalization. Compare encoded
// segment names here; full URL decoding follows array target selection.
var forbiddenExportSegment = function (value) {
    return value
        .slice(2)
        .split(/[\\/]/u)
        .find(function (raw) {
        var segment = raw.replace(/%[0-9a-f]{2}/giu, function (encoded) {
            return String.fromCharCode(Number.parseInt(encoded.slice(1), 16));
        });
        return (segment === "." ||
            segment === ".." ||
            segment.toLowerCase() === "node_modules");
    });
};
var selectStringPackageTarget = function (value, packagePath, mapKind) {
    if (mapKind === "imports") {
        var target = (0, javascriptPackageImportAliases_js_1.classifyPackageImportTargetString)(value);
        if (target.kind === "invalid")
            return invalidExportTarget(value, "cannot be parent-relative, absolute, or a URL", mapKind);
        if (target.kind !== "relative")
            return { kind: "non-relative", value: value };
    }
    else if (!value.startsWith("./"))
        return invalidExportTarget(value, 'must start with "./"', mapKind);
    var forbidden = forbiddenExportSegment(value);
    if (forbidden !== undefined)
        return invalidExportTarget(value, "contains forbidden path segment ".concat(JSON.stringify(forbidden), " before URL normalization"), mapKind);
    var metadataUrl = packageMetadataUrl(packagePath, value);
    var packageUrl = metadataUrl.ok
        ? metadataUrl.value
        : metadataUrl.error.structuralUrl;
    // Node constructs the URL before deciding whether this array entry is an
    // invalid package target. Tabs/newlines and dot segments normalize here;
    // percent decoding and existence checks belong after target selection.
    var url = new URL(value, packageUrl);
    if (!url.pathname.startsWith(new URL(".", packageUrl).pathname))
        return invalidExportTarget(value, "escapes the package root after URL normalization", mapKind);
    return __assign({ kind: "value", value: value, url: url }, (metadataUrl.ok
        ? {}
        : {
            lookupLimitation: metadataUrl.error.limitation,
        }));
};
var selectArrayPackageTarget = function (value, conditions, packagePath, mapKind) {
    if (value.length === 0)
        return { kind: "blocked", cause: "empty-array" };
    var lastRefusal;
    var declared = new Set();
    for (var _i = 0, value_1 = value; _i < value_1.length; _i++) {
        var entry = value_1[_i];
        var nested = selectExportTarget(entry, conditions, packagePath, mapKind);
        // Node's array fallback catches invalid targets, not invalid configuration.
        if (nested.kind === "invalid-config")
            return nested;
        if (nested.kind === "unmatched") {
            for (var _a = 0, _b = nested.declared; _a < _b.length; _a++) {
                var condition = _b[_a];
                declared.add(condition);
            }
            continue;
        }
        if (nested.kind === "invalid" || nested.kind === "blocked") {
            lastRefusal = nested;
            continue;
        }
        return nested;
    }
    return lastRefusal !== null && lastRefusal !== void 0 ? lastRefusal : { kind: "unmatched", declared: __spreadArray([], declared, true) };
};
/**
 * Resolve a target in Node's declared order. Explicit null blocks an active
 * condition, whereas an unmatched nested object permits the next condition.
 * An array skips unmatched and invalid entries, stops at its first string, and
 * preserves the last invalid/null outcome if no string is selected. A nonempty
 * array of unmatched conditions stays unmatched; an empty array blocks.
 */
var selectExportTarget = function (value, conditions, packagePath, mapKind) {
    if (mapKind === void 0) { mapKind = "exports"; }
    if (typeof value === "string")
        return selectStringPackageTarget(value, packagePath, mapKind);
    if (value === null)
        return { kind: "blocked", cause: "null" };
    if (Array.isArray(value))
        return selectArrayPackageTarget(value, conditions, packagePath, mapKind);
    if (typeof value !== "object")
        return invalidExportTarget(value, "must be a relative string, object, array, or null", mapKind);
    for (var _i = 0, _a = Object.keys(value); _i < _a.length; _i++) {
        var key = _a[_i];
        var numeric = Number(key);
        if (String(numeric) === key && numeric >= 0 && numeric < 4294967295)
            return {
                kind: "invalid-config",
                limitation: "The package exports configuration contains numeric condition key ".concat(JSON.stringify(key), "."),
            };
    }
    var declared = new Set();
    for (var _b = 0, _c = Object.entries(value); _b < _c.length; _b++) {
        var _d = _c[_b], condition = _d[0], target = _d[1];
        declared.add(condition);
        if (!conditions.has(condition))
            continue;
        var nested = selectExportTarget(target, conditions, packagePath, mapKind);
        if (nested.kind !== "unmatched")
            return nested;
        for (var _e = 0, _f = nested.declared; _e < _f.length; _e++) {
            var name_1 = _f[_e];
            declared.add(name_1);
        }
    }
    return { kind: "unmatched", declared: __spreadArray([], declared, true) };
};
/**
 * Node selects an exports target by walking the declared keys in order and
 * taking the first whose condition is active for the calling resolver.
 * "default" is always active, and "node" plus "node-addons" are active for the
 * built-in resolver that owns installed-package imports and requires. The
 * supported Node runtimes also activate "module-sync" for both loaders.
 */
var packageExportConditions = function (moduleKind) {
    return new Set(__spreadArray(__spreadArray([
        "node",
        "node-addons",
        "module-sync"
    ], (moduleKind === undefined ? [] : [moduleKind]), true), [
        "default",
    ], false));
};
var notFoundCandidate = function () { return ({
    resolvedPath: null,
    status: "not-found",
    limitations: [
        "No extension, directory package, or index candidate exists in the inventoried artifact container.",
    ],
}); };
var exactPackageTargetNotFound = function (path, targetKind) { return ({
    resolvedPath: null,
    status: "not-found",
    limitations: [
        "The selected package ".concat(targetKind === "imports" ? "import" : targetKind, " target ").concat(path, " does not exist in the inventoried artifact container; ").concat(targetKind === "imports" ? "import" : targetKind, " targets are exact files, so no extension or directory index was tried."),
    ],
}); };
var fileUrlPath = function (value) {
    if (!/^file:\/\//iu.test(value))
        return undefined;
    // URL parsing removes tabs and newlines and normalizes encoded dot segments.
    // Check the raw path first, excluding URL identity suffixes, then check the
    // parsed pathname so parser normalization cannot introduce a separator.
    var rawPath = (0, artifactPathSyntax_js_1.stripQueryAndFragment)(value);
    if (value.includes("\0") ||
        value.includes("\\") ||
        /[\t\n\r]/u.test(rawPath) ||
        !(0, artifactPathSyntax_js_1.admitsCanonicalPathSyntax)(rawPath))
        return null;
    try {
        var url = new URL(value);
        if (url.protocol !== "file:" || url.hostname !== "")
            return undefined;
        if (!(0, artifactPathSyntax_js_1.admitsCanonicalPathSyntax)(url.pathname))
            return null;
        var decoded = decodeURIComponent(url.pathname);
        if (decoded.includes("\0"))
            return null;
        return decoded.replace(/^\/+/, "");
    }
    catch (cause) {
        // Unparseable file URLs have no path to resolve.
        void cause;
        return undefined;
    }
};
var unresolvedCandidate = function (status, limitations) { return ({ resolvedPath: null, status: status, limitations: limitations }); };
