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
exports.SqliteDatabaseService = void 0;
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var sqliteDatabase_js_1 = require("../../domain/sqlite/sqliteDatabase.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var OPERATION = "inspect_sqlite_database";
var matchesSelectedDatabase = function (report, input, subject) {
    var _a, _b, _c;
    return report.artifact.path === input.path &&
        subject.path === input.path &&
        subject.sha256 === report.artifact.sha256 &&
        subject.format === "file" &&
        (report.wal === null || report.wal.path === "".concat(input.path, "-wal")) &&
        report.schema.scope === (0, sqliteDatabase_js_1.sqliteSchemaScope)(input) &&
        (report.schema.scope !== "selected_table" ||
            (report.schema.tables.length === 1 &&
                ((_a = report.schema.tables[0]) === null || _a === void 0 ? void 0 : _a.name) === input.table &&
                report.schema.indexes.every(function (index) { return index.table === input.table; }) &&
                report.schema.triggers.every(function (trigger) { return trigger.table === input.table; }) &&
                report.schema.views.length === 0)) &&
        (input.table === undefined
            ? report.rows === null
            : ((_b = report.rows) === null || _b === void 0 ? void 0 : _b.table) === input.table &&
                report.rows.row_limit === ((_c = input.row_limit) !== null && _c !== void 0 ? _c : sqliteDatabase_js_1.SQLITE_ROW_LIMIT_DEFAULT) &&
                (input.columns === undefined ||
                    (report.rows.columns.length === input.columns.length &&
                        report.rows.columns.every(function (name, index) { var _a; return name === ((_a = input.columns) === null || _a === void 0 ? void 0 : _a[index]); }))));
};
/** Shared snapshot inspection and caller-selection validation for CLI and MCP. */
var SqliteDatabaseService = /** @class */ (function () {
    function SqliteDatabaseService(provider) {
        this.provider = provider;
    }
    /** Await provider shutdown, retaining failed cleanup owners for retry. */
    SqliteDatabaseService.prototype.close = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : Promise.resolve();
    };
    /** Inspect an explicit database snapshot and preserve its original database/WAL identity. */
    SqliteDatabaseService.prototype.inspect = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var input, inspected, execution, report;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        input = sqliteDatabase_js_1.inspectSqliteDatabaseInputSchema.safeParse(rawInput);
                        if (!input.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, input.error.issues, rawInput, {
                                    cause: input.error,
                                }))];
                        if (!(0, node_path_1.isAbsolute)(input.data.path))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["path"],
                                        reason: "invalid_format",
                                        message: "Expected an absolute filesystem path on this host.",
                                    },
                                ]))];
                        return [4 /*yield*/, this.provider.inspect(input.data, options)];
                    case 1:
                        inspected = _b.sent();
                        if (!inspected.ok)
                            return [2 /*return*/, inspected];
                        execution = inspected.value;
                        report = sqliteDatabase_js_1.sqliteDatabaseSchema.safeParse(execution.result);
                        if (!report.success ||
                            execution.subject === null ||
                            !matchesSelectedDatabase(report.data, input.data, execution.subject))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "SQLite adapter returned malformed data or changed the selected database identity/table/row limit."))];
                        return [2 /*return*/, (0, result_js_1.ok)((0, evidence_js_1.createEvidence)(execution.subject, execution.provider, __assign(__assign({ operation: OPERATION, parameters: (0, sqliteDatabase_js_1.sqliteInspectionParameters)(input.data), result: jsonValue_js_1.jsonValueSchema.parse(report.data) }, (execution.rawResult === null
                                ? {}
                                : { rawResult: execution.rawResult })), { confidence: "observed", locations: execution.locations, limitations: execution.limitations })))];
                }
            });
        });
    };
    return SqliteDatabaseService;
}());
exports.SqliteDatabaseService = SqliteDatabaseService;
