"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.qlogCaptureFactsSchema = void 0;
var zod_1 = require("zod");
var decimal = zod_1.z.string().regex(/^(0|[1-9][0-9]*)$/u);
var unsignedFact = zod_1.z.discriminatedUnion("state", [
    zod_1.z.strictObject({ state: zod_1.z.literal("reported"), value: decimal }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("unknown"),
        reason: zod_1.z.literal("omitted-null-or-redacted"),
    }),
]);
var traceLocation = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({ kind: zod_1.z.literal("json-pointer"), pointer: zod_1.z.string() }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("unknown"),
        reason: zod_1.z.literal("explicit-sensitive-value"),
    }),
]);
/** Exact, source-bound transport facts; coverage never establishes network completeness. */
exports.qlogCaptureFactsSchema = zod_1.z.strictObject({
    profile: zod_1.z.literal("aioquic-1.5.0-json-0.3"),
    scope: zod_1.z.literal("all-recorded-events-before-selection"),
    body_bytes: zod_1.z.literal("not-reported"),
    clock: zod_1.z.strictObject({
        unit: zod_1.z.literal("milliseconds"),
        domain: zod_1.z.literal("unix-epoch"),
        basis: zod_1.z.literal("selected-aioquic-profile-not-producer-authentication"),
    }),
    traces: zod_1.z.array(zod_1.z.strictObject({
        trace_index: zod_1.z.number().int().nonnegative(),
        location: traceLocation,
        event_count: zod_1.z.number().int().nonnegative(),
        odcid: zod_1.z.string().nullable(),
        vantage_point: zod_1.z.enum(["client", "server"]).nullable(),
        incomplete_fact_records: zod_1.z.array(zod_1.z.number().int().nonnegative()),
        loss_declarations: zod_1.z.array(zod_1.z.strictObject({
            record_ordinal: zod_1.z.number().int().nonnegative(),
            confidence: zod_1.z.literal("observed"),
            packet_number: unsignedFact,
            packet_type: zod_1.z.string().nullable(),
            packet_number_space: zod_1.z
                .enum(["initial", "handshake", "application"])
                .nullable(),
        })),
        streams: zod_1.z.array(zod_1.z.strictObject({
            stream_id: decimal,
            direction: zod_1.z.enum(["sent", "received"]),
            confidence: zod_1.z.literal("derived"),
            scope: zod_1.z.literal("observed-stream-frame-ranges"),
            contributions: zod_1.z.array(zod_1.z.strictObject({
                record_ordinal: zod_1.z.number().int().nonnegative(),
                frame_index: zod_1.z.number().int().nonnegative(),
                offset: decimal,
                length: decimal,
                fin: zod_1.z.boolean().nullable(),
            })),
            covered_ranges: zod_1.z.array(zod_1.z.strictObject({ start: decimal, end: decimal })),
            unique_bytes: decimal,
            frame_length_sum: decimal,
            repeated_bytes: decimal,
            reported_final_sizes: zod_1.z.array(decimal),
        })),
    })),
});
