"use strict";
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
exports.parseOtoolLoadCommands = void 0;
var DYLIB_COMMANDS = new Set([
    "LC_ID_DYLIB",
    "LC_LOAD_DYLIB",
    "LC_LOAD_WEAK_DYLIB",
    "LC_REEXPORT_DYLIB",
    "LC_LAZY_LOAD_DYLIB",
    "LC_LOAD_UPWARD_DYLIB",
]);
var DYLIB_FIELDS = [
    "cmd",
    "cmdsize",
    "name",
    "current version",
    "compatibility version",
];
// otool prints options for dylib_use_command and a timestamp for dylib_command.
var DYLIB_ENCODING_FIELDS = ["time stamp", "options"];
var EMPTY_VALUE_FIELDS = new Set(["options", "segname", "sectname"]);
/**
 * Non-verbose otool prints LC_BUILD_VERSION platform and tool codes as
 * numbers. Name the codes declared in the SDK's <mach-o/loader.h>, without
 * the PLATFORM_/TOOL_ prefix, so build metadata uses the same symbolic style
 * as LC_VERSION_MIN_* platforms. Unknown codes keep their printed value.
 */
var BUILD_PLATFORM_NAMES = new Map([
    ["1", "MACOS"],
    ["2", "IOS"],
    ["3", "TVOS"],
    ["4", "WATCHOS"],
    ["5", "BRIDGEOS"],
    ["6", "MACCATALYST"],
    ["7", "IOSSIMULATOR"],
    ["8", "TVOSSIMULATOR"],
    ["9", "WATCHOSSIMULATOR"],
    ["10", "DRIVERKIT"],
    ["11", "VISIONOS"],
    ["12", "VISIONOSSIMULATOR"],
    ["13", "FIRMWARE"],
    ["14", "SEPOS"],
    ["15", "MACOS_EXCLAVECORE"],
    ["16", "MACOS_EXCLAVEKIT"],
    ["17", "IOS_EXCLAVECORE"],
    ["18", "IOS_EXCLAVEKIT"],
    ["19", "TVOS_EXCLAVECORE"],
    ["20", "TVOS_EXCLAVEKIT"],
    ["21", "WATCHOS_EXCLAVECORE"],
    ["22", "WATCHOS_EXCLAVEKIT"],
    ["23", "VISIONOS_EXCLAVECORE"],
    ["24", "VISIONOS_EXCLAVEKIT"],
]);
var BUILD_TOOL_NAMES = new Map([
    ["1", "CLANG"],
    ["2", "SWIFT"],
    ["3", "LD"],
    ["4", "LLD"],
    ["1024", "METAL"],
    ["1025", "AIRLLD"],
    ["1026", "AIRNT"],
    ["1027", "AIRNT_PLUGIN"],
    ["1028", "AIRPACK"],
    ["1031", "GPUARCHIVER"],
    ["1032", "METAL_FRAMEWORK"],
]);
var buildCodeName = function (names, value) { var _a; return (value === null ? null : ((_a = names.get(value)) !== null && _a !== void 0 ? _a : value)); };
/**
 * otool emits LF, but a capture replayed from another host or toolchain can
 * carry CRLF. The section/command boundaries below match a bare `\n`, so a
 * stray `\r` would swallow the terminator and silently empty `sections` while
 * leaking section fields into the command. Normalizing once at the boundary
 * keeps every parser below working on one line ending.
 */
