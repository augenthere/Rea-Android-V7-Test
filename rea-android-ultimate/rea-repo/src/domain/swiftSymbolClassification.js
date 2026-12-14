"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSwiftMangledSymbolName = exports.classifySwiftSymbol = void 0;
var LEGACY_CATEGORIES = [
    ["_TtC", "classes"],
    ["_TtV", "structs"],
    ["_TtO", "enums"],
    ["_TtP", "protocols"],
    ["_TtE", "extensions"],
];
var NOMINAL_CATEGORIES = new Map([
    ["C", "classes"],
    ["V", "structs"],
    ["O", "enums"],
    ["P", "protocols"],
]);
/**
 * Recognize Swift manglings and decode literal module/nominal contexts.
 * Substitutions, generic contexts, and other encodings remain unknown.
 */
var classifySwiftSymbol = function (name) {
    var _a, _b;
    var prefix = /^_?(?:\$[sS]|_T0)/u.exec(name);
    if (prefix === null) {
        if (!name.includes("_Tt"))
            return undefined;
        return {
            category: (_b = (_a = LEGACY_CATEGORIES.find(function (_a) {
                var prefix = _a[0];
                return name.startsWith(prefix);
            })) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : null,
        };
    }
    var mangling = name.slice(prefix[0].length);
    var offset = identifierEnd(mangling, 0);
    if (offset === undefined)
        return { category: null };
    var category = null;
    for (;;) {
        var end = identifierEnd(mangling, offset);
        if (end === undefined)
            break;
        var kind = mangling.charAt(end);
        var nominal = NOMINAL_CATEGORIES.get(kind);
        if (nominal === undefined) {
            // Current swiftc emits protocol descriptors as `…<Nominal>Mp` without
            // the nominal `P` marker (e.g. `_$s4main7ScoringMp`). Decode that exact
            // suffix; unknown substitution encodings stay unclassified, never guessed.
            if (mangling.slice(end) === "Mp")
                category = "protocols";
            else if (kind === "E" && category !== null)
                category = "extensions";
            break;
        }
        category = nominal;
        offset = end + 1;
    }
    return { category: category };
};
exports.classifySwiftSymbol = classifySwiftSymbol;
/**
 * Prefixes accepted by Swift's demangler as manglings. This is deliberately
 * narrower than visible Swift runtime class names (`_Tt…`): those names are
 * useful metadata symbols but are not themselves demangler manglings.
 */
var SWIFT_MANGLING_PREFIXES = [
    "_T0",
    "$S",
    "_$S",
    "$s",
    "_$s",
    "@__swiftmacro_",
    "$e",
    "_$e",
];
/** Recognize names the Swift demangler accepts as mangled symbols. */
var isSwiftMangledSymbolName = function (name) {
    return SWIFT_MANGLING_PREFIXES.some(function (prefix) { return name.startsWith(prefix); });
};
exports.isSwiftMangledSymbolName = isSwiftMangledSymbolName;
var identifierEnd = function (mangling, offset) {
    var _a;
    var lengthToken = (_a = /^[1-9][0-9]*/u.exec(mangling.slice(offset))) === null || _a === void 0 ? void 0 : _a[0];
    if (lengthToken === undefined)
        return undefined;
    var start = offset + lengthToken.length;
    var end = start + Number(lengthToken);
    // Swift identifiers with substitutions/punycode need a fuller decoder.
    if (!Number.isSafeInteger(end) ||
        end > mangling.length ||
        !/^[A-Za-z_][A-Za-z0-9_]*$/u.test(mangling.slice(start, end)))
        return undefined;
    return end;
};
