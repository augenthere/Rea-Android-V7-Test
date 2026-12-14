"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.managedTypeReferences = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
var ManagedMetadataLayout_js_1 = require("./ManagedMetadataLayout.js");
/** Own each TypeRef source tuple and scope validation once per inspection. */
var managedTypeReferences = function (bytes, layout, issues) {
    var rows = new Map();
    var names = new Map();
    var checked = new Map();
    var read = function (row) {
        var _a;
        var cached = rows.get(row);
        if (cached !== undefined)
            return cached;
        // Admit the parsed row, validation entry and bounded walk bookkeeping.
        (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(384, null);
        var value = (_a = (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
            var cursor = (0, ManagedMetadataHeaps_js_1.metadataRowCursor)(bytes, layout, 1, row);
            var raw = cursor.readIndex(layout.codedIndexSize("ResolutionScope"));
            var reason = (0, ManagedMetadataHeaps_js_1.metadataCodedTokenInvalidReason)(raw, 2, [0, 26, 35, 1], layout.rowCounts);
            if (reason !== null)
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.TypeRef:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(1, row)),
                    offset: cursor.start,
                    detail: "TypeRef ResolutionScope coded index 0x".concat(raw.toString(16), " is invalid: ").concat(reason),
                });
            return {
                nameIndex: cursor.readIndex(layout.stringIndexSize),
                namespaceIndex: cursor.readIndex(layout.stringIndexSize),
                enclosingRow: raw !== 0 && (raw & 3) === 3 ? Math.floor(raw / 4) : null,
                scopeValid: reason === null,
            };
        }, issues)) !== null && _a !== void 0 ? _a : null;
        rows.set(row, value);
        return value;
    };
    var validate = function (row) {
        var prior = checked.get(row);
        if (prior !== undefined)
            return prior;
        var path = [];
        var seen = new Set();
        var current = row;
        var valid = true;
        while (current !== null) {
            var known = checked.get(current);
            if (known !== undefined) {
                valid = known;
                break;
            }
            if (seen.has(current)) {
                issues.push({
                    code: "invalid-row",
                    scope: "metadata.TypeRef:".concat((0, ManagedMetadataHeaps_js_1.metadataToken)(1, current)),
                    offset: (0, ManagedMetadataLayout_js_1.metadataRowOffset)(layout, 1, current),
                    detail: "TypeRef ResolutionScope chain contains a cycle",
                });
                valid = false;
                break;
            }
            seen.add(current);
            path.push(current);
            var value = read(current);
            if (value === null || !value.scopeValid) {
                valid = false;
                break;
            }
            current = value.enclosingRow;
        }
        for (var _i = 0, path_1 = path; _i < path_1.length; _i++) {
            var visited = path_1[_i];
            checked.set(visited, valid);
        }
        return valid;
    };
    return function (row) {
        var _a;
        var cached = names.get(row);
        if (cached !== undefined)
            return cached;
        var value = read(row);
        if (value === null)
            return null;
        var scopeValid = validate(row);
        // Scope validation loads only scalar row facts. The digest owner's nesting
        // cap determines which names are requested, rather than preloading parents.
        (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout).reserve(128, null);
        var named = (_a = (0, ManagedReaderFailure_js_1.readManagedValue)(function () { return ({
            namespace: (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, value.namespaceIndex, layout.strings.size),
            name: (0, ManagedMetadataHeaps_js_1.readMetadataString)(bytes, layout, value.nameIndex, layout.strings.size),
            enclosingRow: value.enclosingRow,
            scopeValid: scopeValid,
        }); }, issues)) !== null && _a !== void 0 ? _a : null;
        names.set(row, named);
        return named;
    };
};
exports.managedTypeReferences = managedTypeReferences;
