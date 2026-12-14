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
exports.readAuditableSection = exports.RustAuditableResourceFailure = exports.RustAuditableFormatFailure = exports.RUST_OUTPUT_BYTES = exports.RUST_UNCOMPRESSED_BYTES = exports.RUST_INFLATE_RATIO = exports.RUST_SECTION_BYTES = exports.RUST_BINARY_INPUT_BYTES = void 0;
var node_zlib_1 = require("node:zlib");
var zod_1 = require("zod");
var rustBinary_js_1 = require("../domain/rust/rustBinary.js");
/** Selected-file admission limit shared with the stable artifact reader. */
exports.RUST_BINARY_INPUT_BYTES = 256 * 1024 * 1024;
/** Compressed `.dep-v0` section limit. */
exports.RUST_SECTION_BYTES = 1024 * 1024;
/** Inflated JSON may grow by at most this multiple of the section size. */
exports.RUST_INFLATE_RATIO = 64;
/** Absolute inflated JSON limit, applied together with the ratio. */
exports.RUST_UNCOMPRESSED_BYTES = 8 * 1024 * 1024;
/** Complete normalized report limit. */
exports.RUST_OUTPUT_BYTES = 8 * 1024 * 1024;
var JSON_DEPTH = 32;
var packageSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().min(1),
    source: zod_1.z.string().min(1),
    kind: zod_1.z.enum(["runtime", "build"]).optional(),
    dependencies: zod_1.z.array(zod_1.z.number().int().nonnegative()).optional(),
    root: zod_1.z.boolean().optional(),
});
var documentVersionSchema = zod_1.z.object({
    format: zod_1.z.number().int().nonnegative().max(4294967295).optional(),
});
var documentSchema = documentVersionSchema
    .extend({
    packages: zod_1.z.array(packageSchema),
})
    .strict();
