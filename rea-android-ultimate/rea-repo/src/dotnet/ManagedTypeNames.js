"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeNameLookup = void 0;
var ManagedMemberInspectorCore_js_1 = require("./ManagedMemberInspectorCore.js");
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
/**
 * Name the type a TypeDef, TypeRef, or generic-instantiation TypeSpec token
 * denotes, in the namespace-qualified form TypeDef `full_name` uses, once per
 * token. Other decoded TypeSpecs stay null: the type is unknown. Malformed or
 * unsupported rows and blobs are reported to `issues` and also stay null,
 * except that a TypeRef with an invalid ResolutionScope keeps its readable name.
 */
var typeNameLookup = function (bytes, layout, ranges, issues, references) {
    var names = new Map();
    var definitionName = function (table, row) {
        var _a, _b;
        if (table === 2) {
            (0, ManagedMetadataLayout_js_1.metadataRowOffset)(layout, 2, row);
            return (_b = (_a = ranges[row - 1]) === null || _a === void 0 ? void 0 : _a.fullName) !== null && _b !== void 0 ? _b : null;
        }
        var reference = references(row);
        return reference === null
            ? null
            : (0, ManagedMemberInspectorCore_js_1.fullName)(reference.namespace, reference.name);
    };
    var specName = function (row) {
        var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 27, row);
        var spec = (0, ManagedMetadataHeaps_js_1.readMetadataBlob)(bytes, layout, cursor.readIndex(layout.blobIndexSize), layout.blob.size);
        var owner = {
            form: "type",
            scope: "metadata.TypeSpec:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(27, row)),
            offset: cursor.start,
        };
        (0, ManagedMemberInspectorCore_js_1.specSignature)(layout, spec, owner);
        if (spec[0] !== 0x15)
            return null;
        // GENERICINST (CLASS | VALUETYPE) TypeDefOrRefEncoded: never a TypeSpec,
        // so naming never recurses.
        var encoded = (0, ManagedMemberInspectorCore_js_1.readCompressed)(spec, 2).value;
        var table = [2, 1][encoded & 3];
        if (table === undefined)
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-blob", owner.scope, "Generic instantiation does not name a TypeDef or TypeRef", owner.offset);
        return definitionName(table, Math.floor(encoded / 4));
    };
    return function (token) {
        var _a, _b;
        if (token === null)
            return null;
        if (names.has(token))
            return (_a = names.get(token)) !== null && _a !== void 0 ? _a : null;
        var table = Number.parseInt(token.slice(2, 4), 16);
        var row = Number.parseInt(token.slice(4), 16);
        var name = (_b = (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            return table === 27
                ? specName(row)
                : table === 1 || table === 2
                    ? definitionName(table, row)
                    : null;
        }, issues)) !== null && _b !== void 0 ? _b : null;
        names.set(token, name);
        return name;
    };
};
exports.typeNameLookup = typeNameLookup;
