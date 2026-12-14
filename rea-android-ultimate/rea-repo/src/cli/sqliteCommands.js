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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSqliteCommands = void 0;
var incur_1 = require("incur");
var sqlite_js_1 = require("../composition/sqlite.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Resolve an operator-selected SQLite snapshot through the shared inspection workflow. */
var registerSqliteCommands = function (cli, logger, environment) {
    var service = (0, sqlite_js_1.createSqliteDatabaseService)(environment);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectSqliteDatabase, {
        description: "Inspect SQLite schema and optional ordinary-table rows from a local snapshot",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local SQLite database snapshot"),
        }),
        options: incur_1.z.object({
            table: incur_1.z
                .string()
                .optional()
                .describe("Exact ordinary table name to read"),
            column: incur_1.z
                .array(incur_1.z.string())
                .optional()
                .describe("Repeat to select exact row columns in the requested order; requires table"),
            schemaScope: incur_1.z
                .enum(["inventory", "selected_table", "database"])
                .optional()
                .describe("Compact inventory by default, or selected-table details when table is supplied; database requests full schema"),
            rowLimit: incur_1.z
                .number()
                .int()
                .min(1)
                .optional()
                .describe("Positive safe integer row count; default 20; requires table"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectSqliteDatabase, function () {
                    return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                        return service.inspect(__assign(__assign(__assign(__assign({ path: (0, callerPath_js_1.absoluteCallerPath)(args.path) }, (options.table === undefined
                            ? {}
                            : { table: options.table })), (options.rowLimit === undefined
                            ? {}
                            : { row_limit: options.rowLimit })), (options.column === undefined
                            ? {}
                            : { columns: options.column })), (options.schemaScope === undefined
                            ? {}
                            : { schema_scope: options.schemaScope })), { signal: signal });
                    }, service, "sqlite", "inspect_sqlite_database");
                });
            });
        },
    });
};
exports.registerSqliteCommands = registerSqliteCommands;
