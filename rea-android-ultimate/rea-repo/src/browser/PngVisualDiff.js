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
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparePngScreenshots = void 0;
var node_zlib_1 = require("node:zlib");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var webScreenshot_js_1 = require("../domain/webScreenshot.js");
/** Conservative allowance for the simultaneously live PNG comparison buffers. */
var PNG_COMPARISON_WORKING_MEMORY_BYTES = 256 * 1024 * 1024;
var PNG_INFLATE_CHUNK_BYTES = node_zlib_1.constants.Z_DEFAULT_CHUNK;
/** Compare two validated screenshots using deterministic RGBA metrics. */
var comparePngScreenshots = function (input) {
    var _a, _b;
    admitEncodedInputPair(input.before, input.after);
    var beforePlan = parsePng(input.before, "before");
    var afterPlan = parsePng(input.after, "after");
    admitPngPair(beforePlan, afterPlan);
    var before = decodePng(beforePlan);
    var after = decodePng(afterPlan);
    if (before.width !== after.width || before.height !== after.height)
        return {
            status: "dimension_mismatch",
            before: dimensions(before),
            after: dimensions(after),
            channel_threshold: input.channel_threshold,
            compared_pixels: 0,
            changed_pixels: null,
            changed_ratio: null,
            maximum_channel_delta: null,
            mean_absolute_channel_delta: null,
            limitations: limitations(),
        };
    var changedPixels = 0;
    var maximumDelta = 0;
    var totalDelta = 0;
    for (var offset = 0; offset < before.rgba.length; offset += 4) {
        var changed = false;
        for (var channel = 0; channel < 4; channel += 1) {
            var delta = Math.abs(((_a = before.rgba[offset + channel]) !== null && _a !== void 0 ? _a : 0) -
                ((_b = after.rgba[offset + channel]) !== null && _b !== void 0 ? _b : 0));
            totalDelta += delta;
            maximumDelta = Math.max(maximumDelta, delta);
            if (delta > input.channel_threshold)
                changed = true;
        }
        if (changed)
            changedPixels += 1;
    }
    var pixels = before.width * before.height;
    var context = {
        before: dimensions(before),
        after: dimensions(after),
        channel_threshold: input.channel_threshold,
        compared_pixels: pixels,
        maximum_channel_delta: maximumDelta,
        mean_absolute_channel_delta: totalDelta / (pixels * 4),
        limitations: limitations(),
    };
    if (changedPixels === 0)
        return __assign(__assign({}, context), { status: "identical", changed_pixels: 0, changed_ratio: 0 });
    return __assign(__assign({}, context), { status: "different", changed_pixels: changedPixels, changed_ratio: changedPixels / pixels });
};
exports.comparePngScreenshots = comparePngScreenshots;
var parsePng = function (artifact, field) {
    var _a;
    var bytes = (0, webScreenshot_js_1.decodeCanonicalBase64)(artifact.data_base64);
    if (bytes === undefined || !bytes.subarray(0, 8).equals(PNG_SIGNATURE))
        throw new TypeError("Invalid PNG signature");
    var offset = 8;
    var header;
    var compressed = [];
    var sawEnd = false;
    var sawPalette = false;
    var imageDataEnded = false;
    var paletteEntries = 0;
    var transparentColor;
    var sawTransparency = false;
    var unsupportedReason;
    while (offset < bytes.length) {
        if (offset + 12 > bytes.length)
            throw new TypeError("Truncated PNG chunk");
        var length_1 = bytes.readUInt32BE(offset);
        if (length_1 > 0x7fffffff)
            throw new TypeError("Invalid PNG chunk length");
        var type = bytes.subarray(offset + 4, offset + 8).toString("latin1");
        var dataStart = offset + 8;
        var dataEnd = dataStart + length_1;
        if (dataEnd + 4 > bytes.length)
            throw new TypeError("Truncated PNG data");
        var data = bytes.subarray(dataStart, dataEnd);
        if ((0, node_zlib_1.crc32)(bytes.subarray(offset + 4, dataEnd)) !== bytes.readUInt32BE(dataEnd))
            throw new TypeError("Invalid PNG chunk checksum");
        if (!/^[A-Za-z]{4}$/u.test(type) || type[2] !== ((_a = type[2]) === null || _a === void 0 ? void 0 : _a.toUpperCase()))
            throw new TypeError("Invalid PNG chunk type");
        if (type !== "IDAT" && compressed.length > 0)
            imageDataEnded = true;
        if (type === "IHDR") {
            if (offset !== 8 || header !== undefined)
                throw new TypeError("Invalid PNG header order");
            header = parseHeader(data);
        }
        else if (header === undefined)
            throw new TypeError("Invalid PNG header order");
        else if (type === "tRNS") {
            if (sawTransparency || compressed.length > 0)
                throw new TypeError("Invalid PNG transparency order");
            sawTransparency = true;
            if (header.colorType === 2 && data.length === 6) {
                transparentColor = [
                    data.readUInt16BE(0),
                    data.readUInt16BE(2),
                    data.readUInt16BE(4),
                ];
            }
            else if ((header.colorType === 0 && data.length === 2) ||
                (header.colorType === 3 &&
                    sawPalette &&
                    data.length > 0 &&
                    data.length <= paletteEntries)) {
                unsupportedReason !== null && unsupportedReason !== void 0 ? unsupportedReason : (unsupportedReason = "PNG transparency for this color type is not supported.");
            }
            else {
                throw new TypeError("Unsupported PNG transparency");
            }
        }
        else if (type === "PLTE") {
            if (sawPalette ||
                sawTransparency ||
                compressed.length > 0 ||
                length_1 === 0 ||
                length_1 > 768 ||
                length_1 % 3 !== 0 ||
                (header.colorType === 3 && length_1 / 3 > Math.pow(2, header.bitDepth)) ||
                (header.colorType !== 2 &&
                    header.colorType !== 3 &&
                    header.colorType !== 6))
                throw new TypeError("Invalid PNG palette");
            sawPalette = true;
            paletteEntries = length_1 / 3;
        }
        else if (type === "IDAT") {
            if (imageDataEnded)
                throw new TypeError("Nonconsecutive PNG image data");
            compressed.push(data);
        }
        else if (type === "IEND") {
            if (length_1 !== 0 || dataEnd + 4 !== bytes.length)
                throw new TypeError("Invalid PNG end chunk");
            sawEnd = true;
            break;
        }
        else if (/^[A-Z]/u.test(type)) {
            unsupportedReason !== null && unsupportedReason !== void 0 ? unsupportedReason : (unsupportedReason = "Unsupported critical PNG chunk ".concat(type, "."));
        }
        offset = dataEnd + 4;
    }
    if (header === undefined || !sawEnd || compressed.length === 0)
        throw new TypeError("Incomplete PNG");
    if (header.colorType === 3 && !sawPalette)
        throw new TypeError("Missing PNG palette");
    if (unsupportedReason !== undefined)
        throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("compare_web_screenshots", field, unsupportedReason);
    if (!header.supported)
        throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("compare_web_screenshots", field, "PNG encoding is not supported for pixel comparison.");
    var pixels = BigInt(header.width) * BigInt(header.height);
    var expectedRawBytes = (BigInt(header.width) * BigInt(header.channels) + 1n) *
        BigInt(header.height);
    return {
        bytes: bytes,
        width: header.width,
        height: header.height,
        channels: header.channels,
        compressed: compressed,
        transparentColor: transparentColor,
        expectedRawBytes: expectedRawBytes,
        unfilteredBytes: pixels * BigInt(header.channels),
        rgbaBytes: pixels * 4n,
    };
};
var decodePng = function (plan) {
    var expected = Number(plan.expectedRawBytes);
    var raw = inflatePng(Buffer.concat(plan.compressed), expected + 1);
    if (raw.byteLength !== expected)
        throw new TypeError("Unexpected PNG size");
    return {
        width: plan.width,
        height: plan.height,
        rgba: expandRgba(unfilter(raw, plan.width, plan.height, plan.channels), plan.channels, plan.transparentColor),
    };
};
var admitEncodedInputPair = function (before, after) {
    var sourceBytes = BigInt(before.bytes) + BigInt(after.bytes);
    if (sourceBytes > BigInt(PNG_COMPARISON_WORKING_MEMORY_BYTES))
        throw pngWorkingMemoryError(sourceBytes, null, null);
};
var admitPngPair = function (before, after) {
    // Input buffers remain live for both plans. For each decode, count the
    // concatenated IDAT, rounded zlib output chunks, any concatenated output and
    // unfiltered rows, plus RGB-to-RGBA output. The first completed RGBA image
    // remains live while the second is decoded.
    var inputBytes = BigInt(before.bytes.byteLength + after.bytes.byteLength);
    var estimate = function (current, retained) {
        var _a;
        var compressedBytes = current.compressed.reduce(function (total, chunk) { return total + BigInt(chunk.byteLength); }, 0n);
        var rgbaExpansion = current.channels === 3 ? current.rgbaBytes : 0n;
        return (inputBytes +
            ((_a = retained === null || retained === void 0 ? void 0 : retained.rgbaBytes) !== null && _a !== void 0 ? _a : 0n) +
            compressedBytes +
            inflateBufferAllowance(current.expectedRawBytes) +
            current.unfilteredBytes +
            rgbaExpansion);
    };
    var estimateBytes = [
        estimate(before, undefined),
        estimate(after, before),
    ].reduce(function (maximum, value) { return (value > maximum ? value : maximum); }, 0n);
    if (estimateBytes > BigInt(PNG_COMPARISON_WORKING_MEMORY_BYTES))
        throw pngWorkingMemoryError(estimateBytes, before, after);
};
var inflateBufferAllowance = function (expectedRawBytes) {
    var chunkBytes = BigInt(PNG_INFLATE_CHUNK_BYTES);
    var maximumOutputBytes = expectedRawBytes + 1n;
    var roundUpToChunk = function (bytes) {
        return ((bytes + chunkBytes - 1n) / chunkBytes) * chunkBytes;
    };
    // Node checks maxOutputLength after writing a chunk, so a rejected stream can
    // retain one chunk's worth of output past the limit before it throws.
    var rejectedOutputChunks = roundUpToChunk(maximumOutputBytes + chunkBytes - 1n);
    // Sync zlib retains each output chunk while Buffer.concat creates the final
    // result. A full final chunk also allocates the next scratch chunk first.
    var returnedOutputChunks = roundUpToChunk(maximumOutputBytes);
    var scratchChunk = expectedRawBytes % chunkBytes === 0n ||
        maximumOutputBytes % chunkBytes === 0n
        ? chunkBytes
        : 0n;
    var concatenatedOutput = maximumOutputBytes > chunkBytes ? maximumOutputBytes : 0n;
    var returnedOutput = returnedOutputChunks + scratchChunk + concatenatedOutput;
    return rejectedOutputChunks > returnedOutput
        ? rejectedOutputChunks
        : returnedOutput;
};
var pngWorkingMemoryError = function (estimateBytes, before, after) {
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError("compare_web_screenshots", "memory", "Screenshot comparison exceeds REA's 256 MiB estimated working-memory budget.", {
        boundary: "png-screenshot-comparison",
        estimated_working_memory_bytes: estimateBytes.toString(),
        maximum_working_memory_bytes: PNG_COMPARISON_WORKING_MEMORY_BYTES,
        before_dimensions: before === null ? null : { width: before.width, height: before.height },
        after_dimensions: after === null ? null : { width: after.width, height: after.height },
    }, {
        remediationAction: "Compare smaller screenshots or reduce their viewport dimensions before capture.",
    });
};
var inflatePng = function (compressed, maxOutputLength) {
    try {
        return (0, node_zlib_1.inflateSync)(compressed, {
            maxOutputLength: maxOutputLength,
            chunkSize: PNG_INFLATE_CHUNK_BYTES,
        });
    }
    catch (cause) {
        if (cause instanceof Error &&
            "code" in cause &&
            (cause.code === "Z_DATA_ERROR" ||
                cause.code === "Z_BUF_ERROR" ||
                cause.code === "ERR_BUFFER_TOO_LARGE"))
            throw new TypeError("Invalid PNG image data", { cause: cause });
        throw cause;
    }
};
var parseHeader = function (data) {
    var _a, _b;
    if (data.byteLength !== 13)
        throw new TypeError("Invalid PNG header");
    var width = data.readUInt32BE(0);
    var height = data.readUInt32BE(4);
    var bitDepth = (_a = data[8]) !== null && _a !== void 0 ? _a : 0;
    var colorType = (_b = data[9]) !== null && _b !== void 0 ? _b : -1;
    var validDepth = (colorType === 0 && [1, 2, 4, 8, 16].includes(bitDepth)) ||
        (colorType === 2 && [8, 16].includes(bitDepth)) ||
        (colorType === 3 && [1, 2, 4, 8].includes(bitDepth)) ||
        (colorType === 4 && [8, 16].includes(bitDepth)) ||
        (colorType === 6 && [8, 16].includes(bitDepth));
    if (width === 0 ||
        height === 0 ||
        width > 0x7fffffff ||
        height > 0x7fffffff ||
        !validDepth ||
        data[10] !== 0 ||
        data[11] !== 0 ||
        (data[12] !== 0 && data[12] !== 1))
        throw new TypeError("Invalid PNG header");
    return {
        width: width,
        height: height,
        colorType: colorType,
        bitDepth: bitDepth,
        interlace: data[12],
        channels: colorType === 6 ? 4 : 3,
        supported: bitDepth === 8 && (colorType === 2 || colorType === 6) && data[12] === 0,
    };
};
var unfilter = function (raw, width, height, channels) {
    var _a, _b, _c, _d;
    var rowBytes = width * channels;
    var decoded = Buffer.alloc(rowBytes * height);
    for (var row = 0; row < height; row += 1) {
        var rawOffset = row * (rowBytes + 1);
        var outputOffset = row * rowBytes;
        var filter = raw[rawOffset];
        if (filter === undefined || filter > 4)
            throw new TypeError("Unsupported PNG filter");
        for (var column = 0; column < rowBytes; column += 1) {
            var source = (_a = raw[rawOffset + 1 + column]) !== null && _a !== void 0 ? _a : 0;
            var left = column >= channels
                ? ((_b = decoded[outputOffset + column - channels]) !== null && _b !== void 0 ? _b : 0)
                : 0;
            var above = row > 0 ? ((_c = decoded[outputOffset + column - rowBytes]) !== null && _c !== void 0 ? _c : 0) : 0;
            var upperLeft = row > 0 && column >= channels
                ? ((_d = decoded[outputOffset + column - rowBytes - channels]) !== null && _d !== void 0 ? _d : 0)
                : 0;
            decoded[outputOffset + column] = applyFilter({
                filter: filter,
                source: source,
                left: left,
                above: above,
                upperLeft: upperLeft,
            });
        }
    }
    return decoded;
};
var expandRgba = function (decoded, channels, transparentColor) {
    var _a, _b, _c;
    if (channels === 4)
        return decoded;
    var rgba = Buffer.alloc((decoded.length / channels) * 4);
    var _loop_1 = function (source, target) {
        rgba[target] = (_a = decoded[source]) !== null && _a !== void 0 ? _a : 0;
        rgba[target + 1] = (_b = decoded[source + 1]) !== null && _b !== void 0 ? _b : 0;
        rgba[target + 2] = (_c = decoded[source + 2]) !== null && _c !== void 0 ? _c : 0;
        // PNG tRNS keys are 16-bit values; values above 255 cannot match 8-bit samples.
        rgba[target + 3] =
            transparentColor !== undefined &&
                transparentColor.every(function (value, channel) { return decoded[source + channel] === value; })
                ? 0
                : 255;
    };
    for (var source = 0, target = 0; source < decoded.length; source += 3, target += 4) {
        _loop_1(source, target);
    }
    return rgba;
};
var applyFilter = function (options) {
    var filter = options.filter, source = options.source, left = options.left, above = options.above, upperLeft = options.upperLeft;
    switch (filter) {
        case 0:
            return source;
        case 1:
            return (source + left) & 0xff;
        case 2:
            return (source + above) & 0xff;
        case 3:
            return (source + Math.floor((left + above) / 2)) & 0xff;
        case 4:
            return (source + paeth(left, above, upperLeft)) & 0xff;
        default:
            throw new TypeError("Unsupported PNG filter");
    }
};
var paeth = function (left, above, upperLeft) {
    var prediction = left + above - upperLeft;
    var leftDistance = Math.abs(prediction - left);
    var aboveDistance = Math.abs(prediction - above);
    var upperLeftDistance = Math.abs(prediction - upperLeft);
    return leftDistance <= aboveDistance && leftDistance <= upperLeftDistance
        ? left
        : aboveDistance <= upperLeftDistance
            ? above
            : upperLeft;
};
var dimensions = function (_a) {
    var width = _a.width, height = _a.height;
    return ({ width: width, height: height });
};
var limitations = function () { return [
    "Pixel comparison does not perform OCR, semantic layout analysis, or perceptual color correction.",
    "Only non-interlaced 8-bit RGB and RGBA PNG screenshots are accepted.",
    "PNG tRNS transparency is accepted only as a six-byte RGB color key; tRNS on RGBA or with another length is rejected.",
]; };
var PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
