"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.writeIdaDiagnostic = exports.joinIdaDiagnosticParts = exports.IdaDiagnosticResourceError = exports.IDA_REDACTION_MARKER = void 0;
var node_buffer_1 = require("node:buffer");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var jsonSerialization_js_1 = require("../domain/jsonSerialization.js");
exports.IDA_REDACTION_MARKER = "[redacted transport credential]";
/** An owned diagnostic cannot be represented as one runtime string. */
var IdaDiagnosticResourceError = /** @class */ (function (_super) {
    __extends(IdaDiagnosticResourceError, _super);
    function IdaDiagnosticResourceError(inputCodeUnits, representedCodeUnits, representation) {
        if (representation === void 0) { representation = "redacted-output"; }
        return _super.call(this, "ida_diagnostic_redaction", "memory", representation === "redacted-output"
            ? "Redacted IDA diagnostics exceed the runtime's maximum string length."
            : "Temporary IDA diagnostic JSON character decoding exceeds the runtime's maximum string length.", __assign(__assign({ boundary: "ida-diagnostic-redaction", representation: representation, input_code_units: inputCodeUnits }, (representation === "redacted-output"
            ? { output_code_units_at_least: representedCodeUnits }
            : { json_decoding_code_units_at_least: representedCodeUnits })), { max_string_code_units: node_buffer_1.constants.MAX_STRING_LENGTH })) || this;
    }
    return IdaDiagnosticResourceError;
}(analysisErrorCore_js_1.AnalysisResourceConstraintError));
exports.IdaDiagnosticResourceError = IdaDiagnosticResourceError;
/** Account for the complete representation before allocating its final string. */
var joinIdaDiagnosticParts = function (parts, inputCodeUnits) {
    function checkedParts() {
        var outputCodeUnits, _i, parts_1, part;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    outputCodeUnits = 0;
                    _i = 0, parts_1 = parts;
                    _a.label = 1;
                case 1:
                    if (!(_i < parts_1.length)) return [3 /*break*/, 4];
                    part = parts_1[_i];
                    outputCodeUnits += part.length;
                    if (outputCodeUnits > node_buffer_1.constants.MAX_STRING_LENGTH)
                        throw new IdaDiagnosticResourceError(inputCodeUnits, outputCodeUnits);
                    return [4 /*yield*/, part];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    }
    return __spreadArray([], (0, jsonSerialization_js_1.bufferedJsonParts)(checkedParts()), true).join("");
};
exports.joinIdaDiagnosticParts = joinIdaDiagnosticParts;
/** Write ordered source spans without retaining a per-match collection. */
var writeIdaDiagnostic = function (text, matches, replacement) {
    if (replacement === void 0) { replacement = exports.IDA_REDACTION_MARKER; }
    function parts() {
        var cursor, pending, _i, matches_1, match;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    cursor = 0;
                    _i = 0, matches_1 = matches;
                    _a.label = 1;
                case 1:
                    if (!(_i < matches_1.length)) return [3 /*break*/, 6];
                    match = matches_1[_i];
                    if (pending !== undefined && match.start < pending.end) {
                        pending = {
                            start: pending.start,
                            end: Math.max(pending.end, match.end),
                        };
                        return [3 /*break*/, 5];
                    }
                    if (!(pending !== undefined)) return [3 /*break*/, 4];
                    return [4 /*yield*/, text.slice(cursor, pending.start)];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, replacement];
                case 3:
                    _a.sent();
                    cursor = pending.end;
                    _a.label = 4;
                case 4:
                    pending = match;
                    _a.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6:
                    if (!(pending !== undefined)) return [3 /*break*/, 9];
                    return [4 /*yield*/, text.slice(cursor, pending.start)];
                case 7:
                    _a.sent();
                    return [4 /*yield*/, replacement];
                case 8:
                    _a.sent();
                    cursor = pending.end;
                    _a.label = 9;
                case 9: return [4 /*yield*/, text.slice(cursor)];
                case 10:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }
    return (0, exports.joinIdaDiagnosticParts)(parts(), text.length);
};
exports.writeIdaDiagnostic = writeIdaDiagnostic;
