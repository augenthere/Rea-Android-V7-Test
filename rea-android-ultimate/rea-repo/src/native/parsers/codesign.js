"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseCodeSignature = void 0;
var nativeInspection_js_1 = require("../../domain/native/nativeInspection.js");
/**
 * Parse bounded `codesign -d --verbose=4` diagnostics, which Apple emits on
 * stderr. codesign echoes the executable path and signing identifier
 * verbatim, and an ad hoc identifier derives from the file name, so either
 * can contain line breaks and text that resembles other fields. The path is
 * removed by its exact value from `executablePaths`, and the identifier runs
 * to the `Format=` field that codesign prints after it.
 */
var parseCodeSignature = function (output, unsigned, executablePaths) {
    var _a, _b, _c;
    if (executablePaths === void 0) { executablePaths = []; }
    var _d = splitEchoedValues(output, executablePaths), identifier = _d.identifier, fields = _d.fields;
    var values = new Map();
    var authorities = [];
    var cdhashes = [];
    for (var _i = 0, _e = fields.split(/\r?\n/u); _i < _e.length; _i++) {
        var line = _e[_i];
        if (line.startsWith("CodeDirectory ")) {
            values.set("CodeDirectory", line.slice("CodeDirectory ".length));
            continue;
        }
        var separator = line.indexOf("=");
        if (separator < 1)
            continue;
        var key = line.slice(0, separator).trim();
        var value = line.slice(separator + 1).trim();
        if (key === "Authority")
            authorities.push(value);
        else if (key === "CDHash")
            cdhashes.push(value);
        else
            values.set(key, value);
    }
    var parsed = nativeInspection_js_1.inspectSignatureSchema.omit({ provenance: true }).parse({
        signed: !unsigned,
        identifier: identifier !== null && identifier !== void 0 ? identifier : null,
        team_identifier: nullableCodeSignValue(values.get("TeamIdentifier")),
        format: (_a = values.get("Format")) !== null && _a !== void 0 ? _a : null,
        cdhashes: cdhashes,
        hash_algorithms: splitAlgorithms(values.get("Hash choices")),
        authorities: authorities,
        designated_requirement: (_b = values.get("designated")) !== null && _b !== void 0 ? _b : null,
        entitlements: null,
        timestamp: (_c = values.get("Timestamp")) !== null && _c !== void 0 ? _c : null,
        hardened_runtime: parseRuntime(values.get("CodeDirectory")),
        limitations: unsigned
            ? ["Artifact is not signed."]
            : [
                "Entitlements and designated requirements require separate bounded commands.",
            ],
    });
    return parsed;
};
exports.parseCodeSignature = parseCodeSignature;
/**
 * Separate the echoed executable path and signing identifier, which codesign
 * prints first, from the fields that follow them.
 */
var splitEchoedValues = function (text, executablePaths) {
    var _a, _b;
    var rest = text;
    // Frame the exact source path before interpreting record separators. A CRLF
    // inside that path or the signing identifier is payload, not a line ending.
    var newline;
    for (var _i = 0, executablePaths_1 = executablePaths; _i < executablePaths_1.length; _i++) {
        var path = executablePaths_1[_i];
        var prefix = "Executable=".concat(path);
        if (!text.startsWith(prefix))
            continue;
        var separator = (_a = /^\r?\n/u.exec(text.slice(prefix.length))) === null || _a === void 0 ? void 0 : _a[0];
        if (separator === undefined)
            continue;
        newline = separator;
        rest = text.slice(prefix.length + separator.length);
        break;
    }
    if (rest === text && text.startsWith("Executable=")) {
        var identifierLine = text.indexOf("\nIdentifier=");
        rest = identifierLine < 0 ? text : text.slice(identifierLine + 1);
    }
    if (!rest.startsWith("Identifier="))
        return { identifier: undefined, fields: rest };
    // Later fields come from the signature itself, so the last `Format=` line
    // is the one codesign printed after the identifier.
    var format = rest.lastIndexOf("\nFormat=");
    // Without an exact path, use the producer-owned Format record's terminator.
    // Looking inside Identifier instead would confuse literal CRLF payload with
    // record framing, or strip a literal trailing CR from an LF-delimited value.
    if (newline === undefined && format >= 0)
        newline = (_b = /\r?\n/u.exec(rest.slice(format + 1))) === null || _b === void 0 ? void 0 : _b[0];
    var boundary = format >= 0 ? format : rest.indexOf("\n");
    var crlf = newline === undefined || newline === "\r\n";
    var end = boundary < 0
        ? rest.length
        : boundary - (crlf && rest[boundary - 1] === "\r" ? 1 : 0);
    return {
        identifier: rest.slice("Identifier=".length, end),
        fields: rest.slice(end),
    };
};
var nullableCodeSignValue = function (value) {
    return value === undefined || value === "not set" ? null : value;
};
var splitAlgorithms = function (value) {
    return value === undefined
        ? []
        : value
            .split(/[,+\s]+/u)
            .map(function (part) { return part.trim(); })
            .filter(function (part) { return part.length > 0; });
};
var parseRuntime = function (value) {
    var _a;
    if (value === undefined)
        return null;
    var flags = (_a = /(?:^|\s)flags=[^(]*\(([^)]*)\)/u.exec(value)) === null || _a === void 0 ? void 0 : _a[1];
    if (flags === undefined)
        return null;
    return flags.split(",").some(function (flag) { return flag.trim() === "runtime"; });
};
