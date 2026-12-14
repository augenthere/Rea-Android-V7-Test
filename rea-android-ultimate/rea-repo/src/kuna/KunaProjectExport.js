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
Object.defineProperty(exports, "__esModule", { value: true });
exports.readKunaExport = exports.exportKunaProject = exports.kunaExportFailure = exports.KUNA_EXPORT_OPERATION = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var StableFileHash_js_1 = require("../filesystem/StableFileHash.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var KunaCommand_js_1 = require("./KunaCommand.js");
var KunaLimits_js_1 = require("./KunaLimits.js");
var KunaProjectFiles_js_1 = require("./KunaProjectFiles.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
/** Operation name every export and cache failure reports. */
exports.KUNA_EXPORT_OPERATION = "kuna:decompile-project";
var INVENTORY_FILE = "functions.json";
var message = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var isMissing = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        (cause.code === "ENOENT" || cause.code === "ENOTDIR");
};
/** Map an unexpected failure to a typed one, preferring cancellation. */
var kunaExportFailure = function (cause, signal) {
    if (cause instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure)
        return (0, KunaCommand_js_1.kunaFileCleanupError)(cause, exports.KUNA_EXPORT_OPERATION);
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause);
    if (cancellation !== undefined)
        return new analysisErrorCore_js_1.AnalysisCancelledError(exports.KUNA_EXPORT_OPERATION, {
            cause: cancellation.reason,
        });
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (!(cause instanceof StableFileHash_js_1.StableFileHashFailure) && (signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return new analysisErrorCore_js_1.AnalysisCancelledError(exports.KUNA_EXPORT_OPERATION, { cause: cause });
    return new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, exports.KUNA_EXPORT_OPERATION, {
        cause: cause,
        userMessage: "Kuna project cache failed: ".concat(message(cause)),
    });
};
exports.kunaExportFailure = kunaExportFailure;
var unusable = function (reason) { return ({
    kind: "done",
    result: (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, exports.KUNA_EXPORT_OPERATION, {
        userMessage: "Kuna's project export is not usable: ".concat(reason),
    })),
}); };
/** Verify the selected installation at each execution and publication boundary. */
var verifyKunaExecutable = function (installation, signal, retainFailedFileClose) { return __awaiter(void 0, void 0, void 0, function () {
    var executable;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(installation.executable, {
                    signal: signal,
                    retainFailedClose: function (owner) {
                        return retainFailedFileClose(owner, installation.executable);
                    },
                })];
            case 1:
                executable = _a.sent();
                if (executable.sha256 === installation.sha256)
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, exports.KUNA_EXPORT_OPERATION, {
                        userMessage: "".concat(installation.executable, " changed after readiness inspection; reopen the target so REA probes the current Kuna executable."),
                        diagnostics: {
                            expected_sha256: installation.sha256,
                            observed_sha256: executable.sha256,
                        },
                    }))];
        }
    });
}); };
/**
 * Inventory and export one target with Kuna, then validate the result.
 *
 * Kuna runs on a copy hashed while copying, so the export always describes
 * the digest the caller selected. Both Kuna runs share one deadline.
 */
