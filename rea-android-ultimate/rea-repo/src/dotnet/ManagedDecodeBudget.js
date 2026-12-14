"use strict";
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
var _ManagedDecodeBudget_instances, _ManagedDecodeBudget_remaining, _ManagedDecodeBudget_transient, _ManagedDecodeBudget_rows, _ManagedDecodeBudget_strings, _ManagedDecodeBudget_digests, _ManagedDecodeBudget_prepaid, _ManagedDecodeBudget_admit;
Object.defineProperty(exports, "__esModule", { value: true });
exports.admitManagedProjection = exports.managedJsonStringBytes = exports.managedDecodeBudget = exports.attachManagedDecodeBudget = exports.ManagedDecodeBudget = void 0;
var node_crypto_1 = require("node:crypto");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
/** Per-inspection capacity for eagerly retained metadata and its JSON projection. */
var MAX_METADATA_REPRESENTATION_BYTES = 64 * 1024 * 1024;
/** The layout owns decoding capacity and heap identity for all of its consumers. */
var ManagedDecodeBudget = /** @class */ (function () {
    function ManagedDecodeBudget() {
        _ManagedDecodeBudget_instances.add(this);
        _ManagedDecodeBudget_remaining.set(this, MAX_METADATA_REPRESENTATION_BYTES);
        _ManagedDecodeBudget_transient.set(this, 0);
        _ManagedDecodeBudget_rows.set(this, new Map());
        _ManagedDecodeBudget_strings.set(this, new Map());
        _ManagedDecodeBudget_digests.set(this, new WeakMap());
        _ManagedDecodeBudget_prepaid.set(this, new WeakSet());
    }
    ManagedDecodeBudget.prototype.reserve = function (bytes, offset) {
        __classPrivateFieldGet(this, _ManagedDecodeBudget_instances, "m", _ManagedDecodeBudget_admit).call(this, bytes, offset);
        __classPrivateFieldSet(this, _ManagedDecodeBudget_remaining, __classPrivateFieldGet(this, _ManagedDecodeBudget_remaining, "f") - bytes, "f");
    };
    /** Retain one bookkeeping reservation per physical row, independently of lookup replay. */
    ManagedDecodeBudget.prototype.reserveRow = function (table, row, offset) {
        var rows = __classPrivateFieldGet(this, _ManagedDecodeBudget_rows, "f").get(table);
        if ((rows === null || rows === void 0 ? void 0 : rows.has(row)) === true)
            return;
        this.reserve(256, offset);
        if (rows === undefined) {
            rows = new Set();
            __classPrivateFieldGet(this, _ManagedDecodeBudget_rows, "f").set(table, rows);
        }
        rows.add(row);
    };
    /** Bound a decoding allocation that stays live until `releaseTransient`; only retained output is reserved. */
    ManagedDecodeBudget.prototype.admitTransient = function (bytes, offset) {
        __classPrivateFieldGet(this, _ManagedDecodeBudget_instances, "m", _ManagedDecodeBudget_admit).call(this, bytes, offset);
        __classPrivateFieldSet(this, _ManagedDecodeBudget_transient, __classPrivateFieldGet(this, _ManagedDecodeBudget_transient, "f") + bytes, "f");
    };
    /** End the current item's decoding; its bookkeeping is unreachable and only reserved output remains. */
    ManagedDecodeBudget.prototype.releaseTransient = function () {
        __classPrivateFieldSet(this, _ManagedDecodeBudget_transient, 0, "f");
    };
    /** UTF-8 cannot decode to more UTF-16 units than bytes; JSON uses at most six bytes per unit. */
    ManagedDecodeBudget.prototype.reserveString = function (encodedBytes, offset) {
        this.reserve(encodedBytes * 6 + 2, offset);
    };
    /** Snapshot buffers are immutable within a layout; cache exact backing-buffer ranges. */
    ManagedDecodeBudget.prototype.digest = function (bytes, algorithm) {
        var ranges = __classPrivateFieldGet(this, _ManagedDecodeBudget_digests, "f").get(bytes.buffer);
        if (ranges === undefined) {
            ranges = new Map();
            __classPrivateFieldGet(this, _ManagedDecodeBudget_digests, "f").set(bytes.buffer, ranges);
        }
        var key = "".concat(algorithm, ":").concat(String(bytes.byteOffset), ":").concat(String(bytes.byteLength));
        var cached = ranges.get(key);
        if (cached !== undefined)
            return cached;
        this.reserve(256, null);
        var digest = (0, node_crypto_1.createHash)(algorithm).update(bytes).digest("hex");
        ranges.set(key, digest);
        return digest;
    };
    /** Record an admitted projection; its next serialized occurrence is already charged. */
    ManagedDecodeBudget.prototype.prepay = function (value) {
        __classPrivateFieldGet(this, _ManagedDecodeBudget_prepaid, "f").add(value);
    };
    /** Spend an admitted projection's charge once; repeated occurrences pay again. */
    ManagedDecodeBudget.prototype.consumePrepaid = function (value) {
        return __classPrivateFieldGet(this, _ManagedDecodeBudget_prepaid, "f").delete(value);
    };
    ManagedDecodeBudget.prototype.cachedString = function (index) {
        return __classPrivateFieldGet(this, _ManagedDecodeBudget_strings, "f").get(index);
    };
    ManagedDecodeBudget.prototype.cacheString = function (index, value, encodedBytes) {
        __classPrivateFieldGet(this, _ManagedDecodeBudget_strings, "f").set(index, { value: value, encodedBytes: encodedBytes });
    };
    return ManagedDecodeBudget;
}());
exports.ManagedDecodeBudget = ManagedDecodeBudget;
_ManagedDecodeBudget_remaining = new WeakMap(), _ManagedDecodeBudget_transient = new WeakMap(), _ManagedDecodeBudget_rows = new WeakMap(), _ManagedDecodeBudget_strings = new WeakMap(), _ManagedDecodeBudget_digests = new WeakMap(), _ManagedDecodeBudget_prepaid = new WeakMap(), _ManagedDecodeBudget_instances = new WeakSet(), _ManagedDecodeBudget_admit = function _ManagedDecodeBudget_admit(bytes, offset) {
    if (!Number.isSafeInteger(bytes) ||
        bytes < 0 ||
        bytes > __classPrivateFieldGet(this, _ManagedDecodeBudget_remaining, "f") - __classPrivateFieldGet(this, _ManagedDecodeBudget_transient, "f"))
        throw (0, ManagedReaderFailure_js_1.managedFailure)("resource-limit", "metadata.representation", "Managed metadata exceeds the ".concat(String(MAX_METADATA_REPRESENTATION_BYTES), " byte representation budget"), offset);
};
var budgets = new WeakMap();
/** Transfer metadata-root admission capacity to its completed immutable layout. */
var attachManagedDecodeBudget = function (layout, budget) {
    budgets.set(layout, budget);
};
exports.attachManagedDecodeBudget = attachManagedDecodeBudget;
/** Share one owner for the lifetime of the admitted layout, including all inspection facets. */
var managedDecodeBudget = function (layout) {
    var budget = budgets.get(layout);
    if (budget === undefined) {
        budget = new ManagedDecodeBudget();
        budgets.set(layout, budget);
    }
    return budget;
};
exports.managedDecodeBudget = managedDecodeBudget;
/** Exact UTF-8 bytes of a JSON string literal, counted without serializing it. */
var managedJsonStringBytes = function (value) {
    var bytes = 2;
    for (var index = 0; index < value.length; index++) {
        var unit = value.charCodeAt(index);
        if (unit === 0x22 || unit === 0x5c)
            bytes += 2;
        else if (unit < 0x20)
            bytes += [0x08, 0x09, 0x0a, 0x0c, 0x0d].includes(unit) ? 2 : 6;
        else if (unit < 0x80)
            bytes += 1;
        else if (unit < 0x800)
            bytes += 2;
        else if (unit >= 0xd800 && unit <= 0xdbff) {
            var next = value.charCodeAt(index + 1);
            if (next >= 0xdc00 && next <= 0xdfff) {
                bytes += 4;
                index++;
            }
            else
                bytes += 6;
        }
        else if (unit >= 0xdc00 && unit <= 0xdfff)
            bytes += 6;
        else
            bytes += 3;
    }
    return bytes;
};
exports.managedJsonStringBytes = managedJsonStringBytes;
/** Exact UTF-8 JSON bytes of a decoded scalar or key, including escapes. */
var jsonBytes = function (item) {
    var _a;
    return typeof item === "string"
        ? (0, exports.managedJsonStringBytes)(item)
        : Buffer.byteLength((_a = JSON.stringify(item)) !== null && _a !== void 0 ? _a : "null");
};
/**
 * Admit repeated values too: shared heap strings still expand at the JSON
 * boundary. An object admitted earlier was charged for one occurrence, so a
 * containing projection spends that charge instead of counting it again.
 * Admitted values must stay unmodified.
 */
var admitManagedProjection = function (value, budget) {
    if (budget === void 0) { budget = new ManagedDecodeBudget(); }
    var visit = function (item) {
        if (item !== null &&
            typeof item === "object" &&
            budget.consumePrepaid(item))
            return;
        if (Array.isArray(item)) {
            budget.reserve(item.length + 2, null);
            for (var _i = 0, item_1 = item; _i < item_1.length; _i++) {
                var child = item_1[_i];
                visit(child);
            }
        }
        else if (item !== null && typeof item === "object") {
            budget.reserve(2, null);
            for (var _a = 0, _b = Object.keys(item); _a < _b.length; _a++) {
                var key = _b[_a];
                budget.reserve(jsonBytes(key) + 2, null);
                visit(Reflect.get(item, key));
            }
        }
        else {
            budget.reserve(jsonBytes(item), null);
        }
    };
    visit(value);
    if (value !== null && typeof value === "object")
        budget.prepay(value);
    return value;
};
exports.admitManagedProjection = admitManagedProjection;
