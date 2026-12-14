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
exports.semanticPropertyPointer = exports.semanticSlotAtPath = void 0;
exports.semanticContainer = semanticContainer;
function semanticContainer(value) {
    if (value.status === "object")
        return {
            slots: value.properties,
            coverage: value.unknownProperties
                ? { status: "partial", omitted: value.omittedProperties }
                : { status: "complete", omitted: 0 },
        };
    if (value.status === "array")
        return {
            slots: value.items,
            coverage: value.unknownItems
                ? { status: "partial", omitted: value.omittedItems }
                : { status: "complete", omitted: 0 },
        };
    return null;
}
/** Resolve a full static own-property path without conflating missing siblings. */
var semanticSlotAtPath = function (value, path) {
    var _a;
    var leafName = (_a = path.at(-1)) !== null && _a !== void 0 ? _a : "";
    var current = {
        name: "",
        presence: "present",
        value: value,
    };
    var _loop_1 = function (index, name_1) {
        var container = semanticContainer(current.value);
        if (current.presence !== "present" || container === null)
            return { value: {
                    name: leafName,
                    presence: "unknown-coverage",
                    value: "reason" in current.value
                        ? __assign(__assign({}, current.value), { reason: "".concat(current.value.reason, " Cannot continue ").concat((0, exports.semanticPropertyPointer)(path), " through receiver ").concat((0, exports.semanticPropertyPointer)(path.slice(0, index)), ".") }) : {
                        status: "unknown",
                        reason: "Cannot resolve ".concat((0, exports.semanticPropertyPointer)(path), " through ").concat(current.value.status, " receiver ").concat((0, exports.semanticPropertyPointer)(path.slice(0, index)), "."),
                    },
                } };
        // Array position inventories omit the intrinsic non-enumerable length slot.
        // Its own presence is guaranteed even when no exact length is retained.
        if (current.value.status === "array" && name_1 === "length") {
            current = {
                name: name_1,
                presence: "present",
                value: {
                    status: "unknown",
                    reason: "Array length is present but its value is not retained.",
                },
            };
            return "continue";
        }
        var observed = container.slots.find(function (slot) { return slot.name === name_1; });
        current = observed !== null && observed !== void 0 ? observed : {
            name: name_1,
            presence: container.coverage.status === "complete"
                ? "absent"
                : "unknown-coverage",
            value: {
                status: "unknown",
                reason: "Own property ".concat(name_1, " was not observed."),
            },
        };
    };
    for (var _i = 0, _b = path.entries(); _i < _b.length; _i++) {
        var _c = _b[_i], index = _c[0], name_1 = _c[1];
        var state_1 = _loop_1(index, name_1);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return current;
};
exports.semanticSlotAtPath = semanticSlotAtPath;
/** Encode path segments as an unambiguous JSON Pointer, preserving empty keys. */
var semanticPropertyPointer = function (path) {
    return path
        .map(function (key) { return "/".concat(key.replaceAll("~", "~0").replaceAll("/", "~1")); })
        .join("");
};
exports.semanticPropertyPointer = semanticPropertyPointer;
