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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _TsharkCaptureProvider_instances, _TsharkCaptureProvider_resources, _TsharkCaptureProvider_executeRequest, _TsharkCaptureProvider_failure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TsharkCaptureProvider = exports.TSHARK_PROVIDER_IDENTITY = void 0;
var packetFields_js_1 = require("../domain/captures/packetFields.js");
var parseFieldDiscovery_js_1 = require("./parseFieldDiscovery.js");
var LinuxResourceLimits_js_1 = require("../process/LinuxResourceLimits.js");
var parsePacketOutput_js_1 = require("./parsePacketOutput.js");
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactAnalysisResources_js_1 = require("../process/ArtifactAnalysisResources.js");
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var packetCapture_js_1 = require("../domain/captures/packetCapture.js");
var result_js_1 = require("../domain/result.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var OPERATION = "inspect_packet_capture";
exports.TSHARK_PROVIDER_IDENTITY = {
    id: "tshark-capture",
    name: "REA TShark capture adapter",
    version: "tshark@4",
};
/** Inspect selected capture files only, retaining cleanup ownership across failures. */
var TsharkCaptureProvider = /** @class */ (function () {
    function TsharkCaptureProvider(environment, launcher, createRuntime, platform, readArtifact, readLimits) {
        if (environment === void 0) { environment = process.env; }
        if (createRuntime === void 0) { createRuntime = function () {
            return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-tshark-" });
        }; }
        if (platform === void 0) { platform = process.platform; }
        if (readArtifact === void 0) { readArtifact = readStableArtifact_js_1.readStableArtifact; }
        if (readLimits === void 0) { readLimits = LinuxResourceLimits_js_1.readLinuxResourceLimits; }
        _TsharkCaptureProvider_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        this.createRuntime = createRuntime;
        this.platform = platform;
        this.readArtifact = readArtifact;
        this.readLimits = readLimits;
        _TsharkCaptureProvider_resources.set(this, void 0);
        __classPrivateFieldSet(this, _TsharkCaptureProvider_resources, new ArtifactAnalysisResources_js_1.ArtifactAnalysisResources(exports.TSHARK_PROVIDER_IDENTITY.id, OPERATION, readArtifact, readLimits, {
            message: "A packet inspection is already active; retry after it completes.",
            details: { max_concurrent_inspections: 1 },
        }), "f");
    }
    TsharkCaptureProvider.prototype.inspect = function (input, options) {
        var _this = this;
        return __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").run(function () { return __classPrivateFieldGet(_this, _TsharkCaptureProvider_instances, "m", _TsharkCaptureProvider_executeRequest).call(_this, input, options); }, options === null || options === void 0 ? void 0 : options.signal);
    };
    TsharkCaptureProvider.prototype.inspectFields = function (input, options) {
        var _this = this;
        return __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").run(function () { return __classPrivateFieldGet(_this, _TsharkCaptureProvider_instances, "m", _TsharkCaptureProvider_executeRequest).call(_this, input, options); }, options === null || options === void 0 ? void 0 : options.signal, "inspect_packet_fields");
    };
    TsharkCaptureProvider.prototype.close = function () {
        return __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").close();
    };
    return TsharkCaptureProvider;
}());
exports.TsharkCaptureProvider = TsharkCaptureProvider;
_TsharkCaptureProvider_resources = new WeakMap(), _TsharkCaptureProvider_instances = new WeakSet(), _TsharkCaptureProvider_executeRequest = function _TsharkCaptureProvider_executeRequest(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var operation, limits, phase, capturedOutput, resourcePath, effectiveLimits, root, result, configured_1, command_1, tool_1, configuredLimiter_1, limiter_1, limiterIdentity_1, limitArguments_1, snapshotPath, configurationPath_1, execute, version_1, metadata, args, output, report, selected, args, output, matchingPackets, start, end, packets, report, cause_1;
        var _this = this;
        var _a, _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    operation = "path" in input ? OPERATION : "inspect_packet_fields";
                    limits = "path" in input ? LinuxResourceLimits_js_1.BOUNDED_PRODUCER_LIMITS : __assign(__assign({}, LinuxResourceLimits_js_1.BOUNDED_PRODUCER_LIMITS), { output_bytes: 32 * 1024 * 1024 });
                    phase = "configuration";
                    resourcePath = "path" in input ? input.path : "TShark field glossary";
                    _e.label = 1;
                case 1:
                    _e.trys.push([1, 20, , 21]);
                    if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").release()];
                case 2:
                    _e.sent();
                    if (this.platform !== "linux")
                        throw new Error("Packet inspection requires Linux with util-linux prlimit and REA_TSHARK_COMMAND so expanded captures are processed under an enforced address-space limit.");
                    configured_1 = (_b = this.environment.REA_TSHARK_COMMAND) !== null && _b !== void 0 ? _b : "";
                    if (!(0, node_path_1.isAbsolute)(configured_1))
                        throw new Error("Supply absolute REA_TSHARK_COMMAND for TShark 4.x.");
                    return [4 /*yield*/, (0, promises_1.realpath)(configured_1)];
                case 3:
                    command_1 = _e.sent();
                    return [4 /*yield*/, (0, promises_1.access)(command_1, node_fs_1.constants.X_OK)];
                case 4:
                    _e.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").read(command_1, 64 * 1024 * 1024, options === null || options === void 0 ? void 0 : options.signal)];
                case 5:
                    tool_1 = _e.sent();
                    configuredLimiter_1 = (_c = this.environment.REA_TSHARK_PRLIMIT_COMMAND) !== null && _c !== void 0 ? _c : "/usr/bin/prlimit";
                    if (!(0, node_path_1.isAbsolute)(configuredLimiter_1))
                        throw new Error("REA_TSHARK_PRLIMIT_COMMAND must be absolute.");
                    return [4 /*yield*/, (0, promises_1.realpath)(configuredLimiter_1)];
                case 6:
                    limiter_1 = _e.sent();
                    return [4 /*yield*/, (0, promises_1.access)(limiter_1, node_fs_1.constants.X_OK)];
                case 7:
                    _e.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").read(limiter_1, 64 * 1024 * 1024, options === null || options === void 0 ? void 0 : options.signal)];
                case 8:
                    limiterIdentity_1 = _e.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").readLimits(limits)];
                case 9:
                    effectiveLimits = _e.sent();
                    limitArguments_1 = (0, LinuxResourceLimits_js_1.prlimitArgumentVector)(effectiveLimits, command_1);
                    phase = "workspace";
                    return [4 /*yield*/, this.createRuntime()];
                case 10:
                    root = _e.sent();
                    __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").retain(root, undefined);
                    snapshotPath = (0, node_path_1.join)(root.path, "capture");
                    configurationPath_1 = (0, node_path_1.join)(root.path, "configuration");
                    return [4 /*yield*/, (0, promises_1.mkdir)(configurationPath_1, { mode: 448 })];
                case 11:
                    _e.sent();
                    execute = function (args) { return __awaiter(_this, void 0, void 0, function () {
                        var output, previousPhase, current, currentLimiter;
                        var _a, _b, _c, _d;
                        return __generator(this, function (_e) {
                            switch (_e.label) {
                                case 0:
                                    capturedOutput = undefined;
                                    return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)(__assign(__assign({ command: limiter_1, arguments: __spreadArray(__spreadArray([], limitArguments_1, true), args, true) }, (root === undefined ? {} : { cwd: root.path })), { expectedCommand: null, runId: "rea-tshark-".concat((0, node_crypto_1.randomUUID)()), hostEnvironment: __assign(__assign({}, this.environment), { WIRESHARK_CONFIG_DIR: configurationPath_1 }) }), {
                                            timeoutMs: limits.command_timeout_ms,
                                            diagnosticBytes: limits.output_bytes,
                                            acceptNonZeroExit: true,
                                        }, __assign(__assign({}, ((options === null || options === void 0 ? void 0 : options.signal) === undefined
                                            ? {}
                                            : { signal: options.signal })), (this.launcher === undefined ? {} : { launcher: this.launcher })))];
                                case 1:
                                    output = _e.sent();
                                    capturedOutput = {
                                        stdout: output.stdout.text,
                                        stderr: output.stderr.text,
                                        truncated: (_a = output.diagnosticTruncated) !== null && _a !== void 0 ? _a : false,
                                        exit_code: (_b = output.exitCode) !== null && _b !== void 0 ? _b : null,
                                        signal: (_c = output.signal) !== null && _c !== void 0 ? _c : null,
                                    };
                                    previousPhase = phase;
                                    phase = "integrity";
                                    resourcePath = command_1;
                                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").read(command_1, 64 * 1024 * 1024)];
                                case 2:
                                    current = _e.sent();
                                    resourcePath = limiter_1;
                                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").read(limiter_1, 64 * 1024 * 1024)];
                                case 3:
                                    currentLimiter = _e.sent();
                                    if (currentLimiter.sha256 !== limiterIdentity_1.sha256)
                                        throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, limiter_1, "Configured resource limiter changed during analysis.", { capturedOutput: capturedOutput });
                                    if (current.sha256 !== tool_1.sha256)
                                        throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, command_1, "Configured TShark executable changed during analysis.", { capturedOutput: capturedOutput });
                                    phase = previousPhase;
                                    resourcePath = "path" in input ? input.path : command_1;
                                    if (output.exitCode !== 0)
                                        throw new providerAdapterError_js_1.ProviderAdapterError(exports.TSHARK_PROVIDER_IDENTITY.id, operation, {
                                            diagnostics: {
                                                exit_code: (_d = output.exitCode) !== null && _d !== void 0 ? _d : null,
                                                stdout: output.stdout.text,
                                                stderr: output.stderr.text,
                                            },
                                        });
                                    return [2 /*return*/, output];
                            }
                        });
                    }); };
                    phase = "configuration";
                    return [4 /*yield*/, execute(["--version"])];
                case 12:
                    version_1 = _e.sent();
                    if (!/^TShark \(Wireshark\) 4\.[0-9]+\.[0-9]+(?:[ .(\r\n]|$)/u.test(version_1.stdout.text))
                        throw new Error("Expected TShark 4.x; inspect the selected installation.");
                    metadata = function (args, diagnostics) { return ({
                        diagnostics: diagnostics,
                        tool: {
                            configured_path: configured_1,
                            path: command_1,
                            sha256: tool_1.sha256,
                            version_banner: version_1.stdout.text,
                            version_diagnostics: version_1.stderr.text,
                            arguments: __spreadArray([], args, true),
                        },
                        resource_limiter: {
                            configured_path: configuredLimiter_1,
                            path: limiter_1,
                            sha256: limiterIdentity_1.sha256,
                            arguments: limitArguments_1,
                        },
                        limits: __assign(__assign({}, limits), effectiveLimits),
                        hardware_acquisition: "not-performed",
                    }); };
                    if (!!("path" in input)) return [3 /*break*/, 14];
                    phase = "producer";
                    args = ["-G", "fields"];
                    return [4 /*yield*/, execute(args)];
                case 13:
                    output = _e.sent();
                    report = packetFields_js_1.packetFieldsCatalogSchema.parse(__assign(__assign(__assign({ selection: input }, (0, parseFieldDiscovery_js_1.parseFieldDiscovery)(output.stdout.text, input)), metadata(args, output.stderr.text)), { limits: __assign(__assign(__assign({}, limits), effectiveLimits), { record_budget_bytes: parseFieldDiscovery_js_1.FIELD_RECORD_BUDGET }), configuration: "private-empty-personal-profile" }));
                    result = (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(report, exports.TSHARK_PROVIDER_IDENTITY, {
                        subject: { path: command_1, sha256: tool_1.sha256, format: "file" },
                        limitations: [
                            "Protocol and field registrations describe the selected installation, not traffic observed in a capture. Duplicate abbreviations remain distinct producer records with source line numbers.",
                            "Each request probes again without caching. The private empty personal profile does not fingerprint or isolate installed libraries, global configuration or plugins; they remain trusted.",
                            "No capture file, interface or device is opened. Resource ceilings do not constitute an OS sandbox. Glossary output is capped at 32 MiB and selected record representation at 8 MiB before expansion.",
                        ],
                    }));
                    return [3 /*break*/, 19];
                case 14:
                    phase = "artifact";
                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").read(input.path, LinuxResourceLimits_js_1.BOUNDED_PRODUCER_LIMITS.input_bytes, options === null || options === void 0 ? void 0 : options.signal)];
                case 15:
                    selected = _e.sent();
                    phase = "workspace";
                    return [4 /*yield*/, (0, promises_1.writeFile)(snapshotPath, selected.bytes, {
                            flag: "wx",
                            mode: 256,
                        })];
                case 16:
                    _e.sent();
                    phase = "producer";
                    args = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
                        "-n",
                        "-r",
                        "capture",
                        "-T",
                        "json",
                        "--no-duplicate-keys",
                        "--temp-dir=."
                    ], (input.two_pass ? ["-2"] : []), true), (input.packet_limit === null
                        ? []
                        : ["-c", String(input.packet_limit)]), true), (input.display_filter === null
                        ? []
                        : ["-Y", input.display_filter]), true), input.decode_as.flatMap(function (value) { return ["-d", value]; }), true), __spreadArray([], new Set(__spreadArray(["frame.number"], input.fields, true)), true).flatMap(function (field) { return ["-e", field]; }), true);
                    return [4 /*yield*/, execute(args)];
                case 17:
                    output = _e.sent();
                    phase = "integrity";
                    resourcePath = snapshotPath;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").read(snapshotPath, LinuxResourceLimits_js_1.BOUNDED_PRODUCER_LIMITS.input_bytes)];
                case 18:
                    if ((_e.sent())
                        .sha256 !== selected.sha256)
                        throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, snapshotPath, "TShark changed the private capture copy.", capturedOutput === undefined ? {} : { capturedOutput: capturedOutput });
                    phase = "producer";
                    resourcePath = "path" in input ? input.path : command_1;
                    matchingPackets = (0, parsePacketOutput_js_1.parsePacketOutput)(output.stdout.text, input.fields);
                    start = Math.min(input.match_offset, matchingPackets.length);
                    end = input.match_limit === null
                        ? matchingPackets.length
                        : start +
                            Math.min(input.match_limit, matchingPackets.length - start);
                    packets = matchingPackets.slice(start, end);
                    report = packetCapture_js_1.packetCaptureSchema.parse(__assign({ artifact: {
                            path: input.path,
                            sha256: selected.sha256,
                            bytes: selected.bytes.length,
                        }, selection: input, packets: packets, output_window: {
                            matching_packets: matchingPackets.length,
                            returned_packets: packets.length,
                            has_more: end < matchingPackets.length,
                        }, read_scope: input.packet_limit === null ? "to-eof" : "up-to-input-packet-limit", configuration: "private-empty-personal-profile" }, metadata(args, output.stderr.text)));
                    result = (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(report, exports.TSHARK_PROVIDER_IDENTITY, {
                        subject: {
                            path: input.path,
                            sha256: selected.sha256,
                            format: "file",
                        },
                        locations: [{ kind: "artifact-path", path: input.path }],
                        limitations: [
                            "Fields are TShark dissector observations under the selected filter/decode-as/pass settings, not independently verified protocol semantics. Missing fields are absent from the producer output, not known zero or empty values.",
                            "Packet limits count input packets before display filtering. Filtered results do not establish whole-capture or device traffic absence. Two-pass reassembly cannot recover bytes missing from the recording or beyond the read limit.",
                            "Repeated field values remain ordered string arrays; raw packet bytes are included only when explicitly selected as a supported field. Export index/score metadata are omitted. All stderr, including warnings on exit zero, is retained.",
                            "A private empty personal configuration is used. Installed libraries, global configuration and dissector plugins are trusted and not fully fingerprinted. File-only analysis and disabled name resolution do not constitute an OS sandbox.",
                            "Linux prlimit enforces soft and hard ceilings before execution, preserving stricter inherited limits: at most 1 GiB address space per process, 64 MiB per file, 30 CPU seconds and no core dumps. Effective limits are reported. Resident input is capped at 32 MiB, each command at 30 wall-clock seconds and combined output at 4 MiB. Output overflow fails. These are per-process/per-file limits, not aggregate memory or filesystem quotas; caller-supplied tools and the limiter are trusted.",
                        ],
                    }));
                    _e.label = 19;
                case 19: return [3 /*break*/, 21];
                case 20:
                    cause_1 = _e.sent();
                    if (root !== undefined &&
                        cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                        cause_1.cleanupOwner !== undefined)
                        __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").retain(root, cause_1.cleanupOwner);
                    result = (0, result_js_1.err)(__classPrivateFieldGet(this, _TsharkCaptureProvider_instances, "m", _TsharkCaptureProvider_failure).call(this, cause_1, phase, resourcePath, (_d = root === null || root === void 0 ? void 0 : root.path) !== null && _d !== void 0 ? _d : null, effectiveLimits, capturedOutput, operation, limits));
                    return [3 /*break*/, 21];
                case 21: return [2 /*return*/, __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").finish(result, function (execution) {
                        var _a;
                        return (0, evidence_js_1.createEvidence)((_a = execution.subject) !== null && _a !== void 0 ? _a : undefined, execution.provider, {
                            operation: operation,
                            parameters: input,
                            result: execution.result,
                            confidence: "observed",
                            locations: execution.locations,
                            limitations: execution.limitations,
                        });
                    }, operation)];
            }
        });
    });
}, _TsharkCaptureProvider_failure = function _TsharkCaptureProvider_failure(cause, phase, path, workspacePath, effectiveLimits, observedOutput, operation, limits) {
    if (operation === void 0) { operation = OPERATION; }
    if (limits === void 0) { limits = LinuxResourceLimits_js_1.BOUNDED_PRODUCER_LIMITS; }
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined)
        return __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").cleanupFailure(cause.cleanup, cause, observedOutput, operation);
    if ((cause instanceof Error && cause.name === "AbortError") ||
        (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled"))
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause });
    if (cause instanceof parseFieldDiscovery_js_1.FieldDiscoveryBudgetError)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", cause.message, { record_budget_bytes: parseFieldDiscovery_js_1.FIELD_RECORD_BUDGET }, __assign({ cause: cause }, (observedOutput === undefined
            ? {}
            : { capturedOutput: observedOutput })));
    var reason = cause instanceof Error ? cause.message : String(cause);
    if (cause instanceof OwnedCommand_js_1.OwnedCommandFailure)
        return __classPrivateFieldGet(this, _TsharkCaptureProvider_resources, "f").commandFailure(cause, limits, effectiveLimits, operation);
    if (phase === "workspace") {
        var code = cause instanceof Error &&
            "code" in cause &&
            typeof cause.code === "string"
            ? cause.code
            : null;
        if (code === "ENOSPC" || code === "EDQUOT" || code === "EFBIG")
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", "Private analysis workspace failed (".concat(code, "): ").concat(reason), { workspace_path: workspacePath, system_code: code }, { cause: cause });
        return new providerAdapterError_js_1.ProviderAdapterError(exports.TSHARK_PROVIDER_IDENTITY.id, operation, {
            cause: cause,
            userMessage: "Cannot prepare the private analysis workspace: ".concat(reason),
            diagnostics: {
                stage: "workspace",
                workspace_path: workspacePath,
                system_code: code,
                reason: reason,
            },
        });
    }
    if (phase === "integrity") {
        var detail = __assign({ cause: cause }, (observedOutput === undefined
            ? {}
            : { capturedOutput: observedOutput }));
        if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
            ["limit", "integrity", "path"].includes(cause.reason))
            return new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, path, "Post-run identity verification failed for ".concat(path, ": ").concat(reason), detail);
        return new providerAdapterError_js_1.ProviderAdapterError(exports.TSHARK_PROVIDER_IDENTITY.id, operation, __assign(__assign({}, detail), { diagnostics: { stage: "integrity", resource_path: path, reason: reason } }));
    }
    if (phase === "configuration")
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(exports.TSHARK_PROVIDER_IDENTITY.id, operation, reason, __assign(__assign({ cause: cause }, (observedOutput === undefined
            ? {}
            : { capturedOutput: observedOutput })), { userMessage: "".concat(reason, " On Linux, configure TShark 4.x through REA_TSHARK_COMMAND and util-linux prlimit through REA_TSHARK_PRLIMIT_COMMAND (default /usr/bin/prlimit).") }));
    if (phase === "artifact" &&
        cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        cause.reason === "limit")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", reason, { input_bytes: LinuxResourceLimits_js_1.BOUNDED_PRODUCER_LIMITS.input_bytes }, { cause: cause });
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "integrity")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, path, reason, {
            cause: cause,
        });
    if (phase === "artifact" &&
        cause instanceof Error &&
        "code" in cause &&
        (cause.code === "EACCES" || cause.code === "EPERM"))
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, path, cause.code, {
            cause: cause,
        });
    if (phase === "artifact")
        return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
            { path: ["path"], reason: "invalid_value", message: reason },
        ]);
    return new analysisErrorCore_js_1.AnalysisOutputError(operation, reason, __assign({ cause: cause }, (observedOutput === undefined
        ? {}
        : { capturedOutput: observedOutput })));
};
