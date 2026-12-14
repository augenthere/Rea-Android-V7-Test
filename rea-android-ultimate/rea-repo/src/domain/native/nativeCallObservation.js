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
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeCallObservationResultSchema = exports.nativeCapturedOutputSchema = exports.nativeCallEventSchema = exports.nativeCodeLocationSchema = exports.nativeCallObservationInputSchema = exports.nativeCallBreakpointSchema = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var hexSchema = zod_1.z.string().regex(/^0x[0-9a-f]+$/u);
var nativeString = zod_1.z
    .string()
    .regex(/^[^\x00]*$/u, "Native launch and breakpoint strings cannot contain NUL");
/** Objective-C class names and selectors never contain spaces or brackets. */
var objcName = nativeString
    .min(1)
    .regex(/^[^\s\x5b\x5d]+$/u, "Use the bare name without spaces or brackets");
var functionBreakpoint = {
    kind: zod_1.z.literal("function"),
    name: nativeString
        .min(1)
        .describe("Exact symbol name, such as `open`, a C++ or mangled Swift symbol, or `-[NSString length]`."),
};
var objcMethodBreakpoint = {
    kind: zod_1.z.literal("objc-method"),
    selector: objcName.describe("Selector such as `dataTaskWithRequest:completionHandler:`."),
};
/** One function or Objective-C method whose entries are observed. */
exports.nativeCallBreakpointSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject(__assign(__assign({}, functionBreakpoint), { module: nativeString
            .min(1)
            .optional()
            .describe("Image file name that defines the symbol, such as `libsystem_kernel.dylib`; omit to match every image.") })),
    zod_1.z.strictObject(__assign(__assign({}, objcMethodBreakpoint), { class_name: objcName
            .optional()
            .describe("Implementing class; omit to match every class."), method_type: zod_1.z.enum(["instance", "class", "any"]).default("any") })),
]);
/**
 * Launch the active Mach-O as an owned process under LLDB and observe calls.
 * Duration and event bounds keep runtime observation finite.
 */
exports.nativeCallObservationInputSchema = zod_1.z.strictObject({
    breakpoints: zod_1.z.array(exports.nativeCallBreakpointSchema).min(1),
    arguments: zod_1.z.array(nativeString).default([]),
    environment: zod_1.z
        .record(zod_1.z
        .string()
        .min(1)
        .regex(/^[^=\x00]+$/u, "Environment names cannot contain '=' or NUL"), zod_1.z.string().regex(/^[^\x00]*$/u, "Environment values cannot contain NUL"))
        .default({})
        .describe("Overrides on top of the environment REA runs with."),
    working_directory: localPath_js_1.localPathStringSchema.optional(),
    duration_ms: zod_1.z
        .number()
        .int()
        .min(100)
        .max(600000)
        .default(10000)
        .describe("Observation window; the process is killed if it is still running."),
    max_events: zod_1.z
        .number()
        .int()
        .min(1)
        .max(100000)
        .default(1000)
        .describe("Stop observing and kill the process after this many recorded entries."),
    argument_registers: zod_1.z
        .number()
        .int()
        .min(0)
        .max(8)
        .default(4)
        .describe("Integer argument registers to record per entry (arm64 has 8, x86_64 has 6)."),
    backtrace_frames: zod_1.z
        .number()
        .int()
        .min(0)
        .max(64)
        .default(0)
        .describe("Caller frames to record per entry."),
});
/** A code address with the image and symbol LLDB attributes to it. */
exports.nativeCodeLocationSchema = zod_1.z.strictObject({
    load_address: hexSchema,
    file_address: hexSchema.nullable(),
    module: zod_1.z.string().nullable(),
    module_path: zod_1.z.string().nullable(),
    symbol: zod_1.z.string().nullable(),
});
/** One observed entry into a requested function or method. */
exports.nativeCallEventSchema = zod_1.z.strictObject(__assign(__assign({ sequence: zod_1.z.number().int().nonnegative(), elapsed_ms: zod_1.z.number().nonnegative(), thread_id: zod_1.z.number().int().nonnegative(), breakpoint_index: zod_1.z.number().int().nonnegative() }, exports.nativeCodeLocationSchema.shape), { 
    /** Dynamic class of an instance-method receiver, read without running code. */
    receiver_class: zod_1.z.string().nullable(), 
    /** Selector string read from the `_cmd` register of an Objective-C method. */
    selector: zod_1.z.string().nullable(), registers: zod_1.z.array(zod_1.z.strictObject({ name: zod_1.z.string(), value: hexSchema })), backtrace: zod_1.z.array(exports.nativeCodeLocationSchema) }));
