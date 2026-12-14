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
exports.ghidraPePdbLimitations = void 0;
var GhidraSessionValues_js_1 = require("./GhidraSessionValues.js");
var PDB_LOCATOR_INLINE_BYTE_BUDGET = 1024;
/** Establish equivalence only for the declared fields and recognized formats. */
var reportedPdbMatchesDeclaration = function (declared, reported) {
    var _a;
    if (((_a = reported.resource_limit) === null || _a === void 0 ? void 0 : _a.omitted_attributes.some(function (attribute) {
        return attribute === "file" || attribute === "guid" || attribute === "age";
    })) ||
        (reported.file !== declared.pdbPath &&
            reported.file !== declared.pdbFileName) ||
        reported.age === null ||
        !/^(?:0x)?[0-9a-f]+$/iu.test(reported.age) ||
        Number.parseInt(reported.age, 16) !== declared.age)
        return false;
    if (declared.guid === null)
        return reported.guid === null;
    if (reported.guid === null)
        return false;
    var guid = reported.guid;
    if (guid.startsWith("{") && guid.endsWith("}"))
        guid = guid.slice(1, -1);
    if (!/^(?:[0-9a-f]{32}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/iu.test(guid))
        return false;
    return (guid.replaceAll("-", "").toLowerCase() ===
        declared.guid.replaceAll("-", "").toLowerCase());
};
/** Measure JSON quotes, escapes and UTF-8 without allocating the encoded string. */
var pdbLocatorFitsInlineBudget = function (value) {
    var _a;
    if (value.length * 6 + 2 <= PDB_LOCATOR_INLINE_BYTE_BUDGET)
        return true;
    if (value.length + 2 > PDB_LOCATOR_INLINE_BYTE_BUDGET)
        return false;
    var bytes = 2;
    for (var index = 0; index < value.length; index += 1) {
        var point = (_a = value.codePointAt(index)) !== null && _a !== void 0 ? _a : 0;
        if (point > 0xffff) {
            bytes += 4;
            index += 1;
        }
        else if (point >= 0xd800 && point <= 0xdfff) {
            // JSON.stringify escapes unpaired UTF-16 surrogates as six ASCII bytes.
            bytes += 6;
        }
        else if (point < 0x20) {
            bytes +=
                point === 8 ||
                    point === 9 ||
                    point === 10 ||
                    point === 12 ||
                    point === 13
                    ? 2
                    : 6;
        }
        else if (point === 0x22 || point === 0x5c) {
            bytes += 2;
        }
        else {
            bytes += point < 0x80 ? 1 : point < 0x800 ? 2 : 3;
        }
        if (bytes > PDB_LOCATOR_INLINE_BYTE_BUDGET)
            return false;
    }
    return true;
};
/** Use reported Program facts first, retaining declared PE facts as a fallback. */
var ghidraPePdbLimitations = function (target, pdb) {
    if (target.format !== "pe")
        return [];
    var reported = (0, GhidraSessionValues_js_1.ghidraPdbLimitations)(pdb);
    if (target.codeView === undefined ||
        (pdb !== undefined && reportedPdbMatchesDeclaration(target.codeView, pdb)))
        return reported;
    var _a = target.codeView, pdbFileName = _a.pdbFileName, guid = _a.guid, age = _a.age;
    // Include JSON escaping in the inline budget before allocating that representation.
    var locator = pdbLocatorFitsInlineBudget(pdbFileName)
        ? JSON.stringify(pdbFileName)
        : "(declared locator omitted from this inline caveat: ".concat(PDB_LOCATOR_INLINE_BYTE_BUDGET, "-byte resource budget)");
    var identity = guid === null
        ? "age (decimal) ".concat(age)
        : "GUID ".concat(guid, ", age (decimal) ").concat(age);
    var state = pdb === undefined
        ? "Ghidra did not report PDB attributes; load state unknown"
        : pdb.loaded === false
            ? "Ghidra reports not loaded"
            : pdb.loaded === true
                ? "Ghidra reports a loaded PDB; this declared identity is not an independent matching-PDB attestation"
                : "Ghidra reports load state unknown";
    var comparison = pdb !== undefined &&
        [pdb.file, pdb.guid, pdb.age].some(function (value) { return value !== null; })
        ? " Reported and declared PDB observations are retained separately; equivalence is not established."
        : "";
    var declared = "The PE CodeView record references PDB ".concat(locator, " (").concat(identity, "); ").concat(state, ".").concat(comparison, " Original PDB names and types may be missing. Use list_procedures and address-based analysis to inspect recovered functions. REA does not admit a caller-selected PDB companion.");
    return pdb === undefined ? [declared] : __spreadArray(__spreadArray([], reported, true), [declared], false);
};
exports.ghidraPePdbLimitations = ghidraPePdbLimitations;
