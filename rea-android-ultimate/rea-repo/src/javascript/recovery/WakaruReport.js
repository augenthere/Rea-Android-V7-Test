"use strict";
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
exports.validateRecoverySourceMap = exports.recoveryRanges = exports.parseWakaruReports = void 0;
var zod_1 = require("zod");
var ArtifactPaths_js_1 = require("../../artifacts/ArtifactPaths.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var RecoveryFiles_js_1 = require("./RecoveryFiles.js");
var WakaruRelease_js_1 = require("./WakaruRelease.js");
var warningSchema = zod_1.z.looseObject({
    filename: zod_1.z.string(),
    kind: zod_1.z.string(),
    is_error: zod_1.z.boolean(),
    message: zod_1.z.string(),
});
var reportSchema = zod_1.z.looseObject({
    detected_formats: zod_1.z.array(zod_1.z.string()),
    safety: zod_1.z.string(),
    modules: zod_1.z.array(zod_1.z.looseObject({
        filename: zod_1.z.string().min(1),
        kind: zod_1.z.literal("javascript"),
        status: zod_1.z.string().min(1),
    })),
    warnings: zod_1.z.array(warningSchema),
    total: zod_1.z.number().int().nonnegative(),
    failed: zod_1.z.number().int().nonnegative(),
    elapsed_ms: zod_1.z.number().int().nonnegative(),
});
var rangeSchema = zod_1.z.tuple([
    zod_1.z.number().int().nonnegative(),
    zod_1.z.number().int().nonnegative(),
]);
var provenanceSchema = zod_1.z.looseObject({
    format: zod_1.z.string(),
    strategy: zod_1.z.string(),
    modules: zod_1.z.record(zod_1.z.string(), zod_1.z.looseObject({
        input: zod_1.z.string(),
        ranges: zod_1.z.array(rangeSchema),
        extraction: zod_1.z.string(),
        context_ranges: zod_1.z.array(rangeSchema).optional(),
    })),
});
var OPERATION = "recover_javascript_sources";
/**
 * Parse producer JSON before projecting provider-neutral artifacts. Wakaru adds
 * fields and category values within a major version, so unknown keys are kept
 * and `status` stays the reported string; identity, path, range and file-set
 * checks below remain exact.
 */
var parseWakaruReports = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var execution, provenancePath, report, provenance, _a, _b, _c, _d, cause_1;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                execution = context.execution, provenancePath = context.provenancePath;
                _e.label = 1;
            case 1:
                _e.trys.push([1, 3, , 4]);
                if (execution.exit_code !== 0 && execution.exit_code !== 1)
                    throw new TypeError("Wakaru did not complete recovery (expected exit 0 or a reported partial exit 1)");
                report = reportSchema.parse(JSON.parse(execution.stdout));
                _b = (_a = provenanceSchema).parse;
                _d = (_c = JSON).parse;
                return [4 /*yield*/, (0, RecoveryFiles_js_1.readRecoveryFile)(provenancePath, WakaruRelease_js_1.RECOVERY_LIMITS.reportBytes)];
            case 2:
                provenance = _b.apply(_a, [_d.apply(_c, [(_e.sent()).toString("utf8")])]);
                if (report.total !== report.modules.length || report.failed > report.total)
                    throw new TypeError("Reported module totals disagree");
                if (execution.exit_code === 1 &&
                    report.failed === 0 &&
                    !report.warnings.some(function (warning) { return warning.is_error; }))
                    throw new TypeError("Wakaru exited 1 without a reported partial recovery reason");
                validateModuleSet(report, provenance, context);
                return [2 /*return*/, {
                        report: report,
                        provenance: provenance,
                        status: report.failed > 0 ||
                            report.warnings.some(function (warning) { return warning.is_error; }) ||
                            execution.exit_code === 1
                            ? "partial"
                            : "complete",
                    }];
            case 3:
                cause_1 = _e.sent();
                throw new providerAdapterError_js_1.ProviderAdapterError("wakaru", OPERATION, {
                    cause: cause_1,
                    diagnostics: {
                        reason: "Unusable Wakaru recovery report: ".concat((0, RecoveryFiles_js_1.recoveryFailureMessage)(cause_1)),
                        exit_code: execution.exit_code,
                        signal: execution.signal,
                        stdout: execution.stdout,
                        stderr: execution.stderr,
                    },
                });
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.parseWakaruReports = parseWakaruReports;
var validateModuleSet = function (report, provenance, context) {
    var _a;
    var files = context.files, snapshots = context.snapshots;
    var registry = new ArtifactPaths_js_1.ArtifactPathRegistry();
    var expected = new Set(["provenance.json"]);
    var observed = new Set(files.map(function (file) { return file.relativePath; }));
    for (var _i = 0, _b = report.modules; _i < _b.length; _i++) {
        var module_1 = _b[_i];
        var path = (0, ArtifactPaths_js_1.normalizeArtifactPath)(module_1.filename);
        if (path !== module_1.filename || !/\.(?:js|mjs|cjs)$/u.test(path))
            throw new TypeError("Unsupported module path: ".concat(module_1.filename));
        registry.add(path, "file");
        if (!observed.has(path))
            throw new TypeError("Missing reported module file: ".concat(path));
        expected.add(path);
        if (observed.has("".concat(path, ".map")))
            expected.add("".concat(path, ".map"));
        var entry = provenance.modules[path];
        var sourceBytes = entry === undefined ? undefined : snapshots.get(entry.input);
        if (entry === undefined || sourceBytes === undefined)
            throw new TypeError("Module provenance does not bind the selected input snapshot: ".concat(path));
        validateRanges(__spreadArray(__spreadArray([], entry.ranges, true), ((_a = entry.context_ranges) !== null && _a !== void 0 ? _a : []), true), sourceBytes, path);
    }
    if (Object.keys(provenance.modules).length !== report.modules.length)
        throw new TypeError("Provenance and reported module sets disagree");
    for (var _c = 0, observed_1 = observed; _c < observed_1.length; _c++) {
        var path = observed_1[_c];
        if (!expected.has(path))
            throw new TypeError("Unreported recovery artifact: ".concat(path));
    }
};
var validateRanges = function (ranges, bytes, filename) {
    for (var _i = 0, ranges_1 = ranges; _i < ranges_1.length; _i++) {
        var _a = ranges_1[_i], start = _a[0], end = _a[1];
        if (start > end ||
            end > bytes.length ||
            !utf8Boundary(bytes, start) ||
            !utf8Boundary(bytes, end))
            throw new TypeError("Invalid half-open UTF-8 byte range [".concat(String(start), ",").concat(String(end), ") for ").concat(filename));
    }
};
var utf8Boundary = function (bytes, offset) {
    var value = bytes[offset];
    return value === undefined || (value & 0xc0) !== 0x80;
};
/** Translate extraction byte ranges without claiming rewritten line positions. */
var recoveryRanges = function (ranges) {
    return ranges.map(function (_a) {
        var start = _a[0], end = _a[1];
        return ({ start: start, end: end });
    });
};
exports.recoveryRanges = recoveryRanges;
/** Validate a source map's representation; preserve its unverified mapping bytes. */
var validateRecoverySourceMap = function (bytes, filename) {
    var schema = zod_1.z.object({
        version: zod_1.z.literal(3),
        sources: zod_1.z.array(zod_1.z.string()),
        names: zod_1.z.array(zod_1.z.string()),
        mappings: zod_1.z.string(),
    });
    try {
        schema.parse(JSON.parse(bytes.toString("utf8")));
    }
    catch (cause) {
        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Invalid emitted source map for ".concat(filename, ": ").concat((0, RecoveryFiles_js_1.recoveryFailureMessage)(cause)), { cause: cause });
    }
};
exports.validateRecoverySourceMap = validateRecoverySourceMap;
