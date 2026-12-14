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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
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
exports.readMachoImage = exports.hasMachoMagic = exports.MAX_LOAD_COMMAND_BYTES = void 0;
var machoCpuIdentity_js_1 = require("../../domain/apple/machoCpuIdentity.js");
var machoContainer_js_1 = require("../../domain/apple/machoContainer.js");
/** Load commands larger than this are refused instead of buffered. */
exports.MAX_LOAD_COMMAND_BYTES = 16 * 1024 * 1024;
var MH_MAGIC = 0xfeedface;
var MH_MAGIC_64 = 0xfeedfacf;
var MH_CIGAM = 0xcefaedfe;
var MH_CIGAM_64 = 0xcffaedfe;
var FAT_MAGIC = 0xcafebabe;
var FAT_MAGIC_64 = 0xcafebabf;
var FAT_CIGAM = 0xbebafeca;
var FAT_CIGAM_64 = 0xbfbafeca;
var LC_ID_DYLIB = 0xd;
var LC_LOAD_DYLIB = 0xc;
var LC_LOAD_WEAK_DYLIB = 0x80000018;
var LC_REEXPORT_DYLIB = 0x8000001f;
var LC_LAZY_LOAD_DYLIB = 0x20;
var LC_LOAD_UPWARD_DYLIB = 0x80000023;
var LC_RPATH = 0x8000001c;
var LC_DYLD_ENVIRONMENT = 0x27;
var LC_CODE_SIGNATURE = 0x1d;
var LC_VERSION_MIN_MACOSX = 0x24;
var LC_VERSION_MIN_IPHONEOS = 0x25;
var LC_VERSION_MIN_TVOS = 0x2f;
var LC_VERSION_MIN_WATCHOS = 0x30;
var LC_BUILD_VERSION = 0x32;
// `mach-o/loader.h` `PLATFORM_*` numbers observed via Apple linker output.
var PLATFORM_MACOS = 1;
var PLATFORM_IOS = 2;
var PLATFORM_TVOS = 3;
var PLATFORM_WATCHOS = 4;
var PLATFORM_IOSSIMULATOR = 7;
var PLATFORM_TVOSSIMULATOR = 8;
var PLATFORM_WATCHOSSIMULATOR = 9;
var CPU_TYPE_I386 = 7;
var CPU_TYPE_X86_64 = 0x01000007;
/**
 * Legacy `LC_VERSION_MIN_*` commands predate explicit simulator platform
 * IDs. Per Apple's dyld rules the image CPU type distinguishes simulator
 * from device: Intel images are simulator, ARM images are device
 * (tvOS simulator applies to x86_64 only). `LC_BUILD_VERSION` platform
 * numbers are preserved verbatim; unknown future numbers stay unknown
 * downstream, never mapped to nearest.
 */
