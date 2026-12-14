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
exports.captureSqliteDatabaseSnapshot = void 0;
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var sqliteDatabase_js_1 = require("../domain/sqlite/sqliteDatabase.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var SqliteDatabaseLimits_js_1 = require("./SqliteDatabaseLimits.js");
var fileSystem = {
    lstat: function (path) { return (0, promises_1.lstat)(path, { bigint: true }); },
    open: promises_1.open,
};
/** Probe a generated sibling only after the caller-selected database is observed. */
var optionalSidecarStat = function (path, databasePath, observedDatabase, member, selectedFileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var observedSidecar, cause_1, currentDatabase, remedy;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 5]);
                return [4 /*yield*/, optionalStat(path, selectedFileSystem)];
            case 1:
                observedSidecar = _a.sent();
                return [3 /*break*/, 5];
            case 2:
                cause_1 = _a.sent();
                if (!(cause_1 instanceof Error &&
                    "code" in cause_1 &&
                    cause_1.code === "ENAMETOOLONG")) return [3 /*break*/, 4];
                return [4 /*yield*/, duringAcquisition(databasePath, function () {
                        return optionalStat(databasePath, selectedFileSystem);
                    })];
            case 3:
                currentDatabase = _a.sent();
                if (!sameState(observedDatabase, currentDatabase))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "SQLite snapshot file set changed before sidecar inspection: ".concat(databasePath), { cause: cause_1 });
                remedy = "Use the application's supported consistent offline export or copy workflow to move the complete known database file set to a shorter path. Do not rename a live database or omit its WAL or journal.";
                throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, "inspect_sqlite_database", "Cannot safely address the derived SQLite ".concat(member, " path (").concat(String(cause_1.code), "): ").concat(path), {
                    cause: cause_1,
                    userMessage: "The derived SQLite ".concat(member, " path is too long to inspect safely (ENAMETOOLONG). ").concat(remedy),
                });
            case 4: throw cause_1;
            case 5: return [2 /*return*/, observedSidecar];
        }
    });
}); };
var optionalStat = function (path, selectedFileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, selectedFileSystem.lstat(path)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_2 = _a.sent();
                if (cause_2 instanceof Error && "code" in cause_2 && cause_2.code === "ENOENT")
                    return [2 /*return*/, null];
                throw cause_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
var sameState = function (before, after) {
    return before === null || after === null
        ? before === after
        : before.dev === after.dev &&
            before.ino === after.ino &&
            before.mode === after.mode &&
            before.size === after.size &&
            before.mtimeNs === after.mtimeNs &&
            before.ctimeNs === after.ctimeNs;
};
var duringAcquisition = function (path, read) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_3, changed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, read()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_3 = _a.sent();
                if (cause_3 instanceof Error &&
                    "code" in cause_3 &&
                    ["ENOENT", "ENOTDIR", "ELOOP", "ENAMETOOLONG"].includes(String(cause_3.code)))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "SQLite snapshot file set changed during acquisition: ".concat(path), { cause: cause_3 });
                if (cause_3 instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause_3.reason === "limit") {
                    changed = new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "SQLite snapshot file set exceeded its observed size during acquisition: ".concat(path), __assign({ cause: cause_3 }, (cause_3.partialObservation === undefined
                        ? {}
                        : { partialObservation: cause_3.partialObservation })), cause_3.details);
                    if (cause_3.cleanup !== undefined)
                        throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(changed, cause_3.cleanup, cause_3.partialObservation);
                    throw changed;
                }
                throw cause_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
