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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
exports.hopperLoaderArgsForTarget = exports.resolveHopperAnalysisProfile = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
var binaryTargetTypes_js_1 = require("../domain/binaryTargetTypes.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var HopperMachOImage_js_1 = require("./HopperMachOImage.js");
/** Resolve Hopper open semantics without placing its CLI flags in BinaryTarget. */
var resolveHopperAnalysisProfile = function (target, options) { return __awaiter(void 0, void 0, void 0, function () {
    var machoContainer, header, preparedImage, resolved, derived, loaderArgs, launcherDigest, provider;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (target.kind !== "executable" && target.kind !== "database")
                    return [2 /*return*/, (0, result_js_1.ok)({ profile: null })];
                if (!(target.kind === "executable" && (0, binaryTargetTypes_js_1.isMachOFormat)(target.format))) return [3 /*break*/, 2];
                return [4 /*yield*/, readMachoMagic(target.path, options.signal)];
            case 1:
                header = _c.sent();
                if (!header.ok)
                    return [2 /*return*/, header];
                machoContainer = [0xcafebabf, 0xbfbafeca].includes(header.value)
                    ? "fat64"
                    : [0xcafebabe, 0xbebafeca].includes(header.value)
                        ? "fat32"
                        : "thin";
                _c.label = 2;
            case 2:
                if (!(target.kind === "executable" &&
                    (machoContainer === "fat64" || machoContainer === "fat32") &&
                    options.loaderArgsOverride.length === 0)) return [3 /*break*/, 4];
                return [4 /*yield*/, (0, HopperMachOImage_js_1.resolveHopperMachOImage)(target, options.signal)];
            case 3:
                resolved = _c.sent();
                if (!resolved.ok)
                    return [2 /*return*/, resolved];
                preparedImage = resolved.value;
                _c.label = 4;
            case 4:
                derived = (0, exports.hopperLoaderArgsForTarget)(target, preparedImage === undefined ? machoContainer : "thin");
                if (!derived.ok)
                    return [2 /*return*/, derived];
                loaderArgs = options.loaderArgsOverride.length === 0
                    ? derived.value
                    : __spreadArray([], options.loaderArgsOverride, true);
                return [4 /*yield*/, sha256File(options.launcherPath, options.signal)];
            case 5:
                launcherDigest = _c.sent();
                if (!launcherDigest.ok)
                    return [2 /*return*/, launcherDigest];
                if (launcherDigest.value === undefined)
                    return [2 /*return*/, (0, result_js_1.ok)({ profile: null })];
                provider = {
                    id: options.provider.id,
                    name: options.provider.name,
                    version: "launcher-sha256:".concat(launcherDigest.value),
                };
                return [2 /*return*/, (0, result_js_1.ok)({
                        profile: (0, analysisProfile_js_1.createAnalysisProfile)(provider, __assign(__assign(__assign({ target_kind: target.kind, target_format: target.format, function_dossier_coverage: "observed-facets-and-call-relationships-v1", architecture: (_a = target.architecture) !== null && _a !== void 0 ? _a : null, available_architectures: __spreadArray([], ((_b = target.availableArchitectures) !== null && _b !== void 0 ? _b : []), true).sort() }, (machoContainer === undefined
                            ? {}
                            : { macho_container: machoContainer })), (preparedImage === undefined
                            ? {}
                            : { prepared_image: __assign({}, preparedImage) })), { loader: {
                                source: options.loaderArgsOverride.length === 0
                                    ? "derived"
                                    : "configured_override",
                                arguments: __spreadArray([], loaderArgs, true),
                            } })),
                    })];
        }
    });
}); };
exports.resolveHopperAnalysisProfile = resolveHopperAnalysisProfile;
/** Ghidra owns these lanes; Hopper names the family it declines rather than guessing. */
var HOPPER_DECLINED_ARCHITECTURE_LABELS = {
    mips: "MIPS",
    riscv: "RISC-V",
    powerpc: "PowerPC",
};
/** Derive Hopper's complete non-interactive CLI loader selection. */
var hopperLoaderArgsForTarget = function (target, machoContainer) {
    if (target.kind === "database")
        return (0, result_js_1.ok)([]);
    if (target.kind !== "executable")
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("hopper", "resolve_analysis_profile"));
    if (target.format === "raw-binary")
        return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("hopper", "resolve_analysis_profile"));
    var architecture = target.architecture;
    if ((0, binaryTargetTypes_js_1.isElfMetadataArchitecture)(architecture))
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("hopper", "resolve_analysis_profile", "REA's Hopper adapter does not admit ".concat(HOPPER_DECLINED_ARCHITECTURE_LABELS[architecture], " targets. Select a verified Ghidra ").concat(HOPPER_DECLINED_ARCHITECTURE_LABELS[architecture], " profile instead.")));
    var flag = hopperArchitectureFlag(architecture);
    if ((0, binaryTargetTypes_js_1.isMachOFormat)(target.format)) {
        if (machoContainer === undefined)
            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("hopper", "resolve_analysis_profile", "Mach-O container kind is unknown; resolve the Hopper analysis profile before starting its client."));
        return (0, result_js_1.ok)(machoContainer === "fat32" || machoContainer === "fat64"
            ? ["-l", "FAT", flag, "-l", "Mach-O"]
            : ["-l", "Mach-O", flag]);
    }
    switch (target.format) {
        case "elf":
            return (0, result_js_1.ok)(["-l", "ELF", flag]);
        case "pe":
            return (0, result_js_1.ok)(["-l", "WinPE", flag]);
        case "dos-mz":
        case "dos-com":
            return (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError("hopper", "resolve_analysis_profile"));
    }
};
exports.hopperLoaderArgsForTarget = hopperLoaderArgsForTarget;
var hopperArchitectureFlag = function (architecture) {
    switch (architecture) {
        case "x86":
            return "--intel-32";
        case "x86_64":
            return "--intel-64";
        case "arm":
            return "--armv7";
        case "arm64":
            return "--aarch64";
    }
};
var readMachoMagic = function (path, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var stream, onAbort, chunks, _a, stream_1, stream_1_1, chunk, e_1_1, bytes, cause_1;
    var _b, e_1, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                if (signalIsAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                stream = (0, node_fs_1.createReadStream)(path, { start: 0, end: 3 });
                onAbort = function () {
                    stream.destroy();
                };
                signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                _e.label = 1;
            case 1:
                _e.trys.push([1, 14, 15, 16]);
                chunks = [];
                _e.label = 2;
            case 2:
                _e.trys.push([2, 7, 8, 13]);
                _a = true, stream_1 = __asyncValues(stream);
                _e.label = 3;
            case 3: return [4 /*yield*/, stream_1.next()];
            case 4:
                if (!(stream_1_1 = _e.sent(), _b = stream_1_1.done, !_b)) return [3 /*break*/, 6];
                _d = stream_1_1.value;
                _a = false;
                chunk = _d;
                chunks.push(Buffer.from(chunk));
                _e.label = 5;
            case 5:
                _a = true;
                return [3 /*break*/, 3];
            case 6: return [3 /*break*/, 13];
            case 7:
                e_1_1 = _e.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 13];
            case 8:
                _e.trys.push([8, , 11, 12]);
                if (!(!_a && !_b && (_c = stream_1.return))) return [3 /*break*/, 10];
                return [4 /*yield*/, _c.call(stream_1)];
            case 9:
                _e.sent();
                _e.label = 10;
            case 10: return [3 /*break*/, 12];
            case 11:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 12: return [7 /*endfinally*/];
            case 13:
                if (signalIsAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                bytes = Buffer.concat(chunks);
                return [2 /*return*/, bytes.length === 4
                        ? (0, result_js_1.ok)(bytes.readUInt32BE(0))
                        : (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, "Mach-O header became truncated before Hopper loader selection"))];
            case 14:
                cause_1 = _e.sent();
                return [2 /*return*/, signalIsAborted(signal)
                        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))
                        : (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, "Cannot read the Mach-O container header: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)), { cause: cause_1 }))];
            case 15:
                signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                return [7 /*endfinally*/];
            case 16: return [2 /*return*/];
        }
    });
}); };
var sha256File = function (path, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var stream, onAbort, hash, _a, stream_2, stream_2_1, chunk, e_2_1, cause_2;
    var _b, e_2, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                if (signalIsAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                stream = (0, node_fs_1.createReadStream)(path);
                onAbort = function () {
                    stream.destroy();
                };
                signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                _e.label = 1;
            case 1:
                _e.trys.push([1, 14, 15, 16]);
                hash = (0, node_crypto_1.createHash)("sha256");
                _e.label = 2;
            case 2:
                _e.trys.push([2, 7, 8, 13]);
                _a = true, stream_2 = __asyncValues(stream);
                _e.label = 3;
            case 3: return [4 /*yield*/, stream_2.next()];
            case 4:
                if (!(stream_2_1 = _e.sent(), _b = stream_2_1.done, !_b)) return [3 /*break*/, 6];
                _d = stream_2_1.value;
                _a = false;
                chunk = _d;
                hash.update(chunk);
                _e.label = 5;
            case 5:
                _a = true;
                return [3 /*break*/, 3];
            case 6: return [3 /*break*/, 13];
            case 7:
                e_2_1 = _e.sent();
                e_2 = { error: e_2_1 };
                return [3 /*break*/, 13];
            case 8:
                _e.trys.push([8, , 11, 12]);
                if (!(!_a && !_b && (_c = stream_2.return))) return [3 /*break*/, 10];
                return [4 /*yield*/, _c.call(stream_2)];
            case 9:
                _e.sent();
                _e.label = 10;
            case 10: return [3 /*break*/, 12];
            case 11:
                if (e_2) throw e_2.error;
                return [7 /*endfinally*/];
            case 12: return [7 /*endfinally*/];
            case 13: return [2 /*return*/, signalIsAborted(signal)
                    ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))
                    : (0, result_js_1.ok)(hash.digest("hex"))];
            case 14:
                cause_2 = _e.sent();
                // best-effort cleanup: unreadable targets mean no digest; abort still cancels.
                void cause_2;
                return [2 /*return*/, signalIsAborted(signal)
                        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))
                        : (0, result_js_1.ok)(undefined)];
            case 15:
                signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                return [7 /*endfinally*/];
            case 16: return [2 /*return*/];
        }
    });
}); };
var signalIsAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
