"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readManagedTypeNesting = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var readManagedTypeNesting = function (bytes, layout, issues) {
    var _a, _b, _c, _d;
    var initialIssues = issues.length;
    var typeCount = (_b = (_a = layout.table(2)) === null || _a === void 0 ? void 0 : _a.rowCount) !== null && _b !== void 0 ? _b : 0;
    var enclosing = new Map();
    var _loop_1 = function (row) {
        (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 41, row);
            var nested = cursor.readIndex(layout.tableIndexSize(2));
            var outer = cursor.readIndex(layout.tableIndexSize(2));
            if (nested < 1 ||
                outer < 1 ||
                nested > typeCount ||
                outer > typeCount ||
                nested === outer ||
                enclosing.has(nested))
                throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.NestedClass:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(41, row)), "NestedClass requires a unique nested type and distinct existing enclosing type; observed ".concat(nested, " -> ").concat(outer), cursor.start);
            (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(128, cursor.start);
            enclosing.set(nested, outer);
        }, issues);
    };
    for (var row = 1; row <= ((_d = (_c = layout.table(41)) === null || _c === void 0 ? void 0 : _c.rowCount) !== null && _d !== void 0 ? _d : 0); row += 1) {
        _loop_1(row);
    }
    return { enclosing: enclosing, complete: issues.length === initialIssues };
};
exports.readManagedTypeNesting = readManagedTypeNesting;
