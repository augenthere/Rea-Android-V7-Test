"use strict";
/**
 * Exact package-private import-alias lookup. Node resolves `#` specifiers
 * against the importer's enclosing package `imports` map; this module owns the
 * specifier and exact-key rules. Condition, array, and null target selection
 * stay with the shared package-target machinery. Wildcard keys, recursive
 * `#` targets, and external-package targets remain explicit unknowns.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.classifyPackageImportTargetString = exports.lookupExactPackageImport = exports.isPackageImportPatternKey = exports.classifyPackageImportSpecifier = void 0;
/**
 * Classify a `#` module specifier before any package-scope walk.
 * `#` and names ending in `/` are invalid. Other literal keys, including
 * `#/…`, participate in exact lookup; wildcard expansion remains unsupported.
 */
var classifyPackageImportSpecifier = function (specifier) {
    if (specifier === "#" || specifier.endsWith("/"))
        return { kind: "invalid" };
    if (specifier.includes("*"))
        return { kind: "pattern" };
    return { kind: "exact", key: specifier };
};
exports.classifyPackageImportSpecifier = classifyPackageImportSpecifier;
/** True when an `imports` key is a pattern rather than an exact alias. */
var isPackageImportPatternKey = function (key) {
    return key.includes("*") || key.endsWith("/");
};
exports.isPackageImportPatternKey = isPackageImportPatternKey;
/**
 * Look up one exact `#` key in a package `imports` value.
 * A missing exact key is reported as missing when every declared key is also
 * exact; if the map contains pattern keys, the miss stays pattern-unresolved
 * rather than claiming the specifier is undefined.
 */
var lookupExactPackageImport = function (imports, key) {
    if (typeof imports !== "object" || imports === null || Array.isArray(imports))
        return { kind: "undefined-map" };
    var declared = Object.keys(imports);
    if (Object.hasOwn(imports, key) && !(0, exports.isPackageImportPatternKey)(key))
        return {
            kind: "found",
            target: Reflect.get(imports, key),
            declared: declared,
        };
    return declared.some(exports.isPackageImportPatternKey)
        ? { kind: "pattern-unresolved", declared: declared }
        : { kind: "missing-key", declared: declared };
};
exports.lookupExactPackageImport = lookupExactPackageImport;
/**
 * Classify a selected string import target. Only package-local `./` paths are
 * resolved as files; recursive `#` aliases and bare packages stay unknown.
 * Parent-relative, absolute, and URL targets are invalid, allowing array
 * selection to skip them before choosing a package-local fallback.
 */
var classifyPackageImportTargetString = function (target) {
    if (target.startsWith("./"))
        return { kind: "relative", target: target };
    if (target.startsWith("../") ||
        target.startsWith("/") ||
        URL.canParse(target))
        return { kind: "invalid", target: target };
    if (target.startsWith("#"))
        return { kind: "recursive", target: target };
    return { kind: "external-package", target: target };
};
exports.classifyPackageImportTargetString = classifyPackageImportTargetString;
