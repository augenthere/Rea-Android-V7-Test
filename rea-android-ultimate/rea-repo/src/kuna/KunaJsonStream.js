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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _KunaJsonDocumentReader_instances, _KunaJsonDocumentReader_hash, _KunaJsonDocumentReader_decoder, _KunaJsonDocumentReader_tokens, _KunaJsonDocumentReader_rejection, _KunaJsonDocumentReader_frames, _KunaJsonDocumentReader_rowsSeen, _KunaJsonDocumentReader_header, _KunaJsonDocumentReader_bytes, _KunaJsonDocumentReader_failure, _KunaJsonDocumentReader_closed, _KunaJsonDocumentReader_key, _KunaJsonDocumentReader_skipping, _KunaJsonDocumentReader_target, _KunaJsonDocumentReader_targetIsAddress, _KunaJsonDocumentReader_inKey, _KunaJsonDocumentReader_text, _KunaJsonDocumentReader_rows, _KunaJsonDocumentReader_projectedBytes, _KunaJsonDocumentReader_nextAdmission, _KunaJsonDocumentReader_reject, _KunaJsonDocumentReader_feed, _KunaJsonDocumentReader_skip, _KunaJsonDocumentReader_consume, _KunaJsonDocumentReader_assemble, _KunaJsonDocumentReader_aim, _KunaJsonDocumentReader_kept, _KunaJsonDocumentReader_claim, _KunaJsonDocumentReader_store, _KunaJsonDocumentReader_values, _KunaJsonDocumentReader_openMember, _KunaJsonDocumentReader_open, _KunaJsonDocumentReader_close, _KunaJsonDocumentReader_charge;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaJsonDocumentReader = exports.parseKunaRow = void 0;
var node_crypto_1 = require("node:crypto");
var node_stream_1 = require("node:stream");
var node_v8_1 = require("node:v8");
var defs_js_1 = require("stream-chain/defs.js");
var streamJsonParser = require("stream-json/core/parser.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var KunaJson_js_1 = require("./KunaJson.js");
/**
 * stream-json 3's synchronous tokenizer behind `parser`, which its
 * declarations omit. Each call returns the tokens `text` completes; `none`
 * flushes the end of input.
 */
var jsonParser = streamJsonParser.jsonParser;
/** Charge for one retained row beyond its UTF-16 text. */
var ROW_OVERHEAD_BYTES = 256;
/** Projected retention admitted between heap samples. */
var ADMISSION_INTERVAL_BYTES = 64 * 1024;
/** Per-row reserve for the owner's arrays, sorting and projections. */
var ROW_REFERENCE_BYTES = 16;
var describe = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/**
 * Longest key or kept number assembled. Kuna's field names and u64 decimals
 * are far shorter, so a longer key names no kept field and a longer kept
 * number is not one Kuna writes.
 */
var MAX_TOKEN_CODE_UNITS = 64;
/** Parse one row with its schema, naming the first field that is not Kuna's. */
var parseKunaRow = function (schema, member, fields) {
    var _a, _b;
    var parsed = schema.safeParse(fields);
    if (parsed.success)
        return parsed.data;
    throw new Error("".concat(member, " row field ").concat((_b = (_a = parsed.error.issues[0]) === null || _a === void 0 ? void 0 : _a.path.join(".")) !== null && _b !== void 0 ? _b : "", " is not Kuna's"));
};
exports.parseKunaRow = parseKunaRow;
/** V8 copies shorter substrings instead of slicing them. */
var SLICED_STRING_MIN_LENGTH = 13;
/**
 * Copy kept text out of the decoded chunk the tokenizer sliced it from, so a
 * retained row does not keep that whole chunk alive. UTF-16 code units copy
 * losslessly, including lone surrogates.
 */
var detached = function (text) {
    return text.length < SLICED_STRING_MIN_LENGTH
        ? text
        : Buffer.from(text, "utf16le").toString("utf16le");
};
/**
 * Validate a Kuna JSON document as Kuna writes it, without buffering it.
 *
 * Every scalar arrives in chunks and is assembled only as far as it can
 * matter: keys up to the longest field name, kept numbers up to the longest
 * u64, and kept strings, which can carry target-derived text of any length,
 * admitted against live heap headroom as they grow, as are retained rows.
 * Ignored values are dropped unassembled. The first contradiction aborts
 * `rejected`, letting the owner stop Kuna early. The writable side never
 * fails, so the command's own outcome stays authoritative; `complete` reports
 * what the document established.
 */
var KunaJsonDocumentReader = /** @class */ (function (_super) {
    __extends(KunaJsonDocumentReader, _super);
    function KunaJsonDocumentReader(producer, label, document) {
        var _this = _super.call(this) || this;
        _KunaJsonDocumentReader_instances.add(_this);
        _this.producer = producer;
        _this.label = label;
        _this.document = document;
        _KunaJsonDocumentReader_hash.set(_this, (0, node_crypto_1.createHash)("sha256"));
        _KunaJsonDocumentReader_decoder.set(_this, new TextDecoder("utf-8", { fatal: true }));
        _KunaJsonDocumentReader_tokens.set(_this, jsonParser({
            packKeys: false,
            packNumbers: false,
            packStrings: false,
            streamValues: true,
        }));
        _KunaJsonDocumentReader_rejection.set(_this, new AbortController());
        _KunaJsonDocumentReader_frames.set(_this, []);
        _KunaJsonDocumentReader_rowsSeen.set(_this, new Set());
        _KunaJsonDocumentReader_header.set(_this, {});
        _KunaJsonDocumentReader_bytes.set(_this, 0);
        _KunaJsonDocumentReader_failure.set(_this, void 0);
        _KunaJsonDocumentReader_closed.set(_this, false);
        _KunaJsonDocumentReader_key.set(_this, void 0);
        /** Containers still open inside an ignored value. */
        _KunaJsonDocumentReader_skipping.set(_this, 0);
        /** Key the scalar being read is kept under; undefined discards it. */
        _KunaJsonDocumentReader_target.set(_this, void 0);
        /** Whether `#target` holds a numeric u64 address. */
        _KunaJsonDocumentReader_targetIsAddress.set(_this, false);
        /** Whether the scalar being assembled is a key. */
        _KunaJsonDocumentReader_inKey.set(_this, false);
        /** The key or kept scalar assembled so far. */
        _KunaJsonDocumentReader_text.set(_this, "");
        _KunaJsonDocumentReader_rows.set(_this, 0);
        _KunaJsonDocumentReader_projectedBytes.set(_this, 0);
        _KunaJsonDocumentReader_nextAdmission.set(_this, 0);
        return _this;
    }
    Object.defineProperty(KunaJsonDocumentReader.prototype, "rejected", {
        /** Aborted at the first contradiction or refused retention. */
        get: function () {
            return __classPrivateFieldGet(this, _KunaJsonDocumentReader_rejection, "f").signal;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(KunaJsonDocumentReader.prototype, "rejection", {
        /** Why `rejected` aborted, if it has. */
        get: function () {
            return __classPrivateFieldGet(this, _KunaJsonDocumentReader_rejection, "f").signal.aborted ? __classPrivateFieldGet(this, _KunaJsonDocumentReader_failure, "f") : undefined;
        },
        enumerable: false,
        configurable: true
    });
    /** An output error naming this document. */
    KunaJsonDocumentReader.prototype.unusable = function (reason) {
        return new analysisErrorCore_js_1.AnalysisOutputError(this.producer, reason, {
            userMessage: "".concat(this.label, " cannot be used: ").concat(reason),
        });
    };
    KunaJsonDocumentReader.prototype._write = function (chunk, _encoding, callback) {
        if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_failure, "f") === undefined)
            try {
                __classPrivateFieldSet(this, _KunaJsonDocumentReader_bytes, __classPrivateFieldGet(this, _KunaJsonDocumentReader_bytes, "f") + chunk.byteLength, "f");
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_hash, "f").update(chunk);
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_feed).call(this, __classPrivateFieldGet(this, _KunaJsonDocumentReader_decoder, "f").decode(chunk, { stream: true }));
            }
            catch (cause) {
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_reject).call(this, cause);
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_rejection, "f").abort();
            }
        callback();
    };
    KunaJsonDocumentReader.prototype._final = function (callback) {
        // Kuna has stopped writing, so an incomplete document is recorded for
        // `complete` without signalling: its exit status may explain it.
        if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_failure, "f") === undefined)
            try {
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_feed).call(this, __classPrivateFieldGet(this, _KunaJsonDocumentReader_decoder, "f").decode());
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_feed).call(this, defs_js_1.none);
            }
            catch (cause) {
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_reject).call(this, cause);
            }
        callback();
    };
    /** The kept header and source identity, once Kuna has exited successfully. */
    KunaJsonDocumentReader.prototype.complete = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_failure, "f") !== undefined)
            return (0, result_js_1.err)(__classPrivateFieldGet(this, _KunaJsonDocumentReader_failure, "f"));
        if (!this.writableFinished ||
            !__classPrivateFieldGet(this, _KunaJsonDocumentReader_closed, "f") ||
            __spreadArray([], this.document.rows.keys(), true).some(function (name) { return !__classPrivateFieldGet(_this, _KunaJsonDocumentReader_rowsSeen, "f").has(name); }))
            return (0, result_js_1.err)(this.unusable("".concat(this.label, " ended before it was complete")));
        return (0, result_js_1.ok)({
            header: __classPrivateFieldGet(this, _KunaJsonDocumentReader_header, "f"),
            sha256: __classPrivateFieldGet(this, _KunaJsonDocumentReader_hash, "f").digest("hex"),
            bytes: __classPrivateFieldGet(this, _KunaJsonDocumentReader_bytes, "f"),
        });
    };
    return KunaJsonDocumentReader;
}(node_stream_1.Writable));
exports.KunaJsonDocumentReader = KunaJsonDocumentReader;
_KunaJsonDocumentReader_hash = new WeakMap(), _KunaJsonDocumentReader_decoder = new WeakMap(), _KunaJsonDocumentReader_tokens = new WeakMap(), _KunaJsonDocumentReader_rejection = new WeakMap(), _KunaJsonDocumentReader_frames = new WeakMap(), _KunaJsonDocumentReader_rowsSeen = new WeakMap(), _KunaJsonDocumentReader_header = new WeakMap(), _KunaJsonDocumentReader_bytes = new WeakMap(), _KunaJsonDocumentReader_failure = new WeakMap(), _KunaJsonDocumentReader_closed = new WeakMap(), _KunaJsonDocumentReader_key = new WeakMap(), _KunaJsonDocumentReader_skipping = new WeakMap(), _KunaJsonDocumentReader_target = new WeakMap(), _KunaJsonDocumentReader_targetIsAddress = new WeakMap(), _KunaJsonDocumentReader_inKey = new WeakMap(), _KunaJsonDocumentReader_text = new WeakMap(), _KunaJsonDocumentReader_rows = new WeakMap(), _KunaJsonDocumentReader_projectedBytes = new WeakMap(), _KunaJsonDocumentReader_nextAdmission = new WeakMap(), _KunaJsonDocumentReader_instances = new WeakSet(), _KunaJsonDocumentReader_reject = function _KunaJsonDocumentReader_reject(cause) {
    var _a;
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_failure, (_a = __classPrivateFieldGet(this, _KunaJsonDocumentReader_failure, "f")) !== null && _a !== void 0 ? _a : (cause instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError
        ? cause
        : this.unusable(describe(cause))), "f");
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_text, "", "f");
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_inKey, false, "f");
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_header, {}, "f");
    this.discardRows();
}, _KunaJsonDocumentReader_feed = function _KunaJsonDocumentReader_feed(text) {
    var tokens = __classPrivateFieldGet(this, _KunaJsonDocumentReader_tokens, "f").call(this, text);
    if ((0, defs_js_1.isMany)(tokens))
        for (var _i = 0, _a = (0, defs_js_1.getManyValues)(tokens); _i < _a.length; _i++) {
            var token = _a[_i];
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_consume).call(this, token);
        }
}, _KunaJsonDocumentReader_skip = function _KunaJsonDocumentReader_skip(token) {
    if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_skipping, "f") === 0)
        return false;
    if (token.name === "startObject" || token.name === "startArray")
        __classPrivateFieldSet(this, _KunaJsonDocumentReader_skipping, __classPrivateFieldGet(this, _KunaJsonDocumentReader_skipping, "f") + 1, "f");
    else if (token.name === "endObject" || token.name === "endArray")
        __classPrivateFieldSet(this, _KunaJsonDocumentReader_skipping, __classPrivateFieldGet(this, _KunaJsonDocumentReader_skipping, "f") - 1, "f");
    return true;
}, _KunaJsonDocumentReader_consume = function _KunaJsonDocumentReader_consume(token) {
    if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_skip).call(this, token) || __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_assemble).call(this, token))
        return;
    switch (token.name) {
        case "startKey":
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_inKey, true, "f");
            return;
        case "endKey":
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_key, __classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f"), "f");
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_text, "", "f");
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_inKey, false, "f");
            return;
        case "startString":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_aim).call(this, "string");
            return;
        case "endString":
            if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_target, "f") !== undefined)
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_store).call(this, detached(__classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f")), "string");
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_text, "", "f");
            return;
        case "startNumber":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_aim).call(this, "number");
            return;
        case "endNumber":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_store).call(this, __classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f"), "number");
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_text, "", "f");
            return;
        case "nullValue":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_aim).call(this, "null");
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_store).call(this, null, "literal");
            return;
        case "trueValue":
        case "falseValue":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_aim).call(this, "boolean");
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_store).call(this, token.value, "literal");
            return;
        case "startObject":
        case "startArray":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_open).call(this, token.name === "startObject" ? "object" : "array");
            return;
        case "endObject":
        case "endArray":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_close).call(this);
            return;
        default:
            throw new Error("unexpected JSON ".concat(token.name));
    }
}, _KunaJsonDocumentReader_assemble = function _KunaJsonDocumentReader_assemble(token) {
    if (token.name !== "stringChunk" && token.name !== "numberChunk")
        return false;
    var chunk = token.value;
    if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_inKey, "f")) {
        // A key longer than every kept field name is truncated unmatched.
        if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f").length <= MAX_TOKEN_CODE_UNITS)
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_text, __classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f") + chunk.slice(0, MAX_TOKEN_CODE_UNITS + 1 - __classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f").length), "f");
    }
    else if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_target, "f") !== undefined) {
        __classPrivateFieldSet(this, _KunaJsonDocumentReader_text, __classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f") + chunk, "f");
        if (token.name === "stringChunk")
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_charge).call(this, chunk.length * 2, __classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f").length);
        else if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_text, "f").length > MAX_TOKEN_CODE_UNITS)
            throw new Error("".concat(__classPrivateFieldGet(this, _KunaJsonDocumentReader_target, "f"), " is not a number Kuna writes"));
    }
    return true;
}, _KunaJsonDocumentReader_aim = function _KunaJsonDocumentReader_aim(kind) {
    var frame = __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").at(-1);
    var key = __classPrivateFieldGet(this, _KunaJsonDocumentReader_key, "f");
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_key, undefined, "f");
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_targetIsAddress, false, "f");
    if (frame === undefined)
        throw new Error("".concat(this.label, " is not one JSON object"));
    switch (frame.kind) {
        case "root":
            if (this.document.rows.has(key) || this.document.sections.has(key))
                throw new Error("".concat(this.label, " member ").concat(key, " is not a container"));
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_target, __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_kept).call(this, frame.values, key, this.document.header), "f");
            return;
        case "section":
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_target, __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_kept).call(this, frame.values, key, frame.fields), "f");
            return;
        case "rows":
            throw new Error("".concat(frame.name, " row is not an object"));
        case "row":
            if (frame.spec.empty.has(key))
                throw new Error("".concat(frame.member, " row ").concat(key, " is not an array"));
            if (frame.spec.nulls.has(key)) {
                if (kind !== "null")
                    throw new Error("".concat(frame.member, " row ").concat(key, " must be null"));
                __classPrivateFieldSet(this, _KunaJsonDocumentReader_target, __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_kept).call(this, frame.values, key, frame.spec.nulls), "f");
                return;
            }
            if (frame.spec.addresses.has(key)) {
                if (kind !== "number" && kind !== "null")
                    throw new Error("invalid numeric address in ".concat(key));
                __classPrivateFieldSet(this, _KunaJsonDocumentReader_target, __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_kept).call(this, frame.values, key, frame.spec.addresses), "f");
                __classPrivateFieldSet(this, _KunaJsonDocumentReader_targetIsAddress, kind === "number", "f");
                return;
            }
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_target, __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_kept).call(this, frame.values, key, frame.spec.fields), "f");
            return;
        case "empty":
            throw new Error("".concat(frame.field, " must be empty"));
    }
}, _KunaJsonDocumentReader_kept = function _KunaJsonDocumentReader_kept(values, key, fields) {
    if (!fields.has(key))
        return undefined;
    __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_claim).call(this, values, key);
    return key;
}, _KunaJsonDocumentReader_claim = function _KunaJsonDocumentReader_claim(values, key) {
    if (Object.hasOwn(values, key))
        throw new Error("".concat(this.label, " repeats ").concat(key));
}, _KunaJsonDocumentReader_store = function _KunaJsonDocumentReader_store(value, kind) {
    var key = __classPrivateFieldGet(this, _KunaJsonDocumentReader_target, "f");
    if (key === undefined)
        return;
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_target, undefined, "f");
    __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_values).call(this)[key] = __classPrivateFieldGet(this, _KunaJsonDocumentReader_targetIsAddress, "f")
        ? (0, KunaJson_js_1.kunaAddressFromJsonNumber)(value, key)
        : kind === "number"
            ? Number(value)
            : value;
}, _KunaJsonDocumentReader_values = function _KunaJsonDocumentReader_values() {
    var frame = __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").at(-1);
    if (frame === undefined || frame.kind === "rows" || frame.kind === "empty")
        throw new Error("".concat(this.label, " value has no member"));
    return frame.values;
}, _KunaJsonDocumentReader_openMember = function _KunaJsonDocumentReader_openMember(kind, key, root) {
    var rows = this.document.rows.get(key);
    var section = this.document.sections.get(key);
    if (rows !== undefined) {
        if (kind !== "array" || __classPrivateFieldGet(this, _KunaJsonDocumentReader_rowsSeen, "f").has(key))
            throw new Error("".concat(this.label, " rows ").concat(key, " are not one array"));
        __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").push({ kind: "rows", name: key, spec: rows });
    }
    else if (section !== undefined) {
        if (kind !== "object")
            throw new Error("".concat(key, " is not an object"));
        __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_claim).call(this, root, key);
        var values = {};
        root[key] = values;
        __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").push({
            kind: "section",
            name: key,
            fields: section,
            values: values,
        });
    }
    else if (this.document.header.has(key))
        throw new Error("".concat(this.label, " ").concat(key, " is not a scalar"));
    else
        __classPrivateFieldSet(this, _KunaJsonDocumentReader_skipping, 1, "f");
}, _KunaJsonDocumentReader_open = function _KunaJsonDocumentReader_open(kind) {
    var frame = __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").at(-1);
    var key = __classPrivateFieldGet(this, _KunaJsonDocumentReader_key, "f");
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_key, undefined, "f");
    if (frame === undefined) {
        if (kind !== "object" || __classPrivateFieldGet(this, _KunaJsonDocumentReader_closed, "f"))
            throw new Error("".concat(this.label, " is not one JSON object"));
        __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").push({ kind: "root", values: __classPrivateFieldGet(this, _KunaJsonDocumentReader_header, "f") });
        return;
    }
    switch (frame.kind) {
        case "root":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_openMember).call(this, kind, key, frame.values);
            return;
        case "rows":
            if (kind !== "object")
                throw new Error("".concat(frame.name, " row is not an object"));
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").push({
                kind: "row",
                member: frame.name,
                spec: frame.spec,
                values: {},
            });
            return;
        case "row":
            if (frame.spec.empty.has(key)) {
                if (kind !== "array")
                    throw new Error("".concat(frame.member, " row ").concat(key, " is not an array"));
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_claim).call(this, frame.values, key);
                __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").push({ kind: "empty", field: key });
            }
            else if (frame.spec.fields.has(key) ||
                frame.spec.addresses.has(key) ||
                frame.spec.nulls.has(key))
                throw new Error("".concat(frame.member, " row ").concat(key, " is not a scalar"));
            else
                __classPrivateFieldSet(this, _KunaJsonDocumentReader_skipping, 1, "f");
            return;
        case "section":
            if (frame.fields.has(key))
                throw new Error("".concat(frame.name, " ").concat(key, " is not a scalar"));
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_skipping, 1, "f");
            return;
        case "empty":
            throw new Error("".concat(frame.field, " must be empty"));
    }
}, _KunaJsonDocumentReader_close = function _KunaJsonDocumentReader_close() {
    var frame = __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").pop();
    switch (frame === null || frame === void 0 ? void 0 : frame.kind) {
        case "root":
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_closed, true, "f");
            return;
        case "rows":
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_rowsSeen, "f").add(frame.name);
            return;
        case "row":
            __classPrivateFieldSet(this, _KunaJsonDocumentReader_rows, __classPrivateFieldGet(this, _KunaJsonDocumentReader_rows, "f") + 1, "f");
            __classPrivateFieldGet(this, _KunaJsonDocumentReader_instances, "m", _KunaJsonDocumentReader_charge).call(this, ROW_OVERHEAD_BYTES, 0);
            this.acceptRow(frame.member, frame.values);
            return;
        case "empty": {
            var row = __classPrivateFieldGet(this, _KunaJsonDocumentReader_frames, "f").at(-1);
            if ((row === null || row === void 0 ? void 0 : row.kind) === "row")
                row.values[frame.field] = [];
            return;
        }
        default:
            return;
    }
}, _KunaJsonDocumentReader_charge = function _KunaJsonDocumentReader_charge(bytes, assemblingCodeUnits) {
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_projectedBytes, __classPrivateFieldGet(this, _KunaJsonDocumentReader_projectedBytes, "f") + bytes, "f");
    if (__classPrivateFieldGet(this, _KunaJsonDocumentReader_projectedBytes, "f") < __classPrivateFieldGet(this, _KunaJsonDocumentReader_nextAdmission, "f"))
        return;
    var heap = (0, node_v8_1.getHeapStatistics)();
    // Reserve the next interval, the owner's per-row references, and a flat
    // copy of the string still being assembled.
    var requiredBytes = ADMISSION_INTERVAL_BYTES +
        __classPrivateFieldGet(this, _KunaJsonDocumentReader_rows, "f") * ROW_REFERENCE_BYTES +
        assemblingCodeUnits * 2;
    if (requiredBytes > heap.total_available_size)
        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(this.producer, "memory", "Insufficient heap headroom to retain more of ".concat(this.label, " after ").concat(String(__classPrivateFieldGet(this, _KunaJsonDocumentReader_rows, "f")), " rows"), {
            retained_rows: __classPrivateFieldGet(this, _KunaJsonDocumentReader_rows, "f"),
            projected_retained_bytes: __classPrivateFieldGet(this, _KunaJsonDocumentReader_projectedBytes, "f"),
            required_headroom_bytes: requiredBytes,
            available_heap_bytes: heap.total_available_size,
            heap_size_limit_bytes: heap.heap_size_limit,
        }, {
            remediationAction: "Close other targets in this REA process, or start REA with a larger Node.js heap (--max-old-space-size), then reopen the target.",
        });
    __classPrivateFieldSet(this, _KunaJsonDocumentReader_nextAdmission, __classPrivateFieldGet(this, _KunaJsonDocumentReader_projectedBytes, "f") + ADMISSION_INTERVAL_BYTES, "f");
};
