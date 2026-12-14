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
exports.pushDispatchCoverage = void 0;
var describeFixups = function (fixups) {
    var unread = fixups.unreadRebaseBytes > 0
        ? "LC_DYLD_INFO rebase opcodes were not decoded (".concat(fixups.unreadRebaseBytes, " bytes)")
        : undefined;
    var kind = fixups.kind === "chained"
        ? "chained fixups: ".concat(fixups.formats.join(", ") || "no fixup segments")
        : fixups.kind === "dyld-info"
            ? "LC_DYLD_INFO bind opcodes"
            : unread === undefined
                ? "no fixup load commands"
                : undefined;
    return [unread, kind].filter(function (line) { return line !== undefined; }).join("; ");
};
/** Append the per-facet coverage of one Apple dispatch metadata decode. */
var pushDispatchCoverage = function (input) {
    var result = input.result, failures = input.failures, categoryIssues = input.categoryIssues, examined = input.examined, categoriesExamined = input.categoriesExamined, truncated = input.truncated, objcListScanTruncated = input.objcListScanTruncated, objcClassListScanTruncated = input.objcClassListScanTruncated, fixups = input.fixups, vtables = input.vtables, swift = input.swift;
    var classOwnedMethods = result.objc_dispatch_implementations.filter(function (_a) {
        var category = _a.category;
        return category === undefined;
    });
    var classRecords = __spreadArray(__spreadArray(__spreadArray(__spreadArray([], result.objc_classes.flatMap(function (record) {
        var _a, _b, _c, _d, _e;
        return ((_a = record.decode) === null || _a === void 0 ? void 0 : _a.status) === "decoded"
            ? []
            : [
                "class ".concat(record.name, ": ").concat((_e = (_c = (_b = record.decode) === null || _b === void 0 ? void 0 : _b.reason) !== null && _c !== void 0 ? _c : (_d = record.decode) === null || _d === void 0 ? void 0 : _d.status) !== null && _e !== void 0 ? _e : "decode_status_missing"),
            ];
    }), true), result.objc_protocol_records.flatMap(function (record) {
        var _a;
        return record.decode.status === "decoded"
            ? []
            : [
                "protocol ".concat(record.name, ": ").concat((_a = record.decode.reason) !== null && _a !== void 0 ? _a : record.decode.status),
            ];
    }), true), classOwnedMethods.flatMap(function (record) {
        var _a;
        return record.decode.status === "decoded"
            ? []
            : [
                "method ".concat(record.class_name, " ").concat(record.method_type, " ").concat(record.selector, ": ").concat((_a = record.decode.reason) !== null && _a !== void 0 ? _a : record.decode.status),
            ];
    }), true), result.objc_ivars.flatMap(function (record) {
        var _a;
        return record.decode.status === "decoded"
            ? []
            : [
                "ivar ".concat(record.class_name, ".").concat(record.name, ": ").concat((_a = record.decode.reason) !== null && _a !== void 0 ? _a : record.decode.status),
            ];
    }), true);
    var classReasons = __spreadArray(__spreadArray(__spreadArray([], failures, true), classRecords, true), (truncated || objcListScanTruncated ? ["max_records_reached"] : []), true);
    var categoryMethods = result.objc_dispatch_implementations.filter(function (_a) {
        var category = _a.category;
        return category !== undefined;
    });
    var categoryMethodReasons = categoryMethods.flatMap(function (record) {
        var _a;
        return record.decode.status === "decoded"
            ? []
            : [
                "category method ".concat(record.category, " ").concat(record.class_name, " ").concat(record.method_type, " ").concat(record.selector, ": ").concat((_a = record.decode.reason) !== null && _a !== void 0 ? _a : record.decode.status),
            ];
    });
    result.coverage.push({
        facet: "objc_class_method_ivar_metadata",
        status: classReasons.length > 0 ? "partial" : "complete",
        reason: classReasons.join("; ") || null,
        examined: examined,
        decoded: result.objc_classes.filter(function (_a) {
            var decode = _a.decode;
            return (decode === null || decode === void 0 ? void 0 : decode.status) === "decoded";
        }).length,
    });
    var relativePointerReasons = __spreadArray(__spreadArray([], (truncated || objcClassListScanTruncated ? ["max_records_reached"] : []), true), (result.relative_pointers.some(function (item) { return item.decode.status !== "decoded"; })
        ? ["relative_pointer_targets_unresolved"]
        : []), true);
    result.coverage.push({
        facet: "binary_relative_pointers",
        status: relativePointerReasons.length > 0 ? "partial" : "complete",
        reason: relativePointerReasons.join("; ") || null,
        examined: result.relative_pointers.length,
        decoded: result.relative_pointers.filter(function (item) { return item.decode.status === "decoded"; }).length,
    });
    var categoryFailures = categoryIssues.map(function (_a) {
        var code = _a.code, location = _a.location, message = _a.message;
        return "".concat(code).concat(location === undefined ? "" : " at ".concat(location), ": ").concat(message);
    });
    result.coverage.push({
        facet: "objc_properties_categories",
        status: truncated ||
            objcClassListScanTruncated ||
            categoryFailures.length > 0 ||
            result.objc_categories.some(function (_a) {
                var decode = _a.decode;
                return decode.status !== "decoded";
            }) ||
            categoryMethodReasons.length > 0
            ? "partial"
            : "complete",
        reason: __spreadArray(__spreadArray(__spreadArray([], categoryFailures, true), categoryMethodReasons, true), (truncated || objcClassListScanTruncated
            ? ["max_records_reached"]
            : []), true).join("; ") || null,
        examined: categoriesExamined,
        decoded: result.objc_categories.filter(function (_a) {
            var decode = _a.decode;
            return decode.status === "decoded";
        }).length,
    });
    var fixupReason = __spreadArray([
        describeFixups(fixups)
    ], fixups.issues.map(function (_a) {
        var code = _a.code, location = _a.location, message = _a.message;
        return "".concat(code).concat(location === undefined ? "" : " at ".concat(location), ": ").concat(message);
    }), true).filter(function (line) { return line.length > 0; })
        .join("; ");
    result.coverage.push({
        facet: "pointer_fixups",
        status: fixups.issues.length > 0 || fixups.unreadRebaseBytes > 0
            ? "partial"
            : fixups.examined === 0
                ? "unsupported"
                : "complete",
        reason: fixupReason.length > 0 ? fixupReason : null,
        examined: fixups.examined,
        decoded: fixups.decoded,
    });
    result.coverage.push({
        facet: "swift_generic_resilient_witnesses_overrides_async_coroutines",
        status: "unsupported",
        reason: "This reader admits simple Swift conformance/static witness records and non-generic, non-resilient class vtables; generic/resilient tables and other Swift metadata families are not decoded",
        examined: 0,
        decoded: 0,
    });
    result.coverage.push({
        facet: "swift_conformances_static_witness_slots",
        status: swift.exhaustive &&
            !truncated &&
            !result.swift_conformances.some(function (_a) {
                var decode = _a.decode;
                return decode.status !== "decoded";
            }) &&
            !result.swift_dispatch_slots.some(function (_a) {
                var table_kind = _a.table_kind, decode = _a.decode;
                return table_kind === "witness_table" && decode.status !== "decoded";
            })
            ? "complete"
            : "partial",
        reason: __spreadArray(__spreadArray(__spreadArray([], swift.issues.map(formatIssue), true), (truncated ? ["max_records_reached"] : []), true), (result.swift_conformances.some(function (_a) {
            var decode = _a.decode;
            return decode.status !== "decoded";
        }) ||
            result.swift_dispatch_slots.some(function (_a) {
                var table_kind = _a.table_kind, decode = _a.decode;
                return table_kind === "witness_table" && decode.status !== "decoded";
            })
            ? ["swift_records_unresolved"]
            : []), true).join("; ") || null,
        examined: swift.examined,
        decoded: swift.decoded,
    });
    result.coverage.push({
        facet: "swift_class_vtable_descriptors",
        status: vtables.exhaustive &&
            !truncated &&
            !result.swift_dispatch_slots.some(function (_a) {
                var table_kind = _a.table_kind, decode = _a.decode;
                return table_kind === "class_vtable" && decode.status !== "decoded";
            })
            ? "complete"
            : "partial",
        reason: __spreadArray(__spreadArray(__spreadArray([], vtables.issues.map(formatIssue), true), (truncated ? ["max_records_reached"] : []), true), (result.swift_dispatch_slots.some(function (_a) {
            var table_kind = _a.table_kind, decode = _a.decode;
            return table_kind === "class_vtable" && decode.status !== "decoded";
        })
            ? ["vtable_implementations_unresolved"]
            : []), true).join("; ") || null,
        examined: vtables.examined,
        decoded: vtables.decoded,
    });
};
exports.pushDispatchCoverage = pushDispatchCoverage;
var formatIssue = function (_a) {
    var code = _a.code, location = _a.location, message = _a.message;
    return "".concat(code).concat(location === undefined ? "" : " at ".concat(location), ": ").concat(message);
};
