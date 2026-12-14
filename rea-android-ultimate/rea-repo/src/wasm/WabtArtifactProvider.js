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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _WabtArtifactProvider_instances, _WabtArtifactProvider_resources, _WabtArtifactProvider_closedError, _WabtArtifactProvider_inspect;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WabtArtifactProvider = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var evidence_js_1 = require("../domain/evidence.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var wasmArtifact_js_1 = require("../domain/wasm/wasmArtifact.js");
var result_js_1 = require("../domain/result.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var WabtRelease_js_1 = require("./WabtRelease.js");
var WabtFailures_js_1 = require("./WabtFailures.js");
var WabtOutput_js_1 = require("./WabtOutput.js");
var WabtWat_js_1 = require("./WabtWat.js");
var WasmGlueAdapter_js_1 = require("./WasmGlueAdapter.js");
var OPERATION = "inspect_wasm_artifact";
var digest = function (text) {
    return (0, node_crypto_1.createHash)("sha256").update(text).digest("hex");
};
/** Run caller-supplied WABT against private copies of exactly selected bytes. */
var WabtArtifactProvider = /** @class */ (function () {
    function WabtArtifactProvider(environment, launcher, createRuntime) {
        if (environment === void 0) { environment = process.env; }
        if (createRuntime === void 0) { createRuntime = function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-wabt-" }); }; }
        _WabtArtifactProvider_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        this.createRuntime = createRuntime;
        _WabtArtifactProvider_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
    }
    /** Retry retained cleanup without discarding roots that still cannot be removed. */
    WabtArtifactProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1, cleanup;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f").close()];
                    case 1:
                        _c.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _c.sent();
                        cleanup = cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause_1.cleanup : undefined;
                        throw new providerCleanupError_js_1.ProviderCleanupError(WabtRelease_js_1.WABT_PROVIDER_IDENTITY.id, (_a = cleanup === null || cleanup === void 0 ? void 0 : cleanup.resources) !== null && _a !== void 0 ? _a : ["artifact-resources"], {
                            reason: (_b = cleanup === null || cleanup === void 0 ? void 0 : cleanup.reason) !== null && _b !== void 0 ? _b : (cause_1 instanceof Error ? cause_1.message : String(cause_1)),
                        }, { operation: OPERATION, cause: cause_1 });
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    WabtArtifactProvider.prototype.inspect = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f").run(function () { return __classPrivateFieldGet(_this, _WabtArtifactProvider_instances, "m", _WabtArtifactProvider_inspect).call(_this, input, options); })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        cause_2 = _a.sent();
                        if (cause_2 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                            cause_2.reason === "unavailable" &&
                            cause_2.cleanup === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _WabtArtifactProvider_instances, "m", _WabtArtifactProvider_closedError).call(this))];
                        return [2 /*return*/, (0, result_js_1.err)((0, WabtFailures_js_1.wabtFailure)(cause_2, "artifact", input.path))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return WabtArtifactProvider;
}());
exports.WabtArtifactProvider = WabtArtifactProvider;
_WabtArtifactProvider_resources = new WeakMap(), _WabtArtifactProvider_instances = new WeakSet(), _WabtArtifactProvider_closedError = function _WabtArtifactProvider_closedError() {
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(WabtRelease_js_1.WABT_PROVIDER_IDENTITY.id, OPERATION, "Provider is closing");
}, _WabtArtifactProvider_inspect = function _WabtArtifactProvider_inspect(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var root, phase, result, capturedOutput, directory, commands_2, _i, _a, tool, path, binary, snapshotPath_1, snapshotHash_1, verifySnapshot_1, execute, _b, commands_1, command, version, selected, artifact, candidates, _c, _d, path, bytes, _e, glue, _f, _g, path, bytes, source, validate, objdump, decode, validation, dump, wat, _h, imports, exports_1, customSectionNames, debugModuleNames, interfaceFacts, _j, sections, headers, details, limitations, report, cause_3, failure, cleanup, partialObservation, cause, retainedObservation;
        var _this = this;
        var _k, _l, _m, _o, _p, _q;
        return __generator(this, function (_r) {
            switch (_r.label) {
                case 0:
                    phase = "configuration";
                    _r.label = 1;
                case 1:
                    _r.trys.push([1, 28, , 29]);
                    if ((_k = options === null || options === void 0 ? void 0 : options.signal) === null || _k === void 0 ? void 0 : _k.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                    directory = (_l = this.environment.REA_WABT_BIN_DIRECTORY) !== null && _l !== void 0 ? _l : "";
                    if (!(0, node_path_1.isAbsolute)(directory))
                        throw new Error("REA_WABT_BIN_DIRECTORY must be an absolute tool directory.");
                    commands_2 = [];
                    _i = 0, _a = ["wasm-validate", "wasm-objdump", "wasm2wat"];
                    _r.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 7];
                    tool = _a[_i];
                    return [4 /*yield*/, (0, promises_1.realpath)((0, node_path_1.join)(directory, "".concat(tool).concat(process.platform === "win32" ? ".exe" : "")))];
                case 3:
                    path = _r.sent();
                    return [4 /*yield*/, (0, promises_1.access)(path, node_fs_1.constants.X_OK)];
                case 4:
                    _r.sent();
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(path, WabtRelease_js_1.WABT_LIMITS.toolBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f"))];
                case 5:
                    binary = _r.sent();
                    commands_2.push({
                        tool: tool,
                        path: path,
                        sha256: binary.sha256,
                        version_banner: "",
                        arguments: tool === "wasm-objdump"
                            ? ["-h", "-x", "module.wasm"]
                            : ["--enable-all", "module.wasm"],
                    });
                    _r.label = 6;
                case 6:
                    _i++;
                    return [3 /*break*/, 2];
                case 7: return [4 /*yield*/, this.createRuntime()];
                case 8:
                    root = _r.sent();
                    snapshotPath_1 = (0, node_path_1.join)(root.path, "module.wasm");
                    verifySnapshot_1 = function () { return __awaiter(_this, void 0, void 0, function () {
                        var bytes, cause_4, cleanup;
                        var _a;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    if (snapshotHash_1 === undefined)
                                        return [2 /*return*/];
                                    _b.label = 1;
                                case 1:
                                    _b.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(snapshotPath_1, WabtRelease_js_1.WABT_LIMITS.inputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f"))];
                                case 2:
                                    bytes = _b.sent();
                                    if (bytes.sha256 !== snapshotHash_1)
                                        throw new Error("Private WASM snapshot bytes changed.");
                                    return [3 /*break*/, 4];
                                case 3:
                                    cause_4 = _b.sent();
                                    cleanup = cause_4 instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause_4.cleanup : undefined;
                                    if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, __assign({ cause: options.signal.reason }, (cleanup === undefined ? {} : { cleanup: cleanup })));
                                    throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, input.path, "Private WASM snapshot no longer matches selected byte identity.", __assign({ cause: cause_4 }, (cleanup === undefined ? {} : { cleanup: cleanup })));
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                    execute = function (command_1, args_1) {
                        var args_2 = [];
                        for (var _i = 2; _i < arguments.length; _i++) {
                            args_2[_i - 2] = arguments[_i];
                        }
                        return __awaiter(_this, __spreadArray([command_1, args_1], args_2, true), void 0, function (command, args, acceptNonZeroExit) {
                            var snapshot, current;
                            if (acceptNonZeroExit === void 0) { acceptNonZeroExit = false; }
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        capturedOutput = undefined;
                                        return [4 /*yield*/, verifySnapshot_1()];
                                    case 1:
                                        _a.sent();
                                        return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)(__assign(__assign({ command: command.path, arguments: args }, (root === undefined ? {} : { cwd: root.path })), { expectedCommand: command.path, runId: "rea-wabt-".concat((0, node_crypto_1.randomUUID)()), hostEnvironment: this.environment }), {
                                                timeoutMs: WabtRelease_js_1.WABT_LIMITS.timeoutMs,
                                                diagnosticBytes: WabtRelease_js_1.WABT_LIMITS.outputBytes,
                                                acceptNonZeroExit: acceptNonZeroExit,
                                            }, __assign(__assign({}, ((options === null || options === void 0 ? void 0 : options.signal) === undefined
                                                ? {}
                                                : { signal: options.signal })), (this.launcher === undefined ? {} : { launcher: this.launcher })))];
                                    case 2:
                                        snapshot = _a.sent();
                                        return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(command.path, WabtRelease_js_1.WABT_LIMITS.toolBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f"))];
                                    case 3:
                                        current = _a.sent();
                                        if (current.sha256 !== command.sha256)
                                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Configured WABT executable changed during inspection.");
                                        return [4 /*yield*/, verifySnapshot_1()];
                                    case 4:
                                        _a.sent();
                                        return [2 /*return*/, snapshot];
                                }
                            });
                        });
                    };
                    _b = 0, commands_1 = commands_2;
                    _r.label = 9;
                case 9:
                    if (!(_b < commands_1.length)) return [3 /*break*/, 12];
                    command = commands_1[_b];
                    return [4 /*yield*/, execute(command, ["--version"])];
                case 10:
                    version = _r.sent();
                    if (version.stdout.text.trim() !== "1.0.42" ||
                        version.stderr.text !== "")
                        throw new Error("Unsupported ".concat(command.tool, " version banner; expected 1.0.42."));
                    command.version_banner = version.stdout.text;
                    _r.label = 11;
                case 11:
                    _b++;
                    return [3 /*break*/, 9];
                case 12:
                    phase = "artifact";
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(input.path, WabtRelease_js_1.WABT_LIMITS.inputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f"))];
                case 13:
                    selected = _r.sent();
                    artifact = {
                        path: input.path,
                        sha256: selected.sha256,
                        bytes: selected.bytes.length,
                    };
                    candidates = [];
                    _c = 0, _d = new Set(__spreadArray([input.path], input.candidate_paths, true));
                    _r.label = 14;
                case 14:
                    if (!(_c < _d.length)) return [3 /*break*/, 19];
                    path = _d[_c];
                    if (!(path === input.path)) return [3 /*break*/, 15];
                    _e = selected;
                    return [3 /*break*/, 17];
                case 15: return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(path, WabtRelease_js_1.WABT_LIMITS.inputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f"))];
                case 16:
                    _e = _r.sent();
                    _r.label = 17;
                case 17:
                    bytes = _e;
                    candidates.push({
                        path: path,
                        sha256: bytes.sha256,
                        bytes: bytes.bytes.length,
                    });
                    _r.label = 18;
                case 18:
                    _c++;
                    return [3 /*break*/, 14];
                case 19:
                    glue = [];
                    _f = 0, _g = input.glue_paths;
                    _r.label = 20;
                case 20:
                    if (!(_f < _g.length)) return [3 /*break*/, 23];
                    path = _g[_f];
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(path, WabtRelease_js_1.WABT_LIMITS.inputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f"))];
                case 21:
                    bytes = _r.sent();
                    source = new TextDecoder("utf-8", {
                        fatal: true,
                        ignoreBOM: true,
                    }).decode(bytes.bytes);
                    glue.push(__assign({ artifact: { path: path, sha256: bytes.sha256, bytes: bytes.bytes.length } }, (0, WasmGlueAdapter_js_1.associateWasmGlue)(source, path, candidates.map(function (candidate) { return candidate.path; }))));
                    _r.label = 22;
                case 22:
                    _f++;
                    return [3 /*break*/, 20];
                case 23: return [4 /*yield*/, (0, promises_1.writeFile)(snapshotPath_1, selected.bytes, __assign({ flag: "wx", mode: 256 }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                case 24:
                    _r.sent();
                    snapshotHash_1 = selected.sha256;
                    phase = "producer";
                    validate = commands_2[0], objdump = commands_2[1], decode = commands_2[2];
                    if (validate === undefined ||
                        objdump === undefined ||
                        decode === undefined)
                        throw new Error("Incomplete WABT tool profile.");
                    return [4 /*yield*/, execute(validate, validate.arguments, true)];
                case 25:
                    validation = _r.sent();
                    if (validation.exitCode !== 0)
                        throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, {
                            partialObservation: (0, evidence_js_1.createEvidence)({ path: input.path, format: "file", sha256: selected.sha256 }, WabtRelease_js_1.WABT_PROVIDER_IDENTITY, {
                                operation: OPERATION,
                                parameters: input,
                                result: {
                                    artifact: artifact,
                                    validation: "rejected-by-selected-profile",
                                    tool_profile: {
                                        source: "https://github.com/WebAssembly/wabt",
                                        release: "1.0.42",
                                        source_commit: "ff0ef7e0009402740c805a9744c09b05be063e48",
                                        commands: commands_2,
                                    },
                                    exit_code: (_m = validation.exitCode) !== null && _m !== void 0 ? _m : null,
                                    stdout: validation.stdout.text,
                                    stderr: validation.stderr.text,
                                },
                                confidence: "observed",
                                locations: [{ kind: "artifact-path", path: input.path }],
                                limitations: [
                                    "WABT rejected these exact selected bytes with --enable-all; no complete inspection or target execution occurred.",
                                ],
                            }),
                            capturedOutput: {
                                stdout: validation.stdout.text,
                                stderr: validation.stderr.text,
                                truncated: false,
                            },
                        }, [
                            {
                                path: ["path"],
                                reason: "invalid_format",
                                message: "Selected bytes failed WABT validation with --enable-all; inspect retained upstream diagnostics.",
                            },
                        ]);
                    return [4 /*yield*/, execute(objdump, objdump.arguments)];
                case 26:
                    dump = _r.sent();
                    capturedOutput = {
                        stdout: dump.stdout.text,
                        stderr: dump.stderr.text,
                        truncated: false,
                    };
                    if (dump.stderr.text !== "")
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Unexpected WABT section output.");
                    return [4 /*yield*/, execute(decode, decode.arguments)];
                case 27:
                    wat = _r.sent();
                    capturedOutput = {
                        stdout: wat.stdout.text,
                        stderr: wat.stderr.text,
                        truncated: false,
                    };
                    if (!wat.stdout.text.startsWith("(module") || wat.stderr.text !== "")
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Unexpected WABT decoding output.");
                    _h = (0, WabtWat_js_1.parseWabtWat)(wat.stdout.text), imports = _h.imports, exports_1 = _h.exports, customSectionNames = _h.customSectionNames, debugModuleNames = _h.debugModuleNames, interfaceFacts = _h.interface;
                    capturedOutput = {
                        stdout: dump.stdout.text,
                        stderr: dump.stderr.text,
                        truncated: false,
                    };
                    _j = (0, WabtOutput_js_1.parseWabtOutput)(dump.stdout.text, artifact.bytes, customSectionNames, debugModuleNames), sections = _j.sections, headers = _j.headers, details = _j.details;
                    limitations = [
                        "WAT is a decoded representation, not original source or proof of runtime behavior. Custom annotations may retain payloads, but WAT does not establish original binary layout or round-trip byte identity. Original bytes and objdump output remain authoritative.",
                        "Imports and exports retain exact top-level WABT WAT forms. Names remain escaped producer text; unescaped objdump display names are not parsed as unambiguous identifiers.",
                        "JavaScript references are AST-observed static literals only. Candidate matches are associations, not proven data flow, URL-to-file identity or runtime loading. Computed references and aliases are not resolved.",
                        "No target execution or implicit fetch. WABT tools are trusted caller-supplied executables; SHA-256 identifies their bytes, not publisher authenticity. No OS memory sandbox is claimed.",
                        "Each subprocess has a 30-second deadline and 32 MiB combined output budget. Oversized output fails instead of producing truncated success.",
                    ];
                    report = wasmArtifact_js_1.wasmArtifactSchema.parse({
                        artifact: artifact,
                        validation: "valid",
                        sections: sections,
                        imports: imports,
                        exports: exports_1,
                        interface: interfaceFacts,
                        headers: headers,
                        details: details,
                        wat: {
                            text: wat.stdout.text,
                            sha256: digest(wat.stdout.text),
                            representation: "decoded-wat",
                        },
                        tool_profile: {
                            source: "https://github.com/WebAssembly/wabt",
                            release: "1.0.42",
                            source_commit: "ff0ef7e0009402740c805a9744c09b05be063e48",
                            commands: commands_2,
                            timeout_ms: WabtRelease_js_1.WABT_LIMITS.timeoutMs,
                            output_budget_bytes: WabtRelease_js_1.WABT_LIMITS.outputBytes,
                        },
                        candidates: candidates,
                        glue: glue,
                        runtime_execution: "not-performed",
                        network_fetch: "not-performed",
                        limitations: limitations,
                    });
                    result = (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(report, WabtRelease_js_1.WABT_PROVIDER_IDENTITY, {
                        subject: {
                            path: input.path,
                            format: "file",
                            sha256: selected.sha256,
                        },
                        locations: [{ kind: "artifact-path", path: input.path }],
                        limitations: limitations,
                    }));
                    return [3 /*break*/, 29];
                case 28:
                    cause_3 = _r.sent();
                    failure = (0, WabtFailures_js_1.wabtFailure)(cause_3, phase, input.path);
                    result = (0, result_js_1.err)(failure instanceof analysisErrorCore_js_1.AnalysisOutputError &&
                        failure.capturedOutput === undefined &&
                        capturedOutput !== undefined
                        ? new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, failure.reason, {
                            cause: cause_3,
                            capturedOutput: capturedOutput,
                        })
                        : failure);
                    return [3 /*break*/, 29];
                case 29:
                    if (!(root !== undefined)) return [3 /*break*/, 31];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _WabtArtifactProvider_resources, "f").release({
                            kind: "private-runtime-root",
                            resource: root.path,
                            root: root,
                        })];
                case 30:
                    cleanup = _r.sent();
                    partialObservation = result.ok
                        ? undefined
                        : result.error.partialObservation;
                    if (result.ok &&
                        (((_o = options === null || options === void 0 ? void 0 : options.signal) === null || _o === void 0 ? void 0 : _o.aborted) || cleanup.kind === "failed")) {
                        partialObservation = (0, evidence_js_1.createEvidence)((_p = result.value.subject) !== null && _p !== void 0 ? _p : undefined, result.value.provider, {
                            operation: OPERATION,
                            parameters: input,
                            result: result.value.result,
                            confidence: "observed",
                            locations: result.value.locations,
                            limitations: result.value.limitations,
                        });
                    }
                    if (result.ok && ((_q = options === null || options === void 0 ? void 0 : options.signal) === null || _q === void 0 ? void 0 : _q.aborted)) {
                        result = (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, partialObservation === undefined
                            ? undefined
                            : { partialObservation: partialObservation }));
                    }
                    if (cleanup.kind === "failed") {
                        cause = cleanup.cause;
                        retainedObservation = result.ok
                            ? partialObservation
                            : result.error.partialObservation;
                        result = (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError(WabtRelease_js_1.WABT_PROVIDER_IDENTITY.id, [root.path], {
                            reason: cause instanceof Error ? cause.message : String(cause),
                            previous_error: result.ok
                                ? null
                                : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error),
                        }, __assign({ operation: OPERATION, cause: cause }, (retainedObservation === undefined
                            ? {}
                            : { partialObservation: retainedObservation }))));
                    }
                    _r.label = 31;
                case 31: return [2 /*return*/, result];
            }
        });
    });
};
