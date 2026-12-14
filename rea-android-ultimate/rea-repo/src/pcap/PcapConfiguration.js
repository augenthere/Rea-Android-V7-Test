"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.pcapConfigurationAvailability = exports.inspectPcapClient = exports.PcapConfigurationFailure = exports.resolvePcapTools = exports.pcapToolUnavailable = exports.CAPINFOS_COMMAND_ENV = exports.TSHARK_COMMAND_ENV = void 0;
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
/** Environment keys selecting the caller's tshark and capinfos binaries. */
exports.TSHARK_COMMAND_ENV = "REA_TSHARK_COMMAND";
exports.CAPINFOS_COMMAND_ENV = "REA_CAPINFOS_COMMAND";
var TOOL_REMEDIATION = "Supply Wireshark 4.x tshark and capinfos on PATH or through absolute ".concat(exports.TSHARK_COMMAND_ENV, " and ").concat(exports.CAPINFOS_COMMAND_ENV, "; REA does not install them.");
/**
 * Host-tool refusals concern the caller's Wireshark installation, not the
 * target, so they carry their own guidance instead of the generic advice to
 * choose another target.
 */
var pcapToolUnavailable = function (operation, reason, options) {
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("pcap", operation, reason, __assign(__assign({}, options), { userMessage: "".concat(/[.!?]$/u.test(reason) ? reason : "".concat(reason, "."), " ").concat(TOOL_REMEDIATION) }));
};
exports.pcapToolUnavailable = pcapToolUnavailable;
/**
 * Resolve the caller-supplied tshark and capinfos binaries. Each accepts an
 * absolute environment path or falls back to PATH resolution, mirroring the
 * mitmdump pattern. REA never installs the Wireshark suite.
 */
var resolvePcapTools = function (environment) {
    var tsharkEnv = environment[exports.TSHARK_COMMAND_ENV];
    var capinfosEnv = environment[exports.CAPINFOS_COMMAND_ENV];
    if (tsharkEnv !== undefined &&
        tsharkEnv.trim() !== "" &&
        !(0, node_path_1.isAbsolute)(tsharkEnv))
        throw new PcapConfigurationFailure("tshark_not_absolute", "".concat(exports.TSHARK_COMMAND_ENV, " must be an absolute path to the tshark binary"), { configured: tsharkEnv });
    if (capinfosEnv !== undefined &&
        capinfosEnv.trim() !== "" &&
        !(0, node_path_1.isAbsolute)(capinfosEnv))
        throw new PcapConfigurationFailure("capinfos_not_absolute", "".concat(exports.CAPINFOS_COMMAND_ENV, " must be an absolute path to the capinfos binary"), { configured: capinfosEnv });
    return {
        tshark: {
            command: tsharkEnv === undefined || tsharkEnv.trim() === ""
                ? "tshark"
                : tsharkEnv,
            source: tsharkEnv === undefined || tsharkEnv.trim() === ""
                ? "path"
                : "environment",
        },
        capinfos: {
            command: capinfosEnv === undefined || capinfosEnv.trim() === ""
                ? "capinfos"
                : capinfosEnv,
            source: capinfosEnv === undefined || capinfosEnv.trim() === ""
                ? "path"
                : "environment",
        },
    };
};
exports.resolvePcapTools = resolvePcapTools;
var PcapConfigurationFailure = /** @class */ (function (_super) {
    __extends(PcapConfigurationFailure, _super);
    function PcapConfigurationFailure(code, message, diagnostics, options) {
        if (diagnostics === void 0) { diagnostics = {}; }
        var _this = _super.call(this, message, options) || this;
        _this.code = code;
        _this.diagnostics = diagnostics;
        return _this;
    }
    return PcapConfigurationFailure;
}(Error));
exports.PcapConfigurationFailure = PcapConfigurationFailure;
/** Recognize the selected Wireshark tool's version banner. */
var parseVersion = function (stdout, tool) {
    var line = stdout
        .split(/\r?\n/u)
        .map(function (entry) { return entry.trim(); })
        .find(function (entry) { return entry !== ""; });
    var parsed = line === undefined
        ? null
        : new RegExp("^".concat(tool, " \\(Wireshark\\) (\\d+)\\.\\d+\\.\\d+"), "iu").exec(line);
    if (parsed === null || line === undefined)
        return null;
    if (parsed[1] !== "4")
        throw new PcapConfigurationFailure("".concat(tool, "_version_unsupported"), "Packet summary inspection currently requires Wireshark 4.x tools; select an installation with the admitted output profile.", { version: line });
    return line;
};
/** Probe both tools without reading any capture file. */
var inspectPcapClient = function (selection, probe) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, _b;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _c = {};
                _a = parseVersion;
                return [4 /*yield*/, probe(selection.tshark.command)];
            case 1:
                _c.tsharkVersion = _a.apply(void 0, [_d.sent(), "tshark"]);
                _b = parseVersion;
                return [4 /*yield*/, probe(selection.capinfos.command)];
            case 2: return [2 /*return*/, (_c.capinfosVersion = _b.apply(void 0, [_d.sent(), "capinfos"]),
                    _c)];
        }
    });
}); };
exports.inspectPcapClient = inspectPcapClient;
/** Availability in the shape shared by every provider. */
var rejectionCodeOf = function (code) {
    return code.includes("missing")
        ? "executable_missing"
        : code.includes("unsupported")
            ? "unsupported_version"
            : code.includes("not_absolute")
                ? "not_configured"
                : "version_unresolved";
};
var pcapConfigurationAvailability = function (cause) { return ({
    status: "unavailable",
    code: rejectionCodeOf(cause.code),
    reason: cause.message,
    diagnostics: __assign({}, cause.diagnostics),
}); };
exports.pcapConfigurationAvailability = pcapConfigurationAvailability;