var readObservedArtifact = function (path, observed, maximumBytes, selectedFileSystem, resourceScope, signal) {
    return duringAcquisition(path, function () {
        return (0, readStableArtifact_js_1.readStableArtifact)(path, maximumBytes, signal, {
            open: function (selectedPath, flags) {
                return selectedFileSystem.open(selectedPath, flags);
            },
            lstat: function (selectedPath) { return __awaiter(void 0, void 0, void 0, function () {
                var current;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, selectedFileSystem.lstat(selectedPath)];
                        case 1:
                            current = _a.sent();
                            if (!sameState(observed, current))
                                throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "SQLite snapshot file set changed during acquisition: ".concat(selectedPath));
                            return [2 /*return*/, current];
                    }
                });
            }); },
        }, resourceScope);
    });
};
var verifyInactiveJournal = function (path, before, selectedFileSystem, resourceScope, phase, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var file;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!before.isFile() || before.isSymbolicLink())
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Expected a regular journal without a symlink: ".concat(path));
                return [4 /*yield*/, duringAcquisition(path, function () {
                        return selectedFileSystem.open(path, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK);
                    })];
            case 1:
                file = _a.sent();
                return [4 /*yield*/, (0, ArtifactFileOperation_js_1.withArtifactFileHandle)(path, file, resourceScope, signal, function (file) { return __awaiter(void 0, void 0, void 0, function () {
                        var _a, _b, header, bytesRead, read, _c, _d;
                        return __generator(this, function (_e) {
                            switch (_e.label) {
                                case 0:
                                    _a = sameState;
                                    _b = [before];
                                    return [4 /*yield*/, file.stat({ bigint: true })];
                                case 1:
                                    if (!_a.apply(void 0, _b.concat([_e.sent()])))
                                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "SQLite journal changed before open: ".concat(path));
                                    header = Buffer.alloc(28);
                                    bytesRead = 0;
                                    if (!(before.size > 0n)) return [3 /*break*/, 4];
                                    _e.label = 2;
                                case 2:
                                    if (!(bytesRead < header.length)) return [3 /*break*/, 4];
                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                    return [4 /*yield*/, file.read(header, bytesRead, header.length - bytesRead, bytesRead)];
                                case 3:
                                    read = _e.sent();
                                    if (read.bytesRead === 0)
                                        return [3 /*break*/, 4];
                                    bytesRead += read.bytesRead;
                                    return [3 /*break*/, 2];
                                case 4:
                                    _c = sameState;
                                    _d = [before];
                                    return [4 /*yield*/, file.stat({ bigint: true })];
                                case 5:
                                    if (!_c.apply(void 0, _d.concat([_e.sent()])))
                                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "SQLite journal changed during inspection: ".concat(path));
                                    if (before.size !== 0n &&
                                        (bytesRead !== header.length || header.some(function (byte) { return byte !== 0; })))
                                        throw new ArtifactReader_js_1.ArtifactReaderFailure(phase === "initial" ? "format" : "integrity", phase === "initial"
                                            ? "Rollback journal may require recovery: ".concat(path, ". Supply a clean offline snapshot; only empty journals or a fully zeroed header are supported.")
                                            : "Rollback journal became active or malformed during database acquisition: ".concat(path));
                                    return [2 /*return*/];
                            }
                        });
                    }); })];
            case 2:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
