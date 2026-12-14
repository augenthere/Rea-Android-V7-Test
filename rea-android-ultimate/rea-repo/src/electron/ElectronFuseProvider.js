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
exports.ElectronFuseProvider = exports.ELECTRON_FUSE_PROVIDER_IDENTITY = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var electronFuses_js_1 = require("../domain/electron/electronFuses.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var zod_1 = require("zod");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var RegularFile_js_2 = require("../filesystem/RegularFile.js");
var ElectronFusePath_js_1 = require("./ElectronFusePath.js");
var ElectronFuseReader_js_1 = require("./ElectronFuseReader.js");
/** Bundled fuse-wire reader. It does not flip fuses or launch the application. */
exports.ELECTRON_FUSE_PROVIDER_IDENTITY = {
    id: "electron-fuses",
    name: "REA Electron fuse reader",
    version: "1",
};
var OPERATION = "inspect_electron_fuses";
/** Read packaged Electron fuse wires from one selected local file or app bundle. */
var ElectronFuseProvider = /** @class */ (function () {
    function ElectronFuseProvider() {
        this.identity = exports.ELECTRON_FUSE_PROVIDER_IDENTITY;
    }
    ElectronFuseProvider.prototype.inspect = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var located, image, findings, parsed, cause_1;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _d.trys.push([0, 3, , 4]);
                        (_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.throwIfAborted();
                        return [4 /*yield*/, (0, ElectronFusePath_js_1.resolveElectronFuseTarget)(input.path, options === null || options === void 0 ? void 0 : options.signal)];
                    case 1:
                        located = _d.sent();
                        (_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.throwIfAborted();
                        return [4 /*yield*/, (0, ElectronFuseReader_js_1.readElectronFuseImage)(located.file.path, __assign({ selection: located.file }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                    case 2:
                        image = _d.sent();
                        findings = (0, electronFuses_js_1.describeElectronFuseFindings)(image.slices, image.format);
                        parsed = electronFuses_js_1.electronFuseReportSchema.safeParse({
                            artifact: {
                                selected_path: located.selectedPath,
                                resolved_path: located.file.path,
                                sha256: image.sha256,
                                bytes: image.bytes,
                                format: image.format,
                            },
                            slices: image.slices,
                            runtime_implications: findings.runtime_implications,
                            limitations: __spreadArray(__spreadArray([], findings.limitations, true), [(0, ElectronFuseReader_js_1.electronFuseReadLimitation)()], false),
                        });
                        if (!parsed.success)
                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Electron fuse reader produced a report outside its schema.", { cause: parsed.error });
                        (_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.throwIfAborted();
                        return [2 /*return*/, (0, result_js_1.ok)(parsed.data)];
                    case 3:
                        cause_1 = _d.sent();
                        return [2 /*return*/, (0, result_js_1.err)(failureFor(cause_1, input.path, options === null || options === void 0 ? void 0 : options.signal))];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    return ElectronFuseProvider;
}());
exports.ElectronFuseProvider = ElectronFuseProvider;
var failureFor = function (cause, path, signal) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause);
    if (cancellation !== undefined)
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
            cause: cancellation.reason,
        });
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: signal.reason });
    if (cause instanceof ElectronFusePath_js_1.ElectronFusePathFailure)
        return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
            { path: ["path"], reason: cause.reason, message: cause.message },
        ]);
    if (cause instanceof ElectronFuseReader_js_1.ElectronFuseResourceFailure)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, cause.boundary === "file-size" ? "file-size" : "capacity", cause.message, cause.boundary === "file-size"
            ? { maximum_input_bytes: 1024 * 1024 * 1024 }
            : { maximum_sentinels_per_slice: 32 }, { cause: cause });
    if (cause instanceof ElectronFuseReader_js_1.ElectronFuseFormatFailure)
        return cause.kind === "unsupported"
            ? new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(OPERATION, path, cause.message, {
                cause: cause,
            })
            : new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_format",
                    message: "Selected artifact ".concat(path, ": ").concat(cause.message),
                },
            ]);
    if (cause instanceof RegularFile_js_1.RegularFileChangedError)
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, path, cause.message, {
            cause: cause,
        });
    if (cause instanceof RegularFile_js_2.NonRegularFileReadError)
        return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
            {
                path: ["path"],
                reason: "invalid_format",
                message: cause.message,
            },
        ]);
    if (cause instanceof zod_1.ZodError)
        return new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Electron fuse reader produced a report outside its schema.", { cause: cause });
    if (cause instanceof Error && "code" in cause) {
        if (cause.code === "EACCES" || cause.code === "EPERM")
            return new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, path, cause.code, {
                cause: cause,
            });
        if (["ENOENT", "ENOTDIR", "ELOOP", "ENAMETOOLONG"].includes(String(cause.code)))
            return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_value",
                    message: "Selected artifact could not be read (".concat(String(cause.code), "): ").concat(path, "."),
                },
            ]);
    }
    return new providerAdapterError_js_1.ProviderAdapterError(exports.ELECTRON_FUSE_PROVIDER_IDENTITY.id, OPERATION, {
        cause: cause,
        diagnostics: {
            path: path,
            reason: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
