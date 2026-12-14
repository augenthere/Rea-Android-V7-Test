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
exports.architectureLocations = exports.inspectNativeMacho = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var nativeInspection_js_1 = require("../domain/native/nativeInspection.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var MachoArchitectureSelection_js_1 = require("./MachoArchitectureSelection.js");
var dyldInfo_js_1 = require("./parsers/dyldInfo.js");
var lipo_js_1 = require("./parsers/lipo.js");
var echoedPath_js_1 = require("./parsers/echoedPath.js");
var otool_js_1 = require("./parsers/otool.js");
var machoUuid_js_1 = require("./parsers/machoUuid.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var DISCOVERY_COMMANDS = [["lipo", ["-detailed_info"]]];
// llvm-nm's default dyld-info pass fakes up symbols the symbol table lacks
// from dyld metadata. It takes seconds on large apps (Keynote arm64: 5.8 s
// versus 0.01 s without it), and under -gU it can only add export-trie names.
var SYMBOL_TABLE_EXPORTS = ["nm", ["-gjU", "--no-dyldinfo"]];
var DYLD_INFO_EXPORTS = ["nm", ["-gjU"]];
var REQUIRED_SLICE_COMMANDS = [
    ["otool", ["-h", "-l"]],
    SYMBOL_TABLE_EXPORTS,
    ["dyld_info", ["-imports"]],
    ["dyld_info", ["-exports"]],
    ["dwarfdump", ["--uuid"]],
];
var OPTIONAL_VTOOL_COMMAND = ["vtool", ["-show-build"]];
var VTOOL_UNAVAILABLE_LIMITATION = "vtool is unavailable; build metadata is normalized from otool only.";
/** Inspect one Mach-O with the required native commands and normalized output. */
var inspectNativeMacho = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var captures, _i, DISCOVERY_COMMANDS_1, _a, tool, prefix, captured, lipo, _b, format, architectures, selection, selectedArchitecture, runSliceCommand, vtoolSelectsSlice, _c, required, optional, _d, required_1, captured, limitations, nmIndex, dyldExports, withDyldInfo, otool, load, selectedArchitectureName, containerOffset, normalized, result;
    var _e, _f, _g, _h;
    return __generator(this, function (_j) {
        switch (_j.label) {
            case 0:
                captures = [];
                _i = 0, DISCOVERY_COMMANDS_1 = DISCOVERY_COMMANDS;
                _j.label = 1;
            case 1:
                if (!(_i < DISCOVERY_COMMANDS_1.length)) return [3 /*break*/, 4];
                _a = DISCOVERY_COMMANDS_1[_i], tool = _a[0], prefix = _a[1];
                return [4 /*yield*/, context.run(tool, __spreadArray(__spreadArray([], prefix, true), [context.target.path], false), context.signal)];
            case 2:
                captured = _j.sent();
                if (!captured.ok)
                    return [2 /*return*/, (0, result_js_1.err)(captured.error)];
                captures.push(captured.value);
                _j.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4:
                lipo = captures.find(function (_a) {
                    var tool = _a.tool;
                    return tool === "lipo";
                });
                if (lipo === undefined)
                    throw new TypeError("Missing lipo capture");
                _b = (0, lipo_js_1.parseLipoOutput)(lipo.stdout, context.target.path), format = _b.format, architectures = _b.architectures;
                selection = selectArchitecture(context.target, architectures);
                if (selection.status === "absent")
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("inspect_macho", "lipo did not list ".concat(selection.architecture, "; refusing to read another slice")))];
                selectedArchitecture = selection.status === "selected" ? selection.architecture : null;
                runSliceCommand = function (_a) {
                    var tool = _a[0], prefix = _a[1];
                    return context.run(tool, __spreadArray(__spreadArray(__spreadArray([], prefix, true), selectedArchitectureArguments(tool, selectedArchitecture), true), [
                        context.target.path,
                    ], false), context.signal);
                };
                vtoolSelectsSlice = selectedArchitecture === null ||
                    !toolArchitectureName("vtool", selectedArchitecture).includes(".");
                return [4 /*yield*/, Promise.all([
                        Promise.all(REQUIRED_SLICE_COMMANDS.map(runSliceCommand)),
                        vtoolSelectsSlice ? runSliceCommand(OPTIONAL_VTOOL_COMMAND) : null,
                    ])];
            case 5:
                _c = _j.sent(), required = _c[0], optional = _c[1];
                for (_d = 0, required_1 = required; _d < required_1.length; _d++) {
                    captured = required_1[_d];
                    if (!captured.ok)
                        return [2 /*return*/, (0, result_js_1.err)(captured.error)];
                    captures.push(captured.value);
                }
                limitations = [];
                if (optional === null)
                    limitations.push("vtool cannot select the ".concat(selectedArchitecture, " slice; build metadata is normalized from otool only."));
                else if (optional.ok)
                    captures.push(optional.value);
                else if (optional.error._tag === "AnalysisCapabilityUnavailableError")
                    limitations.push(VTOOL_UNAVAILABLE_LIMITATION);
                else
                    return [2 /*return*/, (0, result_js_1.err)(optional.error)];
                nmIndex = captures.findIndex(function (_a) {
                    var tool = _a.tool;
                    return tool === "nm";
                });
                dyldExports = captures.filter(function (_a) {
                    var tool = _a.tool;
                    return tool === "dyld_info";
                })[1];
                if (nmIndex < 0 || dyldExports === undefined)
                    throw new TypeError("Missing nm or dyld_info export capture");
                if (!!namesEveryExport(captures[nmIndex].stdout, dyldExports)) return [3 /*break*/, 7];
                return [4 /*yield*/, runSliceCommand(DYLD_INFO_EXPORTS)];
            case 6:
                withDyldInfo = _j.sent();
                if (!withDyldInfo.ok)
                    return [2 /*return*/, (0, result_js_1.err)(withDyldInfo.error)];
                captures[nmIndex] = withDyldInfo.value;
                _j.label = 7;
            case 7:
                otool = captures.find(function (_a) {
                    var tool = _a.tool;
                    return tool === "otool";
                });
                if (otool === undefined)
                    throw new TypeError("Missing otool capture");
                try {
                    load = (0, otool_js_1.parseOtoolLoadCommands)(sliceOutput(otool));
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("inspect_macho", "Malformed otool load-command output", {
                            cause: cause,
                            capturedOutput: {
                                stdout: otool.stdout,
                                stderr: otool.stderr,
                                truncated: false,
                                stdout_bytes: otool.stdoutBytes,
                                stderr_bytes: otool.stderrBytes,
                                exit_code: otool.exitCode,
                                signal: otool.signal,
                            },
                        }))];
                }
                selectedArchitectureName = selectedArchitecture !== null && selectedArchitecture !== void 0 ? selectedArchitecture : (architectures.length === 1 ? ((_f = (_e = architectures[0]) === null || _e === void 0 ? void 0 : _e.name) !== null && _f !== void 0 ? _f : null) : null);
                containerOffset = selectedArchitectureName === null
                    ? undefined
                    : format === "thin"
                        ? 0
                        : ((_h = (_g = architectures.find(function (_a) {
                            var name = _a.name;
                            return name === selectedArchitectureName;
                        })) === null || _g === void 0 ? void 0 : _g.file_offset) !== null && _h !== void 0 ? _h : undefined);
                normalized = normalizeMacho(captures, context.invocation, limitations, load, architectures, context.target.path, {
                    name: selectedArchitectureName,
                    container_file_offset: containerOffset !== null && containerOffset !== void 0 ? containerOffset : null,
                });
                result = containerOffset === undefined
                    ? nativeInspection_js_1.inspectMachoSchema.parse(__assign(__assign({}, normalized), { limitations: __spreadArray(__spreadArray([], normalized.limitations, true), [
                            selectedArchitectureName === null
                                ? "The selected Mach-O slice is unknown; slice-based evidence locations are unavailable."
                                : "The selected Mach-O slice's container file offset was not observed; slice-based evidence locations are unavailable.",
                        ], false) }))
                    : normalized;
                return [2 /*return*/, (0, result_js_1.ok)({
                        result: jsonValue_js_1.jsonValueSchema.parse(result),
                        limitations: result.limitations,
                        locations: fileOffsetLocations(result, containerOffset),
                    })];
        }
    });
}); };
exports.inspectNativeMacho = inspectNativeMacho;
var normalizeMacho = function (captures, toInvocation, additionalLimitations, load, architectures, artifactPath, selectedArchitecture) {
    var _a, _b;
    var byTool = captureLookup(captures);
    var imports = (0, dyldInfo_js_1.parseDyldSymbols)(sliceOutput(byTool("dyld_info", 0)), "imports");
    var imageBase = (_b = (_a = load.segments.find(function (segment) { var _a; return segment.file_offset === 0 && ((_a = segment.file_size) !== null && _a !== void 0 ? _a : 0) > 0; })) === null || _a === void 0 ? void 0 : _a.vm_address) !== null && _b !== void 0 ? _b : null;
    var nmExports = parseNmExports(byTool("nm").stdout);
    var dyldExports = (0, dyldInfo_js_1.parseDyldSymbols)(sliceOutput(byTool("dyld_info", 1)), "exports", imageBase, new Set(nmExports.map(function (_a) {
        var name = _a.name;
        return name;
    })));
    var exports = uniqueSymbols(__spreadArray(__spreadArray([], dyldExports, true), nmExports, true));
    var dwarfdump = byTool("dwarfdump");
    var uuid = (0, machoUuid_js_1.reconcileMachoUuid)(load.commands, dwarfdump.stdout, artifactPath, selectedArchitecture.name === null
        ? null
        : {
            name: selectedArchitecture.name,
            dwarfdumpName: toolArchitectureName("dwarfdump", selectedArchitecture.name),
        });
    var provenance = captures.map(toInvocation);
    // A thread-state command carries the entrypoint in architecture-specific
    // register state, so an absent decoded offset means unknown, not absent.
    var threadEntrypoint = load.entrypoints.length === 0 &&
        load.commands.some(function (command) {
            return command.kind === "LC_UNIXTHREAD" || command.kind === "LC_THREAD";
        });
    var threadEntrypointLimitation = "Thread-state entrypoints (LC_UNIXTHREAD/LC_THREAD) are retained as raw load commands; file offsets are not derived.";
    var limitations = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        "Imports and exports combine dyld_info and nm; stripped or toolchain-hidden symbols may be absent."
    ], (captures.some(function (_a) {
        var tool = _a.tool;
        return tool === "vtool";
    })
        ? [
            "vtool output is retained as provenance but only otool build metadata is normalized.",
        ]
        : []), true), additionalLimitations, true), uuid.limitations, true), (threadEntrypoint ? [threadEntrypointLimitation] : []), true), (imageBase === null &&
        /^\s*offset\s+symbol\s*$/mu.test(sliceOutput(byTool("dyld_info", 1)))
        ? [
            "Export virtual addresses are unavailable because no file-backed image base was observed.",
        ]
        : []), true);
    return nativeInspection_js_1.inspectMachoSchema.parse({
        format: "mach-o",
        selected_architecture: selectedArchitecture,
        endian: load.endian,
        word_size: load.wordSize,
        file_type: load.fileType,
        flags: load.flags,
        uuid: uuid.value,
        entrypoints: covered(load.entrypoints, !threadEntrypoint, threadEntrypoint ? [threadEntrypointLimitation] : []),
        architectures: covered(architectures, true),
        build_metadata: covered(load.builds, true),
        load_commands: covered(load.commands, true),
        dependencies: covered(load.dependencies, true),
        imports: covered(imports, false, [
            "dyld_info textual imports may omit chained or toolchain-unsupported metadata.",
        ]),
        exports: covered(exports, false, __spreadArray([
            "Merged nm/dyld_info results may be incomplete for stripped binaries."
        ], (dyldExports.some(function (_a) {
            var sourceSymbol = _a.sourceSymbol;
            return sourceSymbol !== undefined;
        })
            ? [
                "Renamed re-exports are listed under their exported name; the source library's symbol name is not reported.",
            ]
            : []), true)),
        segments: covered(load.segments.map(function (segment) { return (__assign(__assign({}, segment), { sections: covered(segment.sections, true) })); }), true),
        provenance: provenance,
        limitations: limitations,
    });
};
/** Slice output without the echoed operand path, which can contain any text. */
var sliceOutput = function (capture) {
    return (0, echoedPath_js_1.withoutEchoedPathHeader)(capture.stdout, capture.arguments.at(-1));
};
var captureLookup = function (captures) {
    return function (tool, occurrence) {
        if (occurrence === void 0) { occurrence = 0; }
        var capture = captures.filter(function (item) { return item.tool === tool; })[occurrence];
        if (capture === undefined)
            throw new TypeError("Missing ".concat(tool, " capture"));
        return capture;
    };
};
/**
 * Whether every dyld_info export row names a symbol-table export. A row this
 * parser cannot read counts as uncovered, so an unfamiliar format falls back.
 */
