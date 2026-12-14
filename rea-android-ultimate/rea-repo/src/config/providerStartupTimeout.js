"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.providerStartupTimeoutSchema = exports.DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS = exports.DEFAULT_HOPPER_STARTUP_TIMEOUT_MS = exports.DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS = void 0;
var zod_1 = require("zod");
/** Default absolute deadline for Ghidra import, analysis, bridge, and readiness. */
exports.DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS = 330000;
/** Default absolute deadline for Hopper launch, analysis, bridge, and readiness. */
exports.DEFAULT_HOPPER_STARTUP_TIMEOUT_MS = 120000;
/** Default deadline for Darwin ownership-helper `swiftc` compilation. */
/** Fresh Swift SDK cache took ~88s on the supported Intel macOS VM. */
exports.DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS = 120000;
// Node schedules delays above this signed 32-bit boundary as a 1 ms timer.
var MAX_TIMER_DELAY_MS = 2147483647;
/** Parse the optional setting without reading the ambient process environment. */
exports.providerStartupTimeoutSchema = zod_1.z
    .string()
    .regex(/^[1-9]\d*$/u, "must be a positive decimal integer")
    .transform(Number)
    .pipe(zod_1.z.number().int().min(1).max(MAX_TIMER_DELAY_MS));
