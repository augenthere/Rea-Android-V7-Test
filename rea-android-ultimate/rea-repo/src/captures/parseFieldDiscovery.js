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
exports.parseFieldDiscovery = exports.FIELD_RECORD_BUDGET = exports.FieldDiscoveryBudgetError = void 0;
var FieldDiscoveryBudgetError = /** @class */ (function (_super) {
    __extends(FieldDiscoveryBudgetError, _super);
    function FieldDiscoveryBudgetError() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return FieldDiscoveryBudgetError;
}(Error));
exports.FieldDiscoveryBudgetError = FieldDiscoveryBudgetError;
exports.FIELD_RECORD_BUDGET = 8 * 1024 * 1024;
/** TShark -G fields: P/name/abbreviation or F/name/abbreviation/type/parent/base/mask/blurb. */
var parseFieldDiscovery = function (text, input) {
    var _a, _b, _c, _d, _e, _f, _g;
    var copy = function (value) {
        return Buffer.from(value, "utf16le").toString("utf16le");
    };
    var query = input.query.toLowerCase();
    var records = [];
    var examined = 0, matching = 0, sourceLine = 0, budget = 0;
    // Walk the bounded text once; allocate record objects only for the requested page.
    for (var start = 0; start < text.length;) {
        var end = text.indexOf("\n", start);
        var line = text.slice(start, end < 0 ? text.length : end);
        start = end < 0 ? text.length : end + 1;
        sourceLine++;
        if (line.endsWith("\r"))
            line = line.slice(0, -1);
        var columns = line.split("\t", 9);
        var tag = columns[0], name_1 = columns[1], abbreviation = columns[2];
        if (!((tag === "P" && columns.length === 3) ||
            (tag === "F" && columns.length === 8)) ||
            name_1 === undefined ||
            abbreviation === undefined ||
            abbreviation === "")
            throw new Error("Malformed TShark field glossary record at line ".concat(sourceLine));
        if ((input.kind === "protocols") !== (tag === "P"))
            continue;
        examined++;
        if (input.protocol !== null &&
            (tag === "P" ? abbreviation : columns[4]) !== input.protocol)
            continue;
        if (!__spreadArray([name_1, abbreviation], (tag === "F" ? [(_a = columns[7]) !== null && _a !== void 0 ? _a : ""] : []), true).some(function (value) { return value.toLowerCase().includes(query); }))
            continue;
        matching++;
        if (matching <= input.offset ||
            records.length >= ((_b = input.limit) !== null && _b !== void 0 ? _b : Number.MAX_SAFE_INTEGER))
            continue;
        // Six bytes per source byte covers worst-case JSON escaping, plus record bookkeeping.
        budget += Buffer.byteLength(line, "utf8") * 6 + 512;
        if (budget > exports.FIELD_RECORD_BUDGET)
            throw new FieldDiscoveryBudgetError("Selected glossary records exceed the 8 MiB representation budget; narrow the query or page size");
        // Detach retained fields from the much larger producer string.
        records.push({
            source_line: sourceLine,
            kind: tag === "P" ? "protocol" : "field",
            name: copy(name_1),
            abbreviation: copy(abbreviation),
            field_type: tag === "F" ? copy((_c = columns[3]) !== null && _c !== void 0 ? _c : "") : null,
            parent_protocol: tag === "F" ? copy((_d = columns[4]) !== null && _d !== void 0 ? _d : "") : null,
            display_base: tag === "F" ? copy((_e = columns[5]) !== null && _e !== void 0 ? _e : "") : null,
            bitmask: tag === "F" ? copy((_f = columns[6]) !== null && _f !== void 0 ? _f : "") : null,
            description: tag === "F" ? copy((_g = columns[7]) !== null && _g !== void 0 ? _g : "") : null,
        });
    }
    if (sourceLine === 0)
        throw new Error("TShark returned an empty field glossary");
    return {
        records: records,
        output_window: {
            examined: examined,
            matching: matching,
            returned: records.length,
            has_more: Math.max(0, matching - input.offset) > records.length,
        },
    };
};
exports.parseFieldDiscovery = parseFieldDiscovery;
