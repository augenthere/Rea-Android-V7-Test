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
exports.parseProcessScenario = exports.processScenarioSchema = exports.processComparisonContract = exports.processScenarioCommitment = exports.digestProcessCommitment = exports.normalizationSchema = exports.PROCESS_TERMINAL_CELL_BUDGET = exports.processScenarioOutputBudgetProjectionSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var positiveBudget = zod_1.z.number().int().safe().positive();
/** Read the explicitly committed output budget without applying scenario defaults. */
exports.processScenarioOutputBudgetProjectionSchema = zod_1.z
    .object({ output_bytes: positiveBudget })
    .passthrough();
/**
 * Maximum xterm backing cells for one visible-plus-scrollback buffer. Each
 * xterm BufferLine stores three Uint32 words per cell (12 MB at this cap),
 * before row objects, serialization strings, and retained frame copies.
 */
exports.PROCESS_TERMINAL_CELL_BUDGET = 1000000;
var timedEventBase = { at_ms: zod_1.z.number().int().safe().nonnegative() };
var reservedRunIdEnvironmentName = "REA_PROCESS_RUN_ID";
var ENVIRONMENT_NAME_CHARACTER = "[^=\\x00]";
/**
 * Nonempty environment names other than the reserved run identifier. The
 * exclusion is spelled as a complement instead of a negative look-ahead,
 * because RE2 and Rust schema validators reject look-around and would refuse
 * every tool in the advertised catalog.
 */
var environmentNamePattern = function (reserved) {
    var _a;
    // After the complete reserved name, at least one more character is needed.
    var rest = "".concat(ENVIRONMENT_NAME_CHARACTER, "+");
    for (var index = reserved.length - 1; index >= 0; index -= 1) {
        var character = (_a = reserved[index]) !== null && _a !== void 0 ? _a : "";
        // Diverge here, match the next reserved character, or (after a nonempty
        // prefix) end the name early.
        var choice = "[^=\\x00".concat(character, "]").concat(ENVIRONMENT_NAME_CHARACTER, "*|").concat(character).concat(rest);
        rest = index === 0 ? choice : "(?:".concat(choice, ")?");
    }
    return new RegExp("^(?:".concat(rest, ")$"), "u");
};
var environmentName = zod_1.z
    .string()
    .min(1, "Environment names must not be empty")
    .regex(environmentNamePattern(reservedRunIdEnvironmentName), {
    error: function (issue) {
        return issue.input === reservedRunIdEnvironmentName
            ? "".concat(reservedRunIdEnvironmentName, " is reserved by the process adapter")
            : "Environment names cannot contain '=' or NUL";
    },
});
var childProcessString = zod_1.z
    .string()
    .regex(/^[^\x00]*$/u, "Values passed to operating-system APIs cannot contain NUL");
