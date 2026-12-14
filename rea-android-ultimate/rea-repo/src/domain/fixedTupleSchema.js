"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fixedTupleSchema = void 0;
var zod_1 = require("zod");
/** Fixed tuples with explicit item and length constraints in JSON Schema. */
var fixedTupleSchema = function (items) {
    // Keep the positional schemas and lengths explicit. The union rest schema
    // gives clients that only understand `items` useful element guidance; the
    // exact maximum length means no rest element can be accepted.
    return zod_1.z
        .tuple(items, zod_1.z.union(items))
        .check(zod_1.z.minLength(items.length), zod_1.z.maxLength(items.length));
};
exports.fixedTupleSchema = fixedTupleSchema;
