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
exports.inspectSolidityMetadata = void 0;
var cborg_1 = require("cborg");
var PROFILE = "terminal-cbor-scalars-v1";
var MAX_DEPTH = 64;
var utf8 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
var decodeOptions = {
    useMaps: true,
    allowBigInt: true,
    allowIndefinite: false,
    allowUndefined: false,
    allowInfinity: false,
    allowNaN: false,
    rejectDuplicateMapKeys: true,
    retainStringBytes: true,
};
/** Bound recursive decoder entry before collection interpretation/allocation. */
var BoundedMetadataTokenizer = /** @class */ (function (_super) {
    __extends(BoundedMetadataTokenizer, _super);
    function BoundedMetadataTokenizer(bytes) {
        var _this = _super.call(this, bytes, decodeOptions) || this;
        _this.remaining = [];
        return _this;
    }
    BoundedMetadataTokenizer.prototype.next = function () {
        while (this.remaining.at(-1) === 0)
            this.remaining.pop();
        var token = _super.prototype.next.call(this);
        if (cborg_1.Type.equals(token.type, cborg_1.Type.tag) ||
            cborg_1.Type.equals(token.type, cborg_1.Type.float))
            throw new Error("CBOR tags and floating-point values are outside this metadata profile.");
        if (cborg_1.Type.equals(token.type, cborg_1.Type.string)) {
            if (token.byteValue !== undefined)
                token.value = utf8.decode(token.byteValue);
            // cborg answers the shortest-form empty text (0x60) with a shared token that has no
            // bytes; it can only mean "", which is already its value.
            else if (token.value !== "" || token.encodedLength !== 1)
                throw new Error("CBOR text bytes were unavailable for strict UTF-8 validation.");
        }
        var parent = this.remaining.length - 1;
        if (parent >= 0)
            this.remaining[parent]--;
        if (cborg_1.Type.equals(token.type, cborg_1.Type.map) ||
            cborg_1.Type.equals(token.type, cborg_1.Type.array)) {
            var count = token.value;
            var children = typeof count === "number"
                ? count * (cborg_1.Type.equals(token.type, cborg_1.Type.map) ? 2 : 1)
                : NaN;
            if (!Number.isSafeInteger(children) ||
                children < 0 ||
                children > this.data.length)
                throw new Error("Declared CBOR collection exceeds the encoded item-byte bound.");
            if (this.remaining.length >= MAX_DEPTH)
                throw new Error("CBOR nesting exceeds the 64-level metadata profile.");
            this.remaining.push(children);
        }
        return token;
    };
    return BoundedMetadataTokenizer;
}(cborg_1.Tokenizer));
var scalar = function (value) {
    if (typeof value === "string")
        return { kind: "text", value: value };
    if (typeof value === "bigint")
        return { kind: "integer", value: value.toString() };
    if (typeof value === "number" && Number.isSafeInteger(value))
        return { kind: "integer", value: String(value) };
    if (typeof value === "boolean")
        return { kind: "boolean", value: value };
    if (value === null)
        return { kind: "null" };
    if (value instanceof Uint8Array)
        return { kind: "bytes", value: Buffer.from(value).toString("hex") };
    if (value instanceof Map)
        return { kind: "uninterpreted", container: "map" };
    if (Array.isArray(value))
        return { kind: "uninterpreted", container: "array" };
    throw new Error("CBOR decoder returned a value outside the admitted profile.");
};
/** Parse only a plausible terminal root-map candidate; never establish absence. */
var inspectSolidityMetadata = function (bytes) {
    var empty = {
        profile: PROFILE,
        status: "unavailable",
        bytecode_offset: null,
        cbor_bytes: null,
        entries: [],
        compiler_version: null,
        diagnostic: "No plausible terminal CBOR map was identified; Solidity origin and metadata absence remain unknown.",
    };
    if (bytes.length < 3)
        return empty;
    var length = bytes[bytes.length - 2] * 256 + bytes[bytes.length - 1];
    var offset = bytes.length - 2 - length;
    if (length === 0 || offset < 0 || bytes[offset] >> 5 !== 5)
        return empty;
    var selected = bytes.subarray(offset, bytes.length - 2);
    var result = __assign(__assign({}, empty), { status: "not-decoded", bytecode_offset: offset, cbor_bytes: length });
    try {
        var raw = (0, cborg_1.decode)(selected, __assign(__assign({}, decodeOptions), { tokenizer: new BoundedMetadataTokenizer(selected) }));
        if (!(raw instanceof Map))
            throw new Error("Terminal CBOR candidate did not decode to a root map.");
        for (var _i = 0, _a = raw; _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            result.entries.push({ key: scalar(key), value: scalar(value) });
        }
        result.status = result.entries.some(function (_a) {
            var key = _a.key, value = _a.value;
            return key.kind === "uninterpreted" || value.kind === "uninterpreted";
        })
            ? "partial"
            : "decoded";
        result.diagnostic =
            result.status === "partial"
                ? "Nested containers are uninterpreted; their exact bytes remain at the recorded range in original bytecode."
                : null;
        var version = raw.get("solc");
        if (version instanceof Uint8Array && version.length === 3)
            result.compiler_version = {
                representation: "release-bytes",
                value: __spreadArray([], version, true).join("."),
            };
        else if (typeof version === "string" && version.length > 0)
            result.compiler_version = {
                representation: "prerelease-text",
                value: version,
            };
        return result;
    }
    catch (cause) {
        return __assign(__assign({}, result), { status: "not-decoded", entries: [], compiler_version: null, diagnostic: (cause instanceof Error
                ? cause.message
                : String(cause)).slice(0, 512) });
    }
};
exports.inspectSolidityMetadata = inspectSolidityMetadata;
