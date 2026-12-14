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
exports.isAutoName = exports.sorted = exports.swiftLiteralSitesConflict = exports.stringAndNameProjection = exports.commentProjection = exports.referenceKindProjection = exports.referenceProjection = exports.normalizeCfg = exports.functionMatch = exports.identityProjection = void 0;
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var identityProjection = function (snapshot) { return ({
    name: snapshot.dossier.procedure.name,
    signature: snapshot.dossier.procedure.signature,
    locals: snapshot.dossier.procedure.locals
        .map(function (_a) {
        var description = _a.description;
        return description;
    })
        .sort(),
}); };
exports.identityProjection = identityProjection;
var functionMatch = function (left, right) {
    var leftName = left.dossier.procedure.name;
    var rightName = right.dossier.procedure.name;
    var stableNames = !(0, exports.isAutoName)(leftName) && !(0, exports.isAutoName)(rightName);
    if (stableNames && leftName === rightName)
        return {
            status: "matched",
            method: "symbol",
            left_name: leftName,
            right_name: rightName,
        };
    return {
        status: stableNames ? "mismatched" : "ambiguous",
        method: "explicit",
        left_name: leftName,
        right_name: rightName,
    };
};
exports.functionMatch = functionMatch;
var normalizeCfg = function (blocks) {
    var parsed = [];
    for (var _i = 0, blocks_1 = blocks; _i < blocks_1.length; _i++) {
        var block = blocks_1[_i];
        var start = parseAddress(block.start);
        var end = parseAddress(block.end);
        if (start === null || end === null || end <= start)
            return null;
        parsed.push({ block: block, start: start, end: end });
    }
    var ordered = parsed.sort(function (left, right) {
        return left.start < right.start ? -1 : left.start > right.start ? 1 : 0;
    });
    if (new Set(ordered.map(function (_a) {
        var start = _a.start;
        return start;
    })).size !== ordered.length)
        return null;
    var indices = new Map(ordered.map(function (_a, index) {
        var start = _a.start;
        return [start, index];
    }));
    var graph = [];
    for (var _a = 0, ordered_1 = ordered; _a < ordered_1.length; _a++) {
        var _b = ordered_1[_a], block = _b.block, start = _b.start, end = _b.end;
        var successors = [];
        for (var _c = 0, _d = block.successors; _c < _d.length; _c++) {
            var address = _d[_c];
            var parsedAddress = parseAddress(address);
            if (parsedAddress === null)
                return null;
            var index = indices.get(parsedAddress);
            if (index === undefined)
                return null;
            successors.push(index);
        }
        graph.push({
            size: String(end - start),
            successors: successors.sort(function (left, right) { return left - right; }),
        });
    }
    return graph;
};
exports.normalizeCfg = normalizeCfg;
/**
 * A named endpoint survives relocation. An unnamed endpoint is identified
 * only by its address, which names one location only within one artifact;
 * across artifacts it stays unknown (null).
 */
var referenceEndpoint = function (procedure, address, sameArtifact) {
    return procedure !== null ? procedure.name : sameArtifact ? { address: address } : null;
};
var referenceProjection = function (snapshot, sameArtifact) {
    return (0, exports.sorted)(__spreadArray(__spreadArray([], snapshot.dossier.incoming_references.map(function (item) { return ({
        direction: "in",
        item: item,
    }); }), true), snapshot.dossier.outgoing_references.map(function (item) { return ({
        direction: "out",
        item: item,
    }); }), true).map(function (_a) {
        var direction = _a.direction, item = _a.item;
        return ({
            direction: direction,
            source: referenceEndpoint(item.source_procedure, item.source_address, sameArtifact),
            target: referenceEndpoint(item.target_procedure, item.target_address, sameArtifact),
        });
    }));
};
exports.referenceProjection = referenceProjection;
var referenceKindProjection = function (snapshot, sameArtifact) {
    var edges = __spreadArray(__spreadArray([], snapshot.dossier.incoming_references.map(function (edge) { return ({
        direction: "in",
        edge: edge,
    }); }), true), snapshot.dossier.outgoing_references.map(function (edge) { return ({
        direction: "out",
        edge: edge,
    }); }), true);
    if (edges.some(function (_a) {
        var edge = _a.edge;
        return !edge.kind.available;
    }))
        return null;
    return (0, exports.sorted)(edges.map(function (_a) {
        var direction = _a.direction, edge = _a.edge;
        if (!edge.kind.available)
            throw new TypeError("Reference-kind availability changed during projection");
        return {
            direction: direction,
            source: referenceEndpoint(edge.source_procedure, edge.source_address, sameArtifact),
            target: referenceEndpoint(edge.target_procedure, edge.target_address, sameArtifact),
            type: edge.kind.type,
            flow: edge.kind.flow,
            call: edge.kind.call,
            jump: edge.kind.jump,
            data: edge.kind.data,
            read: edge.kind.read,
            write: edge.kind.write,
            indirect: edge.kind.indirect,
            computed: edge.kind.computed,
            conditional: edge.kind.conditional,
            terminal: edge.kind.terminal,
            primary: edge.kind.primary,
            operand_index: edge.kind.operand_index,
            external: edge.kind.external,
        };
    }));
};
exports.referenceKindProjection = referenceKindProjection;
var commentProjection = function (snapshot) {
    var values = snapshot.dossier.comments.map(function (_a) {
        var address = _a.address, kind = _a.kind, text = _a.text;
        return ({
            offset: relativeAddress(address, snapshot.dossier.procedure.address),
            kind: kind,
            text: text,
        });
    });
    return values.some(function (_a) {
        var offset = _a.offset;
        return offset === null;
    }) ? null : (0, exports.sorted)(values);
};
exports.commentProjection = commentProjection;
var stringAndNameProjection = function (snapshot, includeSwiftLiterals) {
    var _a;
    if (includeSwiftLiterals === void 0) { includeSwiftLiterals = true; }
    var values = __spreadArray(__spreadArray(__spreadArray([], snapshot.dossier.referenced_strings.map(function (_a) {
        var sourceAddress = _a.source_address, value = _a.value;
        return ({
            kind: "string",
            source_offset: relativeAddress(sourceAddress, snapshot.dossier.procedure.address),
            value: value,
        });
    }), true), snapshot.dossier.referenced_names.map(function (_a) {
        var sourceAddress = _a.source_address, value = _a.value;
        return ({
            kind: "name",
            source_offset: relativeAddress(sourceAddress, snapshot.dossier.procedure.address),
            value: value,
        });
    }), true), (includeSwiftLiterals
        ? ((_a = snapshot.dossier.swift_string_literals) !== null && _a !== void 0 ? _a : [])
        : []).map(function (_a) {
        var sourceAddress = _a.source_address, value = _a.value, representation = _a.representation, registers = _a.registers;
        return ({
            kind: "swift_string",
            source_offset: relativeAddress(sourceAddress, snapshot.dossier.procedure.address),
            value: value,
            representation: representation,
            registers: registers,
        });
    }), true);
    return values.some(function (_a) {
        var offset = _a.source_offset;
        return offset === null;
    })
        ? null
        : (0, exports.sorted)(values);
};
exports.stringAndNameProjection = stringAndNameProjection;
/**
 * A retained literal proves presence, not that every path through its site was examined.
 * A differing retained fact proves a change only when the opposite dossier is complete
 * and therefore establishes its absence.
 */
