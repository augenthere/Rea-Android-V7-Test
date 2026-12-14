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
var _HopperApplicationLauncher_instances, _HopperApplicationLauncher_launchPreparedTarget, _HopperApplicationLauncher_acquireLaunchLease, _HopperApplicationLauncher_writeBootstrap, _HopperApplicationLauncher_privateDisplay;
Object.defineProperty(exports, "__esModule", { value: true });
exports.usesLinuxDemo = exports.linuxDemoLaunch = exports.HopperApplicationLauncher = void 0;
var node_child_process_1 = require("node:child_process");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_util_1 = require("node:util");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var result_js_1 = require("../domain/result.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ProcessOwnership_js_1 = require("../process/ProcessOwnership.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var ProviderDeadline_js_1 = require("../process/ProviderDeadline.js");
var LinuxPrivateDisplayProbe_js_1 = require("./LinuxPrivateDisplayProbe.js");
var HopperMachOImage_js_1 = require("./HopperMachOImage.js");
var HopperLease_js_1 = require("../process/HopperLease.js");
var HopperSessionValues_js_1 = require("./HopperSessionValues.js");
var HopperMacPublisher_js_1 = require("./HopperMacPublisher.js");
var LinuxHopper_js_1 = require("../application/LinuxHopper.js");
var LinuxHopperPublisher_js_1 = require("../application/LinuxHopperPublisher.js");
var execFileAsync = (0, node_util_1.promisify)(node_child_process_1.execFile);
var HOPPER_BACKGROUND_STARTUP_MS = 5000;
/**
 * Launches Hopper through its documented CLI and injects only REA's owned bridge.
 *
 * Hopper's `hopper` helper internally issues an AppleScript `activate` command.
 * Consequently, opening a target may bring Hopper to the foreground even though
 * REA first asks macOS to start the application hidden and in the background.
 * REA cannot reliably suppress that activation without replacing Hopper's
 * supported launcher; callers must treat possible foreground UI as an upstream
 * Hopper constraint, not as evidence that analysis failed.
 *
 * REA owns only the short-lived launcher helper's run-token-authenticated
 * process group. It does not claim ownership of the Hopper GUI process that
 * macOS LaunchServices may create or reuse.
 */
var HopperApplicationLauncher = /** @class */ (function () {
    function HopperApplicationLauncher(options, dependencies) {
        if (dependencies === void 0) { dependencies = {}; }
        _HopperApplicationLauncher_instances.add(this);
        this.options = options;
        this.dependencies = dependencies;
    }
    HopperApplicationLauncher.prototype.cleanup = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1, observation;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(0, exports.usesLinuxDemo)(this.options))
                            return [2 /*return*/, (0, result_js_1.ok)(null)];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, ((_a = this.dependencies.retryPublisherCleanup) !== null && _a !== void 0 ? _a : LinuxHopperPublisher_js_1.retryLinuxHopperPublisherCleanup)()];
                    case 2:
                        _b.sent();
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    case 3:
                        cause_1 = _b.sent();
                        observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "hopper-publisher-verification");
                        return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("hopper", observation.resources, {
                                reason: observation.reason,
                            }, { cause: cause_1 }))];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    HopperApplicationLauncher.prototype.launch = function (session_1) {
        return __awaiter(this, arguments, void 0, function (session, options) {
            var leaseResult, lease, leaseTransferred, loadedPath, prepared, ownsProcessLifetime, bootstrap, launched;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _HopperApplicationLauncher_instances, "m", _HopperApplicationLauncher_acquireLaunchLease).call(this, session.runId)];
                    case 1:
                        leaseResult = _a.sent();
                        if (!leaseResult.ok)
                            return [2 /*return*/, leaseResult];
                        lease = leaseResult.value;
                        leaseTransferred = false;
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, , 7, 10]);
                        loadedPath = this.options.targetPath;
                        if (!(this.options.preparedImage !== undefined)) return [3 /*break*/, 4];
                        return [4 /*yield*/, (0, HopperMachOImage_js_1.prepareHopperMachOImage)(this.options.targetPath, this.options.preparedImage.sourceSha256, this.options.preparedImage.image, (0, node_path_1.join)(session.directory, "image.macho"), options.signal)];
                    case 3:
                        prepared = _a.sent();
                        if (!prepared.ok)
                            return [2 /*return*/, prepared];
                        loadedPath = prepared.value;
                        _a.label = 4;
                    case 4:
                        ownsProcessLifetime = (0, exports.usesLinuxDemo)(this.options);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _HopperApplicationLauncher_instances, "m", _HopperApplicationLauncher_writeBootstrap).call(this, session, ownsProcessLifetime, loadedPath)];
                    case 5:
                        bootstrap = _a.sent();
                        if (!bootstrap.ok)
                            return [2 /*return*/, bootstrap];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _HopperApplicationLauncher_instances, "m", _HopperApplicationLauncher_launchPreparedTarget).call(this, {
                                session: session,
                                signal: options.signal,
                                bootstrapPath: bootstrap.value,
                                loadedPath: loadedPath,
                                ownsProcessLifetime: ownsProcessLifetime,
                                lease: lease,
                            })];
                    case 6:
                        launched = _a.sent();
                        leaseTransferred = launched.ok;
                        return [2 /*return*/, launched];
                    case 7:
                        if (!!leaseTransferred) return [3 /*break*/, 9];
                        return [4 /*yield*/, (lease === null || lease === void 0 ? void 0 : lease.release())];
                    case 8:
                        _a.sent();
                        _a.label = 9;
                    case 9: return [7 /*endfinally*/];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    return HopperApplicationLauncher;
}());
exports.HopperApplicationLauncher = HopperApplicationLauncher;
_HopperApplicationLauncher_instances = new WeakSet(), _HopperApplicationLauncher_launchPreparedTarget = function _HopperApplicationLauncher_launchPreparedTarget(input) {
    return __awaiter(this, void 0, void 0, function () {
        var session, signal, bootstrapPath, ownsProcessLifetime, lease, action, argumentsForTarget, launched, display, expectedLinuxSha256, inspected, nativeHelperVerified, _a, prepared, linuxDemo, started_1, cleanup, ownedLauncher, cause_2;
        var _b, _c, _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    session = input.session, signal = input.signal, bootstrapPath = input.bootstrapPath, ownsProcessLifetime = input.ownsProcessLifetime, lease = input.lease;
                    action = this.options.targetKind === "database" ? "--database" : "--executable";
                    argumentsForTarget = __spreadArray(__spreadArray([], this.options.loaderArgs, true), [
                        "--analysis",
                        "-Y",
                        bootstrapPath,
                        action,
                        input.loadedPath,
                    ], false);
                    launched = false;
                    _g.label = 1;
                case 1:
                    _g.trys.push([1, 9, 10, 13]);
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperApplicationLauncher_instances, "m", _HopperApplicationLauncher_privateDisplay).call(this, signal)];
                case 2:
                    display = _g.sent();
                    if (!display.ok)
                        return [2 /*return*/, (0, result_js_1.err)(display.error)];
                    expectedLinuxSha256 = void 0;
                    if (!(0, exports.usesLinuxDemo)(this.options)) return [3 /*break*/, 4];
                    return [4 /*yield*/, ((_b = this.dependencies.verifyLinuxLauncher) !== null && _b !== void 0 ? _b : LinuxHopper_js_1.inspectLinuxHopperLauncher)(this.options.launcherPath, this.options.environment, signal)];
                case 3:
                    inspected = _g.sent();
                    if (!inspected.ok)
                        return [2 /*return*/, inspected.error.reason === "cancelled"
                                ? (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())
                                : (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({
                                    userMessage: inspected.error.message,
                                    cause: inspected.error,
                                    launchRejection: {
                                        boundary: "publisher_verification",
                                        reason: inspected.error.reason,
                                    },
                                }))];
                    expectedLinuxSha256 = inspected.value.sha256;
                    _g.label = 4;
                case 4:
                    _a = ((_c = this.dependencies.platform) !== null && _c !== void 0 ? _c : process.platform) === "darwin" &&
                        this.options.launchMode === "native";
                    if (!_a) return [3 /*break*/, 6];
                    return [4 /*yield*/, ((_d = this.dependencies.verifyNativeHelper) !== null && _d !== void 0 ? _d : HopperMacPublisher_js_1.verifyMacHopperNativeHelper)(this.options.launcherPath, this.options.environment, signal)];
                case 5:
                    _a = (_g.sent()) ===
                        "verified";
                    _g.label = 6;
                case 6:
                    nativeHelperVerified = _a;
                    return [4 /*yield*/, prepareHopperApplication(this.options.launcherPath, this.options.environment, signal)];
                case 7:
                    prepared = _g.sent();
                    if (!prepared)
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                    linuxDemo = (0, exports.linuxDemoLaunch)(this.options, session, argumentsForTarget, display.strategy, expectedLinuxSha256);
                    return [4 /*yield*/, launchHopperProcess({
                            options: this.options,
                            session: session,
                            bootstrapPath: bootstrapPath,
                            ownsProcessLifetime: ownsProcessLifetime,
                            argumentsForTarget: argumentsForTarget,
                            linuxDemo: linuxDemo,
                            signal: signal,
                        })];
                case 8:
                    started_1 = _g.sent();
                    if (started_1 === null)
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                    launched = true;
                    cleanup = function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(started_1.ownership); };
                    ownedLauncher = __assign(__assign(__assign({}, (this.options.preparedImage === undefined
                        ? {}
                        : { preparedImagePath: input.loadedPath })), { process: started_1.process, ownsProcessLifetime: true, ownership: started_1.ownership, cleanup: cleanup, launcherCommand: (_e = linuxDemo === null || linuxDemo === void 0 ? void 0 : linuxDemo.command) !== null && _e !== void 0 ? _e : this.options.launcherPath }), (lease === undefined ? {} : { releaseLease: function () { return lease.release(); } }));
                    return [2 /*return*/, ownsProcessLifetime
                            ? (0, result_js_1.ok)(__assign(__assign({}, ownedLauncher), { providerLifetime: "launcher-process", shutdownMode: "process-cleanup" }))
                            : (0, result_js_1.ok)(__assign(__assign(__assign(__assign({}, ownedLauncher), { providerLifetime: "external-application", shutdownMode: "bridge-request" }), (nativeHelperVerified
                                ? { nativeHelperVerified: true }
                                : {})), (((_f = this.dependencies.platform) !== null && _f !== void 0 ? _f : process.platform) === "darwin" &&
                                !__spreadArray([this.options.launcherPath], argumentsForTarget, true).some(function (value) {
                                    return /["\\\r\n]/u.test(value);
                                })
                                ? { authorizationDenialBeforeHandoff: true }
                                : {})))];
                case 9:
                    cause_2 = _g.sent();
                    return [2 /*return*/, (0, result_js_1.err)(hopperLaunchFailure(cause_2, signal))];
                case 10:
                    if (!!launched) return [3 /*break*/, 12];
                    return [4 /*yield*/, (0, promises_1.rm)(bootstrapPath, { force: true }).catch(function () { return undefined; })];
                case 11:
                    _g.sent();
                    _g.label = 12;
                case 12: return [7 /*endfinally*/];
                case 13: return [2 /*return*/];
            }
        });
    });
}, _HopperApplicationLauncher_acquireLaunchLease = function _HopperApplicationLauncher_acquireLaunchLease(runId) {
    return __awaiter(this, void 0, void 0, function () {
        var platform, applicationLease, acquisition, _a, cause_3;
        var _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    platform = (_b = this.dependencies.platform) !== null && _b !== void 0 ? _b : process.platform;
                    applicationLease = platform === "linux" && (0, exports.usesLinuxDemo)(this.options);
                    if (!applicationLease && platform !== "darwin")
                        return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                    _e.label = 1;
                case 1:
                    _e.trys.push([1, 6, , 7]);
                    if (!applicationLease) return [3 /*break*/, 3];
                    return [4 /*yield*/, ((_c = this.dependencies.acquireApplicationLease) !== null && _c !== void 0 ? _c : HopperLease_js_1.acquireLinuxHopperApplicationLease)({ runId: runId })];
                case 2:
                    _a = _e.sent();
                    return [3 /*break*/, 5];
                case 3: return [4 /*yield*/, ((_d = this.dependencies.acquireTargetLease) !== null && _d !== void 0 ? _d : HopperLease_js_1.acquireHopperTargetLease)({
                        targetPath: this.options.targetPath,
                        targetKind: this.options.targetKind,
                        loaderArgs: this.options.loaderArgs,
                        runId: runId,
                    })];
                case 4:
                    _a = _e.sent();
                    _e.label = 5;
                case 5:
                    acquisition = _a;
                    if (!acquisition.acquired)
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({
                                ownerRunId: acquisition.owner.runId,
                                userMessage: applicationLease
                                    ? "Linux Hopper is already active in REA session ".concat(acquisition.owner.runId, "; it cannot open ").concat(this.options.targetPath, " in another session. This build forwards new launches to the existing application. Use the owning REA session to switch targets, or close it before retrying.")
                                    : "This Hopper target is already open in REA session ".concat(acquisition.owner.runId, ". ") +
                                        "Use that REA session or close it before opening this target again.",
                            }))];
                    return [2 /*return*/, (0, result_js_1.ok)(acquisition.lease)];
                case 6:
                    cause_3 = _e.sent();
                    return [2 /*return*/, (0, result_js_1.err)(cause_3 instanceof hopperErrors_js_1.HopperStartError
                            ? cause_3
                            : new hopperErrors_js_1.HopperStartError({ cause: cause_3 }))];
                case 7: return [2 /*return*/];
            }
        });
    });
}, _HopperApplicationLauncher_writeBootstrap = function _HopperApplicationLauncher_writeBootstrap(session, ownsProcessLifetime, loadedPath) {
    return __awaiter(this, void 0, void 0, function () {
        var bootstrapPath, cause_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    bootstrapPath = "".concat(session.directory, "/bootstrap.py");
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 6]);
                    return [4 /*yield*/, (0, promises_1.writeFile)(bootstrapPath, bridgeBootstrapSource(session, this.options, ownsProcessLifetime, loadedPath), { encoding: "utf8", mode: 384 })];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, (0, promises_1.chmod)(bootstrapPath, 384)];
                case 3:
                    _a.sent();
                    return [2 /*return*/, (0, result_js_1.ok)(bootstrapPath)];
                case 4:
                    cause_4 = _a.sent();
                    // Clean up any partially written bootstrap file that may contain the token.
                    return [4 /*yield*/, (0, promises_1.rm)(bootstrapPath, { force: true }).catch(function () { return undefined; })];
                case 5:
                    // Clean up any partially written bootstrap file that may contain the token.
                    _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({ cause: cause_4 }))];
                case 6: return [2 /*return*/];
            }
        });
    });
}, _HopperApplicationLauncher_privateDisplay = function _HopperApplicationLauncher_privateDisplay(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var selection;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!(0, exports.usesLinuxDemo)(this.options))
                        return [2 /*return*/, { ok: true, strategy: undefined }];
                    return [4 /*yield*/, ((_a = this.dependencies.selectPrivateDisplay) !== null && _a !== void 0 ? _a : LinuxPrivateDisplayProbe_js_1.selectLinuxPrivateDisplayStrategy)(__assign({ helperPath: this.options.demoHelperPath, environment: this.options.environment }, (signal === undefined ? {} : { signal: signal })))];
                case 1:
                    selection = _b.sent();
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, { ok: false, error: new hopperErrors_js_1.HopperCancelledError() }];
                    return [2 /*return*/, selection.ok
                            ? { ok: true, strategy: selection.strategy }
                            : {
                                ok: false,
                                error: new hopperErrors_js_1.HopperProcessError(selection.exitCode, {
                                    diagnostic: selection.diagnostic,
                                }),
                            }];
            }
        });
    });
};
var bridgeBootstrapSource = function (session, options, ownsProcessLifetime, loadedPath) {
    return [
        "REA_SOCKET = ".concat(JSON.stringify(session.socketPath)),
        "REA_TOKEN = ".concat(JSON.stringify(session.token)),
        "REA_RUN_ID = ".concat(JSON.stringify(session.runId)),
        "REA_TARGET_PATH = ".concat(JSON.stringify(loadedPath)),
        "REA_OWNS_PROCESS_LIFETIME = ".concat(ownsProcessLifetime ? "True" : "False"),
        "REA_RECONNECT_TIMEOUT_SECONDS = ".concat(HopperSessionValues_js_1.HOPPER_SHUTDOWN_TIMEOUT_MS / 1000),
        "exec(compile(open(".concat(JSON.stringify(options.bridgeScriptPath), ", 'rb').read(), ").concat(JSON.stringify(options.bridgeScriptPath), ", 'exec'))"),
        "",
    ].join("\n");
};
var launchHopperProcess = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var ownershipCommand, spawn;
    var _a, _b;
    return __generator(this, function (_c) {
        ownershipCommand = (_b = (_a = input.linuxDemo) === null || _a === void 0 ? void 0 : _a.ownershipCommand) !== null && _b !== void 0 ? _b : input.options.launcherPath;
        spawn = function (arguments_) {
            return (0, ProviderProcess_js_1.spawnOwnedProviderProcess)(__assign({ command: input.options.launcherPath, arguments: arguments_, runId: input.session.runId, expectedCommand: ownershipCommand, hostEnvironment: input.options.environment }, (input.signal === undefined ? {} : { signal: input.signal })));
        };
        if (input.linuxDemo !== undefined)
            return [2 /*return*/, (0, ProviderProcess_js_1.spawnOwnedProviderProcess)(__assign({ command: input.linuxDemo.command, arguments: input.linuxDemo.args, runId: input.session.runId, expectedCommand: ownershipCommand, hostEnvironment: input.options.environment, 
                    // The helper observes EOF when this REA process exits, including SIGKILL.
                    stdin: "pipe" }, (input.signal === undefined ? {} : { signal: input.signal })))];
        return [2 /*return*/, spawn(input.argumentsForTarget)];
    });
}); };
var linuxDemoLaunch = function (options, session, hopperArgs, strategy, expectedSha256) {
    if (!(0, exports.usesLinuxDemo)(options) || options.demoHelperPath === undefined)
        return undefined;
    if (expectedSha256 === undefined || !/^[a-f0-9]{64}$/u.test(expectedSha256))
        throw new TypeError("Linux Hopper launch requires an authenticated launcher SHA-256");
    var helperArguments = __spreadArray(__spreadArray(__spreadArray([
        options.demoHelperPath,
        "--owner-stdin",
        "--strategy",
        strategy !== null && strategy !== void 0 ? strategy : "direct"
    ], (strategy === "user-mount-namespace" ? ["--mount-private-x11"] : []), true), [
        "--hopper",
        options.launcherPath,
        "--expected-launcher-sha256",
        expectedSha256,
        "--socket",
        session.socketPath,
        "--",
        options.launcherPath
    ], false), hopperArgs, true);
    if (strategy === "user-mount-namespace")
        return {
            command: "/usr/bin/unshare",
            ownershipCommand: "/usr/bin/python3",
            args: __spreadArray([
                "--user",
                "--map-root-user",
                "--mount",
                "--propagation",
                "private",
                "/usr/bin/python3"
            ], helperArguments, true),
        };
    return {
        command: "/usr/bin/python3",
        ownershipCommand: "/usr/bin/python3",
        args: helperArguments,
    };
};
exports.linuxDemoLaunch = linuxDemoLaunch;
var hopperLaunchFailure = function (cause, signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true
        ? new hopperErrors_js_1.HopperCancelledError()
        : new hopperErrors_js_1.HopperStartError({ cause: cause });
};
/** Select the publisher-verified demo adapter from the caller's explicit launch mode. */
var usesLinuxDemo = function (options) { return options.launchMode === "verified_linux_demo"; };
exports.usesLinuxDemo = usesLinuxDemo;
var prepareHopperApplication = function (launcherPath, environment, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var appBundle, executablePath;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                appBundle = hopperApplicationBundle(launcherPath);
                if (appBundle === undefined)
                    return [2 /*return*/, (signal === null || signal === void 0 ? void 0 : signal.aborted) !== true];
                executablePath = (0, node_path_1.join)(appBundle, "Contents/MacOS/Hopper Disassembler");
                return [4 /*yield*/, processIsRunning(executablePath, environment)];
            case 1:
                if (_a.sent())
                    return [2 /*return*/, (signal === null || signal === void 0 ? void 0 : signal.aborted) !== true];
                // This reduces activation when Hopper is cold, but the vendor launcher that
                // follows may still activate its window. See HopperApplicationLauncher.
                return [4 /*yield*/, execFileAsync("/usr/bin/open", ["--hide", "--background", "-a", appBundle], { env: environment })];
            case 2:
                // This reduces activation when Hopper is cold, but the vendor launcher that
                // follows may still activate its window. See HopperApplicationLauncher.
                _a.sent();
                return [4 /*yield*/, (0, ProviderDeadline_js_1.waitForAbortableDelay)(HOPPER_BACKGROUND_STARTUP_MS, signal)];
            case 3: return [2 /*return*/, ((_a.sent()) ===
                    "elapsed")];
        }
    });
}); };
var hopperApplicationBundle = function (launcherPath) {
    if ((0, node_path_1.basename)(launcherPath) !== "hopper")
        return undefined;
    var candidate = (0, node_path_1.dirname)((0, node_path_1.dirname)((0, node_path_1.dirname)(launcherPath)));
    return (0, node_path_1.extname)(candidate) === ".app" ? candidate : undefined;
};
var processIsRunning = function (executablePath, environment) { return __awaiter(void 0, void 0, void 0, function () {
    var processes, cause_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, ExecFileOutput_js_1.execFileOutput)("/bin/ps", ["-ax", "-o", "command="], { env: environment })];
            case 1:
                processes = _a.sent();
                return [2 /*return*/, processes.stdout
                        .split("\n")
                        .some(function (command) { return command.trim() === executablePath; })];
            case 2:
                cause_5 = _a.sent();
                // best-effort cleanup: optional process probing; failure means not running.
                void cause_5;
                return [2 /*return*/, false];
            case 3: return [2 /*return*/];
        }
    });
}); };