var namesEveryExport = function (nmOutput, dyldExports) {
    var names = new Set(parseNmExports(nmOutput).map(function (_a) {
        var name = _a.name;
        return name;
    }));
    return sliceOutput(dyldExports)
        .split(/\r?\n/u)
        .every(function (rawLine, index) {
        var _a, _b;
        var line = rawLine.trim();
        if (line.length === 0 ||
            (index === 0 && line.endsWith(":")) ||
            /^-?exports:$/u.test(line) ||
            /^offset\s+symbol$/u.test(line))
            return true;
        var rows = (0, dyldInfo_js_1.parseDyldSymbols)(line, "exports", null, names);
        // The parser withholds a row only when nm names both of its readings.
        if (rows.length === 0)
            return names.has((_b = (_a = /^0x[\da-f]+\s+(.+)$/iu.exec(line)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : "");
        return rows.length === 1 && names.has(rows[0].name);
    });
};
var parseNmExports = function (output) {
    return output
        .split(/\r?\n/u)
        .filter(function (name) { return name.length > 0; })
        .map(function (name) { return ({
        name: name,
        address: null,
        weak: null,
        reexport: null,
        source: "nm",
    }); });
};
var covered = function (items, exhaustive, limitations) {
    if (limitations === void 0) { limitations = []; }
    return ({
        items: __spreadArray([], items, true),
        total: exhaustive ? items.length : null,
        exhaustive: exhaustive,
        limitations: __spreadArray([], limitations, true),
    });
};
var uniqueSymbols = function (items) {
    var unique = new Map();
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        if (!unique.has(item.name))
            unique.set(item.name, item);
    }
    return __spreadArray([], unique.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name);
    });
};
var fileOffsetLocations = function (macho, containerOffset) {
    var locations = (0, exports.architectureLocations)(macho.architectures.items);
    if (containerOffset === undefined)
        return locations;
    for (var _i = 0, _a = macho.entrypoints.items; _i < _a.length; _i++) {
        var entrypoint = _a[_i];
        locations.push({
            kind: "file-offset",
            offset: containerOffset + entrypoint.file_offset,
        });
    }
    for (var _b = 0, _c = macho.segments.items; _b < _c.length; _b++) {
        var segment = _c[_b];
        if (segment.file_offset === null ||
            segment.file_size === null ||
            segment.file_size === 0)
            continue;
        locations.push({
            kind: "file-offset-range",
            start: containerOffset + segment.file_offset,
            end: containerOffset + segment.file_offset + segment.file_size,
        });
    }
    return locations;
};
/** Project architecture slices into evidence file-offset locations. */
var architectureLocations = function (architectures) {
    var locations = [];
    for (var _i = 0, architectures_1 = architectures; _i < architectures_1.length; _i++) {
        var _a = architectures_1[_i], offset = _a.file_offset, size = _a.size;
        if (offset === null)
            continue;
        locations.push(size === null
            ? { kind: "file-offset", offset: offset }
            : { kind: "file-offset-range", start: offset, end: offset + size });
    }
    return locations;
};
exports.architectureLocations = architectureLocations;
/**
 * lipo appends the pointer-auth ABI version to arm64e (`arm64e.v1`). Only
 * dyld_info accepts that spelling; the other Apple tools select the slice by
 * its CPU-family name. Other variants are distinct subtypes (`arm64e.x1`)
 * that the tools address only by their exact name.
 */