var fitsProcessTerminalCellBudget = function (columns, rows, scrollback) {
    return rows + scrollback <= Math.floor(exports.PROCESS_TERMINAL_CELL_BUDGET / columns);
};
exports.normalizationSchema = zod_1.z.object({
    paths: zod_1.z.boolean(),
    pids: zod_1.z.boolean(),
    ports: zod_1.z.boolean(),
    time_bucket_ms: positiveBudget,
    patterns: zod_1.z.array(zod_1.z.object({
        pattern: zod_1.z.string(),
        replacement: zod_1.z.string(),
    })),
});
/** Compute a canonical SHA-256 commitment independent of object key order. */
var digestProcessCommitment = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Process capture commitment is not canonical JSON");
    return (0, node_crypto_1.createHash)("sha256").update(serialized).digest("hex");
};
exports.digestProcessCommitment = digestProcessCommitment;
var committedScenarioEvents = function (events, includeSensitiveInputLength) {
    return events.map(function (event) {
        return event.type === "input" && event.sensitive
            ? __assign(__assign({}, event), { data: includeSensitiveInputLength
                    ? "<redacted-input:".concat(String(Buffer.byteLength(event.data)), "-bytes>")
                    : "<redacted-input>" }) : event;
    });
};
/** Build the caller-selected scenario projection committed by process-capture Evidence. */
var processScenarioCommitment = function (scenario, executableSha256) {
    // A zero interval is today's immediate kill; leaving it out keeps the
    // committed identity of every scenario that predates the field unchanged.
    var finalizationMs = scenario.finalization_ms, committed = __rest(scenario, ["finalization_ms"]);
    return __assign(__assign(__assign({}, committed), (finalizationMs > 0 ? { finalization_ms: finalizationMs } : {})), { events: committedScenarioEvents(scenario.events, true), executable_sha256: executableSha256 !== null && executableSha256 !== void 0 ? executableSha256 : null });
};
exports.processScenarioCommitment = processScenarioCommitment;
/** Project observation settings shared by capture and reconstruction. */
var processComparisonContract = function (scenario) { return (__assign(__assign(__assign(__assign(__assign(__assign({ working_directory: scenario.working_directory, environment: scenario.environment, ambient_environment: "unknown", filesystem_observation_paths: scenario.filesystem_observation_paths, terminal: scenario.terminal, 
    // Input bytes are intentionally absent from compatibility identity. Their
    // redacted observations remain unknown, so equal commitments never imply
    // that two secret values were the same.
    events: committedScenarioEvents(scenario.events, false), timeout_ms: scenario.timeout_ms, idle_timeout_ms: scenario.idle_timeout_ms, settle_ms: scenario.settle_ms }, (scenario.finalization_ms > 0
    ? { finalization_ms: scenario.finalization_ms }
    : {})), { limits: scenario.limits, normalization: scenario.normalization }), (scenario.normalization.paths
    ? { path_normalization_version: "longest-original-paths-v1" }
    : {})), (scenario.normalization.ports
    ? { port_normalization_version: "contextual-endpoints-v2" }
    : {})), (scenario.normalization.patterns.length > 0
    ? { pattern_normalization_version: "literal-replacements-v1" }
    : {})), { rendered_line_format: "trailing-spaces-trimmed-v1" })); };
exports.processComparisonContract = processComparisonContract;
/**
 * Boundary schema for one bounded process experiment.
 * Defaults are part of the evidence contract and must remain deterministic.
 */
