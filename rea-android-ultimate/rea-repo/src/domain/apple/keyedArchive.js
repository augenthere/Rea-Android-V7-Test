"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.projectKeyedArchive = exports.keyedArchiveResultSchema = exports.keyedArchiveInputSchema = exports.KeyedArchiveKindError = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var jsonValue_js_1 = require("../jsonValue.js");
var localPath_js_1 = require("../localPath.js");
/**
 * The selected file is intact but is another kind of file, so another tool
 * applies. A malformed NSKeyedArchiver archive is not this error.
 */
var KeyedArchiveKindError = /** @class */ (function (_super) {
    __extends(KeyedArchiveKindError, _super);
    function KeyedArchiveKindError(message, 
    /** What the selected file is instead. */
    kind) {
        var _this = _super.call(this, message) || this;
        _this.kind = kind;
        _this.name = "KeyedArchiveKindError";
        return _this;
    }
    return KeyedArchiveKindError;
}(TypeError));
exports.KeyedArchiveKindError = KeyedArchiveKindError;
/** Select one archive within the active bundle and optionally one named root. */
exports.keyedArchiveInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.default("."),
    root: zod_1.z.string().optional(),
    offset: zod_1.z.number().int().min(0).default(0),
    limit: zod_1.z.number().int().min(1).max(20000).default(20000),
});
var linkSchema = zod_1.z.strictObject({
    source: zod_1.z.number().int().nonnegative().nullable(),
    path: zod_1.z.array(zod_1.z.union([zod_1.z.string(), zod_1.z.number().int().nonnegative()])),
    target: zod_1.z.number().int().nonnegative().nullable(),
    status: zod_1.z.enum(["resolved", "nil", "unresolved", "malformed"]),
    raw: jsonValue_js_1.jsonValueSchema,
});
/** Archive object identity is its original $objects index, never a recursive copy. */
exports.keyedArchiveResultSchema = zod_1.z.strictObject({
    target_sha256: zod_1.z.string(),
    archive_path: zod_1.z.string(),
    archive_sha256: zod_1.z.string(),
    archive_format: zod_1.z.enum(["binary-plist", "xml-plist"]),
    roots: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
    objects: zod_1.z.array(zod_1.z.strictObject({
        id: zod_1.z.number().int().nonnegative(),
        kind: zod_1.z.enum([
            "nil",
            "scalar",
            "array",
            "dictionary",
            "class-descriptor",
            "archived-object",
        ]),
        class_id: zod_1.z.number().int().nonnegative().nullable(),
        class_name: zod_1.z.string().nullable(),
        status: zod_1.z.enum(["observed", "unknown-class", "unresolved-class", "nil"]),
        value: jsonValue_js_1.jsonValueSchema,
    })),
    references: zod_1.z.array(linkSchema),
    total_objects: zod_1.z.number().int().nonnegative(),
    total_references: zod_1.z.number().int().nonnegative(),
    offset: zod_1.z.number().int().nonnegative(),
    next_offset: zod_1.z.number().int().nonnegative().nullable(),
    truncated: zod_1.z.boolean(),
    limitations: zod_1.z.array(zod_1.z.string()),
});
var record = function (value) {
    return value !== null && typeof value === "object" && !Array.isArray(value)
        ? value
        : undefined;
};
/**
 * A UID decodes as a one-key `UID` (binary) or `CF$UID` (XML) dictionary with
 * a numeric value. Any other value means an ordinary dictionary, such as a
 * `$top` that holds a root encoded under the key `UID`.
 */
