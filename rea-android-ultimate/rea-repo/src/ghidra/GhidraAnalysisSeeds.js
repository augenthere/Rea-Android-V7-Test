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
exports.ghidraSeedLimitations = exports.ghidraSeedFailure = exports.snapshotGhidraAnalysisSeeds = exports.resolveGhidraAnalysisSeeds = exports.parseGhidraSeeds = exports.ghidraSeedReportSchema = exports.ghidraSeedCommitmentSchema = exports.MAX_GHIDRA_SEED_ENTRIES = exports.MAX_GHIDRA_SEED_BYTES = exports.GHIDRA_SEED_FORMAT = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var GhidraFileArtifacts_js_1 = require("./GhidraFileArtifacts.js");
var result_js_1 = require("../domain/result.js");
/** Seed file format admitted by this adapter. */
exports.GHIDRA_SEED_FORMAT = "rea-ghidra-seeds-v1";
exports.MAX_GHIDRA_SEED_BYTES = 32 * 1024 * 1024;
exports.MAX_GHIDRA_SEED_ENTRIES = 1000000;
var MAX_SEED_NAME_LENGTH = 2000;
var digest = zod_1.z.string().regex(/^[a-f0-9]{64}$/u);
var count = zod_1.z.number().int().nonnegative();
/** Caller-declared seeds committed into the analysis profile before import. */
exports.ghidraSeedCommitmentSchema = zod_1.z.strictObject({
    format: zod_1.z.literal(exports.GHIDRA_SEED_FORMAT),
    path: zod_1.z.string().refine(node_path_1.isAbsolute, "Seed path must be absolute"),
    configured_path: zod_1.z.string().refine(node_path_1.isAbsolute, "Seed path must be absolute"),
    sha256: digest,
    entries: zod_1.z.strictObject({ function: count, code: count, label: count }),
});
/** What the pre-analysis script applied, as reported by the bridge handshake. */
exports.ghidraSeedReportSchema = zod_1.z.strictObject({
    format: zod_1.z.literal(exports.GHIDRA_SEED_FORMAT),
    sha256: digest,
    entries: count,
    function_created: count,
    function_existing: count,
    function_failed: count,
    code_decoded: count,
    code_failed: count,
    label_applied: count,
    label_failed: count,
    unmapped: count,
});
var seedLineError = function (line, constraint) {
    return new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
        settings: [
            {
                setting: "REA_GHIDRA_SEED_FILE",
                constraint: "line ".concat(line, ": ").concat(constraint),
            },
        ],
    });
};
/**
 * Parse `address<TAB>kind[<TAB>name]` lines. Blank lines and `#` comments are
 * ignored. Addresses are hexadecimal offsets in the default address space.
 */
