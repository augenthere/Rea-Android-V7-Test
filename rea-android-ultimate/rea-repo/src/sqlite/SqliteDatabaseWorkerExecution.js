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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeSqliteDatabaseWorker = void 0;
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var sqliteDatabase_js_1 = require("../domain/sqlite/sqliteDatabase.js");
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var SqliteDatabaseFailures_js_1 = require("./SqliteDatabaseFailures.js");
var SqliteDatabaseLimits_js_1 = require("./SqliteDatabaseLimits.js");
var operation = "inspect_sqlite_database";
var _a = sqliteDatabase_js_1.sqliteDatabaseSchema.shape, _artifactSchema = _a.artifact, _walSchema = _a.wal, inspectionShape = __rest(_a, ["artifact", "wal"]);
var inspectionSchema = zod_1.z.strictObject(inspectionShape);
var replySchema = zod_1.z.discriminatedUnion("ok", [
    zod_1.z.strictObject({ ok: zod_1.z.literal(true), inspection: inspectionSchema }),
    zod_1.z.strictObject({
        ok: zod_1.z.literal(false),
        reason: zod_1.z.enum([
            "format",
            "selection",
            "column-selection",
            "unsupported",
            "unavailable",
            "output-limit",
            "memory",
        ]),
        message: zod_1.z.string(),
    }),
]);
// Each input rejection names the caller argument that requires correction.
var rejectedArgument = {
    format: "path",
    unsupported: "path",
    selection: "table",
    "column-selection": "columns",
};
var rejectedReply = function (reply, capturedOutput) {
    if (reply.reason === "unavailable")
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("sqlite", operation, reply.message, { capturedOutput: capturedOutput, userMessage: reply.message });
    if (reply.reason === "memory")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", reply.message, {
            javascript_heap_bytes: 256 * 1024 * 1024,
        }, { capturedOutput: capturedOutput });
    if (reply.reason === "output-limit")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "transport", reply.message, {
            sqlite_value_or_record_bytes: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes,
            worker_reply_bytes: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes,
        }, { capturedOutput: capturedOutput });
    return new analysisErrorCore_js_1.AnalysisInputError(operation, { capturedOutput: capturedOutput }, [
        {
            path: [rejectedArgument[reply.reason]],
            reason: "invalid_format",
            message: reply.message,
        },
    ]);
};
/** Execute only the private snapshot and validate the bounded worker protocol. */
var executeSqliteDatabaseWorker = function (request) { return __awaiter(void 0, void 0, void 0, function () {
    var requestPath, replyPath, _a, _ambientNodeOptions, environment, execution, capturedOutput, reply, file, cause_1, options, error_1, error;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                requestPath = (0, node_path_1.join)(request.root, "request.json");
                replyPath = (0, node_path_1.join)(request.root, "reply.json");
                return [4 /*yield*/, (0, promises_1.writeFile)(requestPath, JSON.stringify({
                        snapshot_path: request.snapshotPath,
                        reply_path: replyPath,
                        input: request.input,
                    }), { flag: "wx", mode: 384 })];
            case 1:
                _d.sent();
                _a = request.environment, _ambientNodeOptions = _a.NODE_OPTIONS, environment = __rest(_a, ["NODE_OPTIONS"]);
                return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)({
                        command: process.execPath,
                        arguments: [
                            "--max-old-space-size=256",
                            (0, node_url_1.fileURLToPath)(new URL("./SqliteDatabaseWorker.js", import.meta.url)),
                            requestPath,
                        ],
                        cwd: request.root,
                        expectedCommand: null,
                        runId: "rea-sqlite-database-".concat((0, node_crypto_1.randomUUID)()),
                        hostEnvironment: environment,
                    }, {
                        timeoutMs: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.timeoutMs,
                        diagnosticBytes: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.diagnosticBytes,
                    }, __assign(__assign(__assign({}, (request.signal === undefined ? {} : { signal: request.signal })), (request.launcher === undefined ? {} : { launcher: request.launcher })), (request.retainCleanup === undefined
                        ? {}
                        : { retainCleanup: request.retainCleanup })))];
            case 2:
                execution = _d.sent();
                capturedOutput = (0, SqliteDatabaseFailures_js_1.capturedSqliteOutput)(execution);
                request.captured(capturedOutput);
                _d.label = 3;
            case 3:
                _d.trys.push([3, 5, , 6]);
                return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(replyPath, SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes, request.signal, undefined, request.resourceScope)];
            case 4:
                file = _d.sent();
                reply = replySchema.parse(JSON.parse(file.bytes.toString("utf8")));
                return [3 /*break*/, 6];
            case 5:
                cause_1 = _d.sent();
                options = __assign({ cause: cause_1, capturedOutput: capturedOutput }, (cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause_1.cleanup !== undefined
                    ? { cleanup: cause_1.cleanup }
                    : {}));
                if (cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                    (cause_1.reason === "cancelled" ||
                        (cause_1 instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure &&
                            cause_1.fileCleanupFailure.outcome.kind === "completed" &&
                            ((_b = request.signal) === null || _b === void 0 ? void 0 : _b.aborted)))) {
                    error_1 = new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign(__assign({}, options), { cause: cause_1.reason === "cancelled"
                            ? (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause_1)
                            : (_c = request.signal) === null || _c === void 0 ? void 0 : _c.reason }));
                    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_1, error_1);
                    throw error_1;
                }
                error = new analysisErrorCore_js_1.AnalysisOutputError(operation, "Owned SQLite worker reply is missing or malformed: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)), options);
                (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_1, error);
                throw error;
            case 6:
                if (!reply.ok)
                    throw rejectedReply(reply, capturedOutput);
                return [2 /*return*/, reply.inspection];
        }
    });
}); };
exports.executeSqliteDatabaseWorker = executeSqliteDatabaseWorker;