var uid = function (value) {
    var object = record(value);
    if (object === undefined || Object.keys(object).length !== 1)
        return undefined;
    var marker = Object.hasOwn(object, "UID") ? object.UID : object["CF$UID"];
    return typeof marker === "number" ? marker : undefined;
};
var archiverMismatch = function (archive) {
    if (archive === undefined)
        return "its root is not a dictionary";
    if (!Object.hasOwn(archive, "$archiver"))
        return "it has no $archiver key";
    return typeof archive.$archiver === "string"
        ? "its $archiver is ".concat(JSON.stringify(archive.$archiver))
        : "its $archiver is not a string";
};
/** Interpret serialized Foundation references without instantiating archive classes. */
var projectKeyedArchive = function (value, selection) {
    var _a;
    var _b;
    var archive = record(jsonValue_js_1.jsonValueSchema.parse(value));
    if ((archive === null || archive === void 0 ? void 0 : archive.$archiver) !== "NSKeyedArchiver")
        throw new KeyedArchiveKindError("Selected property list is not an NSKeyedArchiver archive: ".concat(archiverMismatch(archive)), "property-list");
    if (!Array.isArray(archive.$objects))
        throw new TypeError("Expected NSKeyedArchiver with an $objects array");
    var table = archive.$objects;
    if (table.length > 200000)
        throw new RangeError("Archive exceeds 200000 object-table entries");
    var top = record(archive.$top);
    if (top === undefined || Object.keys(top).length === 0)
        throw new TypeError("Keyed archive has no $top roots");
    if (selection.root !== undefined && !Object.hasOwn(top, selection.root))
        throw new analysisErrorCore_js_1.AnalysisInputError("inspect_keyed_archive", undefined, [
            {
                path: ["root"],
                reason: "invalid_value",
                message: "Archive root does not exist: ".concat(selection.root, ". Select one of the archive's $top roots or omit root."),
                expected: Object.keys(top),
            },
        ]);
    var roots = selection.root === undefined
        ? top
        : (_a = {}, _a[selection.root] = (_b = top[selection.root]) !== null && _b !== void 0 ? _b : null, _a);
    var references = [];
    // `initial` is popped from the end, so callers list it in reverse order.
    var scan = function (source, initial) {
        var pending = initial;
        var visited = 0;
        while (pending.length > 0) {
            var item = pending.pop();
            if (item === undefined)
                break;
            if (++visited > 200000 || item.path.length > 128)
                throw new RangeError("Archive exceeds 200000 values per object or 128 nesting levels");
            var target = uid(item.value);
            if (target !== undefined) {
                var index = Number.isSafeInteger(target) && target >= 0 ? target : null;
                references.push({
                    source: source,
                    path: item.path,
                    target: index,
                    raw: item.value,
                    status: index === null
                        ? "malformed"
                        : index >= table.length
                            ? "unresolved"
                            : index === 0 && table[0] === "$null"
                                ? "nil"
                                : "resolved",
                });
            }
            else if (Array.isArray(item.value)) {
                for (var index = item.value.length - 1; index >= 0; index--) {
                    var child = item.value[index];
                    if (child !== undefined)
                        pending.push({ value: child, path: __spreadArray(__spreadArray([], item.path, true), [index], false) });
                }
            }
            else {
                var fields = record(item.value);
                if (fields !== undefined)
                    for (var _i = 0, _a = Object.keys(fields).sort().reverse(); _i < _a.length; _i++) {
                        var key = _a[_i];
                        var child = fields[key];
                        if (child !== undefined)
                            pending.push({ value: child, path: __spreadArray(__spreadArray([], item.path, true), [key], false) });
                    }
            }
            if (references.length > 200000)
                throw new RangeError("Archive exceeds 200000 reference edges");
        }
    };
    // Root names belong to the `$top` map, not to the encoded value. Scanning
    // that wrapper makes a sole scalar root named `UID` look like a UID marker.
    // Seed one scan with each value under its key to preserve paths and share
    // the existing aggregate visit budget across every root.
    scan(null, Object.keys(roots)
        .sort()
        .reverse()
        .flatMap(function (key) {
        var value = roots[key];
        return value === undefined ? [] : [{ value: value, path: [key] }];
    }));
    var objects = table.map(function (value, id) {
        scan(id, [{ value: value, path: [] }]);
        var fields = record(value);
        var classUid = uid(fields === null || fields === void 0 ? void 0 : fields.$class);
        var classId = classUid !== undefined && Number.isSafeInteger(classUid) && classUid >= 0
            ? classUid
            : null;
        var descriptor = classId === null ? undefined : record(table[classId]);
        var className = typeof (descriptor === null || descriptor === void 0 ? void 0 : descriptor.$classname) === "string" ? descriptor.$classname : null;
        var isNil = id === 0 && value === "$null";
        return {
            id: id,
            kind: isNil
                ? "nil"
                : Array.isArray(value)
                    ? "array"
                    : fields === undefined
                        ? "scalar"
                        : typeof fields.$classname === "string"
                            ? "class-descriptor"
                            : Object.hasOwn(fields, "$class")
                                ? "archived-object"
                                : "dictionary",
            class_id: classId,
            class_name: className,
            status: isNil
                ? "nil"
                : fields !== undefined && Object.hasOwn(fields, "$class")
                    ? className === null
                        ? "unresolved-class"
                        : "unknown-class"
                    : "observed",
            value: value,
        };
    });
    var end = Math.min(objects.length, selection.offset + selection.limit);
    var page = objects.slice(selection.offset, end);
    var ids = new Set(page.map(function (_a) {
        var id = _a.id;
        return id;
    }));
    return {
        roots: roots,
        objects: page,
        references: references.filter(function (_a) {
            var source = _a.source;
            return source === null || ids.has(source);
        }),
        total_objects: objects.length,
        total_references: references.length,
        offset: selection.offset,
        next_offset: end < objects.length ? end : null,
        truncated: page.length !== objects.length,
        limitations: [
            "Archive classes are never instantiated. Class names and serialized fields are observed; class-specific semantics are unknown.",
            "Conditional references serialized as UID 0 cannot be distinguished from ordinary nil references. Missing fields remain absent in the raw serialized value.",
            "Root selection selects the named $top entry; object pagination retains original indices and does not recursively expand references.",
        ],
    };
};
exports.projectKeyedArchive = projectKeyedArchive;
