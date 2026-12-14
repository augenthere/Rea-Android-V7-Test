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
var _PcapProvider_resources;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PcapProvider = exports.PCAP_PROVIDER_IDENTITY = void 0;
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var pcapAnalysis_js_1 = require("../domain/pcap/pcapAnalysis.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var result_js_1 = require("../domain/result.js");
var PcapConfiguration_js_1 = require("./PcapConfiguration.js");
var PcapOutput_js_1 = require("./PcapOutput.js");
var PcapCommand_js_1 = require("./PcapCommand.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var pcapEvidence_js_1 = require("../domain/pcap/pcapEvidence.js");
var PcapNativeBound_js_1 = require("./PcapNativeBound.js");
var PcapSnapshot_js_1 = require("./PcapSnapshot.js");
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var ArtifactAnalysisResources_js_1 = require("../process/ArtifactAnalysisResources.js");
var LinuxResourceLimits_js_1 = require("../process/LinuxResourceLimits.js");
exports.PCAP_PROVIDER_IDENTITY = {
    id: "pcap",
    name: "Packet capture analysis",
    version: null,
};
var FIELDS = [
    "frame.number",
    "frame.protocols",
    "ip.src",
    "ip.dst",
    "ipv6.src",
    "ipv6.dst",
    "dns.flags.response",
    "dns.qry.name",
    "dns.a",
    "dns.aaaa",
    "tls.handshake.extensions_server_name",
    "http.request.full_uri",
];
var pcapPartialEvidence = function (request, provider, path, identity, result, limitations) {
    return (0, pcapEvidence_js_1.createPcapEvidence)(request, {
        subject: { path: path, format: "file", sha256: identity.sha256 },
        provider: provider,
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        rawResult: null,
        limitations: limitations,
        locations: [{ kind: "artifact-path", path: path }],
    });
};
var pcapCommandCleanupError = function (operation, snapshotPath, cleanup, capturedOutput, partialObservation) {
    return new providerCleanupError_js_1.ProviderCleanupError("pcap", __spreadArray([], new Set(__spreadArray(__spreadArray([], (snapshotPath === undefined ? [] : [snapshotPath]), true), cleanup.resources, true)), true), {
        reason: cleanup.reason,
        previous_error: null,
        captured_output: {
            stdout: capturedOutput.stdout,
            stderr: capturedOutput.stderr,
            truncated: cleanup.capturedOutput.truncated,
        },
    }, __assign({ operation: operation }, (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
};
/** Inspect saved captures through bounded, owned tool processes and one stable input copy. */
var PcapProvider = /** @class */ (function () {
    function PcapProvider(options) {
        if (options === void 0) { options = {}; }
        var _a;
        _PcapProvider_resources.set(this, new ArtifactAnalysisResources_js_1.ArtifactAnalysisResources("pcap", "inspect_pcap_capture", readStableArtifact_js_1.readStableArtifact, LinuxResourceLimits_js_1.readLinuxResourceLimits, {
            message: "A packet summary is already active; retry after it completes.",
            details: { max_concurrent_inspections: 1 },
        }));
        this.snapshots = new Set();
        this.snapshotFailures = new Map();
        this.commands = new Map();
        this.nativeLimitations = [];
        this.environment = (_a = options.environment) !== null && _a !== void 0 ? _a : process.env;
        this.launcher = options.launcher;
    }
    PcapProvider.prototype.run = function (operation, command, args, limits, signal, snapshot, inputPath) {
        return __awaiter(this, void 0, void 0, function () {
            var cleanup, retainedCommand, output, failure;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, PcapCommand_js_1.runPcapCommand)(__assign(__assign(__assign(__assign({ operation: operation, command: command, arguments: args, limits: limits, signal: signal, environment: snapshot === undefined
                                ? this.environment
                                : __assign(__assign({}, this.environment), { WIRESHARK_CONFIG_DIR: snapshot.configurationPath }) }, (inputPath === undefined ? {} : { inputPath: inputPath })), (inputPath === undefined || this.nativeBound === undefined
                            ? {}
                            : { nativeBound: this.nativeBound })), (this.launcher === undefined ? {} : { launcher: this.launcher })), { retain: function (owner, resources, reason, capturedOutput) {
                                retainedCommand = {
                                    snapshot: snapshot,
                                    resources: resources,
                                    reason: reason,
                                    capturedOutput: capturedOutput,
                                    ownerReleased: false,
                                    failure: undefined,
                                };
                                _this.commands.set(owner, retainedCommand);
                                cleanup = { reason: reason, resources: resources, capturedOutput: capturedOutput };
                            } }))];
                    case 1:
                        output = _a.sent();
                        if (inputPath === undefined && cleanup !== undefined) {
                            failure = new providerCleanupError_js_1.ProviderCleanupError("pcap", cleanup.resources, {
                                reason: cleanup.reason,
                                previous_error: null,
                                captured_output: {
                                    stdout: output.stdout,
                                    stderr: output.stderr,
                                    truncated: cleanup.capturedOutput.truncated,
                                },
                            }, { operation: operation });
                            if (retainedCommand !== undefined)
                                retainedCommand.failure = failure;
                            throw failure;
                        }
                        return [2 /*return*/, output];
                }
            });
        });
    };
    PcapProvider.prototype.prepareCaptureBound = function () {
        return __awaiter(this, void 0, void 0, function () {
            var prepared;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, PcapNativeBound_js_1.preparePcapNativeBound)(this.environment, __classPrivateFieldGet(this, _PcapProvider_resources, "f"))];
                    case 1:
                        prepared = _a.sent();
                        this.nativeBound = prepared.nativeBound;
                        this.nativeLimitations = prepared.limitations;
                        return [2 /*return*/];
                }
            });
        });
    };
    PcapProvider.prototype.client = function (operation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var selection, identity, _i, _a, _b, name_1, version;
            var _this = this;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        selection = (0, PcapConfiguration_js_1.resolvePcapTools)(this.environment);
                        return [4 /*yield*/, (0, PcapConfiguration_js_1.inspectPcapClient)(selection, function (command) { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, this.run(operation, command, ["--version"], { timeoutMs: 20000, maxOutputBytes: 64 * 1024 }, signal)];
                                        case 1: return [2 /*return*/, (_a.sent()).stdout];
                                    }
                                });
                            }); })];
                    case 1:
                        identity = _c.sent();
                        for (_i = 0, _a = [
                            ["tshark", identity.tsharkVersion],
                            ["capinfos", identity.capinfosVersion],
                        ]; _i < _a.length; _i++) {
                            _b = _a[_i], name_1 = _b[0], version = _b[1];
                            if (version === null)
                                throw new PcapConfiguration_js_1.PcapConfigurationFailure("".concat(name_1, "_version_unresolved"), "The selected ".concat(name_1, " command did not report a version. Set REA_").concat(name_1.toUpperCase(), "_COMMAND to its absolute executable path."));
                        }
                        return [2 /*return*/, {
                                selection: selection,
                                client: {
                                    tshark_command: selection.tshark.command,
                                    tshark_source: selection.tshark.source,
                                    tshark_version: identity.tsharkVersion,
                                    capinfos_command: selection.capinfos.command,
                                    capinfos_source: selection.capinfos.source,
                                    capinfos_version: identity.capinfosVersion,
                                },
                            }];
                }
            });
        });
    };
    PcapProvider.prototype.inspectAvailability = function (signal) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _PcapProvider_resources, "f").run(function () { return __awaiter(_this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _a = result_js_1.ok;
                                    return [4 /*yield*/, this.inspectAvailabilityAdmitted(signal)];
                                case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                            }
                        }); }); }, signal)];
                    case 1:
                        result = _a.sent();
                        if (!result.ok)
                            throw result.error;
                        return [2 /*return*/, result.value];
                }
            });
        });
    };
    PcapProvider.prototype.inspectAvailabilityAdmitted = function (signal) {
        return __awaiter(this, void 0, void 0, function () {
            var client, cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, this.client("inspect_pcap_client", signal)];
                    case 1:
                        client = (_a.sent()).client;
                        if (process.platform !== "linux" && process.platform !== "win32")
                            return [2 /*return*/, {
                                    status: "unavailable",
                                    code: "unsupported_host",
                                    reason: "No enforceable native memory boundary is available for capture summaries on this host.",
                                    diagnostics: client,
                                }];
                        return [4 /*yield*/, this.prepareCaptureBound()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, {
                                status: "available",
                                code: null,
                                reason: null,
                                diagnostics: client,
                            }];
                    case 3:
                        cause_1 = _a.sent();
                        if (cause_1 instanceof providerCleanupError_js_1.ProviderCleanupError)
                            throw cause_1;
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) || cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError("inspect_pcap_client", { cause: cause_1 });
                        if (cause_1 instanceof PcapConfiguration_js_1.PcapConfigurationFailure)
                            return [2 /*return*/, (0, PcapConfiguration_js_1.pcapConfigurationAvailability)(cause_1)];
                        return [2 /*return*/, {
                                status: "unavailable",
                                code: cause_1 instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError
                                    ? "executable_missing"
                                    : "version_unresolved",
                                reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                                diagnostics: {},
                            }];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    PcapProvider.prototype.discard = function (snapshot) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        if (__spreadArray([], this.commands.values(), true).some(function (command) { return command.snapshot === snapshot && !command.ownerReleased; }))
                            throw new Error("An unreleased command still owns the capture snapshot");
                        return [4 /*yield*/, snapshot.close()];
                    case 1:
                        _b.sent();
                        this.snapshots.delete(snapshot);
                        (_a = this.snapshotFailures.get(snapshot)) === null || _a === void 0 ? void 0 : _a.resolveCleanup();
                        this.snapshotFailures.delete(snapshot);
                        return [2 /*return*/, undefined];
                    case 2:
                        cause_2 = _b.sent();
                        return [2 /*return*/, new providerCleanupError_js_1.ProviderCleanupError("pcap", [snapshot.path], { reason: String(cause_2) }, { operation: "inspect_pcap_capture", cause: cause_2 })];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PcapProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var failures, cause_3, _i, _a, _b, owner, command, result, cause_4, _c, _d, snapshot, failure, _e, _f, _g, owner, command;
            var _h;
            return __generator(this, function (_j) {
                switch (_j.label) {
                    case 0:
                        failures = [];
                        _j.label = 1;
                    case 1:
                        _j.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _PcapProvider_resources, "f").close()];
                    case 2:
                        _j.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_3 = _j.sent();
                        failures.push(cause_3);
                        return [3 /*break*/, 4];
                    case 4:
                        _i = 0, _a = this.commands;
                        _j.label = 5;
                    case 5:
                        if (!(_i < _a.length)) return [3 /*break*/, 10];
                        _b = _a[_i], owner = _b[0], command = _b[1];
                        if (command.ownerReleased)
                            return [3 /*break*/, 9];
                        _j.label = 6;
                    case 6:
                        _j.trys.push([6, 8, , 9]);
                        return [4 /*yield*/, owner.stop()];
                    case 7:
                        result = _j.sent();
                        if (result.status === "incomplete")
                            failures.push(result.reason);
                        else if (result.status === "not-owned")
                            failures.push("Command ownership remains unresolved");
                        else {
                            command.ownerReleased = true;
                            if (command.snapshot === undefined) {
                                (_h = command.failure) === null || _h === void 0 ? void 0 : _h.resolveCleanup();
                                this.commands.delete(owner);
                            }
                        }
                        return [3 /*break*/, 9];
                    case 8:
                        cause_4 = _j.sent();
                        failures.push(cause_4);
                        return [3 /*break*/, 9];
                    case 9:
                        _i++;
                        return [3 /*break*/, 5];
                    case 10:
                        _c = 0, _d = this.snapshots;
                        _j.label = 11;
                    case 11:
                        if (!(_c < _d.length)) return [3 /*break*/, 14];
                        snapshot = _d[_c];
                        return [4 /*yield*/, this.discard(snapshot)];
                    case 12:
                        failure = _j.sent();
                        if (failure !== undefined) {
                            failures.push(failure);
                        }
                        else {
                            for (_e = 0, _f = this.commands; _e < _f.length; _e++) {
                                _g = _f[_e], owner = _g[0], command = _g[1];
                                if (command.snapshot !== snapshot)
                                    continue;
                                this.commands.delete(owner);
                            }
                        }
                        _j.label = 13;
                    case 13:
                        _c++;
                        return [3 /*break*/, 11];
                    case 14:
                        if (failures.length > 0)
                            throw new providerCleanupError_js_1.ProviderCleanupError("pcap", __spreadArray([], this.snapshots, true).map(function (snapshot) { return snapshot.path; })
                                .concat(__spreadArray([], this.commands.values(), true).flatMap(function (command) { return command.resources; })), { reason: "Owned process or snapshot cleanup failed" }, { operation: "pcap.close", cause: new AggregateError(failures) });
                        return [2 /*return*/];
                }
            });
        });
    };
    PcapProvider.prototype.execute = function (request, options) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _PcapProvider_resources, "f").run(function () { return _this.executeAdmitted(request, options); }, options === null || options === void 0 ? void 0 : options.signal)];
            });
        });
    };
    PcapProvider.prototype.executeAdmitted = function (request, options) {
        return __awaiter(this, void 0, void 0, function () {
            var signal, snapshot, result, _a, selection, client, provider, identity, captured, data, cause_5, pendingCommand, cleanup, partialObservation, capturedOutput, cleanupFailure;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        signal = options === null || options === void 0 ? void 0 : options.signal;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 9, , 10]);
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [4 /*yield*/, this.client(request.operation, signal)];
                    case 2:
                        _a = _b.sent(), selection = _a.selection, client = _a.client;
                        provider = __assign(__assign({}, exports.PCAP_PROVIDER_IDENTITY), { version: client.tshark_version });
                        if (!(request.operation === "inspect_pcap_client")) return [3 /*break*/, 3];
                        result = (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(pcapAnalysis_js_1.pcapResultSchemas.inspect_pcap_client.parse({ client: client }), provider));
                        return [3 /*break*/, 8];
                    case 3: return [4 /*yield*/, this.prepareCaptureBound()];
                    case 4:
                        _b.sent();
                        return [4 /*yield*/, PcapSnapshot_js_1.PcapSnapshot.create()];
                    case 5:
                        snapshot = _b.sent();
                        this.snapshots.add(snapshot);
                        return [4 /*yield*/, snapshot.capture(request.input.path, signal)];
                    case 6:
                        identity = _b.sent();
                        return [4 /*yield*/, this.inspectCapture(selection, snapshot, request.input.path, identity, signal, request, provider, client)];
                    case 7:
                        captured = _b.sent();
                        data = pcapAnalysis_js_1.pcapResultSchemas.inspect_pcap_capture.parse(__assign({ client: client }, captured.result));
                        result = (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(data, provider, {
                            subject: {
                                path: request.input.path,
                                format: "file",
                                sha256: identity.sha256,
                            },
                            limitations: captured.limitations,
                        }));
                        _b.label = 8;
                    case 8: return [3 /*break*/, 10];
                    case 9:
                        cause_5 = _b.sent();
                        result = (0, result_js_1.err)(cause_5 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_5
                            : (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                ? new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, { cause: cause_5 })
                                : cause_5 instanceof PcapConfiguration_js_1.PcapConfigurationFailure
                                    ? (0, PcapConfiguration_js_1.pcapToolUnavailable)(request.operation, cause_5.message, {
                                        cause: cause_5,
                                    })
                                    : new analysisErrorCore_js_1.AnalysisProtocolError("Packet-capture analysis failed: ".concat(cause_5 instanceof Error ? cause_5.message : String(cause_5)), { cause: cause_5 }));
                        return [3 /*break*/, 10];
                    case 10:
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) && result.ok)
                            result = (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, {
                                cause: signal.reason,
                                partialObservation: (0, pcapEvidence_js_1.createPcapEvidence)(request, result.value),
                            }));
                        pendingCommand = snapshot === undefined
                            ? undefined
                            : __spreadArray([], this.commands.values(), true).find(function (command) { return command.snapshot === snapshot; });
                        if (!(snapshot !== undefined && pendingCommand === undefined)) return [3 /*break*/, 12];
                        return [4 /*yield*/, this.discard(snapshot)];
                    case 11:
                        cleanup = _b.sent();
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) && result.ok)
                            result = (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, {
                                cause: signal.reason,
                                partialObservation: (0, pcapEvidence_js_1.createPcapEvidence)(request, result.value),
                            }));
                        if (cleanup !== undefined)
                            result = result.ok
                                ? (0, result_js_1.err)(cleanup.retainPartialObservation((0, pcapEvidence_js_1.createPcapEvidence)(request, result.value)))
                                : (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanup, request.operation));
                        _b.label = 12;
                    case 12:
                        if (snapshot !== undefined &&
                            pendingCommand !== undefined &&
                            (result.ok || !(result.error instanceof providerCleanupError_js_1.ProviderCleanupError))) {
                            partialObservation = result.ok
                                ? (0, pcapEvidence_js_1.createPcapEvidence)(request, result.value)
                                : result.error.partialObservation;
                            capturedOutput = result.ok
                                ? undefined
                                : result.error.capturedOutput;
                            cleanupFailure = new providerCleanupError_js_1.ProviderCleanupError("pcap", __spreadArray([], new Set(__spreadArray([snapshot.path], pendingCommand.resources, true)), true), __assign({ reason: pendingCommand.reason, previous_error: result.ok ? null : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error) }, (capturedOutput === undefined &&
                                pendingCommand.capturedOutput.stdout === "" &&
                                pendingCommand.capturedOutput.stderr === ""
                                ? {}
                                : {
                                    captured_output: __assign({}, (capturedOutput !== null && capturedOutput !== void 0 ? capturedOutput : pendingCommand.capturedOutput)),
                                })), __assign({ operation: request.operation }, (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
                            result = (0, result_js_1.err)(cleanupFailure);
                        }
                        if (snapshot !== undefined &&
                            this.snapshots.has(snapshot) &&
                            !result.ok &&
                            result.error.cleanupIncomplete)
                            this.snapshotFailures.set(snapshot, result.error);
                        return [2 /*return*/, result];
                }
            });
        });
    };
    PcapProvider.prototype.inspectCapture = function (selection, snapshot, path, identity, signal, request, provider, client) {
        return __awaiter(this, void 0, void 0, function () {
            var info, metadata, dissected, fields, captured, full;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.run("inspect_pcap_capture", selection.capinfos.command, ["-M", "--", snapshot.path], { timeoutMs: 60000, maxOutputBytes: 64 * 1024 }, signal, snapshot, path)];
                    case 1:
                        info = _a.sent();
                        metadata = (0, PcapOutput_js_1.parseCapinfosOutput)(info.stdout);
                        if (metadata.sha256 !== null && metadata.sha256 !== identity.sha256)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("capinfos SHA256 disagrees with the owned capture snapshot");
                        if (info.cleanup !== undefined)
                            throw pcapCommandCleanupError(request.operation, snapshot.path, info.cleanup, info, pcapPartialEvidence(request, provider, path, identity, {
                                client: client,
                                target: __assign({ path: path }, identity),
                                stage: "capinfos-complete-tshark-not-run",
                                file_type: metadata.fileType,
                                encapsulation: metadata.encapsulation,
                                packet_count: metadata.packetCount,
                                capture_start: metadata.captureStart,
                                capture_end: metadata.captureEnd,
                                capture_duration_seconds: metadata.captureDurationSeconds,
                                snapshot_length: metadata.snapshotLength,
                            }, [
                                "capinfos output was parsed from a complete bounded stream, but process-tree cleanup remains unconfirmed; tshark was not run",
                            ]));
                        return [4 /*yield*/, this.run("inspect_pcap_capture", selection.tshark.command, __spreadArray([
                                "-n",
                                "-r",
                                snapshot.path,
                                "-T",
                                "json",
                                "--no-duplicate-keys",
                                "--temp-dir=".concat(snapshot.configurationPath)
                            ], FIELDS.flatMap(function (field) { return ["-e", field]; }), true), { timeoutMs: 300000, maxOutputBytes: PcapOutput_js_1.TSHARK_JSON_MAX_BYTES }, signal, snapshot, path)];
                    case 2:
                        dissected = _a.sent();
                        return [4 /*yield*/, (0, PcapOutput_js_1.parseTsharkJsonOutput)(dissected.stdout, signal)];
                    case 3:
                        fields = _a.sent();
                        return [4 /*yield*/, snapshot.verify(identity, path, signal)];
                    case 4:
                        _a.sent();
                        if (fields.packetCount !== metadata.packetCount)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("capinfos counted ".concat(String(metadata.packetCount), " packets but tshark returned ").concat(String(fields.packetCount)));
                        captured = {
                            result: {
                                target: __assign({ path: path }, identity),
                                file_type: metadata.fileType,
                                encapsulation: metadata.encapsulation,
                                packet_count: metadata.packetCount,
                                capture_start: metadata.captureStart,
                                capture_end: metadata.captureEnd,
                                capture_duration_seconds: metadata.captureDurationSeconds,
                                diagnostics: {
                                    capinfos_stderr: info.stderr,
                                    tshark_stderr: dissected.stderr,
                                },
                                snapshot_length: metadata.snapshotLength,
                                endpoints: fields.endpoints,
                                endpoint_count: fields.endpointCount,
                                dns_queries: fields.dnsQueries,
                                dns_query_count: fields.dnsQueryCount,
                                tls_sni_values: fields.tlsSniValues,
                                tls_sni_count: fields.tlsSniCount,
                                protocol_distribution: fields.protocolDistribution,
                                protocol_count: fields.protocolCount,
                                http_request_uris: fields.httpRequestUris,
                                http_request_uri_count: fields.httpRequestUriCount,
                                http_uri_redaction_count: fields.httpUriRedactionCount,
                                unattributed_dns_addresses: fields.unattributedDnsAddresses,
                                unattributed_dns_address_count: fields.unattributedDnsAddressCount,
                                unattributed_dns_packet_count: fields.unattributedDnsPackets,
                                coverage: fields.partial ? "partial" : "complete",
                            },
                            limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], this.nativeLimitations, true), [
                                "Both tools read one owned snapshot; target identity comes from its admitted source descriptor",
                                "DNS address values are associated only with a single question in the same response packet; values may include additional DNS records, not only final resolution answers",
                                "Only bytes present in the saved capture are examined; encryption and capture truncation can hide higher-level fields"
                            ], false), (fields.partial
                                ? [
                                    "One or more projected categories were capped, credential-bearing URIs were omitted or coalesced, or DNS address attribution remains unresolved; counts retain the examined totals",
                                ]
                                : []), true), (fields.httpUriRedactionCount > 0
                                ? [
                                    "HTTP transport credentials were excluded; ambiguous credential spans cause the URI to be omitted",
                                ]
                                : []), true), (fields.unattributedDnsPackets > 0
                                ? [
                                    "DNS address attribution was unresolved in ".concat(String(fields.unattributedDnsPackets), " packet(s); unattributed addresses are retained separately"),
                                ]
                                : []), true),
                        };
                        if (dissected.cleanup !== undefined) {
                            full = pcapAnalysis_js_1.pcapResultSchemas.inspect_pcap_capture.parse(__assign({ client: client }, captured.result));
                            throw pcapCommandCleanupError(request.operation, snapshot.path, dissected.cleanup, dissected, pcapPartialEvidence(request, provider, path, identity, full, captured.limitations));
                        }
                        return [2 /*return*/, captured];
                }
            });
        });
    };
    return PcapProvider;
}());
exports.PcapProvider = PcapProvider;
_PcapProvider_resources = new WeakMap();
