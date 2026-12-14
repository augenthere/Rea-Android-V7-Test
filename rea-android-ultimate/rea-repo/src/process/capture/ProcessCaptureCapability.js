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
exports.probeProcessCaptureCapability = exports.processCaptureProbeFailureReason = exports.processCaptureOwnershipUnavailableReason = void 0;
var node_os_1 = require("node:os");
var ProcessOwnershipObservation_js_1 = require("../ProcessOwnershipObservation.js");
/** Explain why process capture cannot claim owned-process cleanup on a host. */
var processCaptureOwnershipUnavailableReason = function (platform) {
    return platform === "win32"
        ? "Windows PTY process capture is unavailable because this adapter does not yet verify descendant cleanup. Use Linux (including WSL for Linux commands) or macOS. Reinstalling the PTY backend does not enable native Windows capture."
        : undefined;
};
exports.processCaptureOwnershipUnavailableReason = processCaptureOwnershipUnavailableReason;
/** Probe the native PTY seam and explain loader failures at their source. */
var processCaptureProbeFailureReason = function (cause) {
    var error = cause instanceof Error ? cause : new Error(String(cause));
    var code = "code" in error ? String(error.code) : "";
    var diagnostic = error.message;
    if (code === "ERR_MODULE_NOT_FOUND" ||
        code === "MODULE_NOT_FOUND" ||
        /cannot find module|cannot find package/iu.test(diagnostic))
        return "the native PTY module is missing (".concat(diagnostic, "); reinstall REA for this host with optional dependencies enabled (for a source checkout, run npm ci)");
    if (/NODE_MODULE_VERSION|compiled against a different Node\.js version|module version mismatch/iu.test(diagnostic))
        return "the native PTY module is incompatible with this Node.js runtime (".concat(diagnostic, "); reinstall REA for this host and active Node.js version with optional dependencies enabled (for a source checkout, run npm ci after selecting that Node.js version)");
    if (code === "ERR_DLOPEN_FAILED")
        return "the native PTY library failed to load (".concat(diagnostic, "); check the loader error, then reinstall REA for this host with optional dependencies enabled (for a source checkout, run npm ci)");
    return "the native PTY probe failed (".concat(diagnostic, "); check the reported operating-system or process-startup error and reinstall REA for this host with optional dependencies enabled if the native binary is missing");
};
exports.processCaptureProbeFailureReason = processCaptureProbeFailureReason;
/** Probe the actual native PTY seam instead of inferring support from the OS name. */
var probeProcessCaptureCapability = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (options) {
        var platform, ownershipReason, cause_1, spawn, terminal_1, cause_2;
        var _a, _b, _c;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    platform = (_a = options.platform) !== null && _a !== void 0 ? _a : process.platform;
                    ownershipReason = (0, exports.processCaptureOwnershipUnavailableReason)(platform);
                    if (ownershipReason !== undefined)
                        return [2 /*return*/, {
                                available: false,
                                backend: "node-pty",
                                reason: ownershipReason,
                            }];
                    if (!(platform === "darwin")) return [3 /*break*/, 4];
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, ((_b = options.prepareOwnershipInspector) !== null && _b !== void 0 ? _b : ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)()];
                case 2:
                    _d.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _d.sent();
                    return [2 /*return*/, {
                            available: false,
                            backend: "node-pty",
                            reason: cause_1 instanceof Error
                                ? cause_1.message
                                : "macOS process ownership inspection could not be prepared",
                        }];
                case 4:
                    _d.trys.push([4, 7, , 8]);
                    return [4 /*yield*/, ((_c = options.loadPty) !== null && _c !== void 0 ? _c : (function () { return Promise.resolve().then(function () { return require("@lydell/node-pty"); }); }))()];
                case 5:
                    spawn = (_d.sent()).spawn;
                    terminal_1 = spawn(platform === "win32" ? "cmd.exe" : "/bin/sh", platform === "win32" ? ["/c", "exit", "0"] : ["-c", "exit 0"], {
                        cwd: (0, node_os_1.tmpdir)(),
                        env: { HOME: (0, node_os_1.tmpdir)(), TERM: "xterm-256color" },
                        cols: 80,
                        rows: 24,
                        name: "xterm-256color",
                    });
                    return [4 /*yield*/, new Promise(function (resolveExit) {
                            return terminal_1.onExit(function () { return resolveExit(); });
                        })];
                case 6:
                    _d.sent();
                    return [2 /*return*/, { available: true, backend: "node-pty" }];
                case 7:
                    cause_2 = _d.sent();
                    return [2 /*return*/, {
                            available: false,
                            backend: "node-pty",
                            reason: (0, exports.processCaptureProbeFailureReason)(cause_2),
                        }];
                case 8: return [2 /*return*/];
            }
        });
    });
};
exports.probeProcessCaptureCapability = probeProcessCaptureCapability;
