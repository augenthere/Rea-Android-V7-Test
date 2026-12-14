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
exports.prepareWakaruExecution = void 0;
var node_path_1 = require("node:path");
var AnalysisProvider_js_1 = require("../../application/AnalysisProvider.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var RecoveryFiles_js_1 = require("./RecoveryFiles.js");
var WakaruCommand_js_1 = require("./WakaruCommand.js");
var WakaruReport_js_1 = require("./WakaruReport.js");
var WakaruPublication_js_1 = require("./WakaruPublication.js");
var WakaruRelease_js_1 = require("./WakaruRelease.js");
var WakaruVersion_js_1 = require("./WakaruVersion.js");
var OPERATION = "recover_javascript_sources";
var MODES = {
    structural: "strict",
    heuristic: "auto",
    inspection: "inspect",
};
/** Consume the pinned producer representation in a private workspace. */
var executeWakaruRecovery = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var root, input, sources, engine, environment, launcher, options, staging, commandContext, version, admitted, mismatch, run, files, snapshots, _i, sources_1, source, _a, _b, _c, parsed;
    var _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                root = context.root, input = context.input, sources = context.sources, engine = context.engine, environment = context.environment, launcher = context.launcher, options = context.options;
                staging = (0, node_path_1.join)(root, "modules");
                commandContext = __assign(__assign(__assign(__assign({}, engine), { cwd: root, deadline: context.deadline, environment: environment }), ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })), (launcher === undefined ? {} : { launcher: launcher }));
                return [4 /*yield*/, (0, WakaruCommand_js_1.runWakaruCommand)(__assign(__assign({}, commandContext), { arguments: ["--version"] }))];
            case 1:
                version = _e.sent();
                admitted = version.exit_code === 0
                    ? (0, WakaruVersion_js_1.admitWakaruVersion)(version.stdout.trim())
                    : undefined;
                if (admitted === undefined || admitted.status === "unsupported") {
                    mismatch = "".concat((_d = admitted === null || admitted === void 0 ? void 0 : admitted.message) !== null && _d !== void 0 ? _d : "Wakaru --version failed; reported version: ".concat(version.stdout.trim()), "; exit: ").concat(String(version.exit_code));
                    throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("wakaru", OPERATION, "".concat(mismatch, "; stderr: ").concat(version.stderr), { userMessage: "".concat(mismatch, ".") });
                }
                return [4 /*yield*/, (0, WakaruCommand_js_1.runWakaruCommand)(__assign(__assign({}, commandContext), { staging: staging, arguments: __spreadArray(__spreadArray([], sources.map(function (source) { return source.snapshot_path; }), true), [
                            "--unpack=".concat(MODES[input.extraction_mode]),
                            "--level=".concat(input.rewrite_level),
                            "--provenance",
                            "--emit-source-map",
                            "--json",
                            "-o",
                            staging,
                        ], false) }))];
            case 2:
                run = _e.sent();
                return [4 /*yield*/, (0, RecoveryFiles_js_1.inventoryRecoveryFiles)(staging, options === null || options === void 0 ? void 0 : options.signal)];
            case 3:
                files = _e.sent();
                snapshots = new Map();
                _i = 0, sources_1 = sources;
                _e.label = 4;
            case 4:
                if (!(_i < sources_1.length)) return [3 /*break*/, 7];
                source = sources_1[_i];
                _b = (_a = snapshots).set;
                _c = [source.snapshot_path];
                return [4 /*yield*/, (0, RecoveryFiles_js_1.readRecoveryFile)(source.snapshot_path, source.bytes, options === null || options === void 0 ? void 0 : options.signal)];
            case 5:
                _b.apply(_a, _c.concat([_e.sent()]));
                _e.label = 6;
            case 6:
                _i++;
                return [3 /*break*/, 4];
            case 7: return [4 /*yield*/, (0, WakaruReport_js_1.parseWakaruReports)({
                    execution: run,
                    provenancePath: (0, node_path_1.join)(staging, "provenance.json"),
                    snapshots: snapshots,
                    files: files,
                })];
            case 8:
                parsed = _e.sent();
                return [2 /*return*/, { version: version, admitted: admitted, run: run, parsed: parsed }];
        }
    });
}); };
/** Publish validated recovery and retain exact source and engine bindings. */
var prepareWakaruExecution = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var root, tree, input, sources, engine, options, source, staging, _a, version, admitted, run, parsed, result, _i, sources_2, selected, current;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                root = context.root, tree = context.tree, input = context.input, sources = context.sources, engine = context.engine, options = context.options;
                source = sources[0];
                staging = (0, node_path_1.join)(root, "modules");
                return [4 /*yield*/, executeWakaruRecovery(context)];
            case 1:
                _a = _b.sent(), version = _a.version, admitted = _a.admitted, run = _a.run, parsed = _a.parsed;
                return [4 /*yield*/, (0, WakaruPublication_js_1.publishWakaruArtifacts)(__assign({ tree: tree, staging: staging, input: input, sources: sources, engine: engine, admitted: admitted, parsed: parsed, execution: run }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
            case 2:
                result = _b.sent();
                _i = 0, sources_2 = sources;
                _b.label = 3;
            case 3:
                if (!(_i < sources_2.length)) return [3 /*break*/, 6];
                selected = sources_2[_i];
                return [4 /*yield*/, (0, RecoveryFiles_js_1.fingerprintRecoveryFile)(selected.path, WakaruRelease_js_1.RECOVERY_LIMITS.inputBytes, options === null || options === void 0 ? void 0 : options.signal)];
            case 4:
                current = _b.sent();
                if (current.sha256 !== selected.sha256 || current.bytes !== selected.bytes)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Original input changed during recovery: ".concat(selected.path));
                _b.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 3];
            case 6: return [4 /*yield*/, (0, RecoveryFiles_js_1.fingerprintRecoveryFile)(engine.command, WakaruRelease_js_1.RECOVERY_LIMITS.outputBytes, options === null || options === void 0 ? void 0 : options.signal)];
            case 7:
                if ((_b.sent()).sha256 !== engine.sha256)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Configured engine bytes changed during recovery");
                return [2 /*return*/, (0, AnalysisProvider_js_1.createAnalysisExecution)(result, __assign(__assign({}, WakaruRelease_js_1.WAKARU_PROVIDER_IDENTITY), { version: admitted.version }), {
                        rawResult: jsonValue_js_1.jsonValueSchema.parse({
                            version: version,
                            execution: run,
                            report: parsed.report,
                            provenance: parsed.provenance,
                        }),
                        subject: {
                            path: source.path,
                            sha256: source.sha256,
                            format: "javascript",
                        },
                        locations: __spreadArray(__spreadArray([], sources.map(function (selected) { return ({
                            kind: "artifact-path",
                            path: selected.path,
                        }); }), true), result.modules.map(function (module) { return ({
                            kind: "artifact-path",
                            path: module.artifact.path,
                        }); }), true),
                        limitations: result.limitations,
                    })];
        }
    });
}); };
exports.prepareWakaruExecution = prepareWakaruExecution;
