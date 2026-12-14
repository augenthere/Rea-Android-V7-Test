"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.collectProcessCaptureIssues = exports.finalizationConsistencyIssue = exports.finalizationAgreementIssue = exports.finalizationManifestIssue = void 0;
var processScenario_js_1 = require("./processScenario.js");
var processCaptureCoverage_js_1 = require("./processCaptureCoverage.js");
var orderedTimestamps = function (values) {
    return values.every(function (value, index) {
        var previous = values[index - 1];
        return previous === undefined || value >= previous;
    });
};
var validateCommitments = function (capture, require) {
    var manifest = capture.manifest;
    require(manifest.scenario.executable_sha256 ===
        manifest.selected_executable_sha256, "manifest.selected_executable_sha256", "selected executable commitment does not match the scenario projection");
    require(manifest.executable_identity.state === "path_metadata_unchanged"
        ? manifest.executable_sha256 === manifest.selected_executable_sha256 &&
            manifest.executable_identity.reason === null
        : manifest.executable_sha256 === null &&
            manifest.executable_identity.reason !==
                null, "manifest.executable_identity", "launch identity and executable digest do not agree");
    for (var _i = 0, _a = [
        ["full_scenario_sha256", manifest.scenario],
        ["comparison_contract_sha256", manifest.comparison_contract],
        ["normalization_sha256", capture.normalization],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], field = _b[0], value = _b[1];
        require(manifest[field] ===
            (0, processScenario_js_1.digestProcessCommitment)(value), "manifest.".concat(field), "commitment does not match its canonical value");
    }
};
var validateOrdering = function (capture, require) {
    for (var _i = 0, _a = [
        ["frames", capture.frames],
        ["rendered_frames", capture.rendered_frames],
        ["interaction_events", capture.interaction_events],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], name_1 = _b[0], values = _b[1];
        require(values.every(function (_a, index) {
            var sequence = _a.sequence;
            return sequence === index;
        }), name_1, "sequence values must be contiguous from zero");
    }
    for (var _c = 0, _d = [
        ["frames", capture.frames],
        ["rendered_frames", capture.rendered_frames],
        ["process_samples", capture.process_samples],
    ]; _c < _d.length; _c++) {
        var _e = _d[_c], name_2 = _e[0], values = _e[1];
        require(orderedTimestamps(values.map(function (_a) {
            var at_ms = _a.at_ms;
            return at_ms;
        })), name_2, "timestamps must be ordered");
    }
    // Interactions are dispatched in sequence, so their recorded dispatch
    // times cannot decrease; comparison ranks a changed interaction by it.
    require(orderedTimestamps(capture.interaction_events.map(function (_a) {
        var dispatched_at_ms = _a.dispatched_at_ms;
        return dispatched_at_ms;
    })), "interaction_events", "dispatch timestamps must be ordered");
};
var validateEventJournal = function (capture, require) {
    var journal = capture.event_journal;
    if (journal.length === 0)
        return;
    var sizes = {
        frames: capture.frames.length,
        rendered_frames: capture.rendered_frames.length,
        interaction_events: capture.interaction_events.length,
        lifecycle: 2,
        process_samples: capture.process_samples.length,
        filesystem_checkpoints: capture.filesystem_checkpoints.length,
    };
    var references = new Set();
    for (var _i = 0, _a = journal.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], position = _b[0], entry = _b[1];
        require(entry.capture_order ===
            position, "event_journal.".concat(String(position), ".capture_order"), "capture order must be contiguous from zero");
        require(entry.index <
            sizes[entry.collection], "event_journal.".concat(String(position), ".index"), "journal reference is outside its capture collection");
        var reference = "".concat(entry.collection, ":").concat(String(entry.index));
        require(!references.has(reference), "event_journal.".concat(String(position)), "journal references must be unique");
        references.add(reference);
    }
    var expectedSize = Object.values(sizes).reduce(function (total, size) { return total + size; }, 0);
    require(journal.length ===
        expectedSize, "event_journal", "nonempty journal must reference every captured observation");
};
/**
 * The committed comparison contract carries `finalization_ms` exactly when the
 * committed scenario does, with the same value. Independent of the exit, so a
 * partial capture with an unavailable exit is still checked.
 */
