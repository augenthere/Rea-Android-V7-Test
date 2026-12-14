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
exports.hasPartialJavaScriptExportPropertyCoverage = exports.buildJavaScriptExportShapeInventories = exports.buildJavaScriptExportShapeChanges = exports.pairJavaScriptExportShapeVariants = void 0;
var javascriptExportShapeComparisonIdentity_js_1 = require("./javascriptExportShapeComparisonIdentity.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var UNKNOWN_COVERAGE_PRESENCE = {
    left: "unknown-coverage",
    right: "unknown-coverage",
};
/** Pair variants only through reciprocal unique exact literal discriminants. */
var pairJavaScriptExportShapeVariants = function (left, right) {
    var _a;
    var leftKeys = discriminantOccurrences(left);
    var rightKeys = discriminantOccurrences(right);
    var edges = new Map();
    var leftTargets = new Map();
    var rightTargets = new Map();
    for (var _i = 0, leftKeys_1 = leftKeys; _i < leftKeys_1.length; _i++) {
        var _b = leftKeys_1[_i], key = _b[0], leftOccurrence = _b[1];
        var rightOccurrence = rightKeys.get(key);
        if (leftOccurrence.indexes.length !== 1 ||
            (rightOccurrence === null || rightOccurrence === void 0 ? void 0 : rightOccurrence.indexes.length) !== 1)
            continue;
        var leftIndex = leftOccurrence.indexes[0];
        var rightIndex = rightOccurrence.indexes[0];
        if (leftIndex === undefined || rightIndex === undefined)
            continue;
        var edgeKey = "".concat(String(leftIndex), ":").concat(String(rightIndex));
        edges.set(edgeKey, __spreadArray(__spreadArray([], ((_a = edges.get(edgeKey)) !== null && _a !== void 0 ? _a : []), true), [
            leftOccurrence.discriminant,
        ], false));
        addTarget(leftTargets, leftIndex, rightIndex);
        addTarget(rightTargets, rightIndex, leftIndex);
    }
    var pairs = reciprocalPairs(leftTargets, rightTargets, edges);
    var pairedLeft = new Set(pairs.map(function (_a) {
        var leftIndex = _a.leftIndex;
        return leftIndex;
    }));
    var pairedRight = new Set(pairs.map(function (_a) {
        var rightIndex = _a.rightIndex;
        return rightIndex;
    }));
    return {
        pairs: pairs,
        unpairedLeft: indexesNotIn(left, pairedLeft),
        unpairedRight: indexesNotIn(right, pairedRight),
    };
};
exports.pairJavaScriptExportShapeVariants = pairJavaScriptExportShapeVariants;
/** Build bounded-ready field and unpaired-variant changes before caller slicing. */
var buildJavaScriptExportShapeChanges = function (input) {
    if (input.leftSelection.selection.status !== "selected" ||
        input.rightSelection.selection.status !== "selected")
        return [selectionUnknownChange(input)];
    if (input.leftShapes.length === 0 && input.rightShapes.length === 0)
        return [emptyShapeUnknownChange(input)];
    var paired = input.pairing.pairs.flatMap(function (pair) {
        var left = input.leftShapes[pair.leftIndex];
        var right = input.rightShapes[pair.rightIndex];
        return left === undefined || right === undefined
            ? []
            : diffPair(left, right, pair.discriminant, input.evidenceLinks);
    });
    var unpairedLeft = input.pairing.unpairedLeft.flatMap(function (index) {
        var shape = input.leftShapes[index];
        return shape === undefined
            ? []
            : [unpairedChange("left", shape, input.evidenceLinks)];
    });
    var unpairedRight = input.pairing.unpairedRight.flatMap(function (index) {
        var shape = input.rightShapes[index];
        return shape === undefined
            ? []
            : [unpairedChange("right", shape, input.evidenceLinks)];
    });
    return __spreadArray(__spreadArray(__spreadArray([], paired, true), unpairedLeft, true), unpairedRight, true);
};
exports.buildJavaScriptExportShapeChanges = buildJavaScriptExportShapeChanges;
/** List observed property names per retained variant, including unknown values. */
var buildJavaScriptExportShapeInventories = function (input) {
    var leftPairs = new Map(input.pairing.pairs.map(function (pair) { return [pair.leftIndex, pair]; }));
    var rightPairs = new Map(input.pairing.pairs.map(function (pair) { return [pair.rightIndex, pair]; }));
    return __spreadArray(__spreadArray([], input.leftShapes.map(function (shape, index) {
        return inventoryFor("left", index, shape, leftPairs.get(index));
    }), true), input.rightShapes.map(function (shape, index) {
        return inventoryFor("right", index, shape, rightPairs.get(index));
    }), true);
};
exports.buildJavaScriptExportShapeInventories = buildJavaScriptExportShapeInventories;
var inventoryFor = function (side, variantIndex, shape, pair) {
    var _a;
    return ({
        side: side,
        variant_index: variantIndex,
        discriminant: (_a = pair === null || pair === void 0 ? void 0 : pair.discriminant) !== null && _a !== void 0 ? _a : null,
        paired: pair !== undefined,
        source_range: shape.source_range,
        properties: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], shape.fields
            .filter(function (field) { return fieldPresence(shape, field, field.path) === "present"; })
            .map(function (_a) {
            var path = _a.path;
            return path;
        }), true), shape.property_coverage.map(function (_a) {
            var path = _a.path;
            return path;
        }), true)).filter(function (path) { return path !== ""; }),
        property_coverage: shape.property_coverage.map(function (_a) {
            var path = _a.path, status = _a.status;
            return ({
                path: path,
                status: status,
            });
        }),
    });
};
/** Report whether any retained shape lacks complete property coverage. */
var hasPartialJavaScriptExportPropertyCoverage = function (shapes) {
    return shapes.some(function (shape) {
        return shape.property_coverage.some(function (_a) {
            var status = _a.status;
            return status === "partial";
        }) ||
            shape.fields.some(function (field) {
                return fieldPresence(shape, field, field.path) === "unknown-coverage";
            });
    });
};
exports.hasPartialJavaScriptExportPropertyCoverage = hasPartialJavaScriptExportPropertyCoverage;
var discriminantOccurrences = function (shapes) {
    var output = new Map();
    shapes.forEach(function (shape, index) {
        var _a;
        for (var _i = 0, _b = shape.fields; _i < _b.length; _i++) {
            var field = _b[_i];
            if (fieldPresence(shape, field, field.path) !== "present")
                continue;
            var value = literalValue(field);
            if (!value.found)
                continue;
            var discriminant = { path: field.path, value: value.value };
            var key = (0, javascriptExportShapeComparisonIdentity_js_1.canonicalExportShapeValue)(discriminant);
            var current = output.get(key);
            output.set(key, {
                discriminant: discriminant,
                indexes: __spreadArray(__spreadArray([], ((_a = current === null || current === void 0 ? void 0 : current.indexes) !== null && _a !== void 0 ? _a : []), true), [index], false),
            });
        }
    });
    return output;
};
var reciprocalPairs = function (leftTargets, rightTargets, edges) {
    var _a, _b, _c;
    var pairs = [];
    for (var _i = 0, leftTargets_1 = leftTargets; _i < leftTargets_1.length; _i++) {
        var _d = leftTargets_1[_i], leftIndex = _d[0], targets = _d[1];
        if (targets.size !== 1)
            continue;
        var rightIndex = __spreadArray([], targets, true)[0];
        if (rightIndex === undefined ||
            ((_a = rightTargets.get(rightIndex)) === null || _a === void 0 ? void 0 : _a.size) !== 1 ||
            !((_b = rightTargets.get(rightIndex)) === null || _b === void 0 ? void 0 : _b.has(leftIndex)))
            continue;
        var discriminants = (_c = edges
            .get("".concat(String(leftIndex), ":").concat(String(rightIndex)))) === null || _c === void 0 ? void 0 : _c.toSorted(compareDiscriminants);
        var discriminant = discriminants === null || discriminants === void 0 ? void 0 : discriminants[0];
        if (discriminant !== undefined)
            pairs.push({ leftIndex: leftIndex, rightIndex: rightIndex, discriminant: discriminant });
    }
    return pairs.sort(function (first, second) {
        return compareDiscriminants(first.discriminant, second.discriminant);
    });
};
var addTarget = function (map, source, target) {
    var _a;
    var values = (_a = map.get(source)) !== null && _a !== void 0 ? _a : new Set();
    values.add(target);
    map.set(source, values);
};
var indexesNotIn = function (shapes, paired) {
    return shapes.map(function (_, index) { return index; }).filter(function (index) { return !paired.has(index); });
};
var compareDiscriminants = function (left, right) {
    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, javascriptExportShapeComparisonIdentity_js_1.canonicalExportShapeValue)(left), (0, javascriptExportShapeComparisonIdentity_js_1.canonicalExportShapeValue)(right));
};
var selectionUnknownChange = function (input) {
    return changeWithId({
        status: "unknown",
        path: "",
        discriminant: null,
        presence: UNKNOWN_COVERAGE_PRESENCE,
        left: selectionAvailability(input.leftSelection.selection, "left"),
        right: selectionAvailability(input.rightSelection.selection, "right"),
        left_source_range: null,
        right_source_range: null,
        evidence_links: input.evidenceLinks,
        limitations: [
            "Both selectors must resolve one exact export with trusted static return shapes before comparison.",
        ],
    });
};
var emptyShapeUnknownChange = function (input) {
    return changeWithId({
        status: "unknown",
        path: "",
        discriminant: null,
        presence: UNKNOWN_COVERAGE_PRESENCE,
        left: emptyShapeAvailability(input.leftShapes, "left"),
        right: emptyShapeAvailability(input.rightShapes, "right"),
        left_source_range: null,
        right_source_range: null,
        evidence_links: input.evidenceLinks,
        limitations: [
            "At least one selected export has no retained direct return shape.",
        ],
    });
};
var diffPair = function (left, right, discriminant, evidenceLinks) {
    var leftFields = new Map(left.fields.map(function (field) { return [field.path, field]; }));
    var rightFields = new Map(right.fields.map(function (field) { return [field.path, field]; }));
    var paths = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], leftFields.keys(), true), rightFields.keys(), true), left.property_coverage.map(function (_a) {
        var path = _a.path;
        return path;
    }), true), right.property_coverage.map(function (_a) {
        var path = _a.path;
        return path;
    }), true));
    return paths.flatMap(function (path) {
        var leftField = fieldAtPath(left, leftFields, path);
        var rightField = fieldAtPath(right, rightFields, path);
        var status = fieldChangeStatus({
            leftShape: left,
            rightShape: right,
            path: path,
            leftField: leftField,
            rightField: rightField,
        });
        if (status === null)
            return [];
        return [
            changeWithId({
                status: status,
                path: path,
                discriminant: discriminant,
                presence: {
                    left: fieldPresence(left, leftField, path),
                    right: fieldPresence(right, rightField, path),
                },
                left: fieldAvailability(leftField),
                right: fieldAvailability(rightField),
                left_source_range: left.source_range,
                right_source_range: right.source_range,
                evidence_links: evidenceLinks,
                limitations: status === "unknown"
                    ? [
                        "The static value or relevant parent-property coverage is incomplete.",
                    ]
                    : [],
            }),
        ];
    });
};
var fieldAtPath = function (shape, fields, path) {
    var field = fields.get(path);
    if (field !== undefined)
        return field;
    if (!shape.property_coverage.some(function (coverage) { return coverage.path === path; }))
        return undefined;
    return {
        path: path,
        presence: "present",
        state: "unknown",
        value: null,
        reason: "A static container is retained at this path, but no primitive field value is projected.",
    };
};
var fieldChangeStatus = function (_a) {
    var leftShape = _a.leftShape, rightShape = _a.rightShape, path = _a.path, leftField = _a.leftField, rightField = _a.rightField;
    var leftPresence = fieldPresence(leftShape, leftField, path);
    var rightPresence = fieldPresence(rightShape, rightField, path);
    if (leftField !== undefined &&
        rightField !== undefined &&
        (0, javascriptExportShapeComparisonIdentity_js_1.canonicalExportShapeValue)(leftField) ===
            (0, javascriptExportShapeComparisonIdentity_js_1.canonicalExportShapeValue)(rightField))
        return null;
    if (leftPresence === "absent" && rightPresence === "absent")
        return null;
    if (leftPresence === "unknown-coverage" ||
        rightPresence === "unknown-coverage")
        return "unknown";
    if (leftPresence === "absent")
        return "added";
    if (rightPresence === "absent")
        return "removed";
    if (leftField !== undefined && rightField !== undefined) {
        return leftField.state === "unknown" || rightField.state === "unknown"
            ? "unknown"
            : "changed";
    }
    return null;
};
var fieldPresence = function (shape, field, path) {
    if (field !== undefined)
        return field.presence;
    return propertyCoverageComplete(shape, parentPointer(path))
        ? "absent"
        : "unknown-coverage";
};
var propertyCoverageComplete = function (shape, path) {
    return path !== null &&
        shape.property_coverage.some(function (coverage) { return coverage.path === path && coverage.status === "complete"; });
};
var parentPointer = function (path) {
    if (path === "")
        return null;
    var separator = path.lastIndexOf("/");
    return separator < 0 ? null : path.slice(0, separator);
};
var fieldAvailability = function (field) {
    var _a;
    if (field === undefined || field.presence === "absent")
        return { availability: "absent" };
    if (field.state === "unknown")
        return {
            availability: "unknown",
            reason: (_a = field.reason) !== null && _a !== void 0 ? _a : "Static field value is unknown.",
        };
    if (field.state === "union")
        return { availability: "union", values: primitiveArray(field.value) };
    var literal = literalValue(field);
    return literal.found
        ? { availability: "literal", value: literal.value }
        : {
            availability: "unknown",
            reason: "Static literal field failed its projection boundary.",
        };
};
var selectionAvailability = function (selection, side) { return ({
    availability: "unknown",
    reason: "".concat(capitalize(side), " export selection is ").concat(selection.status, "."),
}); };
var emptyShapeAvailability = function (shapes, side) { return ({
    availability: "unknown",
    reason: shapes.length === 0
        ? "".concat(capitalize(side), " export has no retained direct return shape.")
        : "".concat(capitalize(side), " export return shape cannot be paired without an opposite variant."),
}); };
var unpairedChange = function (side, shape, evidenceLinks) {
    return changeWithId({
        status: "unknown",
        path: "",
        discriminant: null,
        presence: UNKNOWN_COVERAGE_PRESENCE,
        left: {
            availability: "unknown",
            reason: side === "left"
                ? "Left return variant has no unique exact cross-version pairing."
                : "No left return variant was uniquely paired with this right variant.",
        },
        right: {
            availability: "unknown",
            reason: side === "right"
                ? "Right return variant has no unique exact cross-version pairing."
                : "No right return variant was uniquely paired with this left variant.",
        },
        left_source_range: side === "left" ? shape.source_range : null,
        right_source_range: side === "right" ? shape.source_range : null,
        evidence_links: evidenceLinks,
        limitations: [
            "The return variant was not paired because no reciprocal unique literal discriminant exists.",
        ],
    });
};
var changeWithId = function (semantic) { return (__assign(__assign({}, semantic), { change_id: "jesc_change_".concat((0, javascriptExportShapeComparisonIdentity_js_1.digestExportShapeValue)(semantic)) })); };
var literalValue = function (field) {
    return field.state === "literal" && isPrimitive(field.value)
        ? { found: true, value: field.value }
        : { found: false };
};
var primitiveArray = function (value) {
    return Array.isArray(value) ? value.filter(isPrimitive) : [];
};
var isPrimitive = function (value) {
    return value === null ||
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean";
};
var capitalize = function (value) {
    return "".concat(value.slice(0, 1).toUpperCase()).concat(value.slice(1));
};