var exportKunaProject = function (request) { return __awaiter(void 0, void 0, void 0, function () {
    var installation, signal, configuration, deadline, input, copied, run, listed, inventory, exported, summary, stem, names, files, _loop_1, _i, _a, _b, role, name_1, state_1, complete, functions, identity;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                installation = request.installation, signal = request.signal;
                configuration = installation.configuration;
                deadline = Date.now() + configuration.projectTimeoutMs;
                input = (0, node_path_1.join)(request.workspace, "input", (0, node_path_1.basename)(request.targetPath));
                return [4 /*yield*/, (0, promises_1.mkdir)((0, node_path_1.join)(request.workspace, "input"), { mode: 448 })];
            case 1:
                _c.sent();
                return [4 /*yield*/, (0, promises_1.mkdir)(request.output, { recursive: true, mode: 448 })];
            case 2:
                _c.sent();
                return [4 /*yield*/, (0, KunaCommand_js_1.copyAndHash)(request.targetPath, input, signal)];
            case 3:
                copied = _c.sent();
                if (copied !== request.targetSha256)
                    return [2 /*return*/, {
                            kind: "done",
                            result: (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisArtifactChangedError(exports.KUNA_EXPORT_OPERATION, request.targetPath, "the target no longer matches the digest selected for analysis")),
                        }];
                return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)(signal)];
            case 4:
                _c.sent();
                run = function (arguments_, outputBytes) { return __awaiter(void 0, void 0, void 0, function () {
                    var outcome;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, (0, KunaCommand_js_1.runKunaCommand)({
                                    installation: installation,
                                    arguments: arguments_,
                                    workspace: request.workspace,
                                    operation: exports.KUNA_EXPORT_OPERATION,
                                    timeoutMs: deadline - Date.now(),
                                    reportedTimeoutMs: configuration.projectTimeoutMs,
                                    outputBytes: outputBytes,
                                    signal: signal,
                                    launcher: request.launcher,
                                    retainFailedFileClose: request.retainFailedFileClose,
                                })];
                            case 1:
                                outcome = _a.sent();
                                if (outcome.kind === "ok")
                                    return [2 /*return*/, { ok: true, snapshot: outcome.snapshot }];
                                return [2 /*return*/, {
                                        ok: false,
                                        outcome: outcome.kind === "retained"
                                            ? {
                                                kind: "retained",
                                                error: outcome.error,
                                                owner: outcome.owner,
                                            }
                                            : __assign({ kind: "done", result: (0, result_js_1.err)(outcome.error) }, (outcome.fileCleanupFailure === undefined
                                                ? {}
                                                : { fileCleanupFailure: outcome.fileCleanupFailure })),
                                    }];
                        }
                    });
                }); };
                request.onStatus({ phase: "inventory", inventory: null });
                return [4 /*yield*/, run(["functions", input, "--json"], KunaCommand_js_1.KUNA_INVENTORY_OUTPUT_BYTES)];
            case 5:
                listed = _c.sent();
                if (!listed.ok)
                    return [2 /*return*/, listed.outcome];
                inventory = (0, KunaProjectFiles_js_1.parseKunaInventory)(listed.snapshot.stdout.text);
                if (!inventory.ok)
                    return [2 /*return*/, unusable(inventory.error)];
                if (listed.snapshot.stdout.invalidUtf8 === true)
                    return [2 /*return*/, unusable("the function inventory is not valid UTF-8")];
                return [4 /*yield*/, (0, promises_1.writeFile)((0, node_path_1.join)(request.output, INVENTORY_FILE), listed.snapshot.stdout.text, { mode: 384 })];
            case 6:
                _c.sent();
                request.onStatus({ phase: "decompiling", inventory: inventory.value });
                return [4 /*yield*/, run([
                        "decompile-project",
                        input,
                        "-o",
                        request.output,
                        "--jobs",
                        String(configuration.jobs),
                    ], 
                    // Kuna prints one summary line per export on stdout.
                    KunaLimits_js_1.KUNA_DIAGNOSTIC_BYTES)];
            case 7:
                exported = _c.sent();
                if (!exported.ok)
                    return [2 /*return*/, exported.outcome];
                request.onStatus({ phase: "sealing", inventory: inventory.value });
                summary = (0, KunaProjectFiles_js_1.parseKunaExportSummary)(exported.snapshot.stdout.text);
                if (summary === undefined)
                    return [2 /*return*/, unusable("Kuna did not print its `functions: N ok, M failed` summary.")];
                stem = (0, node_path_1.basename)(request.targetPath);
                names = {
                    c: "".concat(stem, ".c"),
                    h: "".concat(stem, ".h"),
                    asm: "".concat(stem, ".asm"),
                    readme: "README.md",
                    inventory: INVENTORY_FILE,
                };
                files = {};
                _loop_1 = function (role, name_1) {
                    var path, status_1, _d, _e, _f;
                    return __generator(this, function (_g) {
                        switch (_g.label) {
                            case 0:
                                path = (0, node_path_1.join)(request.output, name_1);
                                return [4 /*yield*/, (0, promises_1.lstat)(path).catch(function (cause) {
                                        if (isMissing(cause))
                                            return undefined;
                                        throw cause;
                                    })];
                            case 1:
                                status_1 = _g.sent();
                                if (status_1 === undefined || !status_1.isFile())
                                    return [2 /*return*/, { value: unusable("Kuna's export has no regular ".concat(name_1, ".")) }];
                                _d = files;
                                _e = role;
                                _f = [{ path: name_1 }];
                                return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(path, {
                                        signal: signal,
                                        retainFailedClose: function (owner) {
                                            return request.retainFailedFileClose(owner, path);
                                        },
                                    })];
                            case 2:
                                _d[_e] = __assign.apply(void 0, _f.concat([(_g.sent())]));
                                return [2 /*return*/];
                        }
                    });
                };
                _i = 0, _a = Object.entries(names);
                _c.label = 8;
            case 8:
                if (!(_i < _a.length)) return [3 /*break*/, 11];
                _b = _a[_i], role = _b[0], name_1 = _b[1];
                return [5 /*yield**/, _loop_1(role, name_1)];
            case 9:
                state_1 = _c.sent();
                if (typeof state_1 === "object")
                    return [2 /*return*/, state_1.value];
                _c.label = 10;
            case 10:
                _i++;
                return [3 /*break*/, 8];
            case 11:
                complete = files;
                return [4 /*yield*/, readKunaExportSource(request.output, complete.c, summary, signal)];
            case 12:
                functions = _c.sent();
                if (!functions.ok)
                    return [2 /*return*/, unusable(functions.error)];
                return [4 /*yield*/, verifyKunaExecutable(installation, signal, request.retainFailedFileClose)];
            case 13:
                identity = _c.sent();
                if (!identity.ok)
                    return [2 /*return*/, { kind: "done", result: identity }];
                // `functions.json` holds exactly the text this inventory was parsed from, so
                // publishing reuses it rather than holding a second parsed copy.
                return [2 /*return*/, {
                        kind: "done",
                        result: (0, result_js_1.ok)({
                            files: complete,
                            summary: summary,
                            functions: functions.value,
                            inventory: inventory.value,
                        }),
                    }];
        }
    });
}); };
exports.exportKunaProject = exportKunaProject;
/** Split an export's `.c` into its function blocks without buffering the file. */
var readKunaExportSource = function (directory, file, summary, signal) {
    return (0, KunaProjectFiles_js_1.scanKunaProjectSource)((0, node_fs_1.createReadStream)((0, node_path_1.join)(directory, file.path), signal === undefined ? {} : { signal: signal }), summary);
};
/** Parse a published export's function blocks and inventory from its own files. */
var readKunaExport = function (directory, files, summary, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var functions, inventory, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, readKunaExportSource(directory, files.c, summary, signal)];
            case 1:
                functions = _b.sent();
                if (!functions.ok)
                    return [2 /*return*/, functions];
                _a = KunaProjectFiles_js_1.parseKunaInventory;
                return [4 /*yield*/, (0, promises_1.readFile)((0, node_path_1.join)(directory, files.inventory.path), __assign({ encoding: "utf8" }, (signal === undefined ? {} : { signal: signal })))];
            case 2:
                inventory = _a.apply(void 0, [_b.sent()]);
                if (!inventory.ok)
                    return [2 /*return*/, inventory];
                return [2 /*return*/, (0, result_js_1.ok)({ functions: functions.value, inventory: inventory.value })];
        }
    });
}); };
exports.readKunaExport = readKunaExport;