// Absence is a caller value to correct, not malformed path or content.
var missingDatabase = function (path) {
    return new analysisErrorCore_js_1.AnalysisInputError("inspect_sqlite_database", undefined, [
        {
            path: ["path"],
            reason: "invalid_value",
            message: "Selected SQLite database does not exist: ".concat(path),
        },
    ]);
};
/** Freeze a stable offline file set without ever opening the source through SQLite. */
var captureSqliteDatabaseSnapshot = function (path_1, root_1, resourceScope_1, signal_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, root_1, resourceScope_1, signal_1], args_1, true), void 0, function (path, root, resourceScope, signal, selectedFileSystem) {
        var walPath, journalPath, paths, database, wal, journal, before, selectedSize, snapshotPath, captured, artifact, walArtifact, capturedWal, after, _a, _b, _c, index, expected;
        var _d, _e, _f;
        if (selectedFileSystem === void 0) { selectedFileSystem = fileSystem; }
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    walPath = "".concat(path, "-wal");
                    journalPath = "".concat(path, "-journal");
                    paths = [path, walPath, journalPath];
                    return [4 /*yield*/, optionalStat(path, selectedFileSystem)];
                case 1:
                    database = _g.sent();
                    if (database === null)
                        throw missingDatabase(path);
                    return [4 /*yield*/, optionalSidecarStat(walPath, path, database, "WAL", selectedFileSystem)];
                case 2:
                    wal = _g.sent();
                    return [4 /*yield*/, optionalSidecarStat(journalPath, path, database, "rollback journal", selectedFileSystem)];
                case 3:
                    journal = _g.sent();
                    before = [database, wal, journal];
                    selectedSize = database.size + ((_d = wal === null || wal === void 0 ? void 0 : wal.size) !== null && _d !== void 0 ? _d : 0n);
                    if (selectedSize > BigInt(SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.inputBytes))
                        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_sqlite_database", "file-size", "Selected SQLite database and WAL total ".concat(selectedSize.toString(), " bytes, exceeding the combined ").concat(String(SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.inputBytes), "-byte offline snapshot budget: ").concat(path), {
                            sqlite_snapshot_input_bytes: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.inputBytes,
                            observed_sqlite_snapshot_input_bytes: selectedSize.toString(),
                        }, {
                            remediationAction: "Use the application's supported export workflow to create a consistent, smaller offline SQLite snapshot containing only the relevant data, then inspect that snapshot. REA will not truncate or modify the selected source.",
                        });
                    if (!(journal !== null)) return [3 /*break*/, 5];
                    return [4 /*yield*/, verifyInactiveJournal("".concat(path, "-journal"), journal, selectedFileSystem, resourceScope, "initial", signal)];
                case 4:
                    _g.sent();
                    _g.label = 5;
                case 5:
                    snapshotPath = (0, node_path_1.join)(root, "database.snapshot");
                    return [4 /*yield*/, readObservedArtifact(path, database, SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.inputBytes, selectedFileSystem, resourceScope, signal)];
                case 6:
                    captured = _g.sent();
                    return [4 /*yield*/, (0, promises_1.writeFile)(snapshotPath, captured.bytes, __assign({ flag: "wx", mode: 384 }, (signal === undefined ? {} : { signal: signal })))];
                case 7:
                    _g.sent();
                    artifact = {
                        path: path,
                        sha256: captured.sha256,
                        bytes: captured.bytes.length,
                    };
                    walArtifact = null;
                    if (!(wal !== null)) return [3 /*break*/, 10];
                    return [4 /*yield*/, readObservedArtifact("".concat(path, "-wal"), wal, SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.inputBytes - artifact.bytes, selectedFileSystem, resourceScope, signal)];
                case 8:
                    capturedWal = _g.sent();
                    return [4 /*yield*/, (0, promises_1.writeFile)("".concat(snapshotPath, "-wal"), capturedWal.bytes, __assign({ flag: "wx", mode: 384 }, (signal === undefined ? {} : { signal: signal })))];
                case 9:
                    _g.sent();
                    walArtifact = {
                        path: "".concat(path, "-wal"),
                        sha256: capturedWal.sha256,
                        bytes: capturedWal.bytes.length,
                    };
                    _g.label = 10;
                case 10:
                    if (!(journal !== null)) return [3 /*break*/, 12];
                    return [4 /*yield*/, verifyInactiveJournal("".concat(path, "-journal"), journal, selectedFileSystem, resourceScope, "after-copy", signal)];
                case 11:
                    _g.sent();
                    _g.label = 12;
                case 12: return [4 /*yield*/, Promise.all(paths.map(function (path) {
                        return duringAcquisition(path, function () { return optionalStat(path, selectedFileSystem); });
                    }))];
                case 13:
                    after = _g.sent();
                    for (_a = 0, _b = before.entries(); _a < _b.length; _a++) {
                        _c = _b[_a], index = _c[0], expected = _c[1];
                        if (!sameState(expected, (_e = after[index]) !== null && _e !== void 0 ? _e : null))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "SQLite snapshot file set changed during acquisition: ".concat((_f = paths[index]) !== null && _f !== void 0 ? _f : path));
                    }
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [2 /*return*/, { snapshotPath: snapshotPath, artifact: artifact, wal: walArtifact }];
            }
        });
    });
};
exports.captureSqliteDatabaseSnapshot = captureSqliteDatabaseSnapshot;