/** Malformed or unsupported dependency-section bytes. */
var RustAuditableFormatFailure = /** @class */ (function (_super) {
    __extends(RustAuditableFormatFailure, _super);
    function RustAuditableFormatFailure(kind, message, options) {
        var _this = _super.call(this, message, options) || this;
        _this.kind = kind;
        _this.name = "RustAuditableFormatFailure";
        return _this;
    }
    return RustAuditableFormatFailure;
}(Error));
exports.RustAuditableFormatFailure = RustAuditableFormatFailure;
/** Admission refused before retained output or graph expansion. */
var RustAuditableResourceFailure = /** @class */ (function (_super) {
    __extends(RustAuditableResourceFailure, _super);
    function RustAuditableResourceFailure(constraint, message, options) {
        var _this = _super.call(this, message, options) || this;
        _this.constraint = constraint;
        _this.name = "RustAuditableResourceFailure";
        return _this;
    }
    return RustAuditableResourceFailure;
}(Error));
exports.RustAuditableResourceFailure = RustAuditableResourceFailure;
/** Parsed section payload. Cycles are listed and are not walked. */
var readAuditableSection = function (sectionName, fileOffset, bytes) {
    var _a;
    if (bytes.length === 0)
        throw new RustAuditableFormatFailure("malformed", "Dependency section is empty");
    if (bytes.length > exports.RUST_SECTION_BYTES)
        throw new RustAuditableResourceFailure({
            resource: "memory",
            reported_limits: { maximum_bytes: exports.RUST_SECTION_BYTES },
        }, "Dependency section exceeds the 1 MiB compressed limit");
    var inflated = inflateSection(bytes);
    var document = parseDocument(inflated);
    var packages = normalizePackages(document.packages);
    var root = rootIndex(packages);
    return {
        section_name: sectionName,
        file_offset: fileOffset,
        section_bytes: bytes.length,
        compressed_bytes: bytes.length,
        uncompressed_bytes: inflated.length,
        format_version: (_a = document.format) !== null && _a !== void 0 ? _a : null,
        packages: packages,
        root_package_index: root,
        dependency_edges: packages.flatMap(function (pkg, fromIndex) {
            return pkg.dependencies.map(function (toIndex) { return ({
                from_index: fromIndex,
                to_index: toIndex,
            }); });
        }),
        cyclic_dependency_indices: (0, rustBinary_js_1.cyclicDependencyIndices)(packages),
    };
};
exports.readAuditableSection = readAuditableSection;
var inflateSection = function (bytes) {
    var maximum = Math.min(exports.RUST_UNCOMPRESSED_BYTES, bytes.length * exports.RUST_INFLATE_RATIO);
    try {
        var inflated = (0, node_zlib_1.inflateSync)(bytes, __assign({ maxOutputLength: maximum }, (rejectsTrailingJunk() ? { rejectGarbageAfterEnd: true } : {})));
        if (!rejectsTrailingJunk() &&
            shortestPrefix(bytes, inflated, maximum) !== bytes.length)
            throw new RustAuditableFormatFailure("malformed", "Dependency section has bytes after the zlib stream");
        return inflated;
    }
    catch (cause) {
        if (cause instanceof RustAuditableFormatFailure)
            throw cause;
        throw inflateFailure(cause, maximum);
    }
};
var trailingJunkRejected;
var rejectsTrailingJunk = function () {
    if (trailingJunkRejected !== undefined)
        return trailingJunkRejected;
    var trailed = Buffer.concat([
        (0, node_zlib_1.deflateSync)(Buffer.from("a")),
        Buffer.from([0]),
    ]);
    try {
        (0, node_zlib_1.inflateSync)(trailed, { rejectGarbageAfterEnd: true });
        trailingJunkRejected = false;
    }
    catch (cause) {
        trailingJunkRejected =
            cause instanceof Error &&
                "code" in cause &&
                cause.code === "ERR_TRAILING_JUNK_AFTER_STREAM_END";
    }
    return trailingJunkRejected;
};
var shortestPrefix = function (input, output, maximum) {
    var low = 0;
    var high = input.length;
    while (low < high) {
        var mid = Math.floor((low + high) / 2);
        if (prefixMatches(input.subarray(0, mid), output, maximum))
            high = mid;
        else
            low = mid + 1;
    }
    return high;
};
var prefixMatches = function (prefix, output, maximum) {
    try {
        return (0, node_zlib_1.inflateSync)(prefix, { maxOutputLength: maximum }).equals(output);
    }
    catch (_a) {
        return false;
    }
};
var inflateFailure = function (cause, maximum) {
    var code = cause instanceof Error && "code" in cause ? String(cause.code) : "";
    if (code === "ERR_BUFFER_TOO_LARGE")
        return new RustAuditableResourceFailure({ resource: "memory", reported_limits: { maximum_bytes: maximum } }, "Inflated dependency JSON exceeds the size limit");
    if (code === "ERR_TRAILING_JUNK_AFTER_STREAM_END" ||
        code.startsWith("Z_") ||
        code === "ERR_INVALID_ARG_TYPE")
        return new RustAuditableFormatFailure("malformed", "Dependency section is not a complete zlib stream");
    return cause instanceof Error ? cause : new Error(String(cause));
};
var parseDocument = function (bytes) {
    var text;
    try {
        text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    }
    catch (cause) {
        throw new RustAuditableFormatFailure("malformed", "Dependency JSON is not valid UTF-8", { cause: cause });
    }
    assertDepth(text);
    var value;
    try {
        value = JSON.parse(text);
    }
    catch (cause) {
        throw new RustAuditableFormatFailure("malformed", "Dependency section JSON is invalid", { cause: cause });
    }
    var version = documentVersionSchema.safeParse(value);
    if (!version.success)
        throw new RustAuditableFormatFailure("malformed", "Dependency JSON does not match the format schema", { cause: version.error });
    admitGraphExpansion(value);
    // One malformed package must fail before Zod retains an issue for every field.
    rejectMalformedPackages(value);
    var parsed = documentSchema.safeParse(value);
    if (!parsed.success)
        throw new RustAuditableFormatFailure("malformed", "Dependency JSON does not match the package schema", { cause: parsed.error });
    return parsed.data;
};
// These are lower bounds on the required normalized representation, not
// guessed per-object heap sizes. Count source arrays before Zod clones them,
// normalization builds edge objects, or SCC analysis creates reverse edges.
var MIN_PACKAGE_OUTPUT_BYTES = JSON.stringify({
    name: "a",
    version: "a",
    source: "a",
    kind: null,
    dependencies: [],
    root: true,
}).length;
var MIN_EDGE_OUTPUT_BYTES = JSON.stringify({
    from_index: 0,
    to_index: 0,
}).length;
var admitGraphExpansion = function (value) {
    if (typeof value !== "object" ||
        value === null ||
        !("packages" in value) ||
        !Array.isArray(value.packages))
        return;
    var packages = value.packages;
    var minimumBytes = packages.length * MIN_PACKAGE_OUTPUT_BYTES +
        Math.max(0, packages.length - 1);
    var edges = 0;
    var admit = function () {
        var edgeBytes = edges * MIN_EDGE_OUTPUT_BYTES + Math.max(0, edges - 1);
        if (minimumBytes + edgeBytes > exports.RUST_OUTPUT_BYTES)
            throw new RustAuditableResourceFailure({
                resource: "transport",
                reported_limits: { maximum_output_bytes: exports.RUST_OUTPUT_BYTES },
            }, "Dependency graph exceeds the complete report byte budget before expansion");
    };
    admit();
    for (var _i = 0, packages_1 = packages; _i < packages_1.length; _i++) {
        var pkg = packages_1[_i];
        // Shape and index validity remain owned by documentSchema/rootIndex.
        if (typeof pkg !== "object" ||
            pkg === null ||
            !("dependencies" in pkg) ||
            !Array.isArray(pkg.dependencies))
            continue;
        var count = pkg.dependencies.length;
        edges += count;
        minimumBytes += Math.max(0, count * 2 - 1);
        admit();
    }
};
var PACKAGE_FIELDS = new Set([
    "name",
    "version",
    "source",
    "kind",
    "dependencies",
    "root",
]);
var rejectMalformedPackages = function (value) {
    if (typeof value !== "object" ||
        value === null ||
        !("packages" in value) ||
        !Array.isArray(value.packages))
        return;
    for (var _i = 0, _a = value.packages.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], pkg = _b[1];
        if (!packageRecord(pkg))
            throw new RustAuditableFormatFailure("malformed", "Dependency package ".concat(String(index), " does not match the package schema"));
    }
};
var packageRecord = function (pkg) {
    if (typeof pkg !== "object" || pkg === null || Array.isArray(pkg))
        return false;
    var record = pkg;
    for (var _i = 0, _a = Object.keys(record); _i < _a.length; _i++) {
        var key = _a[_i];
        if (!PACKAGE_FIELDS.has(key))
            return false;
    }
    if (!nonEmptyString(record.name) ||
        !nonEmptyString(record.version) ||
        !nonEmptyString(record.source))
        return false;
    if (record.kind !== undefined &&
        record.kind !== "runtime" &&
        record.kind !== "build")
        return false;
    if (record.root !== undefined && typeof record.root !== "boolean")
        return false;
    var dependencies = record.dependencies;
    if (dependencies === undefined)
        return true;
    return (Array.isArray(dependencies) &&
        dependencies.every(function (entry) {
            return typeof entry === "number" && Number.isInteger(entry) && entry >= 0;
        }));
};
var nonEmptyString = function (value) {
    return typeof value === "string" && value.length > 0;
};
var assertDepth = function (text) {
    var depth = 0;
    var quoted = false;
    var escaped = false;
    for (var _i = 0, text_1 = text; _i < text_1.length; _i++) {
        var char = text_1[_i];
        if (quoted) {
            if (escaped)
                escaped = false;
            else if (char === "\\")
                escaped = true;
            else if (char === '"')
                quoted = false;
            continue;
        }
        if (char === '"') {
            quoted = true;
            continue;
        }
        if (char === "{" || char === "[") {
            depth += 1;
            if (depth > JSON_DEPTH)
                throw new RustAuditableFormatFailure("malformed", "Dependency JSON nesting exceeds 32 levels");
        }
        else if ((char === "}" || char === "]") && depth > 0)
            depth -= 1;
    }
};
var normalizePackages = function (packages) {
    return packages.map(function (pkg) {
        var _a, _b, _c;
        return ({
            name: pkg.name,
            version: pkg.version,
            source: pkg.source,
            kind: (_a = pkg.kind) !== null && _a !== void 0 ? _a : null,
            dependencies: (_b = pkg.dependencies) !== null && _b !== void 0 ? _b : [],
            root: (_c = pkg.root) !== null && _c !== void 0 ? _c : false,
        });
    });
};
var rootIndex = function (packages) {
    var _a;
    var roots = packages.flatMap(function (pkg, index) { return (pkg.root ? [index] : []); });
    if (roots.length > 1)
        throw new RustAuditableFormatFailure("malformed", "Dependency JSON declares more than one root package");
    for (var _i = 0, _b = packages.entries(); _i < _b.length; _i++) {
        var _c = _b[_i], index = _c[0], pkg = _c[1];
        var outside = pkg.dependencies.find(function (target) { return target >= packages.length; });
        if (outside !== undefined)
            throw new RustAuditableFormatFailure("malformed", "Dependency index ".concat(String(outside), " from package ").concat(String(index), " is outside the package list"));
    }
    return (_a = roots[0]) !== null && _a !== void 0 ? _a : null;
};
