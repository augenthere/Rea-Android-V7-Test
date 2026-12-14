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
exports.parseDyldSymbols = void 0;
/** Decode Apple dyld inventory rows, projecting export offsets to VM addresses. */
var parseDyldSymbols = function (output, mode, imageBase, knownExportNames) {
    if (imageBase === void 0) { imageBase = null; }
    if (knownExportNames === void 0) { knownExportNames = new Set(); }
    var offsets = /^\s*offset\s+symbol\s*$/mu.test(output);
    return output.split(/\r?\n/u).flatMap(function (rawLine) {
        var _a, _b, _c;
        var line = rawLine.trim();
        if (mode === "imports") {
            var imported = /^(?:0x[\da-f]+\s+)?(.+?)(?:\s+\[([^\]]+)\])?\s+\(from (.+)\)$/iu.exec(line);
            if ((imported === null || imported === void 0 ? void 0 : imported[1]) !== undefined)
                return [
                    {
                        name: imported[1],
                        address: null,
                        weak: /\bweak-import\b/u.test((_a = imported[2]) !== null && _a !== void 0 ? _a : "") ? true : null,
                        reexport: null,
                        source: (_b = imported[3]) !== null && _b !== void 0 ? _b : null,
                    },
                ];
            return [];
        }
        // dyld_info prints `_sym (from lib)`, or `_new (_old from lib)` when the
        // source library names the symbol differently. Split the trailing
        // parenthesized suffix with string scans so a library path containing
        // " from ", or a source symbol containing parentheses such as
        // `operator()`, cannot pull the match into nested lazy quantifiers.
        var reexport = parseReexportRow(line, knownExportNames);
        if (reexport !== null)
            return [
                __assign({ name: reexport.name, address: null, weak: null, reexport: true, source: reexport.source }, (reexport.sourceSymbol === undefined
                    ? {}
                    : { sourceSymbol: reexport.sourceSymbol })),
            ];
        var exported = /^(0x[\da-f]+)\s+(.+?)(?:\s+\[([^\]]+)\])?$/iu.exec(line);
        if ((exported === null || exported === void 0 ? void 0 : exported[1]) === undefined || exported[2] === undefined)
            return [];
        var rawName = (_c = /^0x[\da-f]+\s+(.+)$/iu.exec(line)) === null || _c === void 0 ? void 0 : _c[1];
        var literalName = rawName !== undefined && knownExportNames.has(rawName);
        // If nm establishes both interpretations, the textual row cannot bind an address or flags.
        // Let the caller retain the exact nm names without guessing which one owns this row.
        if (literalName &&
            exported[3] !== undefined &&
            knownExportNames.has(exported[2]))
            return [];
        var annotation = literalName ? undefined : exported[3];
        var absolute = /\babsolute\b/u.test(annotation !== null && annotation !== void 0 ? annotation : "");
        var address = offsets && !absolute
            ? imageBase === null
                ? null
                : "0x".concat((BigInt(imageBase) + BigInt(exported[1])).toString(16))
            : canonicalHex(exported[1]);
        return [
            {
                name: literalName ? rawName : exported[2],
                address: address,
                weak: /\bweak-def\b/u.test(annotation !== null && annotation !== void 0 ? annotation : "") ? true : null,
                reexport: false,
                source: null,
            },
        ];
    });
};
exports.parseDyldSymbols = parseDyldSymbols;
var canonicalHex = function (value) {
    return value === undefined ? null : "0x".concat(BigInt(value).toString(16));
};
/**
 * Split a `[re-export]` row without nested lazy quantifiers.
 *
 * Returns null when the line is not a re-export row so callers fall through
 * to the plain export parser. Known names disambiguate nested parentheses;
 * when that inventory is incomplete, retain the suffix-based fallback.
 */
var parseReexportRow = function (line, knownNames) {
    var _a;
    var prefix = /^\[re-export\]\s+/u.exec(line);
    if (prefix === null)
        return null;
    var rest = line.slice(prefix[0].length);
    if (rest.length === 0)
        return null;
    if (!rest.endsWith(")"))
        return { name: rest, source: null };
    var candidates = [];
    for (var _i = 0, _b = rest.matchAll(/\s+\(/gu); _i < _b.length; _i++) {
        var match = _b[_i];
        var name_1 = rest.slice(0, match.index);
        if (!knownNames.has(name_1))
            continue;
        var parsed = reexportSuffix(name_1, rest.slice(match.index + match[0].length, -1));
        if (parsed !== null)
            candidates.push(parsed);
    }
    // Exact nm identities establish a boundary even when names contain parentheses.
    // Competing known interpretations remain unknown rather than creating a new name.
    if (candidates.length > 0)
        return candidates.length === 1 ? candidates[0] : null;
    if (knownNames.has(rest))
        return { name: rest, source: null };
    var depth = 0;
    for (var index = rest.length - 1; index >= 0; index--) {
        if (rest[index] === ")")
            depth++;
        else if (rest[index] === "(" && --depth === 0) {
            if (index === 0 || !/\s/u.test(rest[index - 1]))
                break;
            var name_2 = rest.slice(0, index).trimEnd();
            return ((_a = reexportSuffix(name_2, rest.slice(index + 1, -1))) !== null && _a !== void 0 ? _a : {
                name: rest,
                source: null,
            });
        }
    }
    return { name: rest, source: null };
};
var reexportSuffix = function (name, inner) {
    if (name.length === 0)
        return null;
    if (inner.startsWith("from ") && inner.length > 5)
        return { name: name, source: inner.slice(5) };
    var separator = /\s+from /u.exec(inner);
    if (separator === null)
        return null;
    var sourceSymbol = inner.slice(0, separator.index);
    var source = inner.slice(separator.index + separator[0].length);
    return sourceSymbol.length > 0 && source.length > 0
        ? { name: name, source: source, sourceSymbol: sourceSymbol }
        : null;
};
