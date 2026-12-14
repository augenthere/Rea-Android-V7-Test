"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.memberListRowLookup = exports.validatedMemberListStart = exports.memberListIndexSize = exports.memberListTable = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var lookups = new WeakMap();
/** TypeDef list coordinates refer to the nonempty pointer table when present. */
var memberListTable = function (layout, table) {
    var pointers = layout.table(table - 1);
    return pointers !== undefined && pointers.rowCount > 0
        ? pointers
        : layout.table(table);
};
exports.memberListTable = memberListTable;
/** List columns must accommodate either physical definition or pointer rows. */
var memberListIndexSize = function (layout, table) {
    return layout.tableIndexSize(table - 1) === 4 || layout.tableIndexSize(table) === 4
        ? 4
        : 2;
};
exports.memberListIndexSize = memberListIndexSize;
/** Normalize a TypeDef list coordinate once for parsing and owner lookup. */
var validatedMemberListStart = function (start, table) {
    var _a;
    var total = (_a = table === null || table === void 0 ? void 0 : table.rowCount) !== null && _a !== void 0 ? _a : 0;
    return Number.isSafeInteger(start) && start >= 1 && start <= total + 1
        ? start
        : null;
};
exports.validatedMemberListStart = validatedMemberListStart;
/** Resolve physical definition rows to list positions without changing token identity. */
var memberListRowLookup = function (bytes, layout, table) {
    var _a, _b;
    var pointers = layout.table(table - 1);
    if (pointers === undefined || pointers.rowCount === 0)
        return function (row) { return row; };
    var byTable = lookups.get(layout);
    var cached = byTable === null || byTable === void 0 ? void 0 : byTable.get(table);
    if (cached instanceof ManagedReaderFailure_js_1.ManagedReaderFailure)
        throw cached;
    if (cached !== undefined)
        return cached;
    var definitionCount = (_b = (_a = layout.table(table)) === null || _a === void 0 ? void 0 : _a.rowCount) !== null && _b !== void 0 ? _b : 0;
    // The layout already admitted the source table extent. Reserve retained index
    // storage and its fixed bookkeeping before allocating either container.
    (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve((definitionCount + 1) * Uint32Array.BYTES_PER_ELEMENT + 256, pointers.offset);
    if (byTable === undefined) {
        byTable = new Map();
        lookups.set(layout, byTable);
    }
    var positions = new Uint32Array(definitionCount + 1);
    try {
        var width = layout.tableIndexSize(table);
        for (var row = 1; row <= pointers.rowCount; row += 1) {
            var offset = pointers.offset + (row - 1) * pointers.rowSize;
            var definition = width === 2 ? bytes.readUInt16LE(offset) : bytes.readUInt32LE(offset);
            if (definition === 0 || definition > definitionCount)
                throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.".concat(pointers.name), "Pointer row ".concat(String(row), " names an out-of-range definition row ").concat(String(definition)), offset);
            if (positions[definition] !== 0)
                throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.".concat(pointers.name), "Definition row ".concat(String(definition), " has more than one pointer row; its declaring type is ambiguous"), offset);
            positions[definition] = row;
        }
        var lookup = function (definition) {
            var _a;
            var position = (_a = positions[definition]) !== null && _a !== void 0 ? _a : 0;
            if (position === 0)
                throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-row", "metadata.".concat(pointers.name), "Definition row ".concat(String(definition), " has no pointer row identifying its declaring type"), pointers.offset);
            return position;
        };
        byTable.set(table, lookup);
        return lookup;
    }
    catch (cause) {
        // Invalid metadata must not rebuild and charge the same retained index for
        // every attribute/member that asks for its owner.
        if (cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure)
            byTable.set(table, cause);
        throw cause;
    }
};
exports.memberListRowLookup = memberListRowLookup;
