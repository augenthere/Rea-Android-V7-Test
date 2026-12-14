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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _KunaStringInventoryReader_items, _KunaStringInventoryReader_identities;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaStringInventoryReader = void 0;
var zod_1 = require("zod");
var result_js_1 = require("../domain/result.js");
var KunaAddress_js_1 = require("./KunaAddress.js");
var KunaJsonStream_js_1 = require("./KunaJsonStream.js");
var KunaLimits_js_1 = require("./KunaLimits.js");
var count = zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
var address = zod_1.z.string().regex(/^0x(?:0|[1-9a-f][0-9a-f]{0,15})$/u);
var header = zod_1.z.object({
    binary: zod_1.z.string(),
    encoding: zod_1.z.literal("all"),
    min_length: zod_1.z.literal(KunaLimits_js_1.KUNA_STRING_MIN_LENGTH),
    filter: zod_1.z.null(),
    section: zod_1.z.null(),
    termination: zod_1.z.literal("any"),
    scanned: zod_1.z.enum(["sections", "segments"]),
    xrefs: zod_1.z.literal(false),
    count: count,
});
var row = zod_1.z.object({
    address: address,
    address_hex: address,
    text: zod_1.z.string(),
    length: count,
    byte_length: count,
    nul_terminated: zod_1.z.boolean(),
    encoding: zod_1.z.enum(["ascii", "utf8", "utf16"]),
    section: zod_1.z.string().nullable(),
    xrefs_count: zod_1.z.literal(0),
    functions: zod_1.z.tuple([]),
});
var ROWS = "strings";
var DOCUMENT = {
    header: new Set(Object.keys(header.shape)),
    sections: new Map(),
    rows: new Map([
        [
            ROWS,
            {
                fields: new Set(Object.keys(row.shape).filter(function (key) { return key !== "address" && key !== "functions"; })),
                addresses: new Set(["address"]),
                // Rows are scanned with --no-xrefs, so `functions` must be empty.
                empty: new Set(["functions"]),
                nulls: new Set(),
            },
        ],
    ]),
};
/** JSON text omits terminators; native lengths describe the encoded source. */
var validateStringFacts = function (entry) {
    var characters = 0;
    for (var _i = 0, _a = entry.text; _i < _a.length; _i++) {
        var character = _a[_i];
        var point = character.codePointAt(0);
        if (point === 0 ||
            (point >= 0xd800 && point <= 0xdfff) ||
            (entry.encoding === "ascii" && point > 0x7f) ||
            (entry.encoding === "utf16" && point > 0xff))
            throw new Error("string text contradicts its reported encoding");
        characters += 1;
    }
    var textBytes = entry.encoding === "utf16"
        ? entry.text.length * 2
        : entry.encoding === "ascii"
            ? entry.text.length
            : Buffer.byteLength(entry.text);
    var terminatorBytes = entry.nul_terminated
        ? entry.encoding === "utf16"
            ? 2
            : 1
        : 0;
    if (characters < KunaLimits_js_1.KUNA_STRING_MIN_LENGTH ||
        entry.length !== characters ||
        entry.byte_length !== textBytes + terminatorBytes)
        throw new Error("string length or termination contradicts its encoded text");
};
/** Validates `kuna strings --json` row by row as Kuna writes it. */
var KunaStringInventoryReader = /** @class */ (function (_super) {
    __extends(KunaStringInventoryReader, _super);
    function KunaStringInventoryReader() {
        var _this = _super.call(this, "kuna:strings", "Kuna's string inventory", DOCUMENT) || this;
        _KunaStringInventoryReader_items.set(_this, []);
        _KunaStringInventoryReader_identities.set(_this, new Set());
        return _this;
    }
    KunaStringInventoryReader.prototype.finish = function (input) {
        var completed = this.complete();
        if (!completed.ok)
            return completed;
        var fields = header.safeParse(completed.value.header);
        if (!fields.success)
            return (0, result_js_1.err)(this.unusable("the string inventory header is not Kuna's scan"));
        if (fields.data.binary !== input)
            return (0, result_js_1.err)(this.unusable("string inventory names a different input"));
        if (fields.data.count !== __classPrivateFieldGet(this, _KunaStringInventoryReader_items, "f").length)
            return (0, result_js_1.err)(this.unusable("string inventory count disagrees with examined rows"));
        __classPrivateFieldGet(this, _KunaStringInventoryReader_items, "f").sort(function (left, right) {
            var _a, _b, _c, _d;
            return (0, KunaAddress_js_1.compareKunaAddresses)(left.address, right.address) ||
                ((_b = (_a = left.string) === null || _a === void 0 ? void 0 : _a.encoding) !== null && _b !== void 0 ? _b : "").localeCompare((_d = (_c = right.string) === null || _c === void 0 ? void 0 : _c.encoding) !== null && _d !== void 0 ? _d : "", "en");
        });
        return (0, result_js_1.ok)({
            items: __classPrivateFieldGet(this, _KunaStringInventoryReader_items, "f"),
            sha256: completed.value.sha256,
            bytes: completed.value.bytes,
            scanned: fields.data.scanned,
        });
    };
    KunaStringInventoryReader.prototype.acceptRow = function (_member, fields) {
        var entry = (0, KunaJsonStream_js_1.parseKunaRow)(row, "string", fields);
        validateStringFacts(entry);
        if (entry.address !== entry.address_hex)
            throw new Error("string address disagrees with its hex field");
        var identity = "".concat(entry.address, ":").concat(entry.encoding);
        if (__classPrivateFieldGet(this, _KunaStringInventoryReader_identities, "f").has(identity))
            throw new Error("string inventory repeats an identity");
        __classPrivateFieldGet(this, _KunaStringInventoryReader_identities, "f").add(identity);
        __classPrivateFieldGet(this, _KunaStringInventoryReader_items, "f").push({
            address: entry.address,
            value: entry.text,
            string: {
                encoding: entry.encoding,
                encoding_status: "observed",
                termination: entry.nul_terminated
                    ? "present_or_not_required"
                    : "missing",
                byte_length: entry.byte_length,
            },
        });
    };
    KunaStringInventoryReader.prototype.discardRows = function () {
        __classPrivateFieldGet(this, _KunaStringInventoryReader_items, "f").length = 0;
        __classPrivateFieldGet(this, _KunaStringInventoryReader_identities, "f").clear();
    };
    return KunaStringInventoryReader;
}(KunaJsonStream_js_1.KunaJsonDocumentReader));
exports.KunaStringInventoryReader = KunaStringInventoryReader;
_KunaStringInventoryReader_items = new WeakMap(), _KunaStringInventoryReader_identities = new WeakMap();
