"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.managedTypeNameDigests = exports.nestedTypeDigests = exports.MAX_TYPE_NESTING_DEPTH = void 0;
var node_crypto_1 = require("node:crypto");
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var TYPE_REF = 1;
var TYPE_DEF = 2;
/**
 * Deepest type nesting REA names, counting the outermost type as 1. Real
 * assemblies nest a few levels; the cap bounds the walk a hostile chain of
 * NestedClass rows or TypeRef ResolutionScopes can force per operand.
 */
exports.MAX_TYPE_NESTING_DEPTH = 64;
/** Digest prefixes that keep a top-level type apart from a nested one. */
var TOP_LEVEL = Buffer.from([0]);
var NESTED = Buffer.from([1]);
/**
 * Separates a namespace from a name. #Strings entries end at NUL, so neither
 * holds one, and `A` + `B.C` stays apart from `A.B` + `C`.
 */
var NAME_SEPARATOR = Buffer.from([0]);
/**
 * Digest each row's type name after its enclosing types' names: a top-level
 * type hashes its namespace and name, each framed, and a nested type hashes
 * its enclosing type's digest and its own namespace and name, as
 * `Outer/Inner` would read. Each
 * row is read and digested once, so naming a chain is linear in its length.
 * A gap, a cycle, or nesting deeper than `MAX_TYPE_NESTING_DEPTH` has no
 * digest. `retain` is charged once per row read and once per remembered row.
 */
var nestedTypeDigests = function (link, retain) {
    var named = new Map();
    var remember = function (row, value) {
        retain();
        named.set(row, value);
    };
    // Rows a walk read but could not name, such as the parents of a type nested
    // past the cap, are still read only once.
    var links = new Map();
    var readLink = function (row) {
        var known = links.get(row);
        if (known !== undefined)
            return known;
        var read = link(row);
        retain();
        links.set(row, read);
        return read;
    };
    return function (row) {
        var _a, _b;
        // Walk out to a named row or the outermost type, at most past the cap.
        var path = [];
        var seen = new Set();
        var outer = null;
        for (var current = row; current !== null;) {
            var known = named.get(current);
            if (known !== undefined) {
                if (known === null) {
                    for (var _i = 0, path_1 = path; _i < path_1.length; _i++) {
                        var step_1 = path_1[_i];
                        remember(step_1.row, null);
                    }
                    return null;
                }
                outer = known;
                break;
            }
            if (seen.has(current)) {
                // Every row on a cycle, and every row nested in one, has no name.
                for (var _c = 0, path_2 = path; _c < path_2.length; _c++) {
                    var step_2 = path_2[_c];
                    remember(step_2.row, null);
                }
                return null;
            }
            if (path.length === exports.MAX_TYPE_NESTING_DEPTH) {
                // The row the walk started from is nested past the cap.
                remember(row, null);
                return null;
            }
            var step = readLink(current);
            if (step === null) {
                remember(current, null);
                for (var _d = 0, path_3 = path; _d < path_3.length; _d++) {
                    var visited = path_3[_d];
                    remember(visited.row, null);
                }
                return null;
            }
            seen.add(current);
            path.push({ row: current, link: step });
            current = step.enclosingRow;
        }
        // Name inward from the outermost row; a row past the cap, and every row
        // nested in it, has no name.
        var inner = outer;
        var exceeded = false;
        for (var _e = 0, _f = path.reverse(); _e < _f.length; _e++) {
            var step = _f[_e];
            var depth = ((_a = inner === null || inner === void 0 ? void 0 : inner.depth) !== null && _a !== void 0 ? _a : 0) + 1;
            exceeded || (exceeded = depth > exports.MAX_TYPE_NESTING_DEPTH);
            if (exceeded) {
                remember(step.row, null);
                continue;
            }
            var hash = (0, node_crypto_1.createHash)("sha256");
            if (inner === null)
                hash.update(TOP_LEVEL);
            else
                hash.update(NESTED).update(inner.digest);
            hash
                .update(step.link.namespace)
                .update(NAME_SEPARATOR)
                .update(step.link.name);
            inner = { digest: hash.digest(), depth: depth };
            remember(step.row, inner);
        }
        return exceeded ? null : ((_b = inner === null || inner === void 0 ? void 0 : inner.digest) !== null && _b !== void 0 ? _b : null);
    };
};
exports.nestedTypeDigests = nestedTypeDigests;
/**
 * Name signature type operands independently of their metadata rows: a TypeDef
 * or TypeRef by namespace and name, after its enclosing types for a nested
 * type, as in `Outer/Inner`. A TypeDef and a TypeRef with the same name are
 * the same nominal name, and a TypeRef's resolution scope assembly is not part of its
 * name, so a type forwarded between assemblies keeps its name. A TypeSpec, an
 * unreadable row, cyclic nesting, or nesting deeper than the cap has no name,
 * so its declaration and signature operands have no resolved digest; an unreadable row's failure is
 * retained in `issues`, once per row. Each coded index and each row is
 * named and digested once, so repeated operands cost a lookup.
 */
var managedTypeNameDigests = function (layout, issues, parsedTypes, reference) {
    var retain = function () { return (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(128, null); };
    (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(parsedTypes.types.length * 128, null);
    var types = new Map();
    for (var _i = 0, _a = parsedTypes.types; _i < _a.length; _i++) {
        var type = _a[_i];
        types.set(type.token, type);
    }
    var definitions = (0, exports.nestedTypeDigests)(function (row) {
        var _a, _b, _c;
        if (!parsedTypes.nesting.complete)
            return null;
        var type = types.get((0, ManagedMetadataHeaps_js_1.metadataToken)(TYPE_DEF, row));
        if (type === undefined &&
            (row < 1 || row > ((_b = (_a = layout.table(TYPE_DEF)) === null || _a === void 0 ? void 0 : _a.rowCount) !== null && _b !== void 0 ? _b : 0))) {
            (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
                throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.signature.type:".concat(TYPE_DEF, ":").concat(row), "Signature references an unavailable TypeDef row ".concat(row));
            }, issues);
            return null;
        }
        if (type === undefined)
            return null;
        var enclosingRow = (_c = parsedTypes.nesting.enclosing.get(row)) !== null && _c !== void 0 ? _c : null;
        // ECMA-335 TypeAttributes.VisibilityMask: 0/1 are top-level, 2..7 nested.
        var nested = (type.flags & 0x7) >= 2;
        if (nested !== (enclosingRow !== null)) {
            (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(512, type.row_offset);
            (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
                throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.TypeDef:".concat(type.token), nested
                    ? "Nested TypeDef ".concat(type.token, " has no NestedClass enclosing entry")
                    : "Top-level TypeDef ".concat(type.token, " has a NestedClass enclosing entry"), type.row_offset);
            }, issues);
            return null;
        }
        return {
            namespace: type.namespace,
            name: type.name,
            enclosingRow: enclosingRow,
        };
    }, retain);
    var references = (0, exports.nestedTypeDigests)(function (row) {
        var value = reference(row);
        return (value === null || value === void 0 ? void 0 : value.scopeValid) === true ? value : null;
    }, retain);
    var digests = new Map();
    return function (codedIndex) {
        var digest = digests.get(codedIndex);
        if (digest === undefined) {
            (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(256, null);
            var row = codedIndex >>> 2;
            var table = codedIndex & 3;
            digest =
                table === 0 ? definitions(row) : table === 1 ? references(row) : null;
            digests.set(codedIndex, digest);
        }
        return digest;
    };
};
exports.managedTypeNameDigests = managedTypeNameDigests;
