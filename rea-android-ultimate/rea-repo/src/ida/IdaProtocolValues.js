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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.surveySegmentsSchema = exports.absentDatabaseCloseSchema = exports.closeDatabaseSchema = exports.databaseListSchema = exports.rejectedOpenDatabaseSchema = exports.openDatabaseSchema = exports.legacyCalleesSchema = exports.modernCallGraphSchema = exports.modernCalleesSchema = exports.modernXrefsSchema = exports.legacyXrefsSchema = exports.idaStringsPageSchema = exports.legacyStringSchema = exports.modernDecompileSchema = exports.modernDisassemblySchema = exports.disassemblySchema = exports.modernLookupSchema = exports.modernLookupBatchSchema = exports.modernPageSchema = exports.legacyPageSchema = exports.nextOffset = exports.cursorSchema = exports.modernHealthSchema = exports.busyHealthSchema = exports.legacyMetadataSchema = exports.idaFunctionSchema = exports.idaAddressSchema = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
/** Normalize an IDA hexadecimal coordinate without passing through a JavaScript number. */
exports.idaAddressSchema = zod_1.z
    .string()
    .regex(/^(?:0x)?[0-9a-f]+$/iu)
    .transform(function (value) {
    return "0x".concat(BigInt(value.startsWith("0x") || value.startsWith("0X") ? value : "0x".concat(value)).toString(16));
});
/** A function observation; size is an enclosing span, never a complete body. */
exports.idaFunctionSchema = zod_1.z.union([
    zod_1.z.object({
        address: exports.idaAddressSchema,
        name: zod_1.z.string().min(1),
        size: zod_1.z.string(),
    }),
    zod_1.z
        .object({
        addr: exports.idaAddressSchema,
        name: zod_1.z.string().min(1),
        size: zod_1.z.string(),
    })
        .transform(function (_a) {
        var addr = _a.addr, rest = __rest(_a, ["addr"]);
        return (__assign({ address: addr }, rest));
    }),
]);
/** Legacy metadata describes the recorded input, whereas modern health names live paths. */
exports.legacyMetadataSchema = zod_1.z
    .object({
    path: zod_1.z.string().min(1),
    module: zod_1.z.string(),
    sha256: zod_1.z.string().regex(/^[0-9a-f]{64}$/iu),
    base: exports.idaAddressSchema,
})
    .passthrough();
/** A worker that is still busy right after opening reports this transient shape instead of its identity. */
exports.busyHealthSchema = zod_1.z
    .object({
    status: zod_1.z.literal("busy"),
    busy_tool: zod_1.z.string().optional(),
})
    .passthrough();
exports.modernHealthSchema = zod_1.z
    .object({
    status: zod_1.z.literal("ok"),
    input_path: zod_1.z.string().min(1),
    idb_path: zod_1.z.string().nullable(),
    imagebase: exports.idaAddressSchema,
    auto_analysis_ready: zod_1.z.boolean().nullable(),
    module: zod_1.z.string(),
})
    .passthrough();
/** An upstream cursor must either finish or advance strictly to avoid replay loops. */
exports.cursorSchema = zod_1.z.union([
    zod_1.z.object({ next: zod_1.z.number().int().nonnegative() }),
    zod_1.z.object({ done: zod_1.z.literal(true) }),
]);
var nextOffset = function (cursor, current) {
    if ("done" in cursor)
        return null;
    if (cursor.next <= current)
        throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA MCP pagination did not advance its offset.");
    return cursor.next;
};
exports.nextOffset = nextOffset;
exports.legacyPageSchema = zod_1.z.object({
    data: zod_1.z.array(jsonValue_js_1.jsonValueSchema),
    next_offset: zod_1.z.number().int().nonnegative().nullable(),
});
exports.modernPageSchema = zod_1.z
    .array(zod_1.z.object({
    data: zod_1.z.array(jsonValue_js_1.jsonValueSchema),
    next_offset: zod_1.z.number().int().nonnegative().nullable(),
}))
    .length(1);
