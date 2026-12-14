"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparisonStatusSchema = void 0;
var zod_1 = require("zod");
/**
 * Canonical top-level comparison outcome shared by every comparison
 * pipeline. Pipeline-native detail enums keep their wire schemas, while
 * shared result contracts use this canonical triple.
 */
exports.comparisonStatusSchema = zod_1.z.enum([
    "unchanged",
    "changed",
    "unknown",
]);
