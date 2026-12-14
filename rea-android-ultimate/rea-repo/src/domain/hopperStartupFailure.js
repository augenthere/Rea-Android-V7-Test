"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isHopperStartupFailureCode = exports.hopperStartupExitCode = exports.hopperStartupFailure = void 0;
var failures = [
    [
        70,
        "private_display_unavailable",
        "REA could not start its private Linux display. Install Xvfb, then rerun rea doctor.",
    ],
    [
        71,
        "x11_authorization_failed",
        "REA could not authorize its private Linux display. Install xauth, then rerun rea doctor.",
    ],
    [
        72,
        "unsupported_hopper_build",
        "This Hopper build is not supported for unattended Linux analysis. Unset HOPPER_LAUNCHER_PATH and rerun rea setup --yes --install-hopper, or update REA.",
    ],
    [
        73,
        "invalid_launch_command",
        "REA refused an unexpected Hopper launch command. Check HOPPER_LAUNCHER_PATH and rerun rea doctor.",
    ],
    [
        74,
        "process_ownership_mismatch",
        "REA could not verify ownership of the launched Hopper process and stopped safely. Close other Hopper sessions and retry.",
    ],
    [
        75,
        "hopper_exited_during_startup",
        "Hopper exited before the REA bridge was ready. In CI, run rea doctor --provider hopper --json; if Hopper showed a UI or license prompt, complete it in the runner user session, otherwise close stale Hopper sessions and retry.",
    ],
    [
        76,
        "unsupported_demo_dialog",
        "This Hopper demo dialog is not supported for unattended Linux analysis. Update REA or use a supported Hopper build.",
    ],
    [
        77,
        "unexpected_display_geometry",
        "REA's private Linux display did not match the validated layout. Close custom display overrides and retry.",
    ],
    [
        78,
        "x11_input_failed",
        "REA could not activate Hopper's validated demo control. Install the XTEST runtime, then rerun rea doctor.",
    ],
    [
        79,
        "runtime_dependency_unavailable",
        "A Linux demo-session dependency is unavailable. Rerun rea setup --yes --install-hopper, then rea doctor.",
    ],
    [
        80,
        "x11_socket_directory_unusable",
        "REA cannot use the host X11 socket directory for a private display. Run rea doctor --provider hopper for exact mount and namespace diagnostics.",
    ],
];
var HOPPER_STARTUP_FAILURES = new Map(failures.map(function (_a) {
    var exitCode = _a[0], code = _a[1], message = _a[2];
    return [exitCode, { code: code, message: message }];
}));
/** Return the stable public failure associated with a Linux demo adapter exit. */
var hopperStartupFailure = function (exitCode) {
    return exitCode === null ? undefined : HOPPER_STARTUP_FAILURES.get(exitCode);
};
exports.hopperStartupFailure = hopperStartupFailure;
/** Return the adapter exit associated with one stable startup failure code. */
var hopperStartupExitCode = function (code) { var _a; return (_a = failures.find(function (_a) {
    var candidate = _a[1];
    return candidate === code;
})) === null || _a === void 0 ? void 0 : _a[0]; };
exports.hopperStartupExitCode = hopperStartupExitCode;
/** Narrow an untrusted diagnostic field to the public startup code union. */
var isHopperStartupFailureCode = function (value) {
    return failures.some(function (_a) {
        var candidate = _a[1];
        return candidate === value;
    });
};
exports.isHopperStartupFailureCode = isHopperStartupFailureCode;
