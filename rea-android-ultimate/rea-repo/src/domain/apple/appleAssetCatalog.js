"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectAppleAssetCatalogPage = exports.parseAppleAssetCatalogRecords = exports.appleAssetCatalogResultSchema = exports.appleAssetCatalogInputSchema = exports.appleResourceKeyFields = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../jsonValue.js");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var RESOURCE_KEY_FIELDS = new Set([
    "image",
    "imageName",
    "image_name",
    "resourceName",
    "resource_name",
    "assetName",
    "asset_name",
    "UIImageName",
    "NSImageName",
]);
/** Recognized direct scalar resource fields; nested dictionaries are not inferred. */
var appleResourceKeyFields = function (attributes) {
    return Object.entries(attributes).filter(function (entry) {
        return RESOURCE_KEY_FIELDS.has(entry[0]) &&
            typeof entry[1] === "string" &&
            entry[1].length > 0;
    });
};
exports.appleResourceKeyFields = appleResourceKeyFields;
/** Caller-controlled page bounds for compiled Apple asset metadata. */
exports.appleAssetCatalogInputSchema = zod_1.z.strictObject({
    offset: zod_1.z.number().int().min(0).default(0),
    limit: zod_1.z.number().int().min(1).max(10000).default(1000),
});
var catalogSchema = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    record_count: zod_1.z.number().int().nonnegative(),
});
var recordSchema = zod_1.z.strictObject({
    catalog_path: zod_1.z.string().min(1),
    catalog_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    index: zod_1.z.number().int().nonnegative(),
    kind: zod_1.z.enum(["catalog", "rendition"]),
    asset_name: zod_1.z.string().nullable(),
    rendition_name: zod_1.z.string().nullable(),
    metadata: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
});
var resourceKeyMatchSchema = zod_1.z.strictObject({
    source_node_id: zod_1.z.string().min(1),
    source_path: zod_1.z.string().min(1),
    source_archive_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    field: zod_1.z.string().min(1),
    key: zod_1.z.string().min(1),
    status: zod_1.z.enum(["matched", "ambiguous", "unmatched"]),
    renditions: zod_1.z.array(zod_1.z.strictObject({
        catalog_path: zod_1.z.string().min(1),
        catalog_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        record_index: zod_1.z.number().int().nonnegative(),
        rendition_name: zod_1.z.string().nullable(),
    })),
});
/** Normalized result returned by asset catalog inspection. */
exports.appleAssetCatalogResultSchema = zod_1.z.strictObject({
    target_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    catalogs: zod_1.z.array(catalogSchema),
    total_records: zod_1.z.number().int().nonnegative(),
    offset: zod_1.z.number().int().nonnegative(),
    limit: zod_1.z.number().int().positive(),
    records: zod_1.z.array(recordSchema),
    resource_key_matches: zod_1.z.array(resourceKeyMatchSchema),
    next_offset: zod_1.z.number().int().nonnegative().nullable(),
    truncated: zod_1.z.boolean(),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Parse assetutil JSON records without discarding format-specific metadata. */
var parseAppleAssetCatalogRecords = function (value) {
    if (!Array.isArray(value))
        throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_asset_catalog", "assetutil output must be a JSON array");
    return value.map(function (record, index) {
        var parsed = zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema).safeParse(record);
        if (!parsed.success)
            throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_asset_catalog", "assetutil record ".concat(index, " is not a JSON object"), { cause: parsed.error });
        return parsed.data;
    });
};
exports.parseAppleAssetCatalogRecords = parseAppleAssetCatalogRecords;
/** Project catalog records and apply stable global pagination. */
var projectAppleAssetCatalogPage = function (input) {
    var _a, _b;
    var all = input.catalogs.flatMap(function (catalog) {
        return catalog.records.map(function (metadata, index) { return ({
            catalog_path: catalog.path,
            catalog_sha256: catalog.sha256,
            index: index,
            kind: typeof metadata.RenditionName === "string" ||
                typeof metadata.Name === "string"
                ? "rendition"
                : "catalog",
            asset_name: typeof metadata.Name === "string" ? metadata.Name : null,
            rendition_name: typeof metadata.RenditionName === "string"
                ? metadata.RenditionName
                : null,
            metadata: metadata,
        }); });
    });
    var records = all.slice(input.offset, input.offset + input.limit);
    var next = input.offset + records.length;
    var recordsByAssetName = new Map();
    for (var _i = 0, all_1 = all; _i < all_1.length; _i++) {
        var record = all_1[_i];
        if (record.kind !== "rendition" || record.asset_name === null)
            continue;
        var matches = (_a = recordsByAssetName.get(record.asset_name)) !== null && _a !== void 0 ? _a : [];
        matches.push(record);
        recordsByAssetName.set(record.asset_name, matches);
    }
    var resourceKeyMatches = ((_b = input.resourceReferences) !== null && _b !== void 0 ? _b : []).map(function (source) {
        var _a;
        var matches = (_a = recordsByAssetName.get(source.key)) !== null && _a !== void 0 ? _a : [];
        return {
            source_node_id: source.sourceNodeId,
            source_path: source.sourcePath,
            source_archive_sha256: source.sourceArchiveSha256,
            field: source.field,
            key: source.key,
            status: matches.length === 0
                ? "unmatched"
                : matches.length === 1
                    ? "matched"
                    : "ambiguous",
            renditions: matches.map(function (record) { return ({
                catalog_path: record.catalog_path,
                catalog_sha256: record.catalog_sha256,
                record_index: record.index,
                rendition_name: record.rendition_name,
            }); }),
        };
    });
    return exports.appleAssetCatalogResultSchema.parse({
        target_sha256: input.targetSha256,
        catalogs: input.catalogs.map(function (_a) {
            var path = _a.path, sha256 = _a.sha256, catalogRecords = _a.records;
            return ({
                path: path,
                sha256: sha256,
                record_count: catalogRecords.length,
            });
        }),
        total_records: all.length,
        offset: input.offset,
        limit: input.limit,
        records: records,
        resource_key_matches: resourceKeyMatches,
        next_offset: next < all.length ? next : null,
        truncated: input.offset > 0 || next < all.length,
        limitations: [
            "Rendition metadata is reported as emitted by the installed assetutil version; private fields and platform-specific interpretations are not normalized.",
            "Asset catalog inspection does not decode or extract rendition image bytes.",
        ],
    });
};
exports.projectAppleAssetCatalogPage = projectAppleAssetCatalogPage;
