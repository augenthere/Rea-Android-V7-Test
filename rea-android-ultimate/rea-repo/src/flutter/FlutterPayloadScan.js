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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _SnapshotHashScanner_sources, _SnapshotHashScanner_capped, _SnapshotHashScanner_buffer, _LabeledStringScanner_instances, _LabeledStringScanner_dartVersion, _LabeledStringScanner_dartVersionCapped, _LabeledStringScanner_ended, _LabeledStringScanner_toolchainCapped, _LabeledStringScanner_consider;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LabeledStringScanner = exports.SnapshotHashScanner = exports.MAX_SNAPSHOT_HASH_CANDIDATES = exports.SNAPSHOT_HASH_PATTERN = exports.SNAPSHOT_HASH_LENGTH = exports.SNAPSHOT_HASH_OFFSET = exports.DART_SNAPSHOT_MAGIC = void 0;
var node_buffer_1 = require("node:buffer");
/**
 * Streaming scanners for Flutter payload libraries inside an APK.
 *
 * All facts are observations of byte patterns at read time: the Dart
 * snapshot hash sits 20 bytes after each snapshot magic, the GNU build-id
 * is an ELF note, and version facts are labeled ASCII strings. Nothing is
 * inferred or looked up externally.
 */
/** First index of `needle` in `haystack` at or after `from`, or -1. */
var findBytes = function (haystack, needle, from) {
    if (needle.length === 0)
        return from;
    var last = haystack.length - needle.length;
    for (var index = from; index <= last; index += 1) {
        var matched = true;
        for (var probe = 0; probe < needle.length; probe += 1) {
            if (haystack[index + probe] !== needle[probe]) {
                matched = false;
                break;
            }
        }
        if (matched)
            return index;
    }
    return -1;
};
/** Magic starting every Dart VM and isolate snapshot section. */
exports.DART_SNAPSHOT_MAGIC = Uint8Array.from([0xf5, 0xf5, 0xdc, 0xdc]);
exports.SNAPSHOT_HASH_OFFSET = 20;
exports.SNAPSHOT_HASH_LENGTH = 32;
exports.SNAPSHOT_HASH_PATTERN = /^[0-9a-f]{32}$/u;
/**
 * Incremental scanner for Dart snapshot magics and the hash that follows.
 * Feed chunks in order; a trailing carry keeps a magic-to-hash span that a
 * chunk boundary would otherwise split.
 */
/** Hard cap on distinct hashes retained before partial coverage reports. */
exports.MAX_SNAPSHOT_HASH_CANDIDATES = 64;
var SnapshotHashScanner = /** @class */ (function () {
    function SnapshotHashScanner() {
        _SnapshotHashScanner_sources.set(this, 0);
        _SnapshotHashScanner_capped.set(this, false);
        this.candidates = [];
        this.candidateSet = new Set();
        _SnapshotHashScanner_buffer.set(this, new Uint8Array(0));
    }
    SnapshotHashScanner.prototype.push = function (chunk) {
        var joined = new Uint8Array(__classPrivateFieldGet(this, _SnapshotHashScanner_buffer, "f").length + chunk.length);
        joined.set(__classPrivateFieldGet(this, _SnapshotHashScanner_buffer, "f"), 0);
        joined.set(chunk, __classPrivateFieldGet(this, _SnapshotHashScanner_buffer, "f").length);
        // Carried bytes are an unprocessed pending magic or too short to hold a
        // magic, so rescanning them never counts a record twice. Within a chunk
        // the scan resumes after each magic, so a magic inside a previous
        // record's span is found wherever the chunk boundaries fall.
        var offset = 0;
        var pendingMagic = null;
        for (;;) {
            var magic = findBytes(joined, exports.DART_SNAPSHOT_MAGIC, offset);
            if (magic === -1)
                break;
            if (magic + exports.SNAPSHOT_HASH_OFFSET + exports.SNAPSHOT_HASH_LENGTH > joined.length) {
                pendingMagic = magic;
                break;
            }
            var candidate = node_buffer_1.Buffer.from(joined.slice(magic + exports.SNAPSHOT_HASH_OFFSET, magic + exports.SNAPSHOT_HASH_OFFSET + exports.SNAPSHOT_HASH_LENGTH)).toString("latin1");
            var isValidHash = exports.SNAPSHOT_HASH_PATTERN.test(candidate);
            if (isValidHash && !this.candidateSet.has(candidate)) {
                if (this.candidates.length === exports.MAX_SNAPSHOT_HASH_CANDIDATES)
                    __classPrivateFieldSet(this, _SnapshotHashScanner_capped, true, "f");
                else {
                    this.candidateSet.add(candidate);
                    this.candidates.push(candidate);
                }
            }
            // Only valid hash records count toward source agreement; a complete
            // magic record whose field is not lowercase hex is not a source.
            if (isValidHash)
                __classPrivateFieldSet(this, _SnapshotHashScanner_sources, __classPrivateFieldGet(this, _SnapshotHashScanner_sources, "f") + 1, "f");
            offset = magic + exports.DART_SNAPSHOT_MAGIC.length;
        }
        // Keep a pending magic for the next chunk; otherwise keep only the
        // trailing bytes where a magic could still begin, so magic-free
        // streams never accumulate.
        var keepFrom = pendingMagic !== null && pendingMagic !== void 0 ? pendingMagic : Math.max(0, joined.length - (exports.DART_SNAPSHOT_MAGIC.length - 1));
        __classPrivateFieldSet(this, _SnapshotHashScanner_buffer, joined.slice(keepFrom), "f");
    };
    SnapshotHashScanner.prototype.result = function () {
        return {
            sources: __classPrivateFieldGet(this, _SnapshotHashScanner_sources, "f"),
            candidates: __spreadArray([], this.candidates, true),
            capped: __classPrivateFieldGet(this, _SnapshotHashScanner_capped, "f"),
        };
    };
    return SnapshotHashScanner;
}());
exports.SnapshotHashScanner = SnapshotHashScanner;
_SnapshotHashScanner_sources = new WeakMap(), _SnapshotHashScanner_capped = new WeakMap(), _SnapshotHashScanner_buffer = new WeakMap();
var DART_VERSION_PATTERN = /^Dart VM version:[^\x00\n]{0,200}$/u;
var TOOLCHAIN_PATTERN = /^(?:Android \([^)\x00\n]{0,80}\) clang version [^\x00\n]{0,500}|based on LLVM \d[^\x00\n]{0,80})$/u;
var MAX_TOOLCHAIN_LINES = 4;
/**
 * Carry spans chunk boundaries for either accepted pattern. The toolchain
 * pattern accepts up to 605 printable bytes (9 + 80 + 16 + 500), so the
 * carry must hold at least that to preserve a line split at a boundary.
 */
