"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderCliOutputArgumentError = exports.renderEmptyFilteredCliOutput = exports.validateCliOutputArguments = exports.parseCliOutputArguments = exports.normalizeCliOutputArguments = void 0;
var UNSUPPORTED_OUTPUT_COMBINATION_MESSAGE = "Token windows cannot preserve structured output. Remove --token-limit/--token-offset and use --filter-output or command pagination.";
var INCUR_OUTPUT_FORMATS = new Set(["toon", "json", "yaml", "md", "jsonl"]);
/** Global output flags that take a value. */
var VALUED_OUTPUT_FLAGS = new Set([
    "--format",
    "--filter-output",
    "--token-limit",
    "--token-offset",
]);
/**
 * Split `--flag=value` forms of the valued output flags. Incur reads these
 * flags only in spaced form, so `--format=json` otherwise reaches the command
 * parser and fails as an unknown flag. Command options accept both forms.
 */
var normalizeCliOutputArguments = function (arguments_) {
    return arguments_.flatMap(function (argument) {
        var separator = argument.indexOf("=");
        if (separator < 0)
            return [argument];
        var flag = argument.slice(0, separator);
        return VALUED_OUTPUT_FLAGS.has(flag)
            ? [flag, argument.slice(separator + 1)]
            : [argument];
    });
};
exports.normalizeCliOutputArguments = normalizeCliOutputArguments;
/** Read effective Incur output controls at the executable boundary. */
var parseCliOutputArguments = function (arguments_) {
    var format = "toon";
    var filterOutput;
    var fullOutput = false;
    var missingValue;
    var tokenCount = false;
    var tokenLimit;
    var tokenOffset;
    var parsed = function (parseError) { return ({
        filterOutput: filterOutput,
        format: format,
        fullOutput: fullOutput,
        missingValue: missingValue,
        parseError: parseError,
        tokenCount: tokenCount,
        tokenWindow: !parseError && (tokenLimit !== undefined || tokenOffset !== undefined),
        tokenLimit: parseError ? undefined : tokenLimit,
        tokenOffset: parseError ? undefined : tokenOffset,
    }); };
    for (var index = 0; index < arguments_.length; index += 1) {
        var argument = arguments_[index];
        // Incur scans builtins across `--` and reads spaced value forms, which
        // normalizeCliOutputArguments has produced. Mirror those effective values.
        if (argument === "--json") {
            format = "json";
            continue;
        }
        if (argument === "--format") {
            var value = arguments_[index + 1];
            if (value) {
                // Incur stops parsing at an invalid format before applying any later
                // output controls. Let it report that malformed flag itself.
                if (!INCUR_OUTPUT_FORMATS.has(value))
                    return parsed(true);
                format = value;
                index += 1;
            }
            else
                missingValue !== null && missingValue !== void 0 ? missingValue : (missingValue = argument);
            continue;
        }
        if (argument === "--filter-output") {
            if (arguments_[index + 1]) {
                filterOutput = arguments_[index + 1];
                index += 1;
            }
            else
                missingValue !== null && missingValue !== void 0 ? missingValue : (missingValue = argument);
            continue;
        }
        if (argument === "--token-limit" || argument === "--token-offset") {
            var value = arguments_[index + 1];
            if (value) {
                var numericValue = Number(value);
                if (!Number.isFinite(numericValue) || value.trim() === "")
                    return parsed(true);
                if (argument === "--token-limit")
                    tokenLimit = numericValue;
                else
                    tokenOffset = numericValue;
                index += 1;
            }
            else
                missingValue !== null && missingValue !== void 0 ? missingValue : (missingValue = argument);
            continue;
        }
        if (argument === "--full-output")
            fullOutput = true;
        if (argument === "--token-count")
            tokenCount = true;
    }
    return parsed(false);
};
exports.parseCliOutputArguments = parseCliOutputArguments;
/** Reject slices that cannot advance within Incur's comma-delimited paths. */
var hasUnclosedFilterSlice = function (expression) {
    var depth = 0;
    var unclosed = false;
    for (var _i = 0, expression_1 = expression; _i < expression_1.length; _i++) {
        var character = expression_1[_i];
        if (character === "[") {
            depth += 1;
            unclosed = true;
        }
        else if (character === "]") {
            depth -= 1;
            // Incur consumes everything through the next closing bracket, including
            // nested opening brackets. Do not impose a different filter grammar.
            unclosed = false;
        }
        else if (character === "," && depth === 0 && unclosed)
            return true;
    }
    return unclosed;
};
/** Reject output controls that cannot safely produce a complete result. */
var validateCliOutputArguments = function (arguments_) {
    var _a = (0, exports.parseCliOutputArguments)(arguments_), filterOutput = _a.filterOutput, format = _a.format, missingValue = _a.missingValue, parseError = _a.parseError, tokenWindow = _a.tokenWindow;
    if (parseError)
        return { ok: true };
    if (filterOutput !== undefined && hasUnclosedFilterSlice(filterOutput))
        return {
            ok: false,
            format: format === "yaml" || format === "jsonl" ? format : "json",
            code: "INVALID_OUTPUT_FILTER",
            message: "The --filter-output expression has a slice without a closing ]. Close the slice or remove --filter-output.",
        };
    if (tokenWindow &&
        (format === "json" || format === "jsonl" || format === "yaml"))
        return {
            ok: false,
            format: format,
            code: "UNSUPPORTED_OUTPUT_COMBINATION",
            message: UNSUPPORTED_OUTPUT_COMBINATION_MESSAGE,
        };
    // Incur skips a valued flag without a value and then reports the flag
    // itself as unknown. Name the missing value instead.
    if (missingValue !== undefined)
        return {
            ok: false,
            format: format === "yaml" || format === "jsonl" ? format : "json",
            code: "MISSING_OUTPUT_VALUE",
            message: "".concat(missingValue, " requires a value, as in ").concat(missingValue, " <value> or ").concat(missingValue, "=<value>."),
        };
    return { ok: true };
};
exports.validateCliOutputArguments = validateCliOutputArguments;
/** Preserve a complete document when Incur filters the entire result away. */
var renderEmptyFilteredCliOutput = function (arguments_) {
    var _a = (0, exports.parseCliOutputArguments)(arguments_), filterOutput = _a.filterOutput, format = _a.format, parseError = _a.parseError;
    if (parseError)
        return undefined;
    if (filterOutput &&
        (format === "json" || format === "jsonl" || format === "yaml"))
        return "{}\n";
    return undefined;
};
exports.renderEmptyFilteredCliOutput = renderEmptyFilteredCliOutput;
/** Render one complete structured error before command execution. */
var renderCliOutputArgumentError = function (error) {
    var value = {
        ok: false,
        error: { code: error.code, message: error.message },
    };
    if (error.format === "yaml")
        return "ok: false\nerror:\n  code: ".concat(error.code, "\n  message: ").concat(JSON.stringify(error.message), "\n");
    return "".concat(JSON.stringify(value), "\n");
};
exports.renderCliOutputArgumentError = renderCliOutputArgumentError;
