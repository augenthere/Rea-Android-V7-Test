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
exports.readTypeMemberListFacts = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedMemberPointers_js_1 = require("./ManagedMemberPointers.js");
var readTypeMemberListFacts = function (bytes, layout) {
    var _a, _b, _c;
    var fields = (0, ManagedMemberPointers_js_1.memberListTable)(layout, 4);
    var methods = (0, ManagedMemberPointers_js_1.memberListTable)(layout, 6);
    var rows = [];
    var issues = [];
    var types = layout.table(2);
    var typeCount = (_a = types === null || types === void 0 ? void 0 : types.rowCount) !== null && _a !== void 0 ? _a : 0;
    // Peak retained shape includes both the parsed-start and range arrays, their
    // nested records, plus each eventual JSON object/key projection. Malformed
    // row diagnostics are admitted separately before they are allocated.
    (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(typeCount * 512 + 256, (_b = types === null || types === void 0 ? void 0 : types.offset) !== null && _b !== void 0 ? _b : null);
    for (var row = 1; row <= typeCount; row += 1) {
        var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 2, row);
        cursor.readUInt32();
        cursor.readIndex(layout.stringIndexSize);
        cursor.readIndex(layout.stringIndexSize);
        cursor.readIndex(layout.codedIndexSize("TypeDefOrRef"));
        var field = {
            offset: cursor.offset,
            raw: cursor.readIndex((0, ManagedMemberPointers_js_1.memberListIndexSize)(layout, 4)),
        };
        var method = {
            offset: cursor.offset,
            raw: cursor.readIndex((0, ManagedMemberPointers_js_1.memberListIndexSize)(layout, 6)),
        };
        var entry = {
            field: __assign(__assign({}, field), { value: (0, ManagedMemberPointers_js_1.validatedMemberListStart)(field.raw, fields) }),
            method: __assign(__assign({}, method), { value: (0, ManagedMemberPointers_js_1.validatedMemberListStart)(method.raw, methods) }),
        };
        rows.push(entry);
        for (var _i = 0, _d = [
            ["FieldList", entry.field, fields],
            ["MethodList", entry.method, methods],
        ]; _i < _d.length; _i++) {
            var _e = _d[_i], name_1 = _e[0], start = _e[1], table = _e[2];
            if (start.value === null) {
                (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(512, start.offset);
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.TypeDef:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(2, row)),
                    offset: start.offset,
                    detail: "TypeDef ".concat(name_1, " start ").concat(String(start.raw), " is outside the one-based list range 1..").concat(String(((_c = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _c !== void 0 ? _c : 0) + 1)),
                });
            }
        }
    }
    var nonmonotonicFields = new Set();
    var nonmonotonicMethods = new Set();
    for (var index = 0; index + 1 < rows.length; index += 1) {
        var current = rows[index];
        var next = rows[index + 1];
        if (current === undefined || next === undefined)
            continue;
        for (var _f = 0, _g = [
            ["FieldList", current.field, next.field, nonmonotonicFields],
            ["MethodList", current.method, next.method, nonmonotonicMethods],
        ]; _f < _g.length; _f++) {
            var _h = _g[_f], name_2 = _h[0], before = _h[1], after = _h[2], affected = _h[3];
            if (before.value !== null &&
                after.value !== null &&
                after.value < before.value) {
                (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(512, after.offset);
                affected.add(index);
                affected.add(index + 1);
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.TypeDef:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(2, index + 2)),
                    offset: after.offset,
                    detail: "TypeDef ".concat(name_2, " start ").concat(String(after.raw), " decreases from preceding start ").concat(String(before.raw), "; adjacent member ranges are unknown"),
                });
            }
        }
    }
    var entries = rows.map(function (entry, index) {
        var _a, _b;
        var next = rows[index + 1];
        return {
            field: {
                start: __assign(__assign({}, entry.field), { value: nonmonotonicFields.has(index) ? null : entry.field.value }),
                end: next === undefined
                    ? ((_a = fields === null || fields === void 0 ? void 0 : fields.rowCount) !== null && _a !== void 0 ? _a : 0) + 1
                    : nonmonotonicFields.has(index) || nonmonotonicFields.has(index + 1)
                        ? null
                        : next.field.value,
            },
            method: {
                start: __assign(__assign({}, entry.method), { value: nonmonotonicMethods.has(index) ? null : entry.method.value }),
                end: next === undefined
                    ? ((_b = methods === null || methods === void 0 ? void 0 : methods.rowCount) !== null && _b !== void 0 ? _b : 0) + 1
                    : nonmonotonicMethods.has(index) ||
                        nonmonotonicMethods.has(index + 1)
                        ? null
                        : next.method.value,
            },
        };
    });
    return { entries: entries, issues: issues };
};
exports.readTypeMemberListFacts = readTypeMemberListFacts;
