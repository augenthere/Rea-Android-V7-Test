"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readKunaConfiguration = void 0;
var node_path_1 = require("node:path");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var providerStartupTimeout_js_1 = require("../config/providerStartupTimeout.js");
var result_js_1 = require("../domain/result.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
/** Kuna caps its own decode lanes and worker pool at 32. */
var MAX_KUNA_JOBS = 32;
/**
 * A 1.4 MB sqlite3 shell exported serially in 66-108 s on Apple M-series and
 * Linux hosts; thirty minutes admits images an order of magnitude larger
 * without an unbounded run. Larger images need a raised deadline or more jobs.
 */
var DEFAULT_PROJECT_TIMEOUT_MS = 30 * 60 * 1000;
/** One function decompiles in well under a second; sqlite3VdbeExec (42 KB) took 15-25 s. */
var DEFAULT_FUNCTION_TIMEOUT_MS = 120000;
/**
 * A serial (`--jobs 1`) export is Kuna's reference answer: it decompiles
 * callees before callers, which recovers prototypes that parallel workers
 * cannot. Measured on coreutils sort, 40-60% of functions differ otherwise.
 */
var DEFAULT_JOBS = 1;
/** Measured sqlite3 exports occupy ~25 MiB; four GiB retains many projects. */
var DEFAULT_CACHE_MAX_BYTES = 4 * Math.pow(1024, 3);
/** One project needs its .c, .h, .asm, inventory and manifest; refuse smaller caps. */
var MIN_CACHE_MAX_BYTES = Math.pow(1024, 2);
var failure = function (code, reason, setting) {
    if (setting === void 0) { setting = null; }
    return (0, result_js_1.err)({ code: code, reason: reason, setting: setting });
};
var positiveInteger = function (value) {
    return /^[1-9]\d*$/u.test(value) && Number.isSafeInteger(Number(value))
        ? Number(value)
        : undefined;
};
/** Per-user cache directory that REA owns for Kuna on this host. */
var defaultCacheRoot = function (environment, platform) {
    var home = (0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, platform);
    if (platform === "darwin")
        return (0, node_path_1.join)(home, "Library", "Caches", "rea", "kuna");
    var xdg = environment.XDG_CACHE_HOME;
    return (0, node_path_1.join)(xdg !== undefined && (0, node_path_1.isAbsolute)(xdg) ? xdg : (0, node_path_1.join)(home, ".cache"), "rea", "kuna");
};
/** Parse the Kuna settings without touching the filesystem or the executable. */
var readKunaConfiguration = function (environment, platform) {
    var _a, _b;
    if (platform === void 0) { platform = process.platform; }
    var command = environment.REA_KUNA_COMMAND;
    if (command === undefined || command.length === 0)
        return failure("not_configured", KunaRelease_js_1.KUNA_COMMAND_REMEDIATION);
    if (!(0, node_path_1.isAbsolute)(command))
        return failure("open_options_invalid", "REA_KUNA_COMMAND must be an absolute path; received ".concat(command, ". ").concat(KunaRelease_js_1.KUNA_COMMAND_REMEDIATION), "REA_KUNA_COMMAND");
    if (platform !== "darwin" && platform !== "linux")
        return failure("unsupported_host", KunaRelease_js_1.KUNA_UNSUPPORTED_HOST_REMEDIATION);
    var cacheRoot = environment.REA_KUNA_CACHE_DIR;
    if (cacheRoot !== undefined && !(0, node_path_1.isAbsolute)(cacheRoot))
        return failure("open_options_invalid", "REA_KUNA_CACHE_DIR must be an absolute directory; received ".concat(cacheRoot, "."), "REA_KUNA_CACHE_DIR");
    var rawMaxBytes = environment.REA_KUNA_CACHE_MAX_BYTES;
    var cacheMaxBytes = rawMaxBytes === undefined
        ? DEFAULT_CACHE_MAX_BYTES
        : positiveInteger(rawMaxBytes);
    if (cacheMaxBytes === undefined || cacheMaxBytes < MIN_CACHE_MAX_BYTES)
        return failure("open_options_invalid", "REA_KUNA_CACHE_MAX_BYTES must be a decimal byte count of at least ".concat(String(MIN_CACHE_MAX_BYTES), "; received ").concat(String(rawMaxBytes), "."), "REA_KUNA_CACHE_MAX_BYTES");
    var rawTimeout = environment.REA_KUNA_PROJECT_TIMEOUT_MS;
    var timeout = rawTimeout === undefined
        ? undefined
        : providerStartupTimeout_js_1.providerStartupTimeoutSchema.safeParse(rawTimeout);
    if (timeout !== undefined && !timeout.success)
        return failure("open_options_invalid", "REA_KUNA_PROJECT_TIMEOUT_MS must be a decimal millisecond count from 1 to 2147483647; received ".concat(String(rawTimeout), "."), "REA_KUNA_PROJECT_TIMEOUT_MS");
    var rawFunctionTimeout = environment.REA_KUNA_TIMEOUT_MS;
    var functionTimeout = rawFunctionTimeout === undefined
        ? undefined
        : providerStartupTimeout_js_1.providerStartupTimeoutSchema.safeParse(rawFunctionTimeout);
    if (functionTimeout !== undefined && !functionTimeout.success)
        return failure("open_options_invalid", "REA_KUNA_TIMEOUT_MS must be a decimal millisecond count from 1 to 2147483647; received ".concat(String(rawFunctionTimeout), "."), "REA_KUNA_TIMEOUT_MS");
    var rawJobs = environment.REA_KUNA_JOBS;
    var jobs = rawJobs === undefined ? DEFAULT_JOBS : positiveInteger(rawJobs);
    if (jobs === undefined || jobs > MAX_KUNA_JOBS)
        return failure("open_options_invalid", "REA_KUNA_JOBS must be an integer from 1 to ".concat(String(MAX_KUNA_JOBS), "; received ").concat(String(rawJobs), "."), "REA_KUNA_JOBS");
    return (0, result_js_1.ok)({
        command: command,
        cacheRoot: cacheRoot !== null && cacheRoot !== void 0 ? cacheRoot : defaultCacheRoot(environment, platform),
        cacheMaxBytes: cacheMaxBytes,
        projectTimeoutMs: (_a = timeout === null || timeout === void 0 ? void 0 : timeout.data) !== null && _a !== void 0 ? _a : DEFAULT_PROJECT_TIMEOUT_MS,
        functionTimeoutMs: (_b = functionTimeout === null || functionTimeout === void 0 ? void 0 : functionTimeout.data) !== null && _b !== void 0 ? _b : DEFAULT_FUNCTION_TIMEOUT_MS,
        jobs: jobs,
    });
};
exports.readKunaConfiguration = readKunaConfiguration;