var parseGhidraSeeds = function (text) {
    var entries = [];
    var seen = new Set();
    var lines = text.split("\n");
    for (var _i = 0, _a = lines.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], raw = _b[1];
        var line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
        if (line.trim() === "" || line.startsWith("#"))
            continue;
        var number = index + 1;
        var fields = line.split("\t");
        if (fields.length < 2 || fields.length > 3)
            return (0, result_js_1.err)(seedLineError(number, "expected address<TAB>kind[<TAB>name]"));
        var address = fields[0], kind = fields[1], name_1 = fields[2];
        if (address === undefined || !/^0x[0-9a-fA-F]{1,16}$/u.test(address))
            return (0, result_js_1.err)(seedLineError(number, "address must be 0x-prefixed hex"));
        if (kind !== "function" && kind !== "code" && kind !== "label")
            return (0, result_js_1.err)(seedLineError(number, "kind must be function, code or label"));
        if (name_1 !== undefined &&
            (name_1.length === 0 ||
                name_1.length > MAX_SEED_NAME_LENGTH ||
                /[\s\0]/u.test(name_1)))
            return (0, result_js_1.err)(seedLineError(number, "name must be 1..".concat(MAX_SEED_NAME_LENGTH, " characters without whitespace")));
        if (kind === "label" && name_1 === undefined)
            return (0, result_js_1.err)(seedLineError(number, "a label seed requires a name"));
        if (kind === "code" && name_1 !== undefined)
            return (0, result_js_1.err)(seedLineError(number, "a code seed takes no name; add a label seed"));
        var value = BigInt(address);
        var key = "".concat(value.toString(16), ":").concat(kind);
        if (seen.has(key))
            return (0, result_js_1.err)(seedLineError(number, "duplicate ".concat(kind, " seed at ").concat(address)));
        seen.add(key);
        entries.push(__assign({ address: value, kind: kind }, (name_1 === undefined ? {} : { name: name_1 })));
        if (entries.length > exports.MAX_GHIDRA_SEED_ENTRIES)
            return (0, result_js_1.err)(seedLineError(number, "more than ".concat(exports.MAX_GHIDRA_SEED_ENTRIES, " seed entries")));
    }
    return (0, result_js_1.ok)(entries);
};
exports.parseGhidraSeeds = parseGhidraSeeds;
/** Canonical script input: lowercase addresses, fixed field order, LF endings. */
var normalizedSeeds = function (entries) {
    return entries
        .map(function (entry) {
        return "0x".concat(entry.address.toString(16), "\t").concat(entry.kind).concat(entry.name === undefined ? "" : "\t".concat(entry.name), "\n");
    })
        .join("");
};
var sha256 = function (bytes) {
    return (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
};
/** Parse seed facts before final close so later cleanup cannot replace invalid input. */
var readSeeds = function (path, resources, signal) {
    return (0, GhidraFileArtifacts_js_1.readGhidraProfileArtifact)(path, exports.MAX_GHIDRA_SEED_BYTES, resources, signal, function (bytes) {
        var text;
        try {
            text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
        }
        catch (_a) {
            throw seedLineError(0, "file is not valid UTF-8");
        }
        var parsed = (0, exports.parseGhidraSeeds)(text);
        if (!parsed.ok)
            throw parsed.error;
        return parsed.value;
    });
};
/** Resolve the configured seed file into an immutable profile commitment. */
var resolveGhidraAnalysisSeeds = function (configured, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, resources
                .run(function () { return __awaiter(void 0, void 0, void 0, function () {
                var entries, path, cause_1, normalized, tally, _i, entries_1, entry;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (configured === undefined)
                                return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 4, , 5]);
                            return [4 /*yield*/, (0, promises_1.realpath)(configured)];
                        case 2:
                            path = _a.sent();
                            return [4 /*yield*/, readSeeds(path, resources, signal)];
                        case 3:
                            entries = _a.sent();
                            return [3 /*break*/, 5];
                        case 4:
                            cause_1 = _a.sent();
                            return [2 /*return*/, (0, result_js_1.err)((0, GhidraFileArtifacts_js_1.ghidraFileFailure)(cause_1, "resolve_analysis_profile", {
                                    setting: "REA_GHIDRA_SEED_FILE",
                                    path: configured,
                                }))];
                        case 5:
                            normalized = normalizedSeeds(entries);
                            tally = { function: 0, code: 0, label: 0 };
                            for (_i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
                                entry = entries_1[_i];
                                tally[entry.kind] += 1;
                            }
                            return [2 /*return*/, (0, result_js_1.ok)({
                                    format: exports.GHIDRA_SEED_FORMAT,
                                    path: path,
                                    configured_path: configured,
                                    sha256: sha256(normalized),
                                    entries: tally,
                                })];
                    }
                });
            }); })
                .catch(function (cause) {
                return (0, result_js_1.err)((0, GhidraFileArtifacts_js_1.ghidraFileFailure)(cause, "resolve_analysis_profile", {
                    setting: "REA_GHIDRA_SEED_FILE",
                }));
            })];
    });
}); };
exports.resolveGhidraAnalysisSeeds = resolveGhidraAnalysisSeeds;
/** Re-read the committed seeds and write the canonical copy the script applies. */
var snapshotGhidraAnalysisSeeds = function (commitment, runtimeRoot, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, resources
                .run(function () { return __awaiter(void 0, void 0, void 0, function () {
                var entries, normalized, directory, path;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            exports.ghidraSeedCommitmentSchema.parse(commitment);
                            return [4 /*yield*/, (0, promises_1.realpath)(commitment.configured_path)];
                        case 1:
                            if ((_a.sent()) !== commitment.path)
                                throw new Error("Ghidra seed file resolved path differs from explicit configuration");
                            return [4 /*yield*/, readSeeds(commitment.path, resources, signal)];
                        case 2:
                            entries = _a.sent();
                            normalized = normalizedSeeds(entries);
                            if (sha256(normalized) !== commitment.sha256)
                                throw new Error("Ghidra seed file changed after the analysis profile was committed: ".concat(commitment.path));
                            directory = (0, node_path_1.join)(runtimeRoot, "seeds");
                            return [4 /*yield*/, (0, promises_1.mkdir)(directory, { mode: 448 })];
                        case 3:
                            _a.sent();
                            path = (0, node_path_1.join)(directory, "seeds.tsv");
                            return [4 /*yield*/, (0, GhidraFileArtifacts_js_1.writeGhidraProfileArtifact)(path, normalized, resources, signal)];
                        case 4:
                            _a.sent();
                            return [2 /*return*/, path];
                    }
                });
            }); })
                .catch(function (cause) {
                throw (0, GhidraFileArtifacts_js_1.ghidraFileFailure)(cause, "open_binary", {
                    setting: "REA_GHIDRA_SEED_FILE",
                    path: commitment.path,
                });
            })];
    });
}); };
exports.snapshotGhidraAnalysisSeeds = snapshotGhidraAnalysisSeeds;
var totalEntries = function (commitment) {
    return commitment.entries.function +
        commitment.entries.code +
        commitment.entries.label;
};
/** Fail closed when the session did not apply exactly the committed seeds. */
var ghidraSeedFailure = function (commitment, report, operation) {
    if (commitment === undefined && report === undefined)
        return undefined;
    var reason = commitment === undefined
        ? "The Ghidra session reported analysis seeds that the profile did not commit."
        : report === undefined
            ? "The Ghidra session did not report the committed analysis seeds."
            : report.sha256 !== commitment.sha256 ||
                report.entries !== totalEntries(commitment)
                ? "The Ghidra session applied analysis seeds that differ from the committed profile."
                : undefined;
    return reason === undefined
        ? undefined
        : new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
            diagnostics: { reason: reason },
        });
};
exports.ghidraSeedFailure = ghidraSeedFailure;
/** Session limitations that keep seeded facts distinct from Ghidra discoveries. */
var ghidraSeedLimitations = function (commitment, report) {
    return commitment === undefined
        ? []
        : __spreadArray([
            "Ghidra analysis was seeded before auto-analysis from ".concat(commitment.path, " (sha256 ").concat(commitment.sha256, ": ").concat(commitment.entries.function, " function, ").concat(commitment.entries.code, " code, ").concat(commitment.entries.label, " label entries). Seeded functions, code and names are caller assertions, not Ghidra discoveries.")
        ], (report === undefined
            ? []
            : [
                "Seed outcome: ".concat(report.function_created, " functions created, ").concat(report.function_existing, " already present, ").concat(report.function_failed, " failed; ").concat(report.code_decoded, " code seeds decoded, ").concat(report.code_failed, " failed; ").concat(report.label_applied, " labels applied, ").concat(report.label_failed, " failed; ").concat(report.unmapped, " seeds outside initialized memory."),
            ]), true);
};
exports.ghidraSeedLimitations = ghidraSeedLimitations;
