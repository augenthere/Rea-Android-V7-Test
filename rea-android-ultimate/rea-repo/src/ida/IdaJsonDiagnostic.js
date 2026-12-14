"use strict";
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redactIdaUnclassifiedDiagnostic = exports.redactIdaJsonDiagnostic = void 0;
var node_buffer_1 = require("node:buffer");
var jsonc_parser_1 = require("jsonc-parser");
var IdaDiagnosticWriter_js_1 = require("./IdaDiagnosticWriter.js");
// jsonc-parser declares ambient const enums, which cannot be imported as values
// under verbatimModuleSyntax. Keep its scanner codes local and type-checked.
var JSON_STRING_LITERAL = 10;
var JSON_EOF = 17;
var JSON_NO_ERROR = 0;
// Complete JSON character runs remain meaningful even in an unfinished or
// malformed string. Invalid units separate runs instead of joining their text.
var JSON_CHARACTER_RUN = /(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[\dA-Fa-f]{4}))+/gu;
function stringMatches(encoded, decoded, offset, matches) {
    var sourceCursor, decodedCursor, sourceOffset, _i, _a, match;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                sourceCursor = 0;
                decodedCursor = 0;
                sourceOffset = function (boundary) {
                    while (decodedCursor < boundary) {
                        sourceCursor +=
                            encoded[sourceCursor] === "\\"
                                ? encoded[sourceCursor + 1] === "u"
                                    ? 6
                                    : 2
                                : 1;
                        decodedCursor++;
                    }
                    return offset + sourceCursor;
                };
                _i = 0, _a = matches(decoded);
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                match = _a[_i];
                return [4 /*yield*/, {
                        start: sourceOffset(match.start),
                        end: sourceOffset(match.end),
                    }];
            case 2:
                _b.sent();
                _b.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
function characterRunMatches(encoded, offset, matches, inputCodeUnits) {
    var _i, _a, run, decodingCodeUnits, decoded;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _i = 0, _a = encoded.matchAll(JSON_CHARACTER_RUN);
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                run = _a[_i];
                decodingCodeUnits = run[0].length + 2;
                if (decodingCodeUnits > node_buffer_1.constants.MAX_STRING_LENGTH)
                    throw new IdaDiagnosticWriter_js_1.IdaDiagnosticResourceError(inputCodeUnits, decodingCodeUnits, "json-character-run");
                decoded = JSON.parse('"' + run[0] + '"');
                if (typeof decoded !== "string")
                    throw new TypeError("A JSON character run did not decode to a string.");
                return [5 /*yield**/, __values(stringMatches(run[0], decoded, offset + run.index, matches))];
            case 2:
                _b.sent();
                _b.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
function decodedMatches(text, matches) {
    var scannedEnd, scanner, start, end;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                scannedEnd = 0;
                scanner = (0, jsonc_parser_1.createScanner)(text);
                _a.label = 1;
            case 1:
                if (!(scanner.scan() !== JSON_EOF)) return [3 /*break*/, 8];
                if (scanner.getToken() !== JSON_STRING_LITERAL)
                    return [3 /*break*/, 1];
                start = scanner.getTokenOffset();
                end = start + scanner.getTokenLength();
                if (!(scannedEnd < start)) return [3 /*break*/, 3];
                return [5 /*yield**/, __values(characterRunMatches(text.slice(scannedEnd, start), scannedEnd, matches, text.length))];
            case 2:
                _a.sent();
                _a.label = 3;
            case 3:
                if (!(scanner.getTokenError() === JSON_NO_ERROR)) return [3 /*break*/, 5];
                return [5 /*yield**/, __values(stringMatches(text.slice(start + 1, end - 1), scanner.getTokenValue(), start + 1, matches))];
            case 4:
                _a.sent();
                return [3 /*break*/, 7];
            case 5: return [5 /*yield**/, __values(characterRunMatches(text.slice(start + 1, end), start + 1, matches, text.length))];
            case 6:
                _a.sent();
                _a.label = 7;
            case 7:
                scannedEnd = end;
                return [3 /*break*/, 1];
            case 8: return [5 /*yield**/, __values(characterRunMatches(text.slice(scannedEnd), scannedEnd, matches, text.length))];
            case 9:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
function literalMatches(text, matches, validDocument) {
    var scanner, complete, ended, _i, _a, match, start;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!!validDocument) return [3 /*break*/, 2];
                // Recovery cannot establish a unique meaning for a malformed document.
                return [5 /*yield**/, __values(matches(text))];
            case 1:
                // Recovery cannot establish a unique meaning for a malformed document.
                _b.sent();
                return [2 /*return*/];
            case 2:
                scanner = (0, jsonc_parser_1.createScanner)(text);
                ended = false;
                _i = 0, _a = matches(text);
                _b.label = 3;
            case 3:
                if (!(_i < _a.length)) return [3 /*break*/, 6];
                match = _a[_i];
                while (!ended && (complete === undefined || complete.end <= match.start)) {
                    complete = undefined;
                    while (scanner.scan() !== JSON_EOF) {
                        if (scanner.getToken() !== JSON_STRING_LITERAL)
                            continue;
                        start = scanner.getTokenOffset();
                        complete = { start: start, end: start + scanner.getTokenLength() };
                        break;
                    }
                    if (complete === undefined)
                        ended = true;
                }
                if (!(complete === undefined ||
                    match.start < complete.start ||
                    match.end > complete.end)) return [3 /*break*/, 5];
                return [4 /*yield*/, match];
            case 4:
                _b.sent();
                _b.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 3];
            case 6: return [2 /*return*/];
        }
    });
}
function mergeMatches(left, right) {
    var leftIterator, rightIterator, leftMatch, rightMatch;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                leftIterator = left[Symbol.iterator]();
                rightIterator = right[Symbol.iterator]();
                _c.label = 1;
            case 1:
                _c.trys.push([1, , 8, 9]);
                leftMatch = leftIterator.next();
                rightMatch = rightIterator.next();
                _c.label = 2;
            case 2:
                if (!(!leftMatch.done || !rightMatch.done)) return [3 /*break*/, 7];
                if (!(rightMatch.done ||
                    (!leftMatch.done && leftMatch.value.start <= rightMatch.value.start))) return [3 /*break*/, 4];
                if (leftMatch.done)
                    return [3 /*break*/, 7];
                return [4 /*yield*/, leftMatch.value];
            case 3:
                _c.sent();
                leftMatch = leftIterator.next();
                return [3 /*break*/, 6];
            case 4: return [4 /*yield*/, rightMatch.value];
            case 5:
                _c.sent();
                rightMatch = rightIterator.next();
                _c.label = 6;
            case 6: return [3 /*break*/, 2];
            case 7: return [3 /*break*/, 9];
            case 8:
                try {
                    (_a = leftIterator.return) === null || _a === void 0 ? void 0 : _a.call(leftIterator);
                }
                finally {
                    (_b = rightIterator.return) === null || _b === void 0 ? void 0 : _b.call(rightIterator);
                }
                return [7 /*endfinally*/];
            case 9: return [2 /*return*/];
        }
    });
}
/** Redact complete or malformed JSON diagnostics without rewriting unrelated source. */
var redactIdaJsonDiagnostic = function (text, matches, replacement) {
    if (replacement === void 0) { replacement = IdaDiagnosticWriter_js_1.IDA_REDACTION_MARKER; }
    var validDocument = false;
    try {
        JSON.parse(text);
        validDocument = true;
    }
    catch (_a) {
        // Keep both raw and decoded interpretations when the document is incomplete.
    }
    return (0, IdaDiagnosticWriter_js_1.writeIdaDiagnostic)(text, mergeMatches(literalMatches(text, matches, validDocument), decodedMatches(text, matches)), replacement);
};
exports.redactIdaJsonDiagnostic = redactIdaJsonDiagnostic;
/** Untyped producer text retains both literal and JSON character interpretations. */
var redactIdaUnclassifiedDiagnostic = function (text, matches, replacement) {
    if (replacement === void 0) { replacement = IdaDiagnosticWriter_js_1.IDA_REDACTION_MARKER; }
    return (0, IdaDiagnosticWriter_js_1.writeIdaDiagnostic)(text, mergeMatches(matches(text), decodedMatches(text, matches)), replacement);
};
exports.redactIdaUnclassifiedDiagnostic = redactIdaUnclassifiedDiagnostic;