var legacyVersionMinPlatform = function (command, cpuType) {
    var isIntel = cpuType === CPU_TYPE_I386 || cpuType === CPU_TYPE_X86_64;
    switch (command) {
        case LC_VERSION_MIN_MACOSX:
            return PLATFORM_MACOS;
        case LC_VERSION_MIN_IPHONEOS:
            return isIntel ? PLATFORM_IOSSIMULATOR : PLATFORM_IOS;
        case LC_VERSION_MIN_TVOS:
            return cpuType === CPU_TYPE_X86_64
                ? PLATFORM_TVOSSIMULATOR
                : PLATFORM_TVOS;
        case LC_VERSION_MIN_WATCHOS:
            return isIntel ? PLATFORM_WATCHOSSIMULATOR : PLATFORM_WATCHOS;
        default:
            return undefined;
    }
};
/** `mach-o/loader.h` `dylib_use_command`: `nameoff == 28` and this marker. */
var DYLIB_USE_MARKER = 0x1a741800;
var DYLIB_USE_WEAK_LINK = 0x1;
var DYLIB_USE_REEXPORT = 0x2;
var DYLIB_USE_UPWARD = 0x4;
var DYLIB_USE_DELAYED_INIT = 0x8;
var DEPENDENCY_COMMANDS = new Map([
    [LC_LOAD_DYLIB, "LC_LOAD_DYLIB"],
    [LC_LOAD_WEAK_DYLIB, "LC_LOAD_WEAK_DYLIB"],
    [LC_REEXPORT_DYLIB, "LC_REEXPORT_DYLIB"],
    [LC_LAZY_LOAD_DYLIB, "LC_LAZY_LOAD_DYLIB"],
    [LC_LOAD_UPWARD_DYLIB, "LC_LOAD_UPWARD_DYLIB"],
]);
/** Malformed or unsupported structure found while decoding one image. */
var MachoFormatIssue = /** @class */ (function (_super) {
    __extends(MachoFormatIssue, _super);
    function MachoFormatIssue(status, message) {
        var _this = _super.call(this, message) || this;
        _this.status = status;
        return _this;
    }
    return MachoFormatIssue;
}(Error));
/** Report whether the first bytes carry a Mach-O or FAT magic number. */
var hasMachoMagic = function (head) {
    if (head.byteLength < 4)
        return false;
    var magic = new DataView(head.buffer, head.byteOffset, head.byteLength).getUint32(0, false);
    return [
        MH_MAGIC,
        MH_MAGIC_64,
        MH_CIGAM,
        MH_CIGAM_64,
        FAT_MAGIC,
        FAT_MAGIC_64,
        FAT_CIGAM,
        FAT_CIGAM_64,
    ].includes(magic);
};
exports.hasMachoMagic = hasMachoMagic;
/** Decode every slice's dylib-loading load commands without reading code. */
var readMachoImage = function (readAt, size) { return __awaiter(void 0, void 0, void 0, function () {
    var head, view, magic, header, complete, _a, identity, sliceHeaders_1, _i, _b, offset, bytes, cause_1;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _e.trys.push([0, 16, , 17]);
                return [4 /*yield*/, readAt(0, Math.min(size, 8))];
            case 1:
                head = _e.sent();
                if (head.byteLength < 8)
                    // A recognized magic with no room for a header is a truncated image.
                    return [2 /*return*/, (0, exports.hasMachoMagic)(head)
                            ? { status: "malformed", reason: "Mach-O header is truncated" }
                            : { status: "not-mach-o" }];
                view = viewOf(head);
                magic = view.getUint32(0, false);
                header = void 0;
                if (!(magic === FAT_MAGIC && size <= exports.MAX_LOAD_COMMAND_BYTES)) return [3 /*break*/, 3];
                return [4 /*yield*/, readAt(0, size)];
            case 2:
                complete = _e.sent();
                header =
                    complete.byteLength === size
                        ? (0, machoContainer_js_1.readFatContainerHeader)(complete, size)
                        : (0, machoContainer_js_1.readFatContainerHeader)(head, size);
                return [3 /*break*/, 4];
            case 3:
                header = (0, machoContainer_js_1.readFatContainerHeader)(head, size);
                _e.label = 4;
            case 4:
                if (!(header.state !== "not-fat")) return [3 /*break*/, 13];
                if (!(header.state === "needs-data")) return [3 /*break*/, 6];
                _a = machoContainer_js_1.readFatContainerHeader;
                return [4 /*yield*/, readAt(0, header.requiredBytes)];
            case 5:
                header = _a.apply(void 0, [_e.sent(), size]);
                _e.label = 6;
            case 6:
                if (header.state === "not-fat")
                    return [2 /*return*/, { status: "not-mach-o" }];
                if (header.state === "needs-data")
                    throw new MachoFormatIssue("malformed", "FAT table is truncated");
                if (header.state === "malformed")
                    throw new MachoFormatIssue("malformed", header.reason);
                identity = (0, machoContainer_js_1.classifyFatContainerIdentity)(header, function () { return undefined; });
                if (!(identity.state === "needs-slice-header")) return [3 /*break*/, 11];
                sliceHeaders_1 = new Map();
                _i = 0, _b = identity.offsets;
                _e.label = 7;
            case 7:
                if (!(_i < _b.length)) return [3 /*break*/, 10];
                offset = _b[_i];
                return [4 /*yield*/, readAt(offset, 4)];
            case 8:
                bytes = _e.sent();
                sliceHeaders_1.set(offset, bytes.byteLength < 4 ? null : viewOf(bytes).getUint32(0, false));
                _e.label = 9;
            case 9:
                _i++;
                return [3 /*break*/, 7];
            case 10:
                identity = (0, machoContainer_js_1.classifyFatContainerIdentity)(header, function (offset) {
                    return sliceHeaders_1.get(offset);
                });
                _e.label = 11;
            case 11:
                if (identity.state === "not-mach-o")
                    return [2 /*return*/, { status: "not-mach-o" }];
                if (identity.state === "malformed") {
                    // A large CAFEBABE input whose bounded prefix resembles an invalid
                    // known-CPU FAT table remains unknown until its JVM identity can be
                    // checked; do not turn the resource limit into a malformed claim.
                    if (magic === FAT_MAGIC && size > exports.MAX_LOAD_COMMAND_BYTES)
                        throw new MachoFormatIssue("unsupported", "FAT/JVM identity is unresolved because the class identity scan exceeds the 16 MiB limit");
                    throw new MachoFormatIssue(identity.category, identity.reason);
                }
                if (identity.state === "needs-slice-header")
                    return [2 /*return*/, { status: "not-mach-o" }];
                _c = {
                    status: "parsed"
                };
                return [4 /*yield*/, readFatSlices(readAt, header.slices)];
            case 12: return [2 /*return*/, (_c.slices = _e.sent(),
                    _c)];
            case 13:
                if (!(magic === MH_CIGAM || magic === MH_CIGAM_64)) return [3 /*break*/, 15];
                _d = { status: "parsed" };
                return [4 /*yield*/, readSlice(readAt, 0, size)];
            case 14: return [2 /*return*/, (_d.slices = [_e.sent()], _d)];
            case 15:
                if (magic === MH_MAGIC || magic === MH_MAGIC_64)
                    throw new MachoFormatIssue("unsupported", "big-endian Mach-O images are not supported");
                return [2 /*return*/, { status: "not-mach-o" }];
            case 16:
                cause_1 = _e.sent();
                if (cause_1 instanceof MachoFormatIssue)
                    return [2 /*return*/, { status: cause_1.status, reason: cause_1.message }];
                throw cause_1;
            case 17: return [2 /*return*/];
        }
    });
}); };
exports.readMachoImage = readMachoImage;
var readFatSlices = function (readAt, declarations) { return __awaiter(void 0, void 0, void 0, function () {
    var slices, unsupported, _i, declarations_1, declaration, offset, length_1, cpuType, cpuSubtype, slice, cause_2, identityIssue;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                slices = [];
                _i = 0, declarations_1 = declarations;
                _a.label = 1;
            case 1:
                if (!(_i < declarations_1.length)) return [3 /*break*/, 7];
                declaration = declarations_1[_i];
                offset = declaration.offset, length_1 = declaration.size, cpuType = declaration.cpuType, cpuSubtype = declaration.cpuSubtype;
                slice = void 0;
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, readSlice(readAt, offset, length_1, {
                        fatCpuType: cpuType,
                        fatCpuSubtype: cpuSubtype,
                        alignmentExponent: declaration.alignmentExponent,
                    })];
            case 3:
                slice = _a.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_2 = _a.sent();
                if (!(cause_2 instanceof MachoFormatIssue) ||
                    cause_2.status !== "unsupported")
                    throw cause_2;
                unsupported !== null && unsupported !== void 0 ? unsupported : (unsupported = cause_2);
                return [3 /*break*/, 6];
            case 5:
                identityIssue = (0, machoContainer_js_1.validateFatSliceIdentity)(declaration, {
                    cpuType: slice.cpu_type,
                    cpuSubtype: slice.cpu_subtype,
                });
                if (identityIssue !== null)
                    throw new MachoFormatIssue("malformed", identityIssue);
                slices.push(slice);
                _a.label = 6;
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7:
                if (unsupported !== undefined)
                    throw unsupported;
                return [2 /*return*/, slices];
        }
    });
}); };
var readSlice = function (readAt_1, base_1, length_2) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([readAt_1, base_1, length_2], args_1, true), void 0, function (readAt, base, length, fat) {
        var header, _a, magic, wide, headerSize, commandCount, commandBytes, commands, slice, distinctPlatforms;
        var _b, _c, _d, _e;
        if (fat === void 0) { fat = null; }
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    _a = viewOf;
                    return [4 /*yield*/, readExact(readAt, base, 28, "Mach-O header")];
                case 1:
                    header = _a.apply(void 0, [_f.sent()]);
                    magic = header.getUint32(0, true);
                    if (!(magic === MH_MAGIC_64 || magic === MH_MAGIC)) return [3 /*break*/, 3];
                    wide = magic === MH_MAGIC_64;
                    headerSize = wide ? 32 : 28;
                    commandCount = header.getUint32(16, true);
                    commandBytes = header.getUint32(20, true);
                    if (commandBytes > exports.MAX_LOAD_COMMAND_BYTES)
                        throw new MachoFormatIssue("unsupported", "load commands occupy ".concat(commandBytes, " bytes, above the ").concat(exports.MAX_LOAD_COMMAND_BYTES, "-byte limit"));
                    if (headerSize + commandBytes > length)
                        throw new MachoFormatIssue("malformed", "load commands extend beyond the Mach-O slice");
                    return [4 /*yield*/, readExact(readAt, base + headerSize, commandBytes, "load commands")];
                case 2:
                    commands = _f.sent();
                    slice = decodeCommands(commands, {
                        wide: wide,
                        cpuType: header.getUint32(4, true),
                        cpuSubtype: header.getUint32(8, true),
                        fileType: header.getUint32(12, true),
                        commandCount: commandCount,
                        sliceOffset: base,
                        sliceSize: length,
                        fatCpuType: (_b = fat === null || fat === void 0 ? void 0 : fat.fatCpuType) !== null && _b !== void 0 ? _b : null,
                        fatCpuSubtype: (_c = fat === null || fat === void 0 ? void 0 : fat.fatCpuSubtype) !== null && _c !== void 0 ? _c : null,
                        fatAlignmentExponent: (_d = fat === null || fat === void 0 ? void 0 : fat.alignmentExponent) !== null && _d !== void 0 ? _d : null,
                    });
                    distinctPlatforms = __spreadArray([], new Set(slice.platforms), true);
                    slice.platform =
                        distinctPlatforms.length === 1 ? ((_e = distinctPlatforms[0]) !== null && _e !== void 0 ? _e : null) : null;
                    return [2 /*return*/, slice];
                case 3: throw new MachoFormatIssue(magic === swap(MH_MAGIC) || magic === swap(MH_MAGIC_64)
                    ? "unsupported"
                    : "malformed", magic === swap(MH_MAGIC) || magic === swap(MH_MAGIC_64)
                    ? "big-endian Mach-O slices are not supported"
                    : "slice at offset ".concat(base, " has no Mach-O header"));
            }
        });
    });
};
var decodeCommands = function (bytes, header) {
    // loader.h: load commands are 8-byte aligned in 64-bit images, 4 in 32-bit.
    var alignment = header.wide ? 8 : 4;
    var view = viewOf(bytes);
    var slice = {
        architecture: architectureName(header.cpuType, header.cpuSubtype),
        slice_offset: header.sliceOffset,
        slice_size: header.sliceSize,
        cpu_type: header.cpuType,
        cpu_subtype: header.cpuSubtype,
        fat_cpu_type: header.fatCpuType,
        fat_cpu_subtype: header.fatCpuSubtype,
        fat_alignment_exponent: header.fatAlignmentExponent,
        file_type: fileTypeName(header.fileType),
        file_type_code: header.fileType,
        platform: null,
        platforms: [],
        install_name: null,
        dependencies: [],
        rpaths: [],
        dyld_environment: [],
        code_signature_present: false,
    };
    var offset = 0;
    for (var index = 0; index < header.commandCount; index++) {
        if (offset + 8 > bytes.byteLength)
            throw new MachoFormatIssue("malformed", "load command ".concat(index, " starts beyond sizeofcmds"));
        var command = view.getUint32(offset, true);
        var size = view.getUint32(offset + 4, true);
        if (size < 8 || size % alignment !== 0 || offset + size > bytes.byteLength)
            throw new MachoFormatIssue("malformed", "load command ".concat(index, " at offset ").concat(offset, " has invalid cmdsize ").concat(size));
        var body = bytes.subarray(offset, offset + size);
        decodeCommand(command, body, index, slice);
        offset += size;
    }
    if (offset !== bytes.byteLength)
        throw new MachoFormatIssue("malformed", "load commands declare ".concat(header.commandCount, " commands but sizeofcmds holds ").concat(bytes.byteLength, " bytes"));
    return slice;
};
var decodeCommand = function (command, body, index, slice) {
    if (command === LC_ID_DYLIB) {
        slice.install_name = commandString(body, 24, index);
        return;
    }
    if (command === LC_RPATH) {
        slice.rpaths.push(commandString(body, 12, index));
        return;
    }
    if (command === LC_DYLD_ENVIRONMENT) {
        slice.dyld_environment.push(commandString(body, 12, index));
        return;
    }
    if (command === LC_CODE_SIGNATURE) {
        // linkedit_data_command: cmd, cmdsize, dataoff, datasize.
        if (body.byteLength < 16)
            throw new MachoFormatIssue("malformed", "load command ".concat(index, " is too short for LC_CODE_SIGNATURE"));
        slice.code_signature_present = true;
        return;
    }
    if (command === LC_BUILD_VERSION) {
        if (body.byteLength < 24)
            throw new MachoFormatIssue("malformed", "load command ".concat(index, " is too short for LC_BUILD_VERSION"));
        var view = viewOf(body);
        var toolCount = view.getUint32(20, true);
        if (toolCount > Math.floor((body.byteLength - 24) / 8))
            throw new MachoFormatIssue("malformed", "load command ".concat(index, " LC_BUILD_VERSION tool records exceed cmdsize"));
        var platform = view.getUint32(8, true);
        slice.platforms.push(platform);
        return;
    }
    var legacyPlatform = legacyVersionMinPlatform(command, slice.cpu_type);
    if (legacyPlatform !== undefined) {
        if (body.byteLength < 16)
            throw new MachoFormatIssue("malformed", "load command ".concat(index, " is too short for a version-min command"));
        slice.platforms.push(legacyPlatform);
        return;
    }
    var name = DEPENDENCY_COMMANDS.get(command);
    if (name !== undefined)
        slice.dependencies.push(decodeDependency(name, body, index));
};
var decodeDependency = function (command, body, index) {
    if (body.byteLength < 24)
        throw new MachoFormatIssue("malformed", "load command ".concat(index, " is too short for a dylib command"));
    var view = viewOf(body);
    var nameOffset = view.getUint32(8, true);
    var usesFlags = nameOffset === 28 &&
        body.byteLength >= 28 &&
        view.getUint32(12, true) === DYLIB_USE_MARKER;
    var flags = usesFlags ? view.getUint32(24, true) : 0;
    return {
        command: command,
        encoding: usesFlags ? "dylib_use_command" : "dylib_command",
        install_name: commandString(body, usesFlags ? 28 : 24, index),
        weak: command === "LC_LOAD_WEAK_DYLIB" || (flags & DYLIB_USE_WEAK_LINK) !== 0,
        upward: command === "LC_LOAD_UPWARD_DYLIB" || (flags & DYLIB_USE_UPWARD) !== 0,
        reexport: command === "LC_REEXPORT_DYLIB" || (flags & DYLIB_USE_REEXPORT) !== 0,
        delayed_init: (flags & DYLIB_USE_DELAYED_INIT) !== 0,
        current_version: version(view.getUint32(16, true)),
        compatibility_version: version(view.getUint32(20, true)),
    };
};
/** NUL-terminated UTF-8 string at a `lc_str` offset inside one command. */
var commandString = function (body, minimumOffset, index) {
    if (body.byteLength < 12)
        throw new MachoFormatIssue("malformed", "load command ".concat(index, " is too short to hold a string offset"));
    var offset = viewOf(body).getUint32(8, true);
    if (offset < minimumOffset || offset >= body.byteLength)
        throw new MachoFormatIssue("malformed", "load command ".concat(index, " has string offset ").concat(offset, " outside the command"));
    var end = body.indexOf(0, offset);
    if (end < 0)
        throw new MachoFormatIssue("malformed", "load command ".concat(index, " has an unterminated string"));
    try {
        // lc_str contains name/path data, so a leading U+FEFF is part of its identity.
        return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(body.subarray(offset, end));
    }
    catch (_a) {
        throw new MachoFormatIssue("malformed", "load command ".concat(index, " has a string that is not UTF-8"));
    }
};
var readExact = function (readAt, offset, length, label) { return __awaiter(void 0, void 0, void 0, function () {
    var bytes;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, readAt(offset, length)];
            case 1:
                bytes = _a.sent();
                if (bytes.byteLength < length)
                    throw new MachoFormatIssue("malformed", "".concat(label, " is truncated"));
                return [2 /*return*/, bytes];
        }
    });
}); };
var CPU_ARCH_ABI64 = 0x01000000;
var CPU_ARCH_ABI64_32 = 0x02000000;
var CPU_TYPE_X86 = 7;
var CPU_TYPE_ARM = 12;
var CPU_SUBTYPE_ARM64E = 2;
var CPU_SUBTYPE_ARM64E_X1 = 12;
var CPU_SUBTYPE_X86_64_H = 8;
var architectureName = function (cpuType, cpuSubtype) {
    var subtype = (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(cpuSubtype);
    if (cpuType === (CPU_TYPE_ARM | CPU_ARCH_ABI64))
        // Both pointer-authentication subtypes belong to the arm64e family.
        return subtype === CPU_SUBTYPE_ARM64E || subtype === CPU_SUBTYPE_ARM64E_X1
            ? "arm64e"
            : "arm64";
    if (cpuType === (CPU_TYPE_ARM | CPU_ARCH_ABI64_32))
        return "arm64_32";
    if (cpuType === (CPU_TYPE_X86 | CPU_ARCH_ABI64))
        return subtype === CPU_SUBTYPE_X86_64_H ? "x86_64h" : "x86_64";
    if (cpuType === CPU_TYPE_X86)
        return "i386";
    if (cpuType === CPU_TYPE_ARM)
        return "arm";
    return "cpu-".concat(cpuType.toString(16));
};
var fileTypeName = function (fileType) {
    return fileType === 2
        ? "execute"
        : fileType === 6
            ? "dylib"
            : fileType === 8
                ? "bundle"
                : "other";
};
var version = function (value) {
    return "".concat(value >>> 16, ".").concat((value >>> 8) & 0xff, ".").concat(value & 0xff);
};
var swap = function (value) {
    return (((value & 0xff) << 24) |
        ((value & 0xff00) << 8) |
        ((value >>> 8) & 0xff00) |
        (value >>> 24)) >>>
        0;
};
var viewOf = function (bytes) {
    return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
};
