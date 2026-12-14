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
exports.MitmproxyCaptureAdapter = void 0;
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var CaptureRelease_js_1 = require("./CaptureRelease.js");
var OPERATION = "inspect_web_network_capture";
var MITMDUMP_REQUIREMENT = "Native capture decoding requires Linux and an absolute REA_MITMDUMP_COMMAND path to caller-supplied mitmdump 12.2.3; HAR needs no external engine.";
/** Native mitmproxy decoding is offline and uses only an explicitly configured Linux tool. */
var MitmproxyCaptureAdapter = /** @class */ (function () {
    function MitmproxyCaptureAdapter(environment) {
        this.environment = environment;
        this.format = "mitmproxy";
        this.identity = CaptureRelease_js_1.MITMPROXY_CAPTURE_PROVIDER_IDENTITY;
    }
    MitmproxyCaptureAdapter.prototype.command = function (requestPath, runtimePath) {
        return __awaiter(this, void 0, void 0, function () {
            var command, cause_1, reason;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        command = this.environment.REA_MITMDUMP_COMMAND;
                        if (process.platform !== "linux" ||
                            command === undefined ||
                            !(0, node_path_1.isAbsolute)(command))
                            throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("mitmproxy", OPERATION, MITMDUMP_REQUIREMENT, { userMessage: MITMDUMP_REQUIREMENT });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, (0, promises_1.access)(command, node_fs_1.constants.R_OK | node_fs_1.constants.X_OK)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, (0, promises_1.stat)(command)];
                    case 3:
                        if (!(_a.sent()).isFile())
                            throw new TypeError("Configured path is not a regular file");
                        return [3 /*break*/, 5];
                    case 4:
                        cause_1 = _a.sent();
                        reason = "Configured mitmdump executable is unavailable: ".concat(command, ".");
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("mitmproxy", OPERATION, reason, { cause: cause_1, userMessage: reason });
                    case 5: return [2 /*return*/, {
                            command: command,
                            arguments: [
                                "--no-server",
                                "-q",
                                "--set",
                                "confdir=".concat(runtimePath),
                                "--set",
                                "rea_request_path=".concat(requestPath),
                                "-s",
                                (0, node_url_1.fileURLToPath)(new URL("../../../bridge/mitmproxy/capture.py", import.meta.url)),
                            ],
                        }];
                }
            });
        });
    };
    return MitmproxyCaptureAdapter;
}());
exports.MitmproxyCaptureAdapter = MitmproxyCaptureAdapter;