var modernLookupRowSchema = zod_1.z.object({
    query: zod_1.z.string(),
    fn: exports.idaFunctionSchema.nullable(),
    error: zod_1.z.string().nullable(),
});
exports.modernLookupBatchSchema = zod_1.z.array(modernLookupRowSchema);
exports.modernLookupSchema = exports.modernLookupBatchSchema.length(1);
var instructionSchema = zod_1.z.union([
    zod_1.z.object({
        address: exports.idaAddressSchema,
        instruction: zod_1.z.string(),
        comments: zod_1.z.array(zod_1.z.string()).nullish(),
    }),
    zod_1.z
        .object({
        addr: exports.idaAddressSchema,
        instruction: zod_1.z.string(),
        comments: zod_1.z.array(zod_1.z.string()).nullish(),
    })
        .transform(function (_a) {
        var addr = _a.addr, rest = __rest(_a, ["addr"]);
        return (__assign({ address: addr }, rest));
    }),
]);
exports.disassemblySchema = zod_1.z.object({
    name: zod_1.z.string(),
    start_ea: exports.idaAddressSchema,
    lines: zod_1.z.array(instructionSchema),
    return_type: zod_1.z.string().nullish(),
    arguments: zod_1.z
        .array(zod_1.z.object({ name: zod_1.z.string(), type: zod_1.z.string() }))
        .nullish(),
});
exports.modernDisassemblySchema = zod_1.z.object({
    asm: exports.disassemblySchema.nullable(),
    error: zod_1.z.string().optional(),
    cursor: exports.cursorSchema,
});
exports.modernDecompileSchema = zod_1.z.object({
    code: zod_1.z.string().nullable(),
    error: zod_1.z.string().optional(),
    cursor: exports.cursorSchema,
    line_count: zod_1.z.number().int().nonnegative().optional(),
    total_lines: zod_1.z.number().int().nonnegative().optional(),
});
exports.legacyStringSchema = zod_1.z.object({
    address: exports.idaAddressSchema,
    string: zod_1.z.string(),
    length: zod_1.z.number().int().nonnegative(),
});
exports.idaStringsPageSchema = zod_1.z.object({
    matches: zod_1.z.array(zod_1.z.object({ addr: exports.idaAddressSchema, string: zod_1.z.string() })),
    cursor: exports.cursorSchema,
    error: zod_1.z.string().nullish(),
});
exports.legacyXrefsSchema = zod_1.z.array(zod_1.z.object({
    address: exports.idaAddressSchema,
    type: zod_1.z.string(),
    function: exports.idaFunctionSchema.nullable(),
}));
exports.modernXrefsSchema = zod_1.z
    .array(zod_1.z.object({
    xrefs: zod_1.z
        .array(zod_1.z.object({
        addr: exports.idaAddressSchema,
        type: zod_1.z.string(),
        fn: exports.idaFunctionSchema.nullable(),
    }))
        .nullable(),
    error: zod_1.z.string().optional(),
    more: zod_1.z.boolean().optional(),
}))
    .length(1);
exports.modernCalleesSchema = zod_1.z
    .array(zod_1.z.object({
    callees: zod_1.z
        .array(zod_1.z.object({
        addr: exports.idaAddressSchema,
        name: zod_1.z.string(),
        type: zod_1.z.enum(["internal", "external"]),
    }))
        .nullable(),
    error: zod_1.z.string().optional(),
    more: zod_1.z.boolean().optional(),
}))
    .length(1);
/** Depth-one `callgraph` reply: one row per root, with function-only call edges. */
exports.modernCallGraphSchema = zod_1.z
    .array(zod_1.z
    .object({
    root: zod_1.z.string(),
    error: zod_1.z.string().optional(),
    nodes: zod_1.z.array(zod_1.z.object({ addr: exports.idaAddressSchema, name: zod_1.z.string().nullable() })),
    edges: zod_1.z.array(zod_1.z.object({
        from: exports.idaAddressSchema,
        to: exports.idaAddressSchema,
        type: zod_1.z.string(),
    })),
    truncated: zod_1.z.boolean().optional(),
    limit_reason: zod_1.z.string().nullable().optional(),
    max_edges_per_func: zod_1.z.number().int().positive().optional(),
    per_func_capped: zod_1.z.boolean().optional(),
})
    .passthrough())
    .length(1);
