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
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDecoderDiscovery = exports.DecoderDiscoveryBudgetError = void 0;
var DecoderDiscoveryBudgetError = /** @class */ (function (_super) {
    __extends(DecoderDiscoveryBudgetError, _super);
    function DecoderDiscoveryBudgetError() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return DecoderDiscoveryBudgetError;
}(Error));
exports.DecoderDiscoveryBudgetError = DecoderDiscoveryBudgetError;
var copyText = function (value) {
    return Buffer.from(value, "utf16le").toString("utf16le");
};
/** Parse only the 0.7.2 catalog grammar; help remains literal producer text. */
var parseDecoderDiscovery = function (text, input) {
    var _a;
    // Bound record-object expansion before splitting the already byte-bounded output.
    // 65,536 records leaves an 8 MiB budget at 128 bytes of bookkeeping per record.
    var separators = 0;
    for (var _i = 0, text_1 = text; _i < text_1.length; _i++) {
        var character = text_1[_i];
        if (character === "\n" && ++separators >= 65536)
            throw new DecoderDiscoveryBudgetError("Decoder discovery exceeds the 65,536-line representation budget");
    }
    var lines = text.split(/\r?\n/u);
    if (lines.at(-1) === "")
        lines.pop();
    var query = input.query.toLowerCase();
    var decoders = [];
    var help = [];
    if (input.decoder === null) {
        var start_1 = lines.indexOf("Supported protocol decoders:");
        if (start_1 < 0)
            throw new Error("sigrok decoder catalog heading is missing");
        var seen = new Set();
        for (var _b = 0, _c = lines.slice(start_1 + 1); _b < _c.length; _b++) {
            var line = _c[_b];
            if (line === "")
                continue;
            var match = /^ {2}([a-zA-Z0-9_+-]+) +(.+)$/u.exec(line);
            if ((match === null || match === void 0 ? void 0 : match[1]) === undefined ||
                match[2] === undefined ||
                seen.has(match[1]))
                throw new Error("Malformed or duplicate sigrok decoder catalog record");
            seen.add(match[1]);
            decoders.push({ id: match[1], name: match[2] });
        }
        if (decoders.length === 0)
            throw new Error("sigrok returned an empty decoder catalog");
    }
    else {
        if (lines[0] !== "ID: ".concat(input.decoder))
            throw new Error("Decoder help does not identify the selected decoder");
        lines.forEach(function (line, i) { return help.push({ line_number: i + 1, text: line }); });
    }
    var catalog = input.decoder === null;
    var matching = catalog
        ? decoders.filter(function (_a) {
            var id = _a.id, name = _a.name;
            return "".concat(id, " ").concat(name).toLowerCase().includes(query);
        })
        : help.filter(function (_a) {
            var line = _a.text;
            return line.toLowerCase().includes(query);
        });
    var start = Math.min(input.offset, matching.length);
    var count = Math.min((_a = input.limit) !== null && _a !== void 0 ? _a : matching.length, matching.length - start);
    // Keep retained pages independent of the complete producer-output allocation.
    var page = matching
        .slice(start, start + count)
        .map(function (record) {
        return "id" in record
            ? { id: copyText(record.id), name: copyText(record.name) }
            : { line_number: record.line_number, text: copyText(record.text) };
    });
    return {
        decoders: catalog ? page : [],
        help_lines: catalog ? [] : page,
        output_window: {
            unit: catalog ? "decoders" : "help-lines",
            examined: catalog ? decoders.length : help.length,
            matching: matching.length,
            returned: page.length,
            has_more: start + count < matching.length,
        },
    };
};
exports.parseDecoderDiscovery = parseDecoderDiscovery;
