"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeRowSize = void 0;
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ROW_SIZE_FACTORIES = [
    function (_a) {
        var s = _a.stringSize, g = _a.guidSize;
        return 2 + s + g * 3;
    },
    function (_a) {
        var c = _a.codedSize, s = _a.stringSize;
        return c("ResolutionScope") + s * 2;
    },
    function (_a) {
        var t = _a.tableSize, c = _a.codedSize, s = _a.stringSize;
        return 4 + s * 2 + c("TypeDefOrRef") + Math.max(t(3), t(4)) + Math.max(t(5), t(6));
    },
    function (_a) {
        var t = _a.tableSize;
        return t(4);
    },
    function (_a) {
        var s = _a.stringSize, b = _a.blobSize;
        return 2 + s + b;
    },
    function (_a) {
        var t = _a.tableSize;
        return t(6);
    },
    function (_a) {
        var t = _a.tableSize, s = _a.stringSize, b = _a.blobSize;
        return 8 + s + b + t(8);
    },
    function (_a) {
        var t = _a.tableSize;
        return t(8);
    },
    function (_a) {
        var s = _a.stringSize;
        return 4 + s;
    },
    function (_a) {
        var t = _a.tableSize, c = _a.codedSize;
        return t(2) + c("TypeDefOrRef");
    },
    function (_a) {
        var c = _a.codedSize, s = _a.stringSize, b = _a.blobSize;
        return c("MemberRefParent") + s + b;
    },
    function (_a) {
        var c = _a.codedSize, b = _a.blobSize;
        return 2 + c("HasConstant") + b;
    },
    function (_a) {
        var c = _a.codedSize, b = _a.blobSize;
        return c("HasCustomAttribute") + c("CustomAttributeType") + b;
    },
    function (_a) {
        var c = _a.codedSize, b = _a.blobSize;
        return c("HasFieldMarshal") + b;
    },
    function (_a) {
        var c = _a.codedSize, b = _a.blobSize;
        return 2 + c("HasDeclSecurity") + b;
    },
    function (_a) {
        var t = _a.tableSize;
        return 6 + t(2);
    },
    function (_a) {
        var t = _a.tableSize;
        return 4 + t(4);
    },
    function (_a) {
        var b = _a.blobSize;
        return b;
    },
    function (_a) {
        var t = _a.tableSize;
        return t(2) + t(20);
    },
    function (_a) {
        var t = _a.tableSize;
        return t(20);
    },
    function (_a) {
        var s = _a.stringSize, c = _a.codedSize;
        return 2 + s + c("TypeDefOrRef");
    },
    function (_a) {
        var t = _a.tableSize;
        return t(2) + t(23);
    },
    function (_a) {
        var t = _a.tableSize;
        return t(23);
    },
    function (_a) {
        var s = _a.stringSize, b = _a.blobSize;
        return 2 + s + b;
    },
    function (_a) {
        var t = _a.tableSize, c = _a.codedSize;
        return 2 + t(6) + c("HasSemantics");
    },
    function (_a) {
        var t = _a.tableSize, c = _a.codedSize;
        return t(2) + c("MethodDefOrRef") * 2;
    },
    function (_a) {
        var s = _a.stringSize;
        return s;
    },
    function (_a) {
        var b = _a.blobSize;
        return b;
    },
    function (_a) {
        var t = _a.tableSize, c = _a.codedSize, s = _a.stringSize;
        return 2 + c("MemberForwarded") + s + t(26);
    },
    function (_a) {
        var t = _a.tableSize;
        return 4 + t(4);
    },
    function () { return 8; },
    function () { return 4; },
    function (_a) {
        var b = _a.blobSize, s = _a.stringSize;
        return 16 + b + s * 2;
    },
    function () { return 4; },
    function () { return 12; },
    function (_a) {
        var b = _a.blobSize, s = _a.stringSize;
        return 12 + b * 2 + s * 2;
    },
    function (_a) {
        var t = _a.tableSize;
        return 4 + t(35);
    },
    function (_a) {
        var t = _a.tableSize;
        return 12 + t(35);
    },
    function (_a) {
        var s = _a.stringSize, b = _a.blobSize;
        return 4 + s + b;
    },
    function (_a) {
        var s = _a.stringSize, c = _a.codedSize;
        return 8 + s * 2 + c("Implementation");
    },
    function (_a) {
        var s = _a.stringSize, c = _a.codedSize;
        return 8 + s + c("Implementation");
    },
    function (_a) {
        var t = _a.tableSize;
        return t(2) * 2;
    },
    function (_a) {
        var s = _a.stringSize, c = _a.codedSize;
        return 4 + c("TypeOrMethodDef") + s;
    },
    function (_a) {
        var c = _a.codedSize, b = _a.blobSize;
        return c("MethodDefOrRef") + b;
    },
    function (_a) {
        var t = _a.tableSize, c = _a.codedSize;
        return t(42) + c("TypeDefOrRef");
    },
];
var computeRowSize = function (table, context) {
    var factory = ROW_SIZE_FACTORIES[table];
    if (factory === undefined)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-tables", "metadata.tables", "Metadata table ".concat(String(table), " is unsupported"));
    return factory(context);
};
exports.computeRowSize = computeRowSize;
