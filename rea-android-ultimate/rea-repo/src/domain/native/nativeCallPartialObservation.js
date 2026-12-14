"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeCallPartialObservationSchema = void 0;
var zod_1 = require("zod");
var nativeCallObservation_js_1 = require("./nativeCallObservation.js");
var completed = nativeCallObservation_js_1.nativeCallObservationResultSchema.shape;
/** Native facts retained on failure, including completed facts before finalization. */
exports.nativeCallPartialObservationSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("native-call-observation"),
    target: completed.target.omit({ launch_identity: true }).extend({
        launch_identity: completed.target.shape.launch_identity.optional(),
    }),
    process: completed.process.partial().extend({
        pid: zod_1.z.number().int().positive().nullable(),
        stdout: nativeCallObservation_js_1.nativeCapturedOutputSchema.nullable(),
        stderr: nativeCallObservation_js_1.nativeCapturedOutputSchema.nullable(),
        other_stops: zod_1.z.array(zod_1.z.string()),
    }),
    debugger: completed.debugger
        .partial()
        .extend({ version: zod_1.z.string().nullable() }),
    breakpoints: completed.breakpoints.optional(),
    events: zod_1.z.array(nativeCallObservation_js_1.nativeCallEventSchema),
    coverage: completed.coverage
        .omit({ status: true })
        .partial()
        .extend({
        status: zod_1.z.literal("partial"),
        reason: zod_1.z.enum([
            "cancelled",
            "timeout",
            "tracer-failure",
            "capture-failure",
            "cleanup-failure",
        ]),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
