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
exports.sqliteSchemaScope = exports.sqliteInspectionParameters = exports.sqliteDatabaseSchema = exports.sqliteValueSchema = exports.inspectSqliteDatabaseInputSchema = exports.SQLITE_ROW_LIMIT_DEFAULT = exports.SQLITE_PROVIDER_IDENTITY = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
/** Format identity is shared by discovery, catalog, and observed SQLite results. */
exports.SQLITE_PROVIDER_IDENTITY = {
    id: "sqlite",
    name: "REA SQLite database inspector",
    version: null,
};
/** Default ordinary-table sample size when the caller selects a table. */
exports.SQLITE_ROW_LIMIT_DEFAULT = 20;
var nonnegative = zod_1.z.number().int().nonnegative();
var hex = zod_1.z.string().regex(/^(?:[0-9a-f]{2})*$/);
var encoding = zod_1.z.enum(["UTF-8", "UTF-16le", "UTF-16be"]);
var artifactSchema = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    sha256: zod_1.z.string().regex(/^[0-9a-f]{64}$/),
    bytes: nonnegative,
});
/** Inspect one frozen database and its sibling WAL, with optional ordinary-table rows. */
exports.inspectSqliteDatabaseInputSchema = zod_1.z
    .strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute path to an offline SQLite database snapshot"),
    table: zod_1.z
        .string()
        .optional()
        .describe("Exact ordinary table name; views and virtual/shadow tables are not executed"),
    columns: zod_1.z
        .array(zod_1.z.string())
        .min(1)
        .optional()
        .describe("Exact row columns in caller-selected order; requires table. Omit to sample all visible columns."),
    schema_scope: zod_1.z
        .enum(["inventory", "selected_table", "database"])
        .optional()
        .describe("Default: compact inventory without a table, or detailed selected-table schema with a table. selected_table requires table. Database explicitly expands all stored declarations and supported columns."),
    row_limit: zod_1.z
        .number()
        .int()
        .min(1)
        .optional()
        .describe("Selected-table sample size, default 20; subject to byte and worker resource limits"),
})
    .describe("When schema_scope is selected_table, also provide table.")
    .superRefine(function (input, context) {
    if (input.row_limit !== undefined && input.table === undefined)
        context.addIssue({
            code: "custom",
            path: ["row_limit"],
            message: "row_limit requires an explicit table selection",
        });
    if (input.columns !== undefined && input.table === undefined)
        context.addIssue({
            code: "custom",
            path: ["columns"],
            message: "columns requires an explicit table selection",
        });
    if (input.schema_scope === "selected_table" && input.table === undefined)
        context.addIssue({
            code: "custom",
            path: ["schema_scope"],
            message: "selected_table schema scope requires table",
        });
})
    .meta({
    dependentRequired: { row_limit: ["table"], columns: ["table"] },
    if: {
        properties: { schema_scope: { const: "selected_table" } },
        required: ["schema_scope"],
    },
    then: { required: ["table"] },
});
/** JSON-safe SQLite cells retain integers, binary content and special REAL values. */
exports.sqliteValueSchema = zod_1.z.discriminatedUnion("type", [
    zod_1.z.strictObject({ type: zod_1.z.literal("null") }),
    zod_1.z.strictObject({
        type: zod_1.z.literal("integer"),
        value: zod_1.z.string().regex(/^-?(?:0|[1-9][0-9]*)$/),
    }),
    zod_1.z.strictObject({
        type: zod_1.z.literal("real"),
        value: zod_1.z.union([zod_1.z.number(), zod_1.z.enum(["Infinity", "-Infinity", "-0"])]),
    }),
    zod_1.z.strictObject({
        type: zod_1.z.literal("text"),
        value: zod_1.z.string(),
        bytes_hex: hex,
        encoding: encoding,
    }),
    zod_1.z.strictObject({ type: zod_1.z.literal("blob"), hex: hex }),
]);
/** Frozen schema facts and explicitly bounded selected records, without arbitrary SQL. */
exports.sqliteDatabaseSchema = zod_1.z
    .strictObject({
    artifact: artifactSchema,
    wal: artifactSchema.nullable(),
    engine: zod_1.z.strictObject({
        name: zod_1.z.literal("SQLite"),
        version: zod_1.z.string().min(1),
    }),
    database_encoding: encoding,
    schema: zod_1.z.strictObject({
        scope: zod_1.z.enum(["inventory", "selected_table", "database"]),
        completeness: zod_1.z
            .literal("complete")
            .describe("Complete within the indicated schema scope; inventory omits declarations and column details"),
        tables: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string(),
            sql: zod_1.z.string().nullable().optional(),
            root_page: nonnegative,
            kind: zod_1.z
                .enum(["table", "virtual", "shadow", "unknown"])
                .describe("Unknown means a possible shadow table of an unresolved virtual table; its rows cannot be inspected"),
            without_rowid: zod_1.z.boolean(),
            strict: zod_1.z.boolean(),
            column_count: nonnegative.nullable(),
            columns_completeness: zod_1.z.enum([
                "complete",
                "unsupported",
                "not_requested",
            ]),
            columns: zod_1.z.array(zod_1.z.strictObject({
                cid: nonnegative,
                name: zod_1.z.string(),
                declared_type: zod_1.z.string(),
                not_null: zod_1.z.boolean(),
                default_sql: zod_1.z.string().nullable(),
                primary_key_position: nonnegative,
                hidden: zod_1.z.union([
                    zod_1.z.literal(0),
                    zod_1.z.literal(1),
                    zod_1.z.literal(2),
                    zod_1.z.literal(3),
                ]),
            })),
        })),
        indexes: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string(),
            table: zod_1.z.string(),
            sql: zod_1.z.string().nullable().optional(),
            root_page: nonnegative,
        })),
        views: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string(),
            sql: zod_1.z.string().nullable().optional(),
        })),
        triggers: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string(),
            table: zod_1.z.string(),
            sql: zod_1.z.string().nullable().optional(),
        })),
    }),
    rows: zod_1.z
        .strictObject({
        table: zod_1.z.string(),
        columns: zod_1.z.array(zod_1.z.string()),
        values: zod_1.z.array(zod_1.z.array(exports.sqliteValueSchema)),
        row_limit: zod_1.z.number().int().min(1),
        returned_rows: nonnegative,
        truncated: zod_1.z.boolean(),
        order: zod_1.z.literal("unspecified"),
    })
        .nullable(),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (report, context) {
    var rows = report.rows;
    if (rows !== null &&
        (rows.returned_rows !== rows.values.length ||
            rows.returned_rows > rows.row_limit ||
            rows.values.some(function (row) { return row.length !== rows.columns.length; })))
        context.addIssue({
            code: "custom",
            path: ["rows"],
            message: "Selected row counts and column dimensions must match the retained values",
        });
});
/** Preserve explicit caller selections while omitting absent optional values from JSON. */
var sqliteInspectionParameters = function (input) { return (__assign(__assign(__assign(__assign({ path: input.path }, (input.table === undefined ? {} : { table: input.table })), (input.columns === undefined ? {} : { columns: input.columns })), (input.schema_scope === undefined
    ? {}
    : { schema_scope: input.schema_scope })), (input.row_limit === undefined ? {} : { row_limit: input.row_limit }))); };
exports.sqliteInspectionParameters = sqliteInspectionParameters;
/** One contract owner interprets omitted scope for adapters and selection checks. */
var sqliteSchemaScope = function (input) {
    var _a;
    return (_a = input.schema_scope) !== null && _a !== void 0 ? _a : (input.table === undefined ? "inventory" : "selected_table");
};
exports.sqliteSchemaScope = sqliteSchemaScope;