var finalizationManifestIssue = function (committedScenario, committedComparison) {
    return committedScenario !== undefined &&
        committedComparison !== undefined &&
        committedScenario["finalization_ms"] !==
            committedComparison["finalization_ms"]
        ? "comparison_contract finalization_ms must match the committed scenario"
        : undefined;
};
exports.finalizationManifestIssue = finalizationManifestIssue;
/** Ensure incomplete exit and sibling finalization observations preserve one fact. */
var finalizationAgreementIssue = function (exitFinalization, observedFinalization) {
    return exitFinalization !== undefined &&
        observedFinalization !== undefined &&
        JSON.stringify(exitFinalization) !== JSON.stringify(observedFinalization)
        ? "exit finalization and finalization observation must agree"
        : undefined;
};
exports.finalizationAgreementIssue = finalizationAgreementIssue;
/**
 * Cross-field rule for `exit.finalization`, shared by complete and partial
 * captures. Returns the violated rule, or undefined when the record is
 * consistent.
 */
var finalizationConsistencyIssue = function (exit, committedScenario, committedComparison, options) {
    var _a, _b, _c;
    var manifestIssue = (0, exports.finalizationManifestIssue)(committedScenario, committedComparison);
    if (manifestIssue !== undefined)
        return manifestIssue;
    var finalization = (_a = exit === null || exit === void 0 ? void 0 : exit.finalization) !== null && _a !== void 0 ? _a : options === null || options === void 0 ? void 0 : options.finalization;
    if (finalization === undefined) {
        // A deadline that fired under a committed interval must have attempted
        // finalization; cancellation before the deadline legitimately has none.
        var committed = committedScenario === null || committedScenario === void 0 ? void 0 : committedScenario["finalization_ms"];
        return ((exit === null || exit === void 0 ? void 0 : exit.reason) === "timeout" || (exit === null || exit === void 0 ? void 0 : exit.reason) === "idle_timeout") &&
            typeof committed === "number" &&
            committed > 0
            ? "a deadline exit under a committed finalization_ms requires finalization evidence"
            : undefined;
    }
    if ((exit === null || exit === void 0 ? void 0 : exit.reason) === "exited")
        return "finalization requires a deadline exit reason";
    var first = finalization.signals[0];
    if ((first === null || first === void 0 ? void 0 : first.signal) !== "SIGTERM")
        return "finalization signals must start with SIGTERM";
    var killIndexes = finalization.signals.flatMap(function (_a, index) {
        var signal = _a.signal;
        return signal === "SIGKILL" ? [index] : [];
    });
    if (killIndexes.length > 1 ||
        (killIndexes[0] !== undefined &&
            killIndexes[0] !== finalization.signals.length - 1))
        return "finalization may contain at most one final SIGKILL";
    if (!finalization.signals.every(function (_a, index) {
        var sent_at_ms = _a.sent_at_ms;
        var previous = finalization.signals[index - 1];
        return previous === undefined || sent_at_ms >= previous.sent_at_ms;
    }))
        return "finalization signal attempt times must not decrease";
    if (finalization.signals.filter(function (_a) {
        var signal = _a.signal;
        return signal === "SIGTERM";
    }).length !==
        1)
        return "finalization must attempt SIGTERM exactly once";
    var kill = finalization.signals.find(function (_a) {
        var signal = _a.signal;
        return signal === "SIGKILL";
    });
    if (kill !== undefined &&
        kill.sent_at_ms < finalization.requested_ms &&
        exit !== undefined &&
        exit.reason !== "cancelled")
        return "finalization SIGKILL cannot precede the requested interval";
    if (finalization.elapsed_ms === null && (options === null || options === void 0 ? void 0 : options.allowNullElapsedMs) !== true)
        return "finalization requires an observed elapsed_ms";
    if (finalization.exit_code !== null &&
        (exit === null || exit === void 0 ? void 0 : exit.signal) !== undefined &&
        exit.signal !== null &&
        exit.signal !== 0)
        return "finalization exit_code requires an exit not caused by a signal";
    if (finalization.elapsed_ms !== null &&
        finalization.elapsed_ms <
            ((_c = (_b = finalization.signals.at(-1)) === null || _b === void 0 ? void 0 : _b.sent_at_ms) !== null && _c !== void 0 ? _c : first.sent_at_ms))
        return "finalization elapsed_ms cannot precede the last signal attempt";
    if (committedScenario !== undefined &&
        committedScenario["finalization_ms"] !== finalization.requested_ms)
        return "finalization must match the committed finalization_ms";
    return undefined;
};
exports.finalizationConsistencyIssue = finalizationConsistencyIssue;
var validateLifecycle = function (capture, require) {
    require(capture.filesystem_checkpoints.map(function (_a) {
        var name = _a.name;
        return name;
    }).join(",") ===
        "before,after_settlement", "filesystem_checkpoints", "capture must include initial and final filesystem snapshots");
    require(orderedTimestamps(capture.filesystem_checkpoints.map(function (_a) {
        var at_ms = _a.at_ms;
        return at_ms;
    })), "filesystem_checkpoints", "filesystem snapshot times must be ordered");
    require(!capture.filesystem_checkpoints.some(function (_a) {
        var truncated = _a.truncated;
        return truncated;
    }) ||
        capture.truncated, "truncated", "filesystem snapshot truncation must propagate to the capture");
    require(capture.exit.reason === "exited" ||
        capture.exit.code ===
            null, "exit", "deadline termination cannot declare a normal exit code");
    var finalizationIssue = (0, exports.finalizationConsistencyIssue)(capture.exit, capture.manifest.scenario, capture.manifest.comparison_contract);
    require(finalizationIssue === undefined, "exit", finalizationIssue !== null && finalizationIssue !== void 0 ? finalizationIssue : "");
};
var validateCoverage = function (capture, require) {
    var _a;
    var details = capture.truncation_details;
    require(details.process.retained_samples === capture.process_samples.length &&
        details.process.retained_samples <= details.process.sample_limit &&
        details.process.sampling_partial ===
            (details.process.sample_limit_reached ||
                details.process.sampling_failures > 0) &&
        (details.process.sampling_failures === 0) ===
            (details.process.first_sampling_failure ===
                null), "truncation_details.process", "sampling coverage must agree with retained samples and observed failures");
    require(capture.truncated ===
        (0, processCaptureCoverage_js_1.hasCaptureTruncation)(details), "truncation_details", "aggregate truncation must match producer coverage");
    for (var _i = 0, _b = [
        [
            "raw_terminal",
            details.raw_terminal,
            capture.frames.length,
            capture.frames.reduce(function (total, frame) { var _a; return total + Buffer.byteLength((_a = frame.raw_data) !== null && _a !== void 0 ? _a : frame.data); }, 0),
        ],
        [
            "rendered_terminal",
            details.rendered_terminal,
            capture.rendered_frames.length,
            capture.rendered_frames.reduce(function (total, frame) {
                return frame.lines.reduce(function (sum, line) { return sum + Buffer.byteLength(line); }, total + Buffer.byteLength(frame.serialized_state));
            }, 0),
        ],
    ]; _i < _b.length; _i++) {
        var _c = _b[_i], name_3 = _c[0], retention = _c[1], count = _c[2], bytes = _c[3];
        // Whole frames are retained or omitted, so retained bytes are exactly the
        // retained frames' bytes, and nothing is unretained when no frame was omitted.
        require(retention.retained_frames === count &&
            retention.observed_frames >= count &&
            retention.retained_bytes === bytes &&
            retention.observed_bytes >= retention.retained_bytes &&
            (retention.observed_frames > count ||
                retention.observed_bytes === retention.retained_bytes) &&
            retention.retained_bytes <= retention.budget_bytes &&
            ((_a = retention.unknown_size_frames) !== null && _a !== void 0 ? _a : 0) <=
                retention.observed_frames -
                    retention.retained_frames, "truncation_details.".concat(name_3), "retained observations and budget accounting do not agree");
    }
    var normalized = details.normalized_terminal;
    if (normalized !== undefined) {
        var committedOutputBudget = processScenario_js_1.processScenarioOutputBudgetProjectionSchema.safeParse(capture.manifest.scenario["limits"]);
        require(committedOutputBudget.success, "manifest.scenario.limits.output_bytes", "committed process scenario must include an explicit valid output_bytes budget");
        var retainedBytes = capture.frames.reduce(function (total, frame) { return total + Buffer.byteLength(frame.data); }, 0);
        if (committedOutputBudget.success)
            require(normalized.budget_bytes ===
                committedOutputBudget.data.output_bytes &&
                normalized.retained_bytes === retainedBytes &&
                normalized.retained_bytes <= normalized.budget_bytes &&
                normalized.omitted_frames <=
                    details.raw_terminal.observed_frames -
                        details.raw_terminal
                            .retained_frames, "truncation_details.normalized_terminal", "normalized terminal retention must agree with the committed budget and retained frames");
    }
    var _loop_1 = function (name_4, coverage, files, checkpoint) {
        var unhashedFiles = new Map(files
            .filter(function (file) { return file.type === "file" && file.sha256 === null; })
            .map(function (file) { return [file.path, file]; }));
        var directories = new Set(files.filter(function (file) { return file.type === "directory"; }).map(function (_a) {
            var path = _a.path;
            return path;
        }));
        require(coverage.hash_omissions.length === unhashedFiles.size &&
            new Set(coverage.hash_omissions.map(function (_a) {
                var path = _a.path;
                return path;
            })).size ===
                unhashedFiles.size &&
            coverage.hash_omissions.every(function (omission) {
                var _a;
                return ((_a = unhashedFiles.get(omission.path)) === null || _a === void 0 ? void 0 : _a.size) === omission.size_bytes &&
                    omission.remaining_budget_bytes <= coverage.hash_budget_bytes &&
                    (omission.reason === "file_unavailable"
                        ? omission.system_code !== null
                        : omission.system_code === null);
            }), "truncation_details.".concat(name_4, ".hash_omissions"), "every retained regular file without a digest must have one matching omission reason");
        require(new Set(coverage.enumeration_omissions.map(function (_a) {
            var path = _a.path;
            return path;
        }))
            .size === coverage.enumeration_omissions.length &&
            (coverage.enumeration_omissions.length === 0 ||
                coverage.enumeration_reasons.includes("directory_unavailable")) &&
            coverage.enumeration_omissions.every(function (omission) {
                return directories.has(omission.path) && omission.system_code !== null;
            }), "truncation_details.".concat(name_4, ".enumeration_omissions"), "every directory enumeration omission must identify one retained directory and its system error");
        require(coverage.hashed_bytes ===
            files
                .filter(function (file) { return file.type === "file" && file.sha256 !== null; })
                .reduce(function (sum, file) { return sum + file.size; }, 0) &&
            coverage.hashed_bytes <= coverage.hash_budget_bytes &&
            files.length <=
                coverage.files_limit, "truncation_details.".concat(name_4), "filesystem budget accounting does not match retained observations");
        require(coverage.enumeration_truncated ===
            coverage.enumeration_reasons.length > 0 &&
            (checkpoint === null || checkpoint === void 0 ? void 0 : checkpoint.truncated) ===
                (coverage.enumeration_truncated ||
                    coverage.enumeration_omissions.length > 0 ||
                    coverage.hash_omissions.length >
                        0), "truncation_details.".concat(name_4), "filesystem checkpoint truncation must match enumeration and digest coverage");
    };
    for (var _d = 0, _e = [
        [
            "filesystem_before",
            details.filesystem_before,
            capture.files_before,
            capture.filesystem_checkpoints[0],
        ],
        [
            "filesystem_after",
            details.filesystem_after,
            capture.files_after,
            capture.filesystem_checkpoints[1],
        ],
    ]; _d < _e.length; _d++) {
        var _f = _e[_d], name_4 = _f[0], coverage = _f[1], files = _f[2], checkpoint = _f[3];
        _loop_1(name_4, coverage, files, checkpoint);
    }
};
/** Recompute commitments and cross-field invariants without side effects. */
var collectProcessCaptureIssues = function (capture) {
    var issues = [];
    var require = function (condition, path, message) {
        if (!condition)
            issues.push({ path: path, message: message });
    };
    validateCommitments(capture, require);
    validateOrdering(capture, require);
    validateEventJournal(capture, require);
    validateLifecycle(capture, require);
    validateCoverage(capture, require);
    return issues;
};
exports.collectProcessCaptureIssues = collectProcessCaptureIssues;