var normalizeLineEndings = function (output) {
    return output.replaceAll("\r\n", "\n");
};
/** Parse stable fields from `otool -l`, preserving unknown command fields. */
var parseOtoolLoadCommands = function (raw) {
    var _a, _b;
    var output = normalizeLineEndings(raw);
    var header = parseHeader(output);
    if (header === undefined)
        throw new TypeError("otool output is missing the Mach header");
    var state = createLoadCommandState(header.flags);
    for (var _i = 0, _c = output.split(/(?=^Load command \d+$)/mu); _i < _c.length; _i++) {
        var block = _c[_i];
        parseLoadCommand(block, state);
    }
    validateLoadCommandFraming(header, state.commands);
    return {
        wordSize: (_b = WORD_SIZES.get((_a = header.magic) !== null && _a !== void 0 ? _a : "")) !== null && _b !== void 0 ? _b : null,
        endian: header.cpuType === null ? null : cpuEndian(header.cpuType),
        fileType: header.fileType,
        flags: __spreadArray([], state.flags, true).sort(),
        uuid: state.uuid,
        commands: state.commands,
        segments: state.segments,
        dependencies: state.dependencies,
        entrypoints: state.entrypoints,
        builds: state.builds,
    };
};
exports.parseOtoolLoadCommands = parseOtoolLoadCommands;
/** otool prints the selected slice's magic in host order, symbolic with -v. */
var WORD_SIZES = new Map([
    ["0xfeedface", 32],
    ["0xfeedfacf", 64],
    ["MH_MAGIC", 32],
    ["MH_MAGIC_64", 64],
]);
/** Mach-O byte order by CPU family, ignoring the ABI bits; others stay unknown. */
var cpuEndian = function (cpuType) {
    var family = cpuType & 0x00ffffff;
    if (family === 7 || family === 12)
        return "little";
    return family === 18 ? "big" : null;
};
var parseHeader = function (output) {
    var _a, _b, _c;
    var lines = output.split(/\r?\n/u).map(function (line) { return line.trim(); });
    var columnsLine = lines.findIndex(function (line) { return /(?:^|\s)magic\s/u.test(line); });
    if (columnsLine < 0)
        return undefined;
    var columns = (_a = lines[columnsLine]) === null || _a === void 0 ? void 0 : _a.split(/\s+/u);
    var dataLine = lines.slice(columnsLine + 1).find(function (line) { return line.length > 0; });
    var values = dataLine === null || dataLine === void 0 ? void 0 : dataLine.split(/\s+/u);
    if (columns === undefined || values === undefined)
        return undefined;
    var commandCount = headerValue(columns, values, "ncmds");
    var commandBytes = headerValue(columns, values, "sizeofcmds");
    if (commandCount === null || commandBytes === null)
        throw new TypeError("otool Mach header is missing valid command framing");
    var fileTypeIndex = columns.indexOf("filetype");
    var flagsIndex = columns.indexOf("flags");
    var complete = values.length >= columns.length;
    var fileTypeValueIndex = flagsIndex >= 0 && fileTypeIndex > flagsIndex
        ? values.length - (columns.length - fileTypeIndex)
        : fileTypeIndex;
    var flagsEnd = flagsIndex >= 0 ? values.length - (columns.length - flagsIndex - 1) : 0;
    var magicIndex = columns.indexOf("magic");
    return {
        magic: magicIndex < 0 ? null : ((_b = values[magicIndex]) !== null && _b !== void 0 ? _b : null),
        cpuType: headerValue(columns, values, "cputype"),
        commandCount: commandCount,
        commandBytes: commandBytes,
        fileType: complete && fileTypeValueIndex >= 0 && fileTypeValueIndex < values.length
            ? ((_c = values[fileTypeValueIndex]) !== null && _c !== void 0 ? _c : null)
            : null,
        flags: !complete || flagsIndex < 0 || flagsIndex >= flagsEnd
            ? []
            : values
                .slice(flagsIndex, flagsEnd)
                .filter(function (value) { return value.length > 0; }),
    };
};
var headerValue = function (columns, values, name) {
    var index = columns.indexOf(name);
    if (index < 0)
        return null;
    var flagsIndex = columns.indexOf("flags");
    var valueIndex = flagsIndex >= 0 && index > flagsIndex
        ? values.length - (columns.length - index)
        : index;
    var value = values[valueIndex];
    return value === undefined ? null : numeric(value);
};
var validateLoadCommandFraming = function (header, commands) {
    if (commands.length !== header.commandCount)
        throw new TypeError("otool load-command count does not match the Mach header");
    var totalBytes = 0;
    for (var _i = 0, _a = commands.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], expectedIndex = _b[0], command = _b[1];
        var size = numberField(command.fields, "cmdsize");
        if (command.index !== expectedIndex || size === null || size < 8)
            throw new TypeError("otool load-command sequence or size is invalid");
        totalBytes += size;
        if (!Number.isSafeInteger(totalBytes))
            throw new TypeError("otool load-command byte count is unsafe");
    }
    if (totalBytes !== header.commandBytes)
        throw new TypeError("otool load-command sizes do not match the Mach header");
};
var createLoadCommandState = function (headerFlags) { return ({
    commands: [],
    segments: [],
    dependencies: [],
    entrypoints: [],
    builds: [],
    uuid: null,
    flags: new Set(headerFlags !== null && headerFlags !== void 0 ? headerFlags : []),
}); };
var parseLoadCommand = function (block, state) {
    var _a, _b;
    var indexText = (_a = /^Load command (\d+)/u.exec(block)) === null || _a === void 0 ? void 0 : _a[1];
    if (indexText === undefined)
        return;
    var index = Number(indexText);
    if (!Number.isSafeInteger(index))
        throw new TypeError("otool load-command index is unsafe");
    var header = (_b = block.split(/\n\s*Section\n/u)[0]) !== null && _b !== void 0 ? _b : block;
    var parsed = parseFields(header);
    var fields = parsed.values;
    var kind = stringField(fields, "cmd");
    if (kind === null)
        throw new TypeError("otool load command is missing cmd");
    for (var _i = 0, _c = scalarFields(kind); _i < _c.length; _i++) {
        var key = _c[_i];
        requireUniqueField(parsed, key);
    }
    if (DYLIB_COMMANDS.has(kind))
        validateDylibCommandLines(parsed);
    if (kind === "LC_LINKER_OPTION")
        validateLinkerOptionLines(parsed);
    state.commands.push({
        index: index,
        kind: kind,
        fields: fields,
    });
    collectUuid(kind, fields, state);
    collectEntrypoint(kind, fields, state);
    collectBuild(kind, block, fields, state);
    collectDependency(kind, fields, state);
    collectSegment(kind, block, fields, state);
};
var validateDylibCommandLines = function (parsed) {
    var encodingFields = DYLIB_ENCODING_FIELDS.filter(function (key) {
        return parsed.rows.some(function (field) { return (field === null || field === void 0 ? void 0 : field[0]) === key; });
    });
    if (encodingFields.length !== 1)
        throw new TypeError("otool dylib command must contain timestamp or options");
    for (var _i = 0, encodingFields_1 = encodingFields; _i < encodingFields_1.length; _i++) {
        var key = encodingFields_1[_i];
        requireUniqueField(parsed, key);
    }
    var allowed = new Set(__spreadArray(__spreadArray([], DYLIB_FIELDS, true), DYLIB_ENCODING_FIELDS, true));
    for (var _a = 0, _b = parsed.rows; _a < _b.length; _a++) {
        var field = _b[_a];
        var key = field === null || field === void 0 ? void 0 : field[0];
        if (key === undefined || !allowed.has(key))
            throw new TypeError("otool dylib command contains ambiguous multiline text");
    }
};
/** Each declared option appears once, in order, as `string #1..count`. */
var validateLinkerOptionLines = function (parsed) {
    var count = numberField(parsed.values, "count");
    var labels = parsed.rows
        .map(function (field) { return field === null || field === void 0 ? void 0 : field[0]; })
        .filter(function (key) { return key !== "cmd" && key !== "cmdsize" && key !== "count"; });
    if (count === null ||
        labels.length !== count ||
        labels.some(function (key, index) { return key !== "string #".concat(String(index + 1)); }))
        throw new TypeError("otool linker-option strings do not match count");
};
var scalarFields = function (kind) {
    var common = ["cmd", "cmdsize"];
    if (DYLIB_COMMANDS.has(kind))
        return DYLIB_FIELDS;
    if (kind === "LC_LINKER_OPTION")
        return __spreadArray(__spreadArray([], common, true), ["count"], false);
    if (kind === "LC_LOAD_DYLINKER" || kind === "LC_ID_DYLINKER")
        return __spreadArray(__spreadArray([], common, true), ["name"], false);
    if (kind === "LC_UUID")
        return __spreadArray(__spreadArray([], common, true), ["uuid"], false);
    if (kind === "LC_MAIN")
        return __spreadArray(__spreadArray([], common, true), ["entryoff"], false);
    if (kind === "LC_BUILD_VERSION")
        return __spreadArray(__spreadArray([], common, true), ["platform", "minos", "sdk", "ntools"], false);
    if (kind.startsWith("LC_VERSION_MIN_"))
        return __spreadArray(__spreadArray([], common, true), ["version", "sdk"], false);
    if (kind === "LC_SEGMENT" || kind === "LC_SEGMENT_64")
        return __spreadArray(__spreadArray([], common, true), [
            "segname",
            "vmaddr",
            "vmsize",
            "fileoff",
            "filesize",
            "maxprot",
            "initprot",
            "nsects",
            "flags",
        ], false);
    return common;
};
var collectUuid = function (kind, fields, state) {
    var _a;
    if (kind === "LC_UUID")
        state.uuid = (_a = stringField(fields, "uuid")) !== null && _a !== void 0 ? _a : state.uuid;
};
var collectEntrypoint = function (kind, fields, state) {
    if (kind !== "LC_MAIN")
        return;
    var entry = numberField(fields, "entryoff");
    if (entry !== null)
        state.entrypoints.push({ file_offset: entry });
};
var collectBuild = function (kind, block, fields, state) {
    if (kind === "LC_BUILD_VERSION") {
        var tools = parseBuildTools(block);
        if (numberField(fields, "ntools") !== tools.length)
            throw new TypeError("otool build-tool count does not match ntools");
        state.builds.push({
            platform: buildCodeName(BUILD_PLATFORM_NAMES, stringField(fields, "platform")),
            minimum_os: stringField(fields, "minos"),
            sdk: stringField(fields, "sdk"),
            tools: tools,
        });
        return;
    }
    if (kind.startsWith("LC_VERSION_MIN_"))
        state.builds.push({
            platform: kind.slice("LC_VERSION_MIN_".length) || null,
            minimum_os: stringField(fields, "version"),
            sdk: stringField(fields, "sdk"),
            tools: [],
        });
};
var collectDependency = function (kind, fields, state) {
    // LC_ID_DYLIB names this image itself; it stays a raw load command only.
    if (!DYLIB_COMMANDS.has(kind) || kind === "LC_ID_DYLIB")
        return;
    state.dependencies.push({
        path: stripOffsetSuffix(stringField(fields, "name")),
        kind: kind,
        current_version: stringField(fields, "current version"),
        compatibility_version: stringField(fields, "compatibility version"),
    });
};
var collectSegment = function (kind, block, fields, state) {
    if (kind !== "LC_SEGMENT" && kind !== "LC_SEGMENT_64")
        return;
    var segment = parseSegment(block, fields);
    if (numberField(fields, "nsects") !== segment.sections.length)
        throw new TypeError("otool segment section count does not match its sections");
    state.segments.push(segment);
};
/**
 * A key otool prints more than once, such as each LC_BUILD_VERSION tool, is
 * labeled `key #n` in print order so no row overwrites another. Linker-option
 * strings keep otool's own `string #n` label at every count.
 */