var toolArchitectureName = function (tool, architecture) {
    return tool === "dyld_info" ? architecture : architecture.replace(/\.v\d+$/u, "");
};
var selectedArchitectureArguments = function (tool, architecture) {
    if (architecture === null)
        return [];
    var toolArchitecture = toolArchitectureName(tool, architecture);
    return tool === "dwarfdump"
        ? ["--arch=".concat(toolArchitecture)]
        : ["-arch", toolArchitecture];
};
var selectArchitecture = function (target, available) {
    var _a;
    // BinaryTarget lists CPU families and lipo lists slices. A universal file
    // can hold several slices of one family (arm64e and arm64e.x1), and slice
    // tools without -arch print every slice.
    if (target.kind !== "executable" ||
        (target.availableArchitectures.length < 2 && available.length < 2))
        return { status: "unfiltered" };
    var normalized = target.architecture === "x86" ? "i386" : target.architecture;
    var policy = MachoArchitectureSelection_js_1.MACHO_ARCHITECTURE_POLICIES[target.architecture];
    var selected = policy === undefined
        ? (_a = available.find(function (_a) {
            var name = _a.name;
            return name === normalized;
        })) === null || _a === void 0 ? void 0 : _a.name
        : (0, MachoArchitectureSelection_js_1.selectMachoArchitectureName)(policy, available);
    if (selected !== undefined)
        return { status: "selected", architecture: selected };
    return { status: "absent", architecture: normalized };
};
