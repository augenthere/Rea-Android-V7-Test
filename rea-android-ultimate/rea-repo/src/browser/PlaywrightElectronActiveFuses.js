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
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertNodeCliInspectArgumentsSupported = void 0;
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var ElectronFusePath_js_1 = require("../electron/ElectronFusePath.js");
var ElectronFuseReader_js_1 = require("../electron/ElectronFuseReader.js");
var OPERATION = "capture_electron_scenario";
var NODE_CLI_INSPECT_ARGUMENTS_FUSE_INDEX = 3;
var appBundleDirectoryOf = function (executablePath) {
    var current = (0, node_path_1.dirname)(executablePath);
    while (true) {
        if ((0, node_path_1.basename)(current).endsWith(".app"))
            return current;
        var parent_1 = (0, node_path_1.dirname)(current);
        if (parent_1 === current)
            return null;
        current = parent_1;
    }
};
/**
 * Pre-flight verification for active Electron scenario capture.
 *
 * Playwright attaches to Electron processes using Node CLI inspect arguments
 * (--inspect=0 or --remote-debugging-port=0). When an Electron executable disables
 * the EnableNodeCliInspectArguments fuse, the runtime silently ignores inspect
 * flags and Playwright hangs until the 60-second startup deadline expires.
 *
 * When the fuse wire is present and index 3 is explicitly disabled or removed,
 * this check fast-fails with an AnalysisUnsupportedTargetError before any child
 * process is launched. When the fuse state is unknown (missing sentinel, wire
 * version != 1, or unsupported container format), launch proceeds normally.
 */
var assertNodeCliInspectArgumentsSupported = function (executablePath, options) { return __awaiter(void 0, void 0, void 0, function () {
    var reader, resolver, targetPath, bundleDir, resolved, cause_1, image, hostArchitecture_1, targetSlice, _i, _a, sentinel, fuse, cause_2;
    var _b, _c, _d, _e, _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                (_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.throwIfAborted();
                reader = (_c = options === null || options === void 0 ? void 0 : options.readFuseImage) !== null && _c !== void 0 ? _c : ElectronFuseReader_js_1.readElectronFuseImage;
                resolver = (_d = options === null || options === void 0 ? void 0 : options.resolveFuseTarget) !== null && _d !== void 0 ? _d : ElectronFusePath_js_1.resolveElectronFuseTarget;
                _h.label = 1;
            case 1:
                _h.trys.push([1, 7, , 8]);
                targetPath = executablePath;
                bundleDir = appBundleDirectoryOf(executablePath);
                if (!(bundleDir !== null)) return [3 /*break*/, 5];
                _h.label = 2;
            case 2:
                _h.trys.push([2, 4, , 5]);
                return [4 /*yield*/, resolver(bundleDir, options === null || options === void 0 ? void 0 : options.signal)];
            case 3:
                resolved = _h.sent();
                targetPath = resolved.file.path;
                return [3 /*break*/, 5];
            case 4:
                cause_1 = _h.sent();
                if ((_e = options === null || options === void 0 ? void 0 : options.signal) === null || _e === void 0 ? void 0 : _e.aborted)
                    throw cause_1;
                targetPath = executablePath;
                return [3 /*break*/, 5];
            case 5: return [4 /*yield*/, reader(targetPath, (options === null || options === void 0 ? void 0 : options.signal) !== undefined ? { signal: options.signal } : undefined)];
            case 6:
                image = _h.sent();
                if (image.slices.length === 0)
                    return [2 /*return*/];
                hostArchitecture_1 = process.arch === "x64" ? "x86_64" : process.arch;
                targetSlice = (_f = image.slices.find(function (slice) { return slice.architecture === hostArchitecture_1; })) !== null && _f !== void 0 ? _f : image.slices[0];
                if (targetSlice === undefined)
                    return [2 /*return*/];
                for (_i = 0, _a = targetSlice.sentinels; _i < _a.length; _i++) {
                    sentinel = _a[_i];
                    if (sentinel.wire_version !== 1)
                        continue;
                    fuse = sentinel.fuses.find(function (entry) {
                        return entry.index === NODE_CLI_INSPECT_ARGUMENTS_FUSE_INDEX ||
                            entry.name === "EnableNodeCliInspectArguments";
                    });
                    if ((fuse === null || fuse === void 0 ? void 0 : fuse.state) === "disabled" || (fuse === null || fuse === void 0 ? void 0 : fuse.state) === "removed") {
                        throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(OPERATION, executablePath, "Target binary disables the EnableNodeCliInspectArguments fuse; Node CLI inspector arguments are ignored and active scenario capture cannot attach.", {
                            remediationAction: "Use passive CDP observation tools (inspect_electron_page), or launch active capture against an Electron development build or a stock Electron runtime with the extracted app.",
                        });
                    }
                }
                return [3 /*break*/, 8];
            case 7:
                cause_2 = _h.sent();
                if (cause_2 instanceof analysisErrorCore_js_1.AnalysisUnsupportedTargetError)
                    throw cause_2;
                (_g = options === null || options === void 0 ? void 0 : options.signal) === null || _g === void 0 ? void 0 : _g.throwIfAborted();
                return [3 /*break*/, 8];
            case 8: return [2 /*return*/];
        }
    });
}); };
exports.assertNodeCliInspectArgumentsSupported = assertNodeCliInspectArgumentsSupported;
