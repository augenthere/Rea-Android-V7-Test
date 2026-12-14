"use strict";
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
exports.cyclicDependencyIndices = exports.rustBinarySchema = exports.inspectRustBinaryInputSchema = exports.rustcCommitSchema = exports.rustAuditableMetadataSchema = exports.rustPackageSchema = exports.RUST_AUDITABLE_FORMAT_VERSIONS = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var localPath_js_1 = require("../localPath.js");
/** Known revisions used to interpret compatible cargo-auditable documents. */
exports.RUST_AUDITABLE_FORMAT_VERSIONS = [0, 1, 8];
var index = zod_1.z.number().int().nonnegative();
var rustcHash = zod_1.z.string().regex(/^[0-9a-f]{40}$/u);
/** One embedded package, with omitted kind and root preserved as null and false. */
exports.rustPackageSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().min(1),
    source: zod_1.z.string().min(1),
    kind: zod_1.z.enum(["runtime", "build"]).nullable(),
    dependencies: zod_1.z.array(index),
    root: zod_1.z.boolean(),
});
var dependencyEdgeSchema = zod_1.z.strictObject({
    from_index: index,
    to_index: index,
});
/** zlib JSON from one `.dep-v0` section, in the section's package order. */
exports.rustAuditableMetadataSchema = zod_1.z.strictObject({
    section_name: zod_1.z.enum([".dep-v0", "__DATA,.dep-v0"]),
    file_offset: index,
    section_bytes: zod_1.z.number().int().positive(),
    compressed_bytes: zod_1.z.number().int().positive(),
    uncompressed_bytes: zod_1.z.number().int().positive(),
    /** Original embedded revision; null means the source omitted the field. */
    format_version: zod_1.z.number().int().nonnegative().max(4294967295).nullable(),
    packages: zod_1.z.array(exports.rustPackageSchema),
    root_package_index: index.nullable(),
    dependency_edges: zod_1.z.array(dependencyEdgeSchema),
    cyclic_dependency_indices: zod_1.z.array(index),
});
/** Inferred compiler id from read-only `/rustc/<40-hex>/` paths. */
exports.rustcCommitSchema = zod_1.z.strictObject({
    evidence_kind: zod_1.z.literal("inferred"),
    hashes: zod_1.z
        .array(zod_1.z.strictObject({
        hash: rustcHash,
        file_offset: index,
    }))
        .min(1),
});
/** One explicit local executable or library, independent of a disassembler target. */
exports.inspectRustBinaryInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute filesystem path to the selected executable or library"),
});
/** Bounded cargo-auditable observation. A missing section is null, not an empty dependency list. */
exports.rustBinarySchema = zod_1.z
    .strictObject({
    artifact: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema,
        sha256: digests_js_1.digestSchema,
        bytes: index,
    }),
    format: zod_1.z.enum(["elf", "pe", "macho"]),
    architecture: zod_1.z.string(),
    bits: zod_1.z.union([zod_1.z.literal(32), zod_1.z.literal(64)]),
    byte_order: zod_1.z.enum(["little", "big"]),
    auditable_metadata: exports.rustAuditableMetadataSchema.nullable(),
    rustc_commit: exports.rustcCommitSchema.nullable(),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (report, context) {
    var metadata = report.auditable_metadata;
    if (metadata !== null) {
        checkSection(report.artifact.bytes, metadata, context);
        checkPackages(metadata, context);
    }
    checkRustc(report.artifact.bytes, report.rustc_commit, context);
});
var issue = function (context, path, message) {
    context.addIssue({ code: "custom", path: path, message: message });
};
var inside = function (fileBytes, offset, size) {
    return offset <= fileBytes && size <= fileBytes - offset;
};
var checkSection = function (fileBytes, metadata, context) {
    if (!inside(fileBytes, metadata.file_offset, metadata.section_bytes) ||
        metadata.compressed_bytes !== metadata.section_bytes)
        issue(context, ["auditable_metadata", "file_offset"], "Dependency section range is outside the selected artifact or disagrees with its compressed size.");
};
var checkPackages = function (metadata, context) {
    var _a;
    var roots = [];
    var edgesByPackage = new Map();
    for (var _i = 0, _b = metadata.dependency_edges.entries(); _i < _b.length; _i++) {
        var _c = _b[_i], position = _c[0], edge = _c[1];
        if (edge.from_index >= metadata.packages.length ||
            edge.to_index >= metadata.packages.length) {
            issue(context, ["auditable_metadata", "dependency_edges", position], "Dependency edge index is outside the package list.");
            continue;
        }
        var grouped = edgesByPackage.get(edge.from_index);
        if (grouped === undefined)
            edgesByPackage.set(edge.from_index, [edge]);
        else
            grouped.push(edge);
    }
    var _loop_1 = function (packageIndex, pkg) {
        if (pkg.root)
            roots.push(packageIndex);
        var edges = (_a = edgesByPackage.get(packageIndex)) !== null && _a !== void 0 ? _a : [];
        if (edges.length !== pkg.dependencies.length ||
            edges.some(function (edge, index) { return edge.to_index !== pkg.dependencies[index]; }))
            issue(context, ["auditable_metadata", "dependency_edges"], "Dependency edges do not match package dependency indices.");
        if (pkg.dependencies.some(function (target) { return target >= metadata.packages.length; }))
            issue(context, ["auditable_metadata", "packages", packageIndex, "dependencies"], "Dependency index is outside the package list.");
    };
    for (var _d = 0, _e = metadata.packages.entries(); _d < _e.length; _d++) {
        var _f = _e[_d], packageIndex = _f[0], pkg = _f[1];
        _loop_1(packageIndex, pkg);
    }
    var root = metadata.root_package_index;
    if (root === null ? roots.length !== 0 : roots.length !== 1 || roots[0] !== root)
        issue(context, ["auditable_metadata", "root_package_index"], "Root package index does not match packages marked root.");
    var cycles = (0, exports.cyclicDependencyIndices)(metadata.packages);
    if (cycles.length !== metadata.cyclic_dependency_indices.length ||
        cycles.some(function (index, position) {
            return metadata.cyclic_dependency_indices[position] !== index;
        }))
        issue(context, ["auditable_metadata", "cyclic_dependency_indices"], "Cyclic dependency indices do not match the cycles in package dependencies.");
};
/** Package indices that participate in a dependency cycle, in ascending order. */
var cyclicDependencyIndices = function (packages) {
    var edges = packages.map(function (pkg) { return pkg.dependencies; });
    var order = dependencyPostorder(edges);
    var reversed = reversedDependencyEdges(edges);
    var seen = new Uint8Array(edges.length);
    var cyclic = new Set();
    for (var cursor = order.length - 1; cursor >= 0; cursor -= 1) {
        var start = order[cursor];
        if (start === undefined || seen[start] === 1)
            continue;
        var component = dependencyComponent(start, reversed, seen);
        if (dependencyComponentInCycle(component, edges))
            for (var _i = 0, component_1 = component; _i < component_1.length; _i++) {
                var index_1 = component_1[_i];
                cyclic.add(index_1);
            }
    }
    return __spreadArray([], cyclic, true).sort(function (left, right) { return left - right; });
};
exports.cyclicDependencyIndices = cyclicDependencyIndices;
var dependencyPostorder = function (edges) {
    var _a;
    var seen = new Uint8Array(edges.length);
    var order = [];
    for (var start = 0; start < edges.length; start += 1) {
        if (seen[start] === 1)
            continue;
        var stack = [{ index: start, edge: 0 }];
        seen[start] = 1;
        while (stack.length > 0) {
            var frame = stack[stack.length - 1];
            if (frame === undefined)
                break;
            var next = (_a = edges[frame.index]) === null || _a === void 0 ? void 0 : _a[frame.edge];
            if (next === undefined) {
                stack.pop();
                order.push(frame.index);
                continue;
            }
            frame.edge += 1;
            if (seen[next] === 0) {
                seen[next] = 1;
                stack.push({ index: next, edge: 0 });
            }
        }
    }
    return order;
};
var reversedDependencyEdges = function (edges) {
    var _a, _b;
    var reversed = Array.from({ length: edges.length }, function () { return []; });
    for (var from = 0; from < edges.length; from += 1)
        for (var _i = 0, _c = (_a = edges[from]) !== null && _a !== void 0 ? _a : []; _i < _c.length; _i++) {
            var to = _c[_i];
            (_b = reversed[to]) === null || _b === void 0 ? void 0 : _b.push(from);
        }
    return reversed;
};
var dependencyComponent = function (start, reversed, seen) {
    var _a;
    var component = [];
    var stack = [start];
    seen[start] = 1;
    while (stack.length > 0) {
        var index_2 = stack.pop();
        if (index_2 === undefined)
            break;
        component.push(index_2);
        for (var _i = 0, _b = (_a = reversed[index_2]) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var next = _b[_i];
            if (seen[next] === 0) {
                seen[next] = 1;
                stack.push(next);
            }
        }
    }
    return component;
};
var dependencyComponentInCycle = function (component, edges) {
    var _a, _b;
    if (component.length > 1)
        return true;
    var only = component[0];
    return only !== undefined && ((_b = (_a = edges[only]) === null || _a === void 0 ? void 0 : _a.includes(only)) !== null && _b !== void 0 ? _b : false);
};
var checkRustc = function (fileBytes, commit, context) {
    if (commit === null)
        return;
    var seen = new Set();
    for (var _i = 0, _a = commit.hashes.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], position = _b[0], entry = _b[1];
        if (seen.has(entry.hash) || !inside(fileBytes, entry.file_offset, 48))
            issue(context, ["rustc_commit", "hashes", position], "rustc path hash is duplicated or its file offset is outside the artifact.");
        seen.add(entry.hash);
    }
};
