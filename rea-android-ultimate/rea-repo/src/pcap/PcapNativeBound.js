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
exports.preparePcapNativeBound = void 0;
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var PRLIMIT_COMMAND_ENV = "REA_TSHARK_PRLIMIT_COMMAND";
/** Own native capture admission and the exact enforced resource profile. */
var preparePcapNativeBound = function (environment, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var reason, configured, limiter, limits, nativeBound, limitations, cause_1, reason;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (process.platform === "win32") {
                    return [2 /*return*/, {
                            nativeBound: { memoryLimitBytes: Math.pow(1024, 3) },
                            limitations: [
                                "Each owned Windows tool tree has a 1 GiB Job Object committed-memory limit; this is not a machine-wide quota.",
                            ],
                        }];
                }
                if (process.platform !== "linux") {
                    reason = "Packet summaries require an enforceable native memory bound: Linux with util-linux prlimit, or Windows with owned Job Objects. This host's capture boundary remains unsupported.";
                    throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("pcap", "inspect_pcap_capture", reason, { userMessage: reason });
                }
                configured = (_a = environment[PRLIMIT_COMMAND_ENV]) !== null && _a !== void 0 ? _a : "/usr/bin/prlimit";
                _b.label = 1;
            case 1:
                _b.trys.push([1, 5, , 6]);
                if (!(0, node_path_1.isAbsolute)(configured))
                    throw new Error("".concat(PRLIMIT_COMMAND_ENV, " must be absolute."));
                return [4 /*yield*/, (0, promises_1.realpath)(configured)];
            case 2:
                limiter = _b.sent();
                return [4 /*yield*/, (0, promises_1.access)(limiter, node_fs_1.constants.X_OK)];
            case 3:
                _b.sent();
                return [4 /*yield*/, resources.readLimits({
                        address_space_bytes: Math.pow(1024, 3),
                        file_bytes: 64 * Math.pow(1024, 2),
                        cpu_seconds: 300,
                    })];
            case 4:
                limits = _b.sent();
                nativeBound = {
                    limiter: {
                        command: limiter,
                        arguments: [
                            "--as=".concat(limits.address_space_bytes, ":").concat(limits.address_space_bytes),
                            "--fsize=".concat(limits.file_bytes, ":").concat(limits.file_bytes),
                            "--cpu=".concat(limits.cpu_seconds, ":").concat(limits.cpu_seconds),
                            "--core=0:0",
                            "--",
                        ],
                    },
                };
                limitations = [
                    "Linux prlimit preserves stricter inherited ceilings: ".concat(limits.address_space_bytes, " bytes of per-process address space, ").concat(limits.file_bytes, " bytes per file and ").concat(limits.cpu_seconds, " CPU seconds; core dumps are disabled. These are not aggregate machine quotas."),
                ];
                return [2 /*return*/, { nativeBound: nativeBound, limitations: limitations }];
            case 5:
                cause_1 = _b.sent();
                if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                    throw cause_1;
                reason = "Cannot establish the selected Linux resource limiter before processing capture bytes.";
                throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("pcap", "inspect_pcap_capture", reason, {
                    cause: cause_1,
                    userMessage: "".concat(reason, " (").concat(cause_1 instanceof Error ? cause_1.message : String(cause_1), ") Check that ").concat(PRLIMIT_COMMAND_ENV, " (default /usr/bin/prlimit) names an absolute, executable util-linux prlimit."),
                });
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.preparePcapNativeBound = preparePcapNativeBound;
