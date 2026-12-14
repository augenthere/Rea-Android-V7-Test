"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLipoOutput = void 0;
var zod_1 = require("zod");
var machoCpuIdentity_js_1 = require("../../domain/apple/machoCpuIdentity.js");
var architectureSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    cpu_type: zod_1.z.string().nullable(),
    cpu_subtype: zod_1.z.string().nullable(),
    cpu_type_code: zod_1.z.number().int().nonnegative().nullable(),
    cpu_subtype_code: zod_1.z.number().int().nonnegative().nullable(),
    cpu_subtype_base: zod_1.z.number().int().nonnegative().nullable(),
    capabilities: zod_1.z.string().nullable(),
    file_offset: zod_1.z.number().int().min(0).nullable(),
    size: zod_1.z.number().int().min(0).nullable(),
    alignment: zod_1.z.number().int().min(0).nullable(),
});
/** Parse `lipo -detailed_info` framing and deterministic slice metadata. */
var parseLipoOutput = function (output, operandPath) {
    var _a;
    // The echoed FAT operand is one value, even when its pathname contains lines.
    if (operandPath !== undefined) {
        var header = "Fat header in: ".concat(operandPath);
        if (output.startsWith(header)) {
            if (output.startsWith("\r\n", header.length))
                output = output.slice(header.length + 2);
            else if (output.startsWith("\n", header.length))
                output = output.slice(header.length + 1);
        }
    }
    // lipo echoes a thin file's pathname verbatim, including embedded newlines.
    // Match its final architecture field before splitting records into lines.
    var thinArchitecture = (_a = /(?:^|\r?\n)Non-fat file:[\s\S]* is architecture: ([^\s]+)\s*$/u.exec(output)) === null || _a === void 0 ? void 0 : _a[1];
    if (thinArchitecture !== undefined)
        return {
            format: "thin",
            architectures: [
                architectureSchema.parse({
                    name: thinArchitecture,
                    cpu_type: null,
                    cpu_subtype: null,
                    cpu_type_code: null,
                    cpu_subtype_code: null,
                    cpu_subtype_base: null,
                    capabilities: null,
                    file_offset: null,
                    size: null,
                    alignment: null,
                }),
            ],
        };
    var architectures = [];
    var current;
    var flush = function () {
        var _a, _b, _c, _d, _e;
        if (current === undefined)
            return;
        var name = (_a = current.architecture) !== null && _a !== void 0 ? _a : current["Non-fat file"];
        if (name !== undefined)
            architectures.push(architectureSchema.parse({
                name: name.includes(" is architecture: ")
                    ? ((_b = name.split(" is architecture: ").at(-1)) !== null && _b !== void 0 ? _b : name)
                    : name,
                cpu_type: (_c = current.cputype) !== null && _c !== void 0 ? _c : null,
                cpu_subtype: (_d = current.cpusubtype) !== null && _d !== void 0 ? _d : null,
                cpu_type_code: cpuTypeCode(current.cputype),
                cpu_subtype_code: cpuSubtypeCode(current.cpusubtype, current.capabilities),
                cpu_subtype_base: cpuSubtypeBase(current.cpusubtype),
                capabilities: (_e = current.capabilities) !== null && _e !== void 0 ? _e : null,
                file_offset: integer(current.offset),
                size: integer(current.size),
                alignment: alignment(current.align),
            }));
        current = undefined;
    };
    for (var _i = 0, _b = output.split(/\r?\n/u); _i < _b.length; _i++) {
        var rawLine = _b[_i];
        var line = rawLine.trim();
        if (line.startsWith("Non-fat file:")) {
            flush();
            current = { "Non-fat file": line };
            continue;
        }
        if (line.startsWith("architecture ")) {
            flush();
            current = { architecture: line.slice("architecture ".length).trim() };
            continue;
        }
        var match = /^(cputype|cpusubtype|capabilities|offset|size|align)\s+(.+)$/u.exec(line);
        if ((match === null || match === void 0 ? void 0 : match[1]) !== undefined && match[2] !== undefined) {
            current !== null && current !== void 0 ? current : (current = {});
            current[match[1]] = match[2].trim();
        }
    }
    flush();
    if (architectures.length === 0)
        throw new TypeError("lipo output contained no architectures");
    return { format: "fat", architectures: architectures };
};
exports.parseLipoOutput = parseLipoOutput;
var integer = function (value) {
    if (value === undefined || !/^\d+$/u.test(value))
        return null;
    var parsed = Number.parseInt(value, 10);
    return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : null;
};
var CPU_TYPES = {
    CPU_TYPE_X86: 7,
    CPU_TYPE_X86_64: 0x01000007,
    CPU_TYPE_ARM: 12,
    CPU_TYPE_ARM64: 0x0100000c,
    CPU_TYPE_ARM64_32: 0x0200000c,
    CPU_TYPE_POWERPC: 18,
    CPU_TYPE_POWERPC64: 0x01000012,
};
var CPU_SUBTYPES = {
    CPU_SUBTYPE_X86_ALL: 3,
    CPU_SUBTYPE_X86_64_ALL: 3,
    CPU_SUBTYPE_X86_64_H: 8,
    CPU_SUBTYPE_ARM64_ALL: 0,
    CPU_SUBTYPE_ARM64_V8: 1,
    CPU_SUBTYPE_ARM64E: 2,
    CPU_SUBTYPE_ARM64_32_ALL: 0,
    CPU_SUBTYPE_ARM64_32_V8: 1,
    CPU_SUBTYPE_ARM_V7: 9,
    CPU_SUBTYPE_ARM_V7S: 11,
    CPU_SUBTYPE_ARM_V7K: 12,
    CPU_SUBTYPE_POWERPC_ALL: 0,
    CPU_SUBTYPE_POWERPC_970: 100,
};
/** Normalize known lipo names while retaining the producer's original text. */
var cpuTypeCode = function (value) {
    var _a;
    if (value === undefined)
        return null;
    var numeric = unsigned32(value);
    return (_a = numeric !== null && numeric !== void 0 ? numeric : CPU_TYPES[value]) !== null && _a !== void 0 ? _a : null;
};
/** Normalize the subtype and its separately printed capability bits. */
var cpuSubtypeCode = function (value, capabilities) {
    var _a;
    if (value === undefined)
        return null;
    var numeric = unsigned32(value);
    if (numeric !== null)
        return numeric;
    var subtype = CPU_SUBTYPES[value];
    if (subtype === undefined)
        return null;
    if (value !== "CPU_SUBTYPE_ARM64E") {
        // Recent lipo prints an empty capabilities line, even for LIB64 slices.
        var bits = capabilityBits(capabilities);
        return bits === null ? null : ((bits << 24) | subtype) >>> 0;
    }
    var version = (_a = /PTR_AUTH_VERSION\s+USERSPACE\s+(\d+)/u.exec(capabilities !== null && capabilities !== void 0 ? capabilities : "")) === null || _a === void 0 ? void 0 : _a[1];
    if (version === undefined)
        return null;
    var parsedVersion = Number(version);
    if (!Number.isInteger(parsedVersion) ||
        parsedVersion < 0 ||
        parsedVersion > 15)
        return null;
    return (0x80000000 | (parsedVersion << 24) | subtype) >>> 0;
};
/** The subtype bits a lipo record names, without its capability byte. */
var cpuSubtypeBase = function (value) {
    var _a;
    if (value === undefined)
        return null;
    var subtype = (_a = unsigned32(value)) !== null && _a !== void 0 ? _a : CPU_SUBTYPES[value];
    return subtype === undefined ? null : (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(subtype);
};
/** lipo names the LIB64 capability and prints other capability bits in hex. */
var capabilityBits = function (capabilities) {
    var _a;
    if (capabilities === "CPU_SUBTYPE_LIB64")
        return 0x80;
    var bits = (_a = /^0x([\da-f]{1,2})$/iu.exec(capabilities !== null && capabilities !== void 0 ? capabilities : "")) === null || _a === void 0 ? void 0 : _a[1];
    return bits === undefined ? null : Number.parseInt(bits, 16);
};
var unsigned32 = function (value) {
    if (!/^(?:\d+|0x[\da-f]+)$/iu.test(value))
        return null;
    var parsed = Number(value);
    return Number.isInteger(parsed) && parsed >= 0 && parsed <= 0xffffffff
        ? parsed >>> 0
        : null;
};
var alignment = function (value) {
    if (value === undefined)
        return null;
    var exponent = /^2\^(\d+)(?: \((\d+)\))?$/u.exec(value);
    var powerText = exponent === null || exponent === void 0 ? void 0 : exponent[1];
    if (powerText !== undefined) {
        var power = Number.parseInt(powerText, 10);
        if (power > 52)
            return null;
        var alignment_1 = Math.pow(2, power);
        var reported = exponent === null || exponent === void 0 ? void 0 : exponent[2];
        return reported === undefined || integer(reported) === alignment_1
            ? alignment_1
            : null;
    }
    return integer(value);
};