var parseFields = function (block) {
    var _a, _b, _c, _d;
    var rows = [];
    for (var _i = 0, _e = block.split(/\r?\n/u).slice(1); _i < _e.length; _i++) {
        var rawLine = _e[_i];
        if (rawLine.trim().length > 0)
            rows.push(parseField(rawLine));
    }
    var occurrences = new Map();
    for (var _f = 0, rows_1 = rows; _f < rows_1.length; _f++) {
        var field = rows_1[_f];
        if (field !== undefined)
            occurrences.set(field[0], ((_a = occurrences.get(field[0])) !== null && _a !== void 0 ? _a : 0) + 1);
    }
    var fields = {};
    var ordinals = new Map();
    for (var _g = 0, rows_2 = rows; _g < rows_2.length; _g++) {
        var field = rows_2[_g];
        if (field === undefined)
            continue;
        var key = field[0], value = field[1];
        var ordinal = ((_b = ordinals.get(key)) !== null && _b !== void 0 ? _b : 0) + 1;
        ordinals.set(key, ordinal);
        var label = ((_c = occurrences.get(key)) !== null && _c !== void 0 ? _c : 0) > 1 ? "".concat(key, " #").concat(String(ordinal)) : key;
        fields[label] = TEXT_FIELDS.test(key) ? value : ((_d = numeric(value)) !== null && _d !== void 0 ? _d : value);
    }
    return { values: fields, rows: rows };
};
/** Names and linker options are text even when they look numeric. */
var TEXT_FIELDS = /^(?:segname|sectname|string #\d+)$/u;
var parseField = function (rawLine) {
    var _a, _b, _c;
    // otool prints each linker option as `string #n <option>`; keep the option
    // exactly, including surrounding spaces, under otool's ordinal label.
    var option = /^\s*(string #[1-9]\d*)(?: (.*))?$/u.exec(rawLine);
    if ((option === null || option === void 0 ? void 0 : option[1]) !== undefined)
        return [option[1], (_a = option[2]) !== null && _a !== void 0 ? _a : ""];
    var line = rawLine.trim();
    // Match time stamp as a whole without swallowing `name stamp plugin.dylib`.
    var match = /^((?:time stamp)|\S+(?:\s+version)?)(?:\s+(.+))?$/u.exec(line);
    return (match === null || match === void 0 ? void 0 : match[1]) === undefined
        ? undefined
        : [match[1], (_c = (_b = match[2]) === null || _b === void 0 ? void 0 : _b.trim()) !== null && _c !== void 0 ? _c : ""];
};
var requireUniqueField = function (parsed, key) {
    var matches = parsed.rows.filter(function (field) { return (field === null || field === void 0 ? void 0 : field[0]) === key; });
    var field = matches[0];
    if (matches.length !== 1 || field === undefined)
        throw new TypeError("otool field ".concat(key, " is missing or repeated"));
    // Only options and fixed-width Mach-O names may legitimately be empty.
    if (field[1] === "" && !EMPTY_VALUE_FIELDS.has(key))
        throw new TypeError("otool field ".concat(key, " has no value"));
};
var parseSegment = function (block, fields) { return ({
    name: machoName(fields, "segname"),
    vm_address: hexField(fields, "vmaddr"),
    vm_size: numberField(fields, "vmsize"),
    file_offset: numberField(fields, "fileoff"),
    file_size: numberField(fields, "filesize"),
    maximum_permissions: permissions(stringField(fields, "maxprot")),
    initial_permissions: permissions(stringField(fields, "initprot")),
    sections: parseSections(block),
}); };
var parseSections = function (block) {
    return block
        .split(/(?=\n\s*Section\n)/u)
        .slice(1)
        .map(function (sectionBlock) {
        var _a;
        var parsed = parseFields("Section".concat(sectionBlock));
        var fields = parsed.values;
        for (var _i = 0, _b = [
            "sectname",
            "segname",
            "addr",
            "size",
            "offset",
            "align",
            "flags",
        ]; _i < _b.length; _i++) {
            var key = _b[_i];
            requireUniqueField(parsed, key);
        }
        return {
            segment: machoName(fields, "segname"),
            name: machoName(fields, "sectname"),
            address: hexField(fields, "addr"),
            size: numberField(fields, "size"),
            file_offset: numberField(fields, "offset"),
            alignment: sectionAlignment(stringField(fields, "align")),
            flags: ((_a = stringField(fields, "flags")) !== null && _a !== void 0 ? _a : "")
                .split(/\s+/u)
                .filter(function (flag) { return flag.length > 0; }),
        };
    });
};
var parseBuildTools = function (block) {
    var _a, _b, _c, _d, _e;
    var tools = [];
    var lines = block.split(/\r?\n/u).map(function (line) { return line.trim(); });
    for (var index = 0; index < lines.length - 1; index += 1) {
        var tool = (_b = /^tool\s+(.+)$/u.exec((_a = lines[index]) !== null && _a !== void 0 ? _a : "")) === null || _b === void 0 ? void 0 : _b[1];
        var version = (_d = /^version\s+(.+)$/u.exec((_c = lines[index + 1]) !== null && _c !== void 0 ? _c : "")) === null || _d === void 0 ? void 0 : _d[1];
        if (tool !== undefined && version !== undefined)
            tools.push({ name: (_e = BUILD_TOOL_NAMES.get(tool)) !== null && _e !== void 0 ? _e : tool, version: version });
    }
    return tools;
};
var permissions = function (raw) {
    if (raw === null)
        return { read: null, write: null, execute: null, raw: null };
    var numericValue = numeric(raw);
    if (numericValue !== null)
        return {
            read: (numericValue & 1) !== 0,
            write: (numericValue & 2) !== 0,
            execute: (numericValue & 4) !== 0,
            raw: raw,
        };
    if (/^[r-][w-][x-]$/u.test(raw))
        return {
            read: raw[0] === "r",
            write: raw[1] === "w",
            execute: raw[2] === "x",
            raw: raw,
        };
    return { read: null, write: null, execute: null, raw: raw };
};
/** A whole decimal or hexadecimal integer literal, with no surrounding text. */
var NUMERIC_PATTERN = /^(?:0x[a-fA-F0-9]+|\d+)$/u;
var numeric = function (value) {
    if (!NUMERIC_PATTERN.test(value))
        return null;
    var parsed = Number.parseInt(value, value.startsWith("0x") ? 16 : 10);
    return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : null;
};
/**
 * A Mach-O segment or section name exactly as observed. Object files place
 * every section in one unnamed segment, so the empty name is a source value.
 */
var machoName = function (fields, key) {
    var name = stringField(fields, key);
    if (name === null)
        throw new TypeError("otool field ".concat(key, " is missing"));
    return name;
};
var stringField = function (fields, name) {
    var value = fields[name];
    return typeof value === "string"
        ? value
        : value === undefined || value === null
            ? null
            : String(value);
};
var numberField = function (fields, name) {
    var value = fields[name];
    return typeof value === "number"
        ? value
        : typeof value === "string"
            ? numeric(value)
            : null;
};
var hexField = function (fields, name) {
    var value = stringField(fields, name);
    if (value === null || !NUMERIC_PATTERN.test(value))
        return null;
    return "0x".concat(BigInt(value).toString(16));
};
var stripOffsetSuffix = function (value) { var _a; return (_a = value === null || value === void 0 ? void 0 : value.replace(/\s+\(offset\s+\d+\)$/u, "")) !== null && _a !== void 0 ? _a : "unknown"; };
var sectionAlignment = function (raw) {
    var _a, _b;
    if (raw === null)
        return null;
    var exponent = numeric((_b = (_a = /^2\^(\d+)(?:\s+\(\d+\))?$/u.exec(raw)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : raw);
    return exponent === null || exponent > 52 ? null : Math.pow(2, exponent);
};