var swiftLiteralSitesConflict = function (left, right) {
    var _a, _b;
    var leftSites = swiftLiteralSites(left);
    var rightSites = swiftLiteralSites(right);
    var _loop_1 = function (site) {
        var leftValues = (_a = leftSites.values.get(site)) !== null && _a !== void 0 ? _a : (leftSites.complete ? [] : undefined);
        var rightValues = (_b = rightSites.values.get(site)) !== null && _b !== void 0 ? _b : (rightSites.complete ? [] : undefined);
        if (leftValues === undefined || rightValues === undefined)
            return "continue";
        var leftFacts = new Set(leftValues);
        var rightFacts = new Set(rightValues);
        if ((rightSites.complete &&
            leftValues.some(function (value) { return !rightFacts.has(value); })) ||
            (leftSites.complete && rightValues.some(function (value) { return !leftFacts.has(value); })))
            return { value: true };
    };
    for (var _i = 0, _c = new Set(__spreadArray(__spreadArray([], leftSites.values.keys(), true), rightSites.values.keys(), true)); _i < _c.length; _i++) {
        var site = _c[_i];
        var state_1 = _loop_1(site);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return false;
};
exports.swiftLiteralSitesConflict = swiftLiteralSitesConflict;
var swiftLiteralSites = function (snapshot) {
    var _a, _b, _c;
    var base = snapshot.dossier.procedure.address;
    var omissions = (_a = snapshot.dossier.swift_string_literal_omissions) !== null && _a !== void 0 ? _a : [];
    var site = function (sourceAddress, registers) {
        var offset = relativeAddress(sourceAddress, base);
        return offset === null ? null : (0, comparisonSemantics_js_1.canonicalJson)([offset, registers]);
    };
    // Keep the same literal facts the full strings_names projection compares.
    var values = new Map();
    for (var _i = 0, _d = (_b = snapshot.dossier.swift_string_literals) !== null && _b !== void 0 ? _b : []; _i < _d.length; _i++) {
        var literal = _d[_i];
        var key = site(literal.source_address, literal.registers);
        if (key === null)
            continue;
        values.set(key, __spreadArray(__spreadArray([], ((_c = values.get(key)) !== null && _c !== void 0 ? _c : []), true), [
            (0, comparisonSemantics_js_1.canonicalJson)([literal.value, literal.representation]),
        ], false).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints));
    }
    var complete = snapshot.dossier.swift_string_literals !== undefined &&
        omissions.length === 0;
    return { values: values, complete: complete };
};
var sorted = function (values) {
    return values
        .map(function (value) { return ({
        value: value,
        json: (0, comparisonSemantics_js_1.canonicalJson)(value, "Function normalization"),
    }); })
        .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.json, right.json); })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
};
exports.sorted = sorted;
/** Recognize address-derived procedure names without excluding named FUN_ symbols. */
var isAutoName = function (name) {
    return /^(?:sub_[0-9a-f]+|fcn\.[0-9a-f]+|FUN_[0-9a-f]+)$/iu.test(name);
};
exports.isAutoName = isAutoName;
var parseAddress = function (value) {
    return /^0x[0-9a-f]+$/iu.test(value) ? BigInt(value) : null;
};
var relativeAddress = function (value, base) {
    var parsed = parseAddress(value);
    var parsedBase = parseAddress(base);
    return parsed === null || parsedBase === null || parsed < parsedBase
        ? null
        : String(parsed - parsedBase);
};
