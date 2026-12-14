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
exports.managedTableRowCounts = exports.readManagedMetadataInventory = exports.readManagedResourceDirectory = void 0;
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
var ManagedMetadataInventoryRows_js_1 = require("./ManagedMetadataInventoryRows.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
/** Map optional embedded resources without discarding admitted CLI metadata. */
var readManagedResourceDirectory = function (pe, issues) {
    var _a, _b;
    var resources = (_a = pe.cli) === null || _a === void 0 ? void 0 : _a.resources;
    if (resources === undefined || (resources.rva === 0 && resources.size === 0))
        return null;
    return ((_b = (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return ({
        offset: pe.rvaToOffset(resources.rva, resources.size, "cli.resources"),
        size: resources.size,
    }); }, issues)) !== null && _b !== void 0 ? _b : null);
};
exports.readManagedResourceDirectory = readManagedResourceDirectory;
var readRows = function (descriptor, read) {
    var _a;
    var total = (_a = descriptor === null || descriptor === void 0 ? void 0 : descriptor.rowCount) !== null && _a !== void 0 ? _a : 0;
    var items = [];
    for (var index = 0; index < total; index += 1) {
        var item = read(index + 1);
        if (item !== undefined)
            items.push(item);
    }
    return items;
};
var heapExtent = function (layout) {
    return Math.max(layout.strings.size, layout.blob.size);
};
var validateIdentityTableCounts = function (layout, issues) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var moduleRows = (_b = (_a = layout.table(0)) === null || _a === void 0 ? void 0 : _a.rowCount) !== null && _b !== void 0 ? _b : 0;
    if (moduleRows !== 1)
        issues.push({
            code: "invalid-row",
            scope: "metadata.Module",
            offset: (_d = (_c = layout.table(0)) === null || _c === void 0 ? void 0 : _c.offset) !== null && _d !== void 0 ? _d : null,
            detail: "Module table must contain exactly one row; found ".concat(String(moduleRows)),
        });
    var assemblyRows = (_f = (_e = layout.table(32)) === null || _e === void 0 ? void 0 : _e.rowCount) !== null && _f !== void 0 ? _f : 0;
    if (assemblyRows > 1)
        issues.push({
            code: "invalid-row",
            scope: "metadata.Assembly",
            offset: (_h = (_g = layout.table(32)) === null || _g === void 0 ? void 0 : _g.offset) !== null && _h !== void 0 ? _h : null,
            detail: "Assembly table can contain at most one row; found ".concat(String(assemblyRows)),
        });
};
var readReferences = function (bytes, layout, issues) {
    var references = readRows(layout.table(35), function (row) {
        return (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return (0, ManagedMetadataInventoryRows_js_1.readAssemblyReference)(bytes, layout, row, heapExtent(layout)); }, issues);
    });
    return {
        references: references,
        referenceNames: __spreadArray([], new Set(references.map(function (_a) {
            var name = _a.name;
            return name;
        })), true).sort(),
    };
};
var readResources = function (_a) {
    var bytes = _a.bytes, layout = _a.layout, resourceDirectory = _a.resourceDirectory, issues = _a.issues;
    return readRows(layout.table(40), function (row) {
        return (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            return (0, ManagedMetadataInventoryRows_js_1.readResource)({
                bytes: bytes,
                layout: layout,
                row: row,
                directory: resourceDirectory,
                issues: issues,
            });
        }, issues);
    });
};
var readAttributes = function (bytes, layout, issues, memberLists) {
    var attributes = readRows(layout.table(12), function (row) {
        return (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            return (0, ManagedMetadataInventoryRows_js_1.readCustomAttribute)(bytes, layout, row, heapExtent(layout), issues, memberLists);
        }, issues);
    });
    var targetFrameworks = new Set();
    for (var _i = 0, attributes_1 = attributes; _i < attributes_1.length; _i++) {
        var attribute = attributes_1[_i];
        if (attribute.parent_token === (0, ManagedMetadataHeaps_js_1.metadataToken)(32, 1) &&
            attribute.type_name ===
                "System.Runtime.Versioning.TargetFrameworkAttribute" &&
            attribute.decoded_fixed_string !== null)
            targetFrameworks.add(attribute.decoded_fixed_string);
    }
    return { attributes: attributes, targetFrameworks: __spreadArray([], targetFrameworks, true).sort() };
};
/** Inventory identity tables without CLR reflection or execution. */
var readManagedMetadataInventory = function (bytes, layout, resourceDirectory, memberLists) {
    var _a, _b;
    var issues = __spreadArray([], memberLists.issues, true);
    validateIdentityTableCounts(layout, issues);
    var module = (_a = (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return (0, ManagedMetadataInventoryRows_js_1.readModule)(bytes, layout, heapExtent(layout)); }, issues)) !== null && _a !== void 0 ? _a : null;
    var assembly = (_b = (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return (0, ManagedMetadataInventoryRows_js_1.readAssembly)(bytes, layout, heapExtent(layout)); }, issues)) !== null && _b !== void 0 ? _b : null;
    var _c = readReferences(bytes, layout, issues), references = _c.references, referenceNames = _c.referenceNames;
    var resources = readResources({
        bytes: bytes,
        layout: layout,
        resourceDirectory: resourceDirectory,
        issues: issues,
    });
    var _d = readAttributes(bytes, layout, issues, memberLists), attributes = _d.attributes, targetFrameworks = _d.targetFrameworks;
    return {
        module: module,
        assembly: assembly,
        targetFrameworks: targetFrameworks,
        referenceNames: referenceNames,
        references: references,
        resources: resources,
        attributes: attributes,
        issues: (0, ManagedReaderFailure_js_1.uniqueManagedParseIssues)(issues),
    };
};
exports.readManagedMetadataInventory = readManagedMetadataInventory;
/** Stable table-name/count projection for caller-visible coverage. */
var managedTableRowCounts = function (layout) {
    return Object.fromEntries(__spreadArray([], layout.tables.values(), true).map(function (_a) {
        var _b;
        var index = _a.index, rowCount = _a.rowCount;
        return [
            (_b = ManagedMetadataLayout_js_1.METADATA_TABLE_NAMES[index]) !== null && _b !== void 0 ? _b : "Table".concat(String(index)),
            rowCount,
        ];
    }));
};
exports.managedTableRowCounts = managedTableRowCounts;
