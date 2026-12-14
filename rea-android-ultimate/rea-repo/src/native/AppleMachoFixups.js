"use strict";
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
exports.parsePointerFixups = exports.decodeChainedPointer = void 0;
var AppleDispatchDecodeFacts_js_1 = require("./AppleDispatchDecodeFacts.js");
var POINTER_FORMATS = {
    1: "DYLD_CHAINED_PTR_ARM64E",
    2: "DYLD_CHAINED_PTR_64",
    6: "DYLD_CHAINED_PTR_64_OFFSET",
    9: "DYLD_CHAINED_PTR_ARM64E_USERLAND",
    12: "DYLD_CHAINED_PTR_ARM64E_USERLAND24",
};
var bits = function (value, from, width) {
    return (value >> BigInt(from)) & ((1n << BigInt(width)) - 1n);
};
var signed = function (value, width) {
    return value >= 1n << BigInt(width - 1) ? value - (1n << BigInt(width)) : value;
};
/** Library ordinal to install name; 0 and negative ordinals are special lookups. */
var libraryName = function (ordinal, dylibs) {
    var _a;
    if (ordinal > 0)
        return (_a = dylibs[ordinal - 1]) !== null && _a !== void 0 ? _a : null;
    return null;
};
var cString = function (bytes, offset, end) {
    var stop = bytes.indexOf(0, offset);
    if (offset < 0 || offset >= end || stop < 0 || stop >= end)
        throw new RangeError("Fixup symbol name is outside the symbol pool");
    return bytes.toString("utf8", offset, stop);
};
var readImport = function (data, header, index) {
    var bytes = data.bytes, base = data.base, end = data.end, dylibs = data.dylibs;
    var size = header.format === 3 ? 16 : header.format === 2 ? 8 : 4;
    if (header.format < 1 || header.format > 3)
        throw new RangeError("Unsupported chained import format ".concat(header.format));
    if (!Number.isSafeInteger(header.count) ||
        base + header.offset + header.count * size > end)
        throw new RangeError("Chained import table exceeds the fixup data");
    if (index < 0 || index >= header.count)
        throw new RangeError("Chained import index is outside the table");
    var at = base + header.offset + index * size;
    if (header.format === 3) {
        var word_1 = bytes.readBigUInt64LE(at);
        var encodedOrdinal_1 = Number(bits(word_1, 0, 16));
        var ordinal_1 = encodedOrdinal_1 > 0xfff0 ? encodedOrdinal_1 - 0x10000 : encodedOrdinal_1;
        return {
            symbol: cString(bytes, base + header.symbols + Number(bits(word_1, 32, 32)), end),
            library: libraryName(ordinal_1, dylibs),
            weak: bits(word_1, 16, 1) === 1n,
            addend: bytes.readBigInt64LE(at + 8),
        };
    }
    var word = bytes.readUInt32LE(at);
    var encodedOrdinal = word & 0xff;
    var ordinal = encodedOrdinal > 0xf0 ? encodedOrdinal - 0x100 : encodedOrdinal;
    return {
        symbol: cString(bytes, base + header.symbols + (word >>> 9), end),
        library: libraryName(ordinal, dylibs),
        weak: ((word >>> 8) & 1) === 1,
        addend: header.format === 2 ? BigInt(bytes.readInt32LE(at + 4)) : 0n,
    };
};
/** Decode one raw chained pointer for its segment's pointer format. */
var decodeChainedPointer = function (raw, format, baseAddress, imports) {
    var bind = function (ordinal, addend) {
        var target = typeof imports === "function"
            ? imports(Number(ordinal))
            : imports[Number(ordinal)];
        if (target === undefined)
            throw new RangeError("Chained bind ordinal ".concat(ordinal, " has no import"));
        return __assign(__assign({ kind: "bind" }, target), { addend: target.addend + addend });
    };
    if (format === 2 || format === 6) {
        if (bits(raw, 63, 1) === 1n)
            return bind(bits(raw, 0, 24), bits(raw, 24, 8));
        var target = bits(raw, 0, 36) | (bits(raw, 36, 8) << 56n);
        return {
            kind: "rebase",
            target: format === 6 ? target + baseAddress : target,
        };
    }
    if (format === 1 || format === 9 || format === 12) {
        var auth = bits(raw, 63, 1) === 1n;
        if (bits(raw, 62, 1) === 1n)
            return bind(bits(raw, 0, format === 12 ? 24 : 16), auth ? 0n : signed(bits(raw, 32, 19), 19));
        if (auth)
            return { kind: "rebase", target: bits(raw, 0, 32) + baseAddress };
        var target = bits(raw, 0, 43) | (bits(raw, 43, 8) << 56n);
        return {
            kind: "rebase",
            target: format === 1 ? target : target + baseAddress,
        };
    }
    throw new RangeError("Unsupported chained pointer format ".concat(format));
};
exports.decodeChainedPointer = decodeChainedPointer;
/** Parse one physical page; a failed tail retains established locations. */
var readChainedPage = function (bytes, source) {
    var _a;
    var locations = new Uint8Array(0);
    var lastOffset;
    var failure;
    try {
        if ((source.start & 0x8000) !== 0)
            throw new RangeError("Multiple chained starts are not valid for 64-bit pointers");
        if (source.start + 8 > source.size)
            throw new RangeError("Chained pointer leaves its file-backed page");
        // At most one eighth of this file-backed page, not one object per fixup.
        locations = new Uint8Array(Math.ceil(source.size / 8));
        var generic = source.format === 2 || source.format === 6;
        var at = source.start;
        while (true) {
            locations[at >>> 3] = ((_a = locations[at >>> 3]) !== null && _a !== void 0 ? _a : 0) | (1 << (at & 7));
            lastOffset = at;
            var raw = bytes.readBigUInt64LE(source.offset + at);
            var next = Number(bits(raw, 51, generic ? 12 : 11)) * (generic ? 4 : 8);
            if (next === 0)
                break;
            if (at + next + 8 > source.size)
                throw new RangeError("Chained pointer link leaves its file-backed page");
            at += next;
        }
    }
    catch (cause) {
        failure = cause instanceof Error ? cause.message : String(cause);
    }
    return { locations: locations, lastOffset: lastOffset, failure: failure };
};
var chainedFixups = function (image, range, unreadRebaseBytes) {
    var bytes = image.bytes, segments = image.segments, dylibs = image.dylibs, baseAddress = image.baseAddress;
    var base = range.offset;
    var end = range.offset + range.size;
    if (!Number.isSafeInteger(base) ||
        base < 0 ||
        !Number.isSafeInteger(range.size) ||
        range.size < 28 ||
        end > bytes.length)
        throw new RangeError("Chained fixup header exceeds the target");
    if (bytes.readUInt32LE(base) !== 0)
        throw new RangeError("Unsupported chained fixup header version");
    var startsOffset = bytes.readUInt32LE(base + 4);
    var importHeader = {
        offset: bytes.readUInt32LE(base + 8),
        symbols: bytes.readUInt32LE(base + 12),
        count: bytes.readUInt32LE(base + 16),
        format: bytes.readUInt32LE(base + 20),
    };
    var importSize = importHeader.format === 3 ? 16 : importHeader.format === 2 ? 8 : 4;
    var importTableEnd = base + importHeader.offset + importHeader.count * importSize;
    if (importHeader.format < 1 || importHeader.format > 3)
        throw new RangeError("Unsupported chained import format ".concat(importHeader.format));
    if (importHeader.offset < 28 ||
        importHeader.symbols < importHeader.offset ||
        importTableEnd > base + importHeader.symbols ||
        base + importHeader.symbols > end)
        throw new RangeError("Chained import table exceeds the fixup data");
    var imports = function (index) {
        return readImport({ bytes: bytes, base: base, end: end, dylibs: dylibs }, importHeader, index);
    };
    if (bytes.readUInt32LE(base + 24) !== 0)
        throw new RangeError("Compressed chained-fixup symbol names are not supported");
    var starts = base + startsOffset;
    var startsEnd = base + importHeader.offset;
    var requireStartsRange = function (at, size) {
        if (at < base + 28 || at > startsEnd - size)
            throw new RangeError("Chained starts table exceeds its fixup data");
    };
    requireStartsRange(starts, 4);
    var segmentCount = bytes.readUInt32LE(starts);
    if (segmentCount > segments.length)
        throw new RangeError("Chained starts segment count exceeds the Mach-O layout");
    requireStartsRange(starts, 4 + segmentCount * 4);
    var ranges = [];
    // A non-overlapping file view has at most file-size/minimum-page-size
    // pages plus two partial pages per segment. Keep both metadata entries and
    // bitmap bytes within that format-derived working set. Aliased/exhausted
    // views remain readable by transient recomputation, not input rejection.
    var maximumCachedPages = Math.ceil(bytes.length / 0x1000) + 2 * segmentCount;
    var remainingLocationBytes = Math.ceil(bytes.length / 8);
    var cachedPages = new Map();
    var pageFacts = function (chain, page, start) {
        var pageOffset = page * chain.pageSize;
        var source = {
            offset: chain.segment.offset + pageOffset,
            size: Math.min(chain.pageSize, Number(chain.segment.size) - pageOffset, bytes.length - chain.segment.offset - pageOffset),
            format: chain.format,
            start: start,
        };
        var key = "".concat(source.offset, ":").concat(source.size, ":").concat(source.format, ":").concat(source.start);
        var cached = cachedPages.get(key);
        if (cached !== undefined)
            return cached;
        // Decide retention before allocating the page facts. An exhausted cache
        // uses only one transient, format-bounded page, preserving decode behavior.
        var retain = cachedPages.size < maximumCachedPages &&
            Math.ceil(Math.max(source.size, 0) / 8) <= remainingLocationBytes;
        var facts = readChainedPage(bytes, source);
        if (retain) {
            remainingLocationBytes -= facts.locations.byteLength;
            cachedPages.set(key, facts);
        }
        return facts;
    };
    for (var index = 0; index < segmentCount; index++) {
        var infoOffset = bytes.readUInt32LE(starts + 4 + index * 4);
        if (infoOffset === 0)
            continue;
        var segment = segments[index];
        if (segment === undefined)
            throw new RangeError("Chained fixup segment table is out of range");
        var info = starts + infoOffset;
        requireStartsRange(info, 22);
        var infoSize = bytes.readUInt32LE(info);
        var pageSize = bytes.readUInt16LE(info + 4);
        var pageCount = bytes.readUInt16LE(info + 20);
        if (infoSize < 22 + pageCount * 2)
            throw new RangeError("Chained page starts exceed the segment table size");
        requireStartsRange(info, infoSize);
        if (pageSize !== 0x1000 && pageSize !== 0x4000)
            throw new RangeError("Chained page size must be 4096 or 16384 bytes");
        if (bytes.readBigUInt64LE(info + 8) !== segment.address - baseAddress)
            throw new RangeError("Chained segment offset disagrees with its Mach-O layout");
        ranges.push({
            segment: segment,
            format: bytes.readUInt16LE(info + 6),
            pageSize: pageSize,
            pageCount: pageCount,
            pageStarts: info + 22,
        });
    }
    var formats = __spreadArray([], new Set(ranges.map(function (_a) {
        var _b;
        var format = _a.format;
        return (_b = POINTER_FORMATS[format]) !== null && _b !== void 0 ? _b : "format-".concat(format);
    })), true);
    var issues = ranges.flatMap(function (_a) {
        var format = _a.format, segment = _a.segment;
        return POINTER_FORMATS[format] === undefined
            ? [
                (0, AppleDispatchDecodeFacts_js_1.issue)("pointer_fixups", "unsupported_pointer_format", "Unsupported chained pointer format ".concat(format), "0x".concat(segment.address.toString(16))),
            ]
            : [];
    });
    var examinedViews = new Map();
    var decodedRanges = new Set();
    for (var _i = 0, _a = ranges.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], chainIndex = _b[0], chain = _b[1];
        // Unknown formats retain their compact starts table; only a queried page
        // needs its NONE/presence value. Do not expand unsupported declarations.
        if (POINTER_FORMATS[chain.format] === undefined)
            continue;
        var view = "".concat(chain.pageStarts, ":").concat(chain.segment.offset, ":").concat(chain.segment.size, ":").concat(chain.segment.address, ":").concat(chain.format, ":").concat(chain.pageSize, ":").concat(chain.pageCount);
        var prior = examinedViews.get(view);
        if (prior !== undefined) {
            if (prior)
                decodedRanges.add(chainIndex);
            continue;
        }
        var complete = true;
        for (var page = 0; page < chain.pageCount; page++) {
            var start = bytes.readUInt16LE(chain.pageStarts + page * 2);
            if (start === 0xffff)
                continue;
            var facts = pageFacts(chain, page, start);
            if (facts.failure !== undefined) {
                complete = false;
                issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("pointer_fixups", "chained_pointer_walk_failed", facts.failure, "0x".concat((chain.segment.address + BigInt(page * chain.pageSize)).toString(16))));
                // Coverage is partial after this failure, not exhaustive. Keep the
                // unexpanded descriptor: later pages are still independently readable
                // through pageFacts when metadata requests them.
                break;
            }
        }
        examinedViews.set(view, complete);
        if (complete)
            decodedRanges.add(chainIndex);
    }
    var failures = issues.map(function (_a) {
        var message = _a.message;
        return message;
    });
    return {
        kind: "chained",
        formats: formats,
        failures: failures,
        issues: issues,
        examined: Math.max(ranges.length, 1),
        get decoded() {
            return ranges.length === 0 ? 1 : decodedRanges.size;
        },
        unreadRebaseBytes: unreadRebaseBytes,
        decode: function (address, raw) {
            var _a;
            var chainIndex = ranges.findIndex(function (_a) {
                var segment = _a.segment;
                return address >= segment.address &&
                    address < segment.address + segment.size;
            });
            var chain = ranges[chainIndex];
            // Pointers outside fixup segments, such as in __TEXT, are stored plainly.
            if (chain === undefined)
                return { kind: "rebase", target: raw };
            var within = Number(address - chain.segment.address);
            var page = Math.floor(within / chain.pageSize);
            if (page >= chain.pageCount)
                return { kind: "rebase", target: raw };
            var start = bytes.readUInt16LE(chain.pageStarts + page * 2);
            if (start === 0xffff)
                return { kind: "rebase", target: raw };
            if (POINTER_FORMATS[chain.format] === undefined)
                return {
                    kind: "unsupported",
                    reason: "Unsupported chained pointer format ".concat(chain.format),
                };
            try {
                var facts = pageFacts(chain, page, start);
                var at = within % chain.pageSize;
                var locations = facts.locations;
                if ((((_a = locations[at >>> 3]) !== null && _a !== void 0 ? _a : 0) & (1 << (at & 7))) !== 0)
                    return (0, exports.decodeChainedPointer)(raw, chain.format, baseAddress, imports);
                if (facts.failure !== undefined &&
                    (facts.lastOffset === undefined || at > facts.lastOffset))
                    throw new RangeError(facts.failure);
                return { kind: "rebase", target: raw };
            }
            catch (cause) {
                var reason = cause instanceof Error ? cause.message : String(cause);
                var location_1 = "0x".concat(address.toString(16));
                if (!issues.some(function (entry) {
                    return entry.code === "chained_pointer_decode_failed" &&
                        entry.location === location_1;
                })) {
                    issues.push((0, AppleDispatchDecodeFacts_js_1.issue)("pointer_fixups", "chained_pointer_decode_failed", reason, location_1));
                    failures.push(reason);
                }
                decodedRanges.delete(chainIndex);
                return { kind: "unsupported", reason: reason };
            }
        },
    };
};
var uleb = function (bytes, cursor, end) {
    var _a;
    var value = 0n;
    var shift = 0;
    for (;;) {
        if (cursor.at >= end)
            throw new RangeError("Truncated bind opcode operand");
        var byte = (_a = bytes[cursor.at++]) !== null && _a !== void 0 ? _a : 0;
        var slice = byte & 0x7f;
        if ((shift === 63 && slice > 1) || (shift === 64 && slice !== 0))
            throw new RangeError("Oversized bind opcode operand");
        if (shift < 64)
            value |= BigInt(slice) << BigInt(shift);
        // Padding may extend the encoding, but never the represented integer.
        shift = Math.min(64, shift + 7);
        if ((byte & 0x80) === 0)
            return value;
    }
};
var sleb = function (bytes, cursor, end) {
    var _a;
    var value = 0n;
    var shift = 0;
    var byte = 0;
    do {
        if (cursor.at >= end)
            throw new RangeError("Truncated bind opcode operand");
        byte = (_a = bytes[cursor.at++]) !== null && _a !== void 0 ? _a : 0;
        var slice = byte & 0x7f;
        if ((shift === 63 && slice !== 0 && slice !== 0x7f) ||
            (shift === 64 && slice !== (value < 0n ? 0x7f : 0)))
            throw new RangeError("Oversized bind opcode operand");
        if (shift < 64)
            value = BigInt.asIntN(64, value | (BigInt(slice) << BigInt(shift)));
        shift = Math.min(64, shift + 7);
    } while ((byte & 0x80) !== 0);
    return shift < 64 && (byte & 0x40) !== 0
        ? value - (1n << BigInt(shift))
        : value;
};
/** Apply a bind opcode that sets a register; false when the opcode is not one. */
var setBindRegister = function (image, stream, state, byte) {
    var bytes = image.bytes;
    var cursor = stream.cursor, end = stream.end;
    var immediate = byte & 0x0f;
    switch (byte & 0xf0) {
        case 0x10:
            state.ordinal = immediate;
            return true;
        case 0x20:
            state.ordinal = Number(uleb(bytes, cursor, end));
            return true;
        case 0x30:
            state.ordinal = immediate === 0 ? 0 : immediate - 16;
            return true;
        case 0x40: {
            var stop_1 = bytes.indexOf(0, cursor.at);
            if (stop_1 < 0 || stop_1 >= end)
                throw new RangeError("Unterminated bind symbol");
            state.symbol = bytes.toString("utf8", cursor.at, stop_1);
            state.weak = (immediate & 0x1) !== 0;
            cursor.at = stop_1 + 1;
            return true;
        }
        case 0x50:
            return true;
        case 0x60:
            state.addend = sleb(bytes, cursor, end);
            return true;
        case 0x70: {
            var segment = image.segments[immediate];
            if (segment === undefined)
                throw new RangeError("Bind segment index is out of range");
            state.segmentIndex = immediate;
            state.address = segment.address + uleb(bytes, cursor, end);
            return true;
        }
        case 0x80:
            // ULEB deltas wrap at 64 bits to encode negative steps.
            state.address =
                (state.address + uleb(bytes, cursor, end)) & 0xffffffffffffffffn;
            return true;
        default:
            return false;
    }
};
/** Interpret one `LC_DYLD_INFO` bind opcode stream into address -> import. */
var readBindStream = function (image, range, binds) {
    var _a;
    var bytes = image.bytes;
    var end = range.offset + range.size;
    if (end > bytes.length)
        throw new RangeError("Bind opcodes exceed the target");
    var cursor = { at: range.offset };
    var state = {
        ordinal: 0,
        segmentIndex: -1,
        symbol: "",
        weak: false,
        addend: 0n,
        address: 0n,
    };
    var preflightRun = function (count, skip) {
        if (count === 0n)
            return;
        var segment = image.segments[state.segmentIndex];
        if (segment === undefined)
            throw new RangeError("Bind location has no selected segment");
        var stride = 8n + skip;
        var end = state.address + (count - 1n) * stride + 8n;
        if (state.address < segment.address || end > segment.address + segment.size)
            throw new RangeError("Bind expansion leaves its file-backed segment");
    };
    var bind = function (count, skip) {
        if (count === 0n)
            return;
        preflightRun(count, skip);
        var stride = 8n + skip;
        var binding = {
            symbol: state.symbol,
            library: range.stream === "weak"
                ? null
                : libraryName(state.ordinal, image.dylibs),
            weak: state.weak,
            addend: state.addend,
        };
        var previous = binds.at(-1);
        if (previous !== undefined &&
            previous.stride === stride &&
            previous.start + previous.count * stride === state.address &&
            previous.binding.symbol === binding.symbol &&
            previous.binding.library === binding.library &&
            previous.binding.weak === binding.weak &&
            previous.binding.addend === binding.addend) {
            previous.count += count;
        }
        else {
            binds.push({ start: state.address, count: count, stride: stride, binding: binding });
        }
        // The dyld bind stream advances addresses modulo 64 bits; ld uses -8 to
        // bind the current pointer slot again with DO_BIND_ADD_ADDR_ULEB.
        state.address = (state.address + count * stride) & 0xffffffffffffffffn;
    };
    while (cursor.at < end) {
        var byte = (_a = bytes[cursor.at++]) !== null && _a !== void 0 ? _a : 0;
        if (setBindRegister(image, { cursor: cursor, end: end }, state, byte))
            continue;
        switch (byte & 0xf0) {
            case 0x00:
                // DONE separates lazy-bind entries; other streams end here.
                if (range.stream !== "lazy")
                    return;
                break;
            case 0x90:
                bind(1n, 0n);
                break;
            case 0xa0:
                bind(1n, uleb(bytes, cursor, end));
                break;
            case 0xb0:
                bind(1n, BigInt(byte & 0x0f) * 8n);
                break;
            case 0xc0: {
                if (range.stream === "lazy")
                    throw new RangeError("Lazy bind streams do not support repeated bind opcodes");
                var count = uleb(bytes, cursor, end);
                var skip = uleb(bytes, cursor, end);
                bind(count, skip);
                break;
            }
            default:
                throw new RangeError("Unsupported bind opcode 0x".concat(byte.toString(16)));
        }
    }
};
/** Build pointer decoding for one slice from its fixup load commands. */
var parsePointerFixups = function (bytes, commands, segments, baseAddress) {
    var image = { bytes: bytes, segments: segments, dylibs: commands.dylibs, baseAddress: baseAddress };
    var unreadRebaseBytes = commands.rebases.reduce(function (total, rebase) { return total + rebase.size; }, 0);
    if (commands.chained !== null) {
        return chainedFixups(image, commands.chained, unreadRebaseBytes);
    }
    if (commands.binds.length === 0)
        return {
            kind: "none",
            formats: [],
            failures: [],
            issues: [],
            examined: 0,
            decoded: 0,
            unreadRebaseBytes: unreadRebaseBytes,
            decode: function (_address, raw) { return ({ kind: "rebase", target: raw }); },
        };
    var binds = [];
    var failures = [];
    var decoded = 0;
    for (var _i = 0, _a = commands.binds; _i < _a.length; _i++) {
        var stream = _a[_i];
        try {
            readBindStream(image, stream, binds);
            decoded++;
        }
        catch (cause) {
            failures.push("".concat(stream.stream, " bind opcodes: ").concat(cause instanceof Error ? cause.message : String(cause)));
        }
    }
    return {
        kind: "dyld-info",
        formats: [],
        failures: failures,
        issues: failures.map(function (message) {
            return (0, AppleDispatchDecodeFacts_js_1.issue)("pointer_fixups", "bind_stream_decode_failed", message);
        }),
        examined: commands.binds.length,
        decoded: decoded,
        unreadRebaseBytes: unreadRebaseBytes,
        decode: function (address, raw) {
            var match;
            for (var _i = 0, binds_1 = binds; _i < binds_1.length; _i++) {
                var run = binds_1[_i];
                var start = run.start, count = run.count, stride = run.stride;
                var distance = address - start;
                if (distance >= 0n &&
                    distance % stride === 0n &&
                    distance / stride < count) {
                    if (match !== undefined)
                        return {
                            kind: "unsupported",
                            reason: "Ambiguous bind records target pointer location 0x".concat(address.toString(16)),
                        };
                    match = run;
                }
            }
            return match === undefined
                ? { kind: "rebase", target: raw }
                : __assign({ kind: "bind" }, match.binding);
        },
    };
};
exports.parsePointerFixups = parsePointerFixups;
