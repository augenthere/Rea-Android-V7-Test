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
exports.windowsNativeCapabilities = exports.inspectWindowsNativeReadiness = exports.WINDOWS_NATIVE_AUTHORITY_UNAVAILABLE_REASON = void 0;
var WindowsNativeLoader_js_1 = require("../windows/WindowsNativeLoader.js");
/** Stable explanation used whenever the native Windows authority is absent. */
exports.WINDOWS_NATIVE_AUTHORITY_UNAVAILABLE_REASON = "Windows native controls are unavailable in this runtime; use the Windows x64 REA package with its matching bundled native artifact.";
/** Interpret the loader's tagged failure without guessing from OS error text. */
var inspectWindowsNativeReadiness = function (platform, observation) {
    if (platform !== "win32")
        return {
            available: false,
            failureStage: "host",
            reason: "Windows native authority is not applicable on this host",
            proof: "not-applicable",
            code: "unsupported_host",
            remediation: "Use a Windows x64 host for Windows native controls.",
        };
    var loaded = observation !== null && observation !== void 0 ? observation : (0, WindowsNativeLoader_js_1.systemWindowsNativeAuthority)();
    if (loaded.available)
        return { available: true };
    var failureStage = loaded.failureStage;
    return __assign(__assign({ available: false, failureStage: failureStage, reason: loaded.reason }, (loaded.retryable === true ? { retryable: true } : {})), { proof: "not-proven", code: failureStage === "host"
            ? "unsupported_host"
            : failureStage === "artifact"
                ? "runtime_missing"
                : "runtime_unavailable", remediation: failureStage === "host"
            ? "Use a Windows x64 host and a supported Node.js runtime with Node-API 8 or newer."
            : failureStage === "artifact"
                ? "Use the matching Windows x64 REA package, or restore native/windows/build/manifest.json and native/windows/build/rea-windows-x64.node from the same-version rea-agents tarball or build them with native/windows/README.md. The loader checks version, ABI, architecture, and digest before granting authority; no download or install is performed automatically."
                : failureStage === "inspection"
                    ? "Install the matching Windows x64 REA package; its native inspection must prove every required security control."
                    : "Inspect the preserved native self-test error. Check that the process's temporary directory is writable local NTFS and that its filesystem, DACL, Job Object, and cleanup operations are permitted. Resolve the reported constraint, then rerun rea doctor; reinstalling Ghidra or Java cannot fix this self-test." });
};
exports.inspectWindowsNativeReadiness = inspectWindowsNativeReadiness;
/**
 * Describe native Windows controls without inferring them from taskkill,
 * chmod, symlink creation, or a numeric POSIX open flag.
 */
var windowsNativeCapabilities = function (platform, readiness) {
    if (readiness === void 0) { readiness = (0, exports.inspectWindowsNativeReadiness)(platform); }
    var capability = readiness.available
        ? { available: true, reason: null, proof: "native-authority" }
        : __assign({ available: false, reason: readiness.reason, proof: readiness.proof, code: readiness.code, failureStage: readiness.failureStage, remediation: readiness.remediation }, (readiness.retryable === true ? { retryable: true } : {}));
    return {
        job_object_process_ownership: capability,
        private_runtime_dacl: capability,
        reparse_safe_path_admission: capability,
    };
};
exports.windowsNativeCapabilities = windowsNativeCapabilities;
