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
exports.SQLITE_TOOL_CONTRACTS = void 0;
var sqliteDatabase_js_1 = require("../../domain/sqlite/sqliteDatabase.js");
var toolEffects_js_1 = require("../toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("../toolOutputSchemaPrimitives.js");
/** Snapshot inspection is independent of any active native-analysis target. */
exports.SQLITE_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_sqlite_database" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_sqlite_database")), { kind: "artifact-provider", description: "Inspect an explicit local SQLite database snapshot and its existing sibling WAL without modifying source files or opening a native analysis provider. Requires Node.js 24.x >=24.15 or 26+ with native DatabaseSync.limits support, checked by the worker. Returns observed Evidence with database/WAL SHA-256 and a compact schema inventory. Selecting an exact ordinary table expands only its schema and samples rows (default 20, subject to byte and worker resource limits). Select exact columns in the requested order to avoid unrelated or large values; schema_scope=database explicitly expands the whole schema; returned rows retain 64-bit integers, text bytes and blobs with explicit truncation. No arbitrary SQL, view or virtual-table execution, extension loading, database repair, encryption support or live-snapshot atomicity claim. At most two inspections per provider are admitted; occupied capacity is retryable. An isolated temporary copy and owned worker enforce input, value/record, SQL-statement, JSON-reply, JavaScript-heap and deadline limits; overall native heap is not capped. Supply a quiescent snapshot for coherent database/WAL evidence.", inputSchema: sqliteDatabase_js_1.inspectSqliteDatabaseInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(sqliteDatabase_js_1.sqliteDatabaseSchema), examples: [
            {
                title: "Inspect a compact inventory of a local SQLite snapshot",
                input: { path: "/artifacts/application.sqlite" },
            },
            {
                title: "Read selected rows from an ordinary table",
                input: {
                    path: "/artifacts/application.sqlite",
                    table: "settings",
                    columns: ["key", "value"],
                    row_limit: 20,
                },
            },
            {
                title: "Expand the complete stored schema",
                input: {
                    path: "/artifacts/application.sqlite",
                    schema_scope: "database",
                },
            },
        ] }),
];