exports.processScenarioSchema = zod_1.z
    .strictObject({
    executable: childProcessString.min(1),
    arguments: zod_1.z.array(childProcessString).default([]),
    working_directory: childProcessString.default("."),
    environment: zod_1.z.record(environmentName, childProcessString).default({}),
    filesystem_observation_paths: zod_1.z
        .array(childProcessString.min(1))
        .default([]),
    terminal: zod_1.z
        .strictObject({
        columns: zod_1.z.number().int().min(1).max(65535).default(80),
        rows: zod_1.z.number().int().min(1).max(65535).default(24),
        scrollback: zod_1.z.number().int().safe().nonnegative().default(1000),
    })
        .describe("The visible terminal and scrollback together must use at most 1,000,000 xterm renderer cells: columns × (rows + scrollback). Resize events use the same scrollback and limit.")
        .default({ columns: 80, rows: 24, scrollback: 1000 }),
    events: zod_1.z
        .array(zod_1.z.discriminatedUnion("type", [
        zod_1.z.strictObject(__assign(__assign({}, timedEventBase), { type: zod_1.z.literal("input"), data: zod_1.z.string(), sensitive: zod_1.z.boolean().default(false) })),
        zod_1.z.strictObject(__assign(__assign({}, timedEventBase), { type: zod_1.z.literal("resize"), columns: zod_1.z.number().int().min(1).max(65535), rows: zod_1.z.number().int().min(1).max(65535) })),
        zod_1.z.strictObject(__assign(__assign({}, timedEventBase), { type: zod_1.z.literal("signal"), signal: zod_1.z.enum(["SIGINT", "SIGTERM", "SIGKILL"]) })),
    ]))
        .default([]),
    timeout_ms: positiveBudget.default(30000),
    idle_timeout_ms: positiveBudget.default(30000),
    settle_ms: zod_1.z.number().int().safe().nonnegative().default(100),
    finalization_ms: zod_1.z
        .number()
        .int()
        .safe()
        .nonnegative()
        .default(0)
        .describe("Milliseconds a target may keep running after SIGTERM when timeout_ms or idle_timeout_ms fires, before SIGKILL; 0 sends SIGKILL immediately. Both signals reach the captured root only while its launch-time start identity still matches; cancellation ends the run at once."),
    limits: zod_1.z
        .strictObject({
        output_bytes: positiveBudget.default(1000000),
        files: positiveBudget.default(10000),
        file_bytes: positiveBudget.default(10000000),
        processes: positiveBudget.default(1000),
        filesystem_depth: zod_1.z.number().int().safe().nonnegative().default(16),
    })
        .strict()
        .default({
        output_bytes: 1000000,
        files: 10000,
        file_bytes: 10000000,
        processes: 1000,
        filesystem_depth: 16,
    }),
    normalization: zod_1.z
        .strictObject({
        paths: zod_1.z.boolean().default(false),
        pids: zod_1.z.boolean().default(true),
        ports: zod_1.z.boolean().default(true),
        time_bucket_ms: positiveBudget.default(10),
        patterns: zod_1.z
            .array(zod_1.z.strictObject({
            pattern: zod_1.z
                .string()
                .describe("Literal text to replace in captured output; not a regular expression."),
            replacement: zod_1.z.string(),
        }))
            .default([]),
    })
        .default({
        paths: false,
        pids: true,
        ports: true,
        time_bucket_ms: 10,
        patterns: [],
    }),
})
    .superRefine(function (scenario, context) {
    // Each budget is a safe integer, but their sum is not checked anywhere
    // else. BigInt keeps the comparison exact beyond the representable range.
    var lifecycleBudget = BigInt(scenario.timeout_ms) +
        BigInt(scenario.finalization_ms) +
        BigInt(scenario.settle_ms);
    if (lifecycleBudget > BigInt(Number.MAX_SAFE_INTEGER))
        context.addIssue({
            code: "custom",
            message: "timeout_ms + finalization_ms + settle_ms must stay at or below ".concat(String(Number.MAX_SAFE_INTEGER), " ms, the largest total exactly representable as a JavaScript number"),
            path: ["timeout_ms"],
        });
    if (!fitsProcessTerminalCellBudget(scenario.terminal.columns, scenario.terminal.rows, scenario.terminal.scrollback))
        context.addIssue({
            code: "custom",
            path: ["terminal"],
            message: "terminal columns \u00D7 (rows + scrollback) must not exceed ".concat(String(exports.PROCESS_TERMINAL_CELL_BUDGET), " renderer cells"),
        });
    for (var index = 1; index < scenario.events.length; index += 1) {
        var event_1 = scenario.events[index];
        var previous = scenario.events[index - 1];
        if (eventsOutOfOrder(event_1, previous)) {
            context.addIssue({
                code: "custom",
                message: "events must be ordered by at_ms",
                path: ["events", index],
            });
        }
    }
    for (var _i = 0, _a = scenario.events.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], event_2 = _b[1];
        if (event_2.type === "resize" &&
            !fitsProcessTerminalCellBudget(event_2.columns, event_2.rows, scenario.terminal.scrollback))
            context.addIssue({
                code: "custom",
                path: ["events", index],
                message: "resize event at ".concat(String(event_2.at_ms), " ms exceeds the ").concat(String(exports.PROCESS_TERMINAL_CELL_BUDGET), "-cell renderer budget with the selected scrollback"),
            });
        if (event_2.at_ms > scenario.timeout_ms) {
            context.addIssue({
                code: "custom",
                message: "event occurs after the scenario timeout",
                path: ["events"],
            });
        }
    }
});
var eventsOutOfOrder = function (event, previous) {
    return event !== undefined && previous !== undefined && event.at_ms < previous.at_ms;
};
/** Parse untrusted process scenario input and apply safe default budgets. */
var parseProcessScenario = function (input) {
    return exports.processScenarioSchema.parse(input);
};
exports.parseProcessScenario = parseProcessScenario;