var CARRY_BYTES = 640;
/**
 * Incremental ASCII string collector that keeps only labeled version and
 * toolchain facts. A match is committed only when a printable run is
 * terminated by a delimiter, so a value split across chunk boundaries is
 * never committed truncated; the carry holds the longest accepted match
 * so boundaries in either pattern survive.
 */
var LabeledStringScanner = /** @class */ (function () {
    function LabeledStringScanner() {
        _LabeledStringScanner_instances.add(this);
        _LabeledStringScanner_dartVersion.set(this, null);
        _LabeledStringScanner_dartVersionCapped.set(this, false);
        this.toolchainLines = [];
        this.carry = "";
        this.overflowed = false;
        _LabeledStringScanner_ended.set(this, false);
        _LabeledStringScanner_toolchainCapped.set(this, false);
    }
    LabeledStringScanner.prototype.push = function (chunk) {
        for (var _i = 0, chunk_1 = chunk; _i < chunk_1.length; _i++) {
            var byte = chunk_1[_i];
            if (byte >= 0x20 && byte < 0x7f) {
                if (this.carry.length < CARRY_BYTES)
                    this.carry += String.fromCharCode(byte);
                else
                    this.overflowed = true;
            }
            else {
                __classPrivateFieldGet(this, _LabeledStringScanner_instances, "m", _LabeledStringScanner_consider).call(this, this.carry);
                this.carry = "";
                this.overflowed = false;
            }
        }
    };
    /** Commit any retained tail, e.g. when the stream ends mid-string. */
    LabeledStringScanner.prototype.end = function () {
        if (__classPrivateFieldGet(this, _LabeledStringScanner_ended, "f"))
            return;
        __classPrivateFieldSet(this, _LabeledStringScanner_ended, true, "f");
        __classPrivateFieldGet(this, _LabeledStringScanner_instances, "m", _LabeledStringScanner_consider).call(this, this.carry);
        this.carry = "";
        this.overflowed = false;
    };
    LabeledStringScanner.prototype.result = function () {
        if (!__classPrivateFieldGet(this, _LabeledStringScanner_ended, "f"))
            this.end();
        return {
            dartVersion: __classPrivateFieldGet(this, _LabeledStringScanner_dartVersion, "f"),
            dartVersionCapped: __classPrivateFieldGet(this, _LabeledStringScanner_dartVersionCapped, "f"),
            toolchainLines: __spreadArray([], this.toolchainLines, true),
            toolchainCapped: __classPrivateFieldGet(this, _LabeledStringScanner_toolchainCapped, "f"),
        };
    };
    return LabeledStringScanner;
}());
exports.LabeledStringScanner = LabeledStringScanner;
_LabeledStringScanner_dartVersion = new WeakMap(), _LabeledStringScanner_dartVersionCapped = new WeakMap(), _LabeledStringScanner_ended = new WeakMap(), _LabeledStringScanner_toolchainCapped = new WeakMap(), _LabeledStringScanner_instances = new WeakSet(), _LabeledStringScanner_consider = function _LabeledStringScanner_consider(text) {
    // Keep a bounded prefix plus overflow state, never a sliding suffix.
    // Every accepted label must consume its whole printable run so a
    // pattern's shorter grammar cannot publish a fabricated prefix.
    if (text.startsWith("Dart VM version:")) {
        if (this.overflowed || !DART_VERSION_PATTERN.test(text))
            __classPrivateFieldSet(this, _LabeledStringScanner_dartVersionCapped, true, "f");
        else if (__classPrivateFieldGet(this, _LabeledStringScanner_dartVersion, "f") === null)
            __classPrivateFieldSet(this, _LabeledStringScanner_dartVersion, text, "f");
        else if (__classPrivateFieldGet(this, _LabeledStringScanner_dartVersion, "f") !== text)
            __classPrivateFieldSet(this, _LabeledStringScanner_dartVersionCapped, true, "f");
        return;
    }
    if (!text.startsWith("Android (") && !text.startsWith("based on LLVM "))
        return;
    if (this.overflowed || !TOOLCHAIN_PATTERN.test(text)) {
        __classPrivateFieldSet(this, _LabeledStringScanner_toolchainCapped, true, "f");
        return;
    }
    var line = text;
    if (this.toolchainLines.includes(line))
        return;
    if (this.toolchainLines.length < MAX_TOOLCHAIN_LINES)
        this.toolchainLines.push(line);
    else
        __classPrivateFieldSet(this, _LabeledStringScanner_toolchainCapped, true, "f");
};