exports.legacyCalleesSchema = zod_1.z.array(zod_1.z.object({ address: exports.idaAddressSchema, name: zod_1.z.string() }).passthrough());
/** Parsed database lifecycle observations retain explicit ownership information. */
exports.openDatabaseSchema = zod_1.z
    .object({
    success: zod_1.z.literal(true),
    session: zod_1.z
        .object({ session_id: zod_1.z.string().min(1), input_path: zod_1.z.string().min(1) })
        .passthrough(),
})
    .passthrough();
/** Only an explicit completed rejection preserves legacy no-worker cleanup. */
exports.rejectedOpenDatabaseSchema = zod_1.z
    .object({
    error: zod_1.z.string().min(1),
    success: zod_1.z.never().optional(),
})
    .passthrough();
exports.databaseListSchema = zod_1.z
    .object({
    sessions: zod_1.z.array(zod_1.z
        .object({
        session_id: zod_1.z.string(),
        input_path: zod_1.z.string(),
        owned: zod_1.z.boolean(),
        backend: zod_1.z.enum(["worker", "gui"]),
        is_active: zod_1.z.boolean(),
    })
        .passthrough()),
})
    .passthrough();
exports.closeDatabaseSchema = zod_1.z
    .object({
    success: zod_1.z.literal(true),
    session_id: zod_1.z.string(),
    saved: zod_1.z.boolean().nullable().optional(),
    owned: zod_1.z.boolean(),
    backend: zod_1.z.enum(["worker", "gui"]),
})
    .passthrough();
/** Supervisor response when the requested worker was already reaped. */
var absentDatabaseCloseSchema = function (sessionId) {
    return zod_1.z
        .object({ error: zod_1.z.literal("Session not found: ".concat(sessionId)) })
        .passthrough();
};
exports.absentDatabaseCloseSchema = absentDatabaseCloseSchema;
// Piped, so a malformed coordinate is a schema issue and never reaches BigInt.
var hexCoordinate = zod_1.z
    .string()
    .regex(/^0x[0-9a-f]+$/iu)
    .pipe(zod_1.z.transform(function (value) { return BigInt(value); }));
/**
 * The minimal `survey_binary` reply, reduced to validated segment intervals
 * (exclusive ends). Any malformed, reversed or inconsistent fact rejects the
 * whole reply, because a membership answer needs every segment.
 */
exports.surveySegmentsSchema = zod_1.z
    .object({
    statistics: zod_1.z
        .object({ total_segments: zod_1.z.number().int().nonnegative().optional() })
        .passthrough()
        .optional(),
    segments: zod_1.z
        .array(zod_1.z
        .object({
        start: hexCoordinate,
        end: hexCoordinate,
        size: hexCoordinate.optional(),
    })
        .passthrough())
        .min(1),
})
    .passthrough()
    .superRefine(function (_a, context) {
    var statistics = _a.statistics, segments = _a.segments;
    if ((statistics === null || statistics === void 0 ? void 0 : statistics.total_segments) !== undefined &&
        statistics.total_segments !== segments.length)
        context.addIssue({
            code: "custom",
            message: "survey segment count disagrees with its statistics",
        });
    for (var _i = 0, segments_1 = segments; _i < segments_1.length; _i++) {
        var _b = segments_1[_i], start = _b.start, end = _b.end, size = _b.size;
        // A malformed row has already reported its own issue; refinements still run.
        if (typeof start !== "bigint" || typeof end !== "bigint")
            continue;
        if (start >= end || (size !== undefined && size !== end - start))
            context.addIssue({
                code: "custom",
                message: "survey segment bounds are reversed or inconsistent",
            });
    }
});
