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
exports.reconcileMachoUuid = void 0;
var MACHO_UUID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/** Reconcile the selected slice's UUID observations from otool and dwarfdump. */
var reconcileMachoUuid = function (commands, dwarfdumpOutput, artifactPath, selectedArchitecture) {
    return reconcileObservations(loadCommandUuid(commands), parseDwarfdumpUuid(dwarfdumpOutput, artifactPath, selectedArchitecture));
};
exports.reconcileMachoUuid = reconcileMachoUuid;
var parseDwarfdumpUuid = function (output, artifactPath, selectedArchitecture) {
    var parsed = parseDwarfdumpRows(output, artifactPath);
    return parsed.kind === "invalid"
        ? parsed
        : selectDwarfdumpRow(parsed.rows, selectedArchitecture);
};
var parseDwarfdumpRows = function (output, artifactPath) {
    var _a, _b;
    if (output.trim().length === 0)
        return { kind: "rows", rows: [] };
    // Frame the documented row header, then consume the exact operand path.
    // Paths may contain newlines and text that resembles another UUID row.
    var header = /UUID:[ \t]*([^\s]+)[ \t]+\(([^)\r\n]+)\) /uy;
    var rows = [];
    var offset = 0;
    while (offset < output.length) {
        if (output.startsWith("\r\n", offset)) {
            offset += 2;
            continue;
        }
        if (output[offset] === "\n") {
            offset += 1;
            continue;
        }
        header.lastIndex = offset;
        var match = header.exec(output);
        if (match === null)
            return {
                kind: "invalid",
                reason: "dwarfdump --uuid output contains an unrecognized row",
            };
        var value = (_a = match[1]) !== null && _a !== void 0 ? _a : "";
        var architecture = (_b = match[2]) !== null && _b !== void 0 ? _b : "";
        offset = header.lastIndex;
        if (!output.startsWith(artifactPath, offset))
            return {
                kind: "invalid",
                reason: "dwarfdump --uuid row does not match the selected artifact path (UUID ".concat(JSON.stringify(value), ")"),
            };
        offset += artifactPath.length;
        if (offset < output.length && output.startsWith("\r\n", offset))
            offset += 2;
        else if (output[offset] === "\n")
            offset += 1;
        else if (offset !== output.length)
            return {
                kind: "invalid",
                reason: "dwarfdump --uuid returned malformed UUID row ".concat(JSON.stringify(value)),
            };
        rows.push({ value: value, architecture: architecture });
    }
    return { kind: "rows", rows: rows };
};
var selectDwarfdumpRow = function (rows, selectedArchitecture) {
    var _a, _b, _c;
    if (rows.length === 0)
        return { kind: "absent" };
    var selectedRows = selectedArchitecture === null
        ? rows
        : rows.filter(function (_a) {
            var architecture = _a.architecture;
            return architecture === selectedArchitecture.dwarfdumpName;
        });
    var validRows = selectedRows.filter(function (_a) {
        var value = _a.value;
        return MACHO_UUID.test(value);
    });
    var distinctValid = new Set(validRows.map(function (_a) {
        var value = _a.value;
        return value.toLowerCase();
    }));
    if (distinctValid.size > 1)
        return {
            kind: "conflict",
            reason: "dwarfdump --uuid returned conflicting UUIDs for selected architecture ".concat((_a = selectedArchitecture === null || selectedArchitecture === void 0 ? void 0 : selectedArchitecture.name) !== null && _a !== void 0 ? _a : "unknown"),
        };
    if (selectedRows.length !== 1)
        return {
            kind: "invalid",
            reason: selectedRows.length > 1
                ? "dwarfdump --uuid returned multiple rows for selected architecture ".concat((_b = selectedArchitecture === null || selectedArchitecture === void 0 ? void 0 : selectedArchitecture.name) !== null && _b !== void 0 ? _b : "unknown")
                : "dwarfdump --uuid returned no row for selected architecture ".concat((_c = selectedArchitecture === null || selectedArchitecture === void 0 ? void 0 : selectedArchitecture.name) !== null && _c !== void 0 ? _c : "unknown"),
        };
    var row = selectedRows[0];
    if (row === undefined)
        return { kind: "absent" };
    if (!MACHO_UUID.test(row.value))
        return {
            kind: "invalid",
            reason: "dwarfdump --uuid returned malformed UUID ".concat(JSON.stringify(row.value)),
        };
    return { kind: "valid", value: row.value };
};
var loadCommandUuid = function (commands) {
    var _a;
    var loadCommands = commands.filter(function (_a) {
        var kind = _a.kind;
        return kind === "LC_UUID";
    });
    if (loadCommands.length === 0)
        return { kind: "absent" };
    if (loadCommands.length > 1) {
        var observed = loadCommands
            .map(function (_a) {
            var fields = _a.fields;
            return fields.uuid;
        })
            .filter(function (value) {
            return typeof value === "string" && MACHO_UUID.test(value);
        });
        var distinct = new Set(observed.map(function (value) { return value.toLowerCase(); }));
        return {
            kind: distinct.size > 1 ? "conflict" : "invalid",
            reason: distinct.size > 1
                ? "otool returned conflicting LC_UUID values ".concat(observed.map(function (value) { return JSON.stringify(value); }).join(" and "))
                : "otool returned ".concat(String(loadCommands.length), " LC_UUID commands"),
        };
    }
    var value = (_a = loadCommands[0]) === null || _a === void 0 ? void 0 : _a.fields.uuid;
    return typeof value === "string" && MACHO_UUID.test(value)
        ? { kind: "valid", value: value }
        : {
            kind: "invalid",
            reason: "otool LC_UUID contains malformed UUID ".concat(JSON.stringify(value !== null && value !== void 0 ? value : null)),
        };
};
var reconcileObservations = function (loadUuid, dwarfdump) {
    if (dwarfdump.kind === "valid" && loadUuid.kind === "valid") {
        if (dwarfdump.value.toLowerCase() === loadUuid.value.toLowerCase())
            return { value: dwarfdump.value, limitations: [] };
        return {
            value: null,
            limitations: [
                "dwarfdump --uuid (".concat(dwarfdump.value, ") conflicts with otool LC_UUID (").concat(loadUuid.value, "); the image UUID is unknown."),
            ],
        };
    }
    if (dwarfdump.kind === "valid" && loadUuid.kind === "conflict")
        return { value: null, limitations: [loadUuid.reason] };
    if (loadUuid.kind === "valid" && dwarfdump.kind === "conflict")
        return { value: null, limitations: [dwarfdump.reason] };
    if (dwarfdump.kind === "valid")
        return {
            value: dwarfdump.value,
            limitations: loadUuid.kind === "invalid"
                ? ["".concat(loadUuid.reason, "; using the unambiguous dwarfdump UUID.")]
                : [],
        };
    if (loadUuid.kind === "valid")
        return {
            value: loadUuid.value,
            limitations: dwarfdump.kind === "invalid"
                ? ["".concat(dwarfdump.reason, "; using the unambiguous otool LC_UUID.")]
                : [],
        };
    return {
        value: null,
        limitations: __spreadArray(__spreadArray([], (dwarfdump.kind === "invalid" || dwarfdump.kind === "conflict"
            ? [dwarfdump.reason]
            : []), true), (loadUuid.kind === "invalid" || loadUuid.kind === "conflict"
            ? [loadUuid.reason]
            : []), true),
    };
};
