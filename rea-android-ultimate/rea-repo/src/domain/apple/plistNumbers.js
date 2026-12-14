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
exports.createPlistNumberProjection = void 0;
/** Preserve unambiguous exact integers; disclose rounded or unclassified numbers. */
var createPlistNumberProjection = function (literals) {
    var exactIntegerCount = 0;
    var ambiguousNumberCount = 0;
    var mapNumber = function (item) {
        if (Number.isSafeInteger(item) || !Number.isInteger(item))
            return item;
        if (literals.incomplete) {
            ambiguousNumberCount += 1;
            return item;
        }
        var decimals = literals.integers.get(item);
        if (decimals === undefined) {
            if (!literals.reals.has(item))
                ambiguousNumberCount += 1;
            return item;
        }
        var decimal = decimals[0];
        if (decimals.size !== 1 ||
            decimal === undefined ||
            literals.reals.has(item)) {
            ambiguousNumberCount += 1;
            return item;
        }
        exactIntegerCount += 1;
        return { $plist_type: "integer", decimal: decimal };
    };
    var map = function (item) {
        var _a;
        if (typeof item === "number")
            return mapNumber(item);
        if (Array.isArray(item))
            return item.map(map);
        if (item !== null && typeof item === "object") {
            var keys = Object.keys(item);
            var marker = item[(_a = keys[0]) !== null && _a !== void 0 ? _a : ""];
            var reference = keys.length === 1 &&
                (keys[0] === "UID" || keys[0] === "CF$UID") &&
                typeof marker === "number";
            if (reference) {
                // Keep malformed numeric reference markers recognizable by the graph reader.
                if (typeof marker === "number" &&
                    !Number.isSafeInteger(marker) &&
                    (literals.integers.has(marker) || !literals.reals.has(marker)))
                    ambiguousNumberCount += 1;
                return item;
            }
            return Object.fromEntries(Object.entries(item).map(function (_a) {
                var key = _a[0], child = _a[1];
                return [key, map(child)];
            }));
        }
        return item;
    };
    return {
        project: map,
        limitations: function () { return __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (literals.incomplete
            ? [
                "Original archive number metadata could not be completely observed; decoded numbers may lose integer precision and exact integer/real association is unavailable.",
            ]
            : []), true), (literals.unsafeIntegerLiterals === 0
            ? []
            : [
                "".concat(String(literals.unsafeIntegerLiterals), " observed integer literal(s) in the original archive exceed the exact range of a JSON number. Decoded numbers may lose integer precision unless represented as { \"$plist_type\": \"integer\", \"decimal\": \"<exact digits>\" }; the original archive bytes retain those literals."),
            ]), true), (exactIntegerCount === 0
            ? []
            : [
                "".concat(String(exactIntegerCount), " unambiguous integer value(s) are reported with exact decimal text as { \"$plist_type\": \"integer\", \"decimal\": \"<exact digits>\" }."),
            ]), true), (ambiguousNumberCount === 0
            ? []
            : [
                "".concat(String(ambiguousNumberCount), " number(s) beyond the exact integer range remain as decoded because their source integer/real type or reference marker cannot be associated unambiguously; integer precision loss remains possible."),
            ]), true); },
    };
};
exports.createPlistNumberProjection = createPlistNumberProjection;
