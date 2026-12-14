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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _OutputBudget_bytes;
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectSqliteDatabaseSnapshot = void 0;
var node_sqlite_1 = require("node:sqlite");
var zod_1 = require("zod");
var jsonSerialization_js_1 = require("../domain/jsonSerialization.js");
var sqliteDatabase_js_1 = require("../domain/sqlite/sqliteDatabase.js");
var SqliteDatabaseLimits_js_1 = require("./SqliteDatabaseLimits.js");
var natural = zod_1.z
    .bigint()
    .nonnegative()
    .max(BigInt(Number.MAX_SAFE_INTEGER))
    .transform(Number);
var schemaRow = zod_1.z.object({
    type: zod_1.z.enum(["table", "index", "view", "trigger"]),
    name: zod_1.z.instanceof(Uint8Array),
    tbl_name: zod_1.z.instanceof(Uint8Array),
    rootpage: natural,
    sql: zod_1.z.instanceof(Uint8Array).nullable().optional(),
});
var tableRow = zod_1.z.object({
    schema: zod_1.z.string(),
    name: zod_1.z.string(),
    type: zod_1.z.enum(["table", "view", "virtual", "shadow"]),
    ncol: natural,
    wr: zod_1.z.bigint(),
    strict: zod_1.z.bigint(),
});
var columnRow = zod_1.z.object({
    cid: natural,
    name: zod_1.z.string(),
    type: zod_1.z.string(),
    notnull: zod_1.z.bigint(),
    dflt_value: zod_1.z.string().nullable(),
    pk: natural,
    hidden: zod_1.z
        .bigint()
        .transform(Number)
        .pipe(zod_1.z.union([zod_1.z.literal(0), zod_1.z.literal(1), zod_1.z.literal(2), zod_1.z.literal(3)])),
});
var arrayRow = zod_1.z.array(zod_1.z.union([
    zod_1.z.null(),
    zod_1.z.bigint(),
    zod_1.z.custom(function (value) { return typeof value === "number" && !Number.isNaN(value); }),
    zod_1.z.string(),
]));
var encodingSchema = zod_1.z.enum(["UTF-8", "UTF-16le", "UTF-16be"]);
var cellByteLengths = zod_1.z.array(zod_1.z.bigint().nonnegative());
var OutputBudget = /** @class */ (function () {
    function OutputBudget() {
        _OutputBudget_bytes.set(this, 1024);
    }
    OutputBudget.prototype.retain = function (value) {
        // Count bounded encoded parts, including escapes, without allocating a
        // document-sized string just to decide whether it fits the reply.
        __classPrivateFieldSet(this, _OutputBudget_bytes, __classPrivateFieldGet(this, _OutputBudget_bytes, "f") + 1, "f");
        for (var _i = 0, _a = (0, jsonSerialization_js_1.jsonParts)(value); _i < _a.length; _i++) {
            var part = _a[_i];
            __classPrivateFieldSet(this, _OutputBudget_bytes, __classPrivateFieldGet(this, _OutputBudget_bytes, "f") + Buffer.byteLength(part), "f");
            if (__classPrivateFieldGet(this, _OutputBudget_bytes, "f") > SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes)
                throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("output-limit", "Complete SQLite evidence exceeds the 16 MiB JSON reply budget; no partial success was returned.");
        }
    };
    OutputBudget.prototype.beforeDecode = function (row) {
        var minimumBytes = __classPrivateFieldGet(this, _OutputBudget_bytes, "f");
        for (var _i = 0, row_1 = row; _i < row_1.length; _i++) {
            var value = row_1[_i];
            if (typeof value === "string")
                minimumBytes += Buffer.byteLength(value);
        }
        if (minimumBytes > SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes)
            throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("output-limit", "Selected cells exceed the 16 MiB reply budget before text/hex expansion.");
    };
    OutputBudget.prototype.beforeProjection = function (lengths) {
        var encodedBytes = lengths.reduce(function (total, length) { return total + length * 2n; }, BigInt(lengths.length * 64));
        if (encodedBytes + BigInt(__classPrivateFieldGet(this, _OutputBudget_bytes, "f")) >
            BigInt(SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes))
            throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("output-limit", "Selected row byte lengths exceed the 16 MiB reply budget before hex projection.");
    };
    return OutputBudget;
}());
_OutputBudget_bytes = new WeakMap();
var quoteIdentifier = function (name) {
    return "\"".concat(name.replaceAll('"', '""'), "\"");
};
var missingSelectedTable = function (name) {
    return new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("selection", "Selected ordinary table does not exist with that exact name: ".concat(name));
};
// SQLite folds only ASCII letters when matching virtual/shadow table names.
var sqliteIdentifierKey = function (name) {
    return name.replace(/[A-Z]/g, function (letter) { return letter.toLowerCase(); });
};
var textEncoding = function (encoding) {
    return encoding === "UTF-8"
        ? "utf-8"
        : encoding === "UTF-16le"
            ? "utf-16le"
            : "utf-16be";
};
var decodeSchemaText = function (value, encoding, label) {
    try {
        return new TextDecoder(textEncoding(encoding), {
            fatal: true,
            ignoreBOM: true,
        }).decode(value);
    }
    catch (cause) {
        throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("format", "SQLite schema ".concat(label, " contains malformed ").concat(encoding, " text: ").concat(cause instanceof Error ? cause.message : String(cause)));
    }
};
var cell = function (value, encoding) {
    if (value === null)
        return { type: "null" };
    if (typeof value === "bigint")
        return { type: "integer", value: String(value) };
    if (typeof value === "number")
        return {
            type: "real",
            value: value === Infinity
                ? "Infinity"
                : value === -Infinity
                    ? "-Infinity"
                    : Object.is(value, -0)
                        ? "-0"
                        : value,
        };
    var hex = value.slice(1).toLowerCase();
    if (!/^(?:[0-9a-f]{2})*$/.test(hex))
        throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("format", "SQLite returned an invalid encoded cell.");
    if (value[0] === "b")
        return { type: "blob", hex: hex };
    if (value[0] !== "t")
        throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("format", "SQLite returned an unknown encoded cell type.");
    return {
        type: "text",
        value: new TextDecoder(textEncoding(encoding), { ignoreBOM: true }).decode(Buffer.from(hex, "hex")),
        bytes_hex: hex,
        encoding: encoding,
    };
};
var readColumns = function (db, name, budget) {
    var columns = [];
    // Direct PRAGMA syntax cannot be shadowed by a stored table or view.
    for (var _i = 0, _a = db
        .prepare("PRAGMA main.table_xinfo(".concat(quoteIdentifier(name), ")"))
        .iterate(); _i < _a.length; _i++) {
        var raw = _a[_i];
        var value = columnRow.parse(raw);
        var column = {
            cid: value.cid,
            name: value.name,
            declared_type: value.type,
            not_null: value.notnull !== 0n,
            default_sql: value.dflt_value,
            primary_key_position: value.pk,
            hidden: value.hidden,
        };
        budget.retain(column);
        columns.push(column);
    }
    return columns;
};
var readSchema = function (db, input, context) {
    var budget = context.budget, limitations = context.limitations, encoding = context.encoding;
    var scope = (0, sqliteDatabase_js_1.sqliteSchemaScope)(input);
    var selectedName = scope === "selected_table" ? input.table : undefined;
    if (scope === "selected_table" && selectedName === undefined)
        throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("selection", "Selected-table schema scope requires an exact table name.");
    var selectedTable;
    var metadata = new Map();
    // Names bound the minimum eventual schema output while metadata is collected.
    // The full schema objects below account for them in the actual reply budget.
    var metadataBudget = new OutputBudget();
    for (var _i = 0, _a = db.prepare("PRAGMA main.table_list").iterate(); _i < _a.length; _i++) {
        var raw = _a[_i];
        var value = tableRow.parse(raw);
        if (value.schema === "main") {
            metadataBudget.retain(value.name);
            metadata.set(value.name, value);
        }
    }
    // A trigger stores its target as written in CREATE TRIGGER, which SQLite
    // resolves by ASCII case folding; report the stored table or view name.
    // A selected-table scan returns only the selected table's dependents, and
    // other scopes fold stored names once, only when a spelling differs.
    var foldedNames;
    var triggerTable = function (written) {
        var _a;
        if (selectedName !== undefined)
            return selectedName;
        if (metadata.has(written))
            return written;
        foldedNames !== null && foldedNames !== void 0 ? foldedNames : (foldedNames = new Map(__spreadArray([], metadata.keys(), true).map(function (name) { return [sqliteIdentifierKey(name), name]; })));
        return (_a = foldedNames.get(sqliteIdentifierKey(written))) !== null && _a !== void 0 ? _a : written;
    };
    var unresolvedVirtualTables = __spreadArray([], metadata.values(), true).filter(function (value) { return value.type === "virtual" && value.ncol === 0; })
        .map(function (value) { return ({
        name: value.name,
        prefix: sqliteIdentifierKey("".concat(value.name, "_")),
    }); });
    var shadowParentOf = function (name, listed) {
        if (listed.type !== "table")
            return undefined;
        var identifier = sqliteIdentifierKey(name);
        return unresolvedVirtualTables.find(function (parent) {
            return identifier.startsWith(parent.prefix);
        });
    };
    var selected = selectedName === undefined ? undefined : metadata.get(selectedName);
    if (selectedName !== undefined && selected === undefined)
        throw missingSelectedTable(selectedName);
    var selectedShadowParent = selectedName === undefined || selected === undefined
        ? undefined
        : shadowParentOf(selectedName, selected);
    // NOCASE folds only ASCII letters, as SQLite does when it resolves the
    // table named by an index or trigger. Fold only for an ordinary table whose
    // rows can be selected; a selection refused later keeps the exact filter,
    // so its failure does not depend on declarations under another spelling.
    var foldDependents = (selected === null || selected === void 0 ? void 0 : selected.type) === "table" && selectedShadowParent === undefined;
    var schema = {
        scope: scope,
        completeness: "complete",
        tables: [],
        indexes: [],
        views: [],
        triggers: [],
    };
    // Raw bytes preserve text without hex expansion; avoid sorter records that
    // duplicate large names or definitions beyond SQLite's native record limit.
    var declaration = scope === "inventory" ? "" : ", CAST(sql AS BLOB) AS sql";
    var selection = scope === "selected_table"
        ? " WHERE tbl_name = ? COLLATE ".concat(foldDependents ? "NOCASE" : "BINARY")
        : "";
    var statement = db.prepare("SELECT type, CAST(name AS BLOB) AS name, CAST(tbl_name AS BLOB) AS tbl_name, rootpage".concat(declaration, " FROM main.sqlite_schema").concat(selection));
    for (var _b = 0, _c = statement.iterate.apply(statement, (selectedName === undefined ? [] : [selectedName])); _b < _c.length; _b++) {
        var raw = _c[_b];
        var parsed = schemaRow.parse(raw);
        var value = __assign(__assign({}, parsed), { name: decodeSchemaText(parsed.name, encoding, "name"), tbl_name: decodeSchemaText(parsed.tbl_name, encoding, "table"), sql: parsed.sql === undefined
                ? undefined
                : parsed.sql === null
                    ? null
                    : decodeSchemaText(parsed.sql, encoding, "sql") });
        if (value.type === "table") {
            var listed = metadata.get(value.name);
            if (listed === undefined || listed.type === "view")
                throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("format", "SQLite schema/table inventory mismatch: ".concat(value.name));
            var possibleShadowParent = value.name === selectedName
                ? selectedShadowParent
                : shadowParentOf(value.name, listed);
            var table = __assign(__assign({ name: value.name }, (scope === "inventory" ? {} : { sql: value.sql })), { root_page: value.rootpage, kind: possibleShadowParent === undefined ? listed.type : "unknown", without_rowid: listed.wr !== 0n, strict: listed.strict !== 0n, column_count: listed.type === "virtual" && listed.ncol === 0 ? null : listed.ncol, columns_completeness: "complete", columns: [] });
            if (possibleShadowParent !== undefined)
                limitations.push("SQLite could not resolve virtual table ".concat(possibleShadowParent.name, ". Table ").concat(value.name, " may be its shadow table; its kind is unknown and row inspection is unavailable."));
            budget.retain(table);
            if (scope === "inventory")
                table.columns_completeness = "not_requested";
            if (listed.type === "virtual" && scope !== "inventory") {
                table.columns_completeness = "unsupported";
                limitations.push("Virtual table column expansion is not performed: ".concat(value.name, ". Its complete stored CREATE statement is retained."));
            }
            else if (listed.type !== "virtual" &&
                (scope !== "inventory" || input.table === value.name)) {
                var columns = readColumns(db, value.name, scope === "inventory" ? new OutputBudget() : budget);
                if (input.table === value.name)
                    selectedTable = { name: table.name, kind: table.kind, columns: columns };
                if (scope !== "inventory")
                    table.columns = columns;
            }
            if (input.table === value.name && selectedTable === undefined)
                selectedTable = {
                    name: table.name,
                    kind: table.kind,
                    columns: table.columns,
                };
            schema.tables.push(table);
        }
        else if (value.type === "index") {
            var index = __assign(__assign({ name: value.name, table: value.tbl_name }, (scope === "inventory" ? {} : { sql: value.sql })), { root_page: value.rootpage });
            budget.retain(index);
            schema.indexes.push(index);
        }
        else if (value.type === "view") {
            var view = __assign({ name: value.name }, (scope === "inventory" ? {} : { sql: value.sql }));
            budget.retain(view);
            schema.views.push(view);
        }
        else {
            var trigger = __assign({ name: value.name, table: triggerTable(value.tbl_name) }, (scope === "inventory" ? {} : { sql: value.sql }));
            budget.retain(trigger);
            schema.triggers.push(trigger);
        }
    }
    return { schema: schema, selectedTable: selectedTable };
};
var readRows = function (db, input, table, context) {
    var _a, _b;
    var encoding = context.encoding, budget = context.budget;
    if (input.table === undefined)
        return null;
    if (table === undefined)
        throw missingSelectedTable(input.table);
    if (table.kind === "unknown")
        throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("selection", "SQLite cannot determine whether selected table ".concat(input.table, " is a shadow table of an unresolved virtual table. Row inspection requires a confirmed ordinary table."));
    if (table.kind !== "table")
        throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("selection", "Rows from ".concat(table.kind, " table ").concat(input.table, " are outside the ordinary-table inspection profile."));
    var limit = (_a = input.row_limit) !== null && _a !== void 0 ? _a : sqliteDatabase_js_1.SQLITE_ROW_LIMIT_DEFAULT;
    var visibleColumns = table.columns
        .filter(function (column) { return column.hidden !== 1; })
        .map(function (column) { return column.name; });
    var columns = (_b = input.columns) !== null && _b !== void 0 ? _b : visibleColumns;
    var available = new Set(visibleColumns);
    for (var _i = 0, columns_1 = columns; _i < columns_1.length; _i++) {
        var name_1 = columns_1[_i];
        if (!available.has(name_1))
            throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("column-selection", "Selected column does not exist with that exact name in table ".concat(input.table, ": ").concat(name_1));
    }
    var projection = columns
        .map(function (name) {
        var column = quoteIdentifier(name);
        return "CASE typeof(".concat(column, ") WHEN 'text' THEN 't' || hex(CAST(").concat(column, " AS BLOB)) WHEN 'blob' THEN 'b' || hex(").concat(column, ") ELSE ").concat(column, " END");
    })
        .join(", ");
    var source = "main.".concat(quoteIdentifier(input.table), " NOT INDEXED");
    var lengths = db.prepare("SELECT ".concat(columns
        .map(function (name) {
        var column = quoteIdentifier(name);
        return "CASE typeof(".concat(column, ") WHEN 'text' THEN length(CAST(").concat(column, " AS BLOB)) WHEN 'blob' THEN length(").concat(column, ") ELSE 0 END");
    })
        .join(", "), " FROM ").concat(source, " LIMIT ?"));
    lengths.setReturnArrays(true);
    for (var _c = 0, _d = lengths.iterate(limit); _c < _d.length; _c++) {
        var raw = _d[_c];
        budget.beforeProjection(cellByteLengths.parse(raw));
    }
    var statement = db.prepare("SELECT ".concat(projection, " FROM ").concat(source, " LIMIT ?"));
    statement.setReturnArrays(true);
    var rows = {
        table: input.table,
        columns: columns,
        values: [],
        row_limit: limit,
        returned_rows: 0,
        truncated: false,
        order: "unspecified",
    };
    for (var _e = 0, _f = statement.iterate(limit); _e < _f.length; _e++) {
        var raw = _f[_e];
        var rawRow = arrayRow.parse(raw);
        // Hex expansion already belongs to the retained-output budget, before decoding/copying cells.
        budget.beforeDecode(rawRow);
        var values = rawRow.map(function (value) { return cell(value, encoding); });
        budget.retain(values);
        rows.values.push(values);
    }
    rows.returned_rows = rows.values.length;
    rows.truncated =
        db.prepare("SELECT 1 FROM ".concat(source, " LIMIT 1 OFFSET ?")).get(limit) !==
            undefined;
    return rows;
};
/** Query only a provider-owned snapshot; no caller SQL, extensions, views or virtual rows. */
var inspectSqliteDatabaseSnapshot = function (snapshotPath, input) {
    var db = new node_sqlite_1.DatabaseSync(snapshotPath, {
        readOnly: true,
        allowExtension: false,
        readBigInts: true,
        enableDoubleQuotedStringLiterals: false,
        timeout: 0,
        limits: {
            length: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes,
            sqlLength: SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes,
        },
    });
    try {
        var limits = db.limits;
        var supported = zod_1.z
            .object({
            length: zod_1.z
                .number()
                .int()
                .positive()
                .max(SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes),
            sqlLength: zod_1.z
                .number()
                .int()
                .positive()
                .max(SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.outputBytes),
        })
            .safeParse(limits);
        if (!supported.success)
            throw new SqliteDatabaseLimits_js_1.SqliteInspectionFailure("unavailable", "SQLite inspection requires the native DatabaseSync.limits API to bound untrusted values and SQL. Use Node.js 24.15 or newer in the supported 24.x line, or a compatible Node.js 26+ runtime.");
        db.exec("PRAGMA trusted_schema=OFF; PRAGMA query_only=ON; PRAGMA mmap_size=0; PRAGMA cell_size_check=ON; BEGIN;");
        var version = zod_1.z
            .object({ version: zod_1.z.string() })
            .parse(db.prepare("SELECT sqlite_version() AS version").get()).version;
        var encoding = zod_1.z
            .object({ encoding: encodingSchema })
            .parse(db.prepare("PRAGMA encoding").get()).encoding;
        var limitations = [
            "Inspects an offline stable file set. Filesystem identity checks detect observed acquisition changes; they do not establish an atomic snapshot of an actively changing database. Supply an application-created backup or quiescent database/WAL pair.",
            "The source database and WAL are never opened by SQLite or modified. A private copy may acquire its own WAL-index sidecar and is removed after inspection.",
            "SQLite reports current schema and selected committed rows from its valid database/WAL state. Deleted records, uncommitted or invalid WAL tails, encrypted databases, forensic recovery, and full integrity verification are outside this profile.",
            "Stored CREATE statements preserve index/view/trigger definitions. Views, triggers, and virtual/shadow table rows are not executed; virtual-table column expansion is unsupported.",
            "Selected rows have unspecified order and are a bounded sample. Text display may replace invalid sequences; bytes_hex and encoding preserve SQLite's text byte representation, not original on-disk page offsets.",
            "Resource boundaries: at most two concurrent inspections per provider; combined input 256 MiB per inspection, complete worker JSON 16 MiB, native SQLite value/record and SQL statement lengths 16 MiB, owned-worker JavaScript heap 256 MiB and supervised deadline 30 seconds. These are distinct from total resident memory; an overall native SQLite heap cap is not claimed. Failures return no partial success.",
        ];
        var budget = new OutputBudget();
        var _a = readSchema(db, input, {
            budget: budget,
            limitations: limitations,
            encoding: encoding,
        }), schema = _a.schema, selectedTable = _a.selectedTable;
        return {
            engine: { name: "SQLite", version: version },
            database_encoding: encoding,
            schema: schema,
            rows: readRows(db, input, selectedTable, { encoding: encoding, budget: budget }),
            limitations: limitations,
        };
    }
    finally {
        db.close();
    }
};
exports.inspectSqliteDatabaseSnapshot = inspectSqliteDatabaseSnapshot;
