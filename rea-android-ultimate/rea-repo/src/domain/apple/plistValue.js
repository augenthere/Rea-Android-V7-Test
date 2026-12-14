"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectPlistValue = exports.unknownDateLimitation = exports.MAX_PLIST_DEPTH = void 0;
var zod_1 = require("zod");
/**
 * Maximum plist value nesting the JSON projection supports. The XML decode
 * preflight shares this limit so oversized documents are rejected before any
 * recursive pass rather than during one.
 */
exports.MAX_PLIST_DEPTH = 128;
/** Limitation for results whose plist held dates the decoder could not represent. */
var unknownDateLimitation = function (count) {
    return "".concat(String(count), " date value(s) are reported as { \"$plist_type\": \"date\", \"iso8601\": null } because the decoder could not represent them, such as XML dates with years beyond 9999 or negative years, or dates outside the JavaScript date range.");
};
exports.unknownDateLimitation = unknownDateLimitation;
/**
 * Project a decoded plist into JSON. Data and dates become explicit
 * `$plist_type` objects; a non-finite real becomes an explicit unknown
 * because the XML decoder reports NaN and ±infinity alike.
 */
var projectPlistValue = function (value) {
    var unknownRealCount = 0;
    var unknownDateCount = 0;
    var project = function (item, depth) {
        if (depth > exports.MAX_PLIST_DEPTH)
            throw new RangeError("Plist exceeds ".concat(String(exports.MAX_PLIST_DEPTH), " nesting levels"));
        if (item instanceof Uint8Array)
            return {
                $plist_type: "data",
                base64: Buffer.from(item).toString("base64"),
            };
        if (item instanceof Date) {
            if (!Number.isNaN(item.getTime()))
                return { $plist_type: "date", iso8601: item.toISOString() };
            unknownDateCount += 1;
            return { $plist_type: "date", iso8601: null };
        }
        if (typeof item === "number" && !Number.isFinite(item)) {
            unknownRealCount += 1;
            return { $plist_type: "real", value: null };
        }
        if (Array.isArray(item))
            return item.map(function (entry) { return project(entry, depth + 1); });
        if (item !== null && typeof item === "object")
            return Object.fromEntries(Object.entries(item).map(function (_a) {
                var key = _a[0], entry = _a[1];
                return [
                    key,
                    project(entry, depth + 1),
                ];
            }));
        return zod_1.z.union([zod_1.z.string(), zod_1.z.number(), zod_1.z.boolean(), zod_1.z.null()]).parse(item);
    };
    var projected = project(value, 0);
    return { value: projected, unknownRealCount: unknownRealCount, unknownDateCount: unknownDateCount };
};
exports.projectPlistValue = projectPlistValue;