/** Retained native output with explicit stream completeness and byte counts. */
exports.nativeCapturedOutputSchema = zod_1.z.strictObject({
    text: zod_1.z.string(),
    /** Bytes observed by the bridge, not a total when complete is false. */
    bytes: zod_1.z.number().int().nonnegative(),
    truncated: zod_1.z.boolean(),
    complete: zod_1.z.boolean(),
});
/** Observed calls, the process lifecycle, and breakpoint resolution. */
exports.nativeCallObservationResultSchema = zod_1.z.strictObject({
    target: zod_1.z.strictObject({
        path: zod_1.z.string(),
        sha256: zod_1.z.string().regex(/^[0-9a-f]{64}$/u),
        architecture: zod_1.z.string(),
        arguments: zod_1.z.array(zod_1.z.string()),
        environment: zod_1.z.record(zod_1.z.string(), zod_1.z.string()),
        working_directory: zod_1.z.string().nullable(),
        launch_identity: zod_1.z.strictObject({
            /** A pathname hash does not verify the bytes mapped into the process. */
            loaded_image_sha256: zod_1.z.null(),
            file_device: zod_1.z.string().nullable(),
            file_inode: zod_1.z.string().nullable(),
            selected_file_sha256: zod_1.z
                .string()
                .regex(/^[0-9a-f]{64}$/u)
                .nullable(),
            module_path: zod_1.z.string().nullable(),
            module_uuid: zod_1.z.string().nullable(),
            stable: zod_1.z.boolean(),
        }),
    }),
    debugger: zod_1.z.strictObject({
        path: zod_1.z.string(),
        sha256: zod_1.z.string().regex(/^[0-9a-f]{64}$/u),
        version: zod_1.z.string().nullable(),
    }),
    process: zod_1.z.strictObject({
        pid: zod_1.z.number().int().positive(),
        outcome: zod_1.z.enum([
            "exited",
            "duration-elapsed",
            "event-limit",
            "stop-limit",
            "resource-limit",
        ]),
        exit_status: zod_1.z.number().int().nullable(),
        exit_description: zod_1.z.string().nullable(),
        /** REA confirmed the process is gone when observation ended. */
        terminated: zod_1.z.boolean(),
        elapsed_ms: zod_1.z.number().nonnegative(),
        stdout: exports.nativeCapturedOutputSchema,
        stderr: exports.nativeCapturedOutputSchema,
        /** Signal and exception stops LLDB reported; the process continued past each. */
        other_stops: zod_1.z.array(zod_1.z.string()),
    }),
    breakpoints: zod_1.z.array(zod_1.z.strictObject({
        index: zod_1.z.number().int().nonnegative(),
        request: zod_1.z.discriminatedUnion("kind", [
            zod_1.z.strictObject(__assign(__assign({}, functionBreakpoint), { module: zod_1.z.string().nullable() })),
            zod_1.z.strictObject(__assign(__assign({}, objcMethodBreakpoint), { class_name: zod_1.z.string().nullable(), method_type: zod_1.z.enum(["instance", "class", "any"]) })),
        ]),
        location_count: zod_1.z.number().int().nonnegative(),
        locations: zod_1.z.array(exports.nativeCodeLocationSchema),
    })),
    events: zod_1.z.array(exports.nativeCallEventSchema),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete", "partial"]),
        event_limit_reached: zod_1.z.boolean(),
        resource_limit_reached: zod_1.z.boolean(),
        /** Aggregate breakpoint-location metadata exhausted its retained-byte budget. */
        breakpoint_locations_truncated: zod_1.z.boolean().optional(),
        /** Requests that matched no code in any image loaded while observing. */
        unresolved_breakpoints: zod_1.z.array(zod_1.z.number().int().nonnegative()),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
