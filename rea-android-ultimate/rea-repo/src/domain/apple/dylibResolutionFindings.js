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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DYLIB_RESOLUTION_LIMITATIONS = exports.deriveFindings = void 0;
var deriveFindings = function (edges, roots) {
    var findings = [];
    edges.forEach(function (edge, index) {
        var _a;
        if (edge.resolution.status === "unresolved")
            findings.push(unresolvedFinding(edge, index));
        var resolvedAt = edge.candidates.findIndex(function (_a) {
            var outcome = _a.outcome;
            return outcome === "resolved";
        });
        var earlier = edge.candidates
            .slice(0, Math.max(resolvedAt, 0))
            .filter(function (_a) {
            var source = _a.source, outcome = _a.outcome;
            return source === "rpath" && outcome === "absent";
        })
            .map(function (_a) {
            var path = _a.path;
            return path;
        });
        if (resolvedAt > 0 && earlier.length > 0)
            findings.push({
                kind: "earlier-rpath-candidate-absent",
                edge_index: index,
                image: edge.loader,
                basis: "derived",
                explanation: "The modeled dyld search checks ".concat(earlier.join(", "), " before ").concat((_a = edge.resolution.image) !== null && _a !== void 0 ? _a : edge.install_name, ". A compatible Mach-O placed at an earlier modeled path could take precedence over that fallback, subject to unmodeled search inputs and code-signing library validation; library validation is not evaluated here (see inspect_signature).").concat(edge.loader_conditional ? " This loader loads only conditionally; if it never loads, this search never occurs." : "").concat(edge.resolution.status === "conditional" ? " Unmodeled environment overrides or earlier unknown candidates may take precedence; placing an image at this rpath does not establish which image dyld will load." : ""),
            });
    });
    // Slices can share an architecture name (arm64e and arm64e.x1), so each
    // finding uses the slice its root was traced from, not a name lookup.
    for (var _i = 0, roots_1 = roots; _i < roots_1.length; _i++) {
        var _a = roots_1[_i], image = _a.image, slice = _a.slice;
        var architecture = slice.architecture;
        var environment = slice.dyld_environment;
        if (environment.length > 0)
            findings.push({
                kind: "dyld-environment-present",
                edge_index: null,
                image: image,
                basis: "derived",
                explanation: slice.file_type === "execute"
                    ? "".concat(image, " (").concat(architecture, ") sets dyld environment variables through LC_DYLD_ENVIRONMENT (").concat(environment.join(", "), "); any image-selection overrides they request are not modeled. Diagnostic settings alone do not alter resolution.")
                    : "".concat(image, " (").concat(architecture, ") contains LC_DYLD_ENVIRONMENT (").concat(environment.join(", "), "). Dyld reads these commands only from the main executable; entries in this non-executable root are observations and do not alter resolution."),
            });
    }
    return findings;
};
exports.deriveFindings = deriveFindings;
var unresolvedFinding = function (edge, index) {
    var base = {
        edge_index: index,
        image: edge.loader,
        basis: "derived",
    };
    var missing = "No candidate for ".concat(edge.command === "LC_LAZY_LOAD_DYLIB" ? "lazily loaded " : edge.weak ? "weak dependency " : "").concat(edge.install_name, " exists in the analyzed root");
    // Below a conditional fallback, every consequence applies only if it loads.
    var when = edge.loader_conditional
        ? ". ".concat(edge.loader, " loads only conditionally; if it loads, ")
        : "; ";
    if (edge.command === "LC_LAZY_LOAD_DYLIB")
        return __assign(__assign({}, base), { kind: "lazy-load-unresolved", explanation: "".concat(missing).concat(when, "dyld loads it on first use, which would fail unless the image is supplied elsewhere.") });
    return edge.weak
        ? __assign(__assign({}, base), { kind: "weak-load-unresolved", explanation: "".concat(missing).concat(when, "dyld continues without it.") }) : __assign(__assign({}, base), { kind: "required-load-unresolved", explanation: "".concat(missing).concat(when, "dyld would fail to load this required dependency for ").concat(edge.root, " (").concat(edge.architecture, ") unless the image is supplied elsewhere.") });
};
exports.DYLIB_RESOLUTION_LIMITATIONS = [
    "LC_LAZY_LOAD_DYLIB dependencies are resolved but not traversed, because dyld loads them only on first use.",
    "Slices are matched by dyld's graded architectures (an x86_64h process also loads x86_64). arm64e processes that disable pointer authentication can also load arm64 slices; that fallback is not modeled.",
    "Absolute install names and rpaths are outside the analyzed root and are not evaluated, including /System and /usr/lib libraries that the dyld shared cache usually provides.",
    "Leaf and relative install names depend on dyld fallback paths, DYLD_* variables, and the working directory; they are undetermined.",
    "Load order follows dyld's dependents-first traversal in load-command order. An image reached through several chains is resolved once per process, with the rpath stack and conditionality of the first chain; a later @rpath request whose install name matches an already loaded image reuses it.",
    "@loader_path uses each image's symlink-resolved path within the analyzed root.",
    "Code-signing checks that can reject a found image, such as library validation and the hardened runtime, are not evaluated.",
    "Dylib compatibility versions are not compared. Apple's linker documentation describes a load-time rejection when an image's compatibility version is older than the loader requires, but dyld on macOS 26 was observed to load such an image.",
];
