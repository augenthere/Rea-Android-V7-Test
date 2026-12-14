"use strict";
/**
 * Android host diagnostics surfaced through `rea doctor`.
 *
 * These checks only run on Android (Termux/AndroidHarness) hosts; on other
 * platforms the caller should skip them. They cover the conditions REA needs
 * to launch any analysis tool on Android: a writable temp directory, the Termux
 * exec interceptor, and a usable Java runtime.
 */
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectAndroidHost = void 0;
var node_fs_1 = require("node:fs");
var node_child_process_1 = require("node:child_process");
var hostPlatform_js_1 = require("./hostPlatform.js");
var androidToolchain_js_1 = require("./androidToolchain.js");
var androidShizuku_js_1 = require("./androidShizuku.js");
var isWritable = function (path) {
    try {
        (0, node_fs_1.accessSync)(path, node_fs_1.constants.W_OK);
        return true;
    }
    catch (_a) {
        return false;
    }
};
var isExecutable = function (path) {
    try {
        (0, node_fs_1.accessSync)(path, node_fs_1.constants.F_OK | node_fs_1.constants.X_OK);
        return true;
    }
    catch (_a) {
        return false;
    }
};
/** Resolve a runnable java binary from JAVA_HOME or PATH on Android. */
var resolveJavaBinary = function (javaHome) {
    if (javaHome !== undefined) {
        var direct = "".concat(javaHome, "/bin/java");
        if (isExecutable(direct))
            return direct;
        // Termux layout: JAVA_HOME points at lib/jvm with JDK subdirs.
        try {
            var candidates = (0, node_fs_1.readdirSync)(javaHome, { withFileTypes: true })
                .filter(function (entry) { return entry.isDirectory(); })
                .map(function (entry) { return "".concat(javaHome, "/").concat(entry.name, "/bin/java"); })
                .filter(function (candidate) { return isExecutable(candidate); });
            if (candidates.length > 0)
                return candidates[0];
        }
        catch (_a) {
            // Fall through to PATH lookup below.
        }
        return undefined;
    }
    return "java";
};
/** Probe the Termux exec interceptor used to run binaries under app data. */
var inspectTermuxExecInterceptor = function () {
    var prefix = process.env.PREFIX;
    if (prefix === undefined || prefix.length === 0) {
        return {
            name: "android-termux-exec-interceptor",
            ok: false,
            classification: "missing_dependency",
            detail: "PREFIX is not set; Termux exec interceptor cannot be located.",
            remediation: "Run inside a Termux/AndroidHarness environment where PREFIX points at the Termux root.",
        };
    }
    var preload = "".concat(prefix, "/lib/libtermux-exec.so");
    if (!isExecutable(preload)) {
        return {
            name: "android-termux-exec-interceptor",
            ok: false,
            classification: "missing_dependency",
            detail: "Termux exec interceptor not found at ".concat(preload, "."),
            remediation: "Reinstall Termux (`pkg install termux`) or update the AndroidHarness runtime so the exec interceptor is available.",
        };
    }
    return {
        name: "android-termux-exec-interceptor",
        ok: true,
        classification: "healthy",
        detail: "Termux exec interceptor available at ".concat(preload, "."),
    };
};
/** Probe a writable temporary directory for JVM and tooling. */
var inspectWritableTemp = function () {
    var resolved = (0, hostPlatform_js_1.resolveWritableTempDir)();
    if (!isWritable(resolved)) {
        return {
            name: "android-writable-temp",
            ok: false,
            classification: "config_drift",
            detail: "Resolved temp directory ".concat(resolved, " is not writable."),
            remediation: "Set TMPDIR/TMP/TEMP to a writable directory under the app data path, or ensure /data/local/tmp is writable.",
        };
    }
    return {
        name: "android-writable-temp",
        ok: true,
        classification: "healthy",
        detail: "Writable temp directory resolved to ".concat(resolved, "."),
        details: { tmpdir: resolved, jvm_args: __spreadArray([], (0, hostPlatform_js_1.androidJvmArguments)(), true) },
    };
};
/** Probe a Java runtime suitable for jadx/ghidra on Android. */
var inspectJavaRuntime = function () {
    var _a;
    var javaHome = process.env.JAVA_HOME;
    var javaBin = resolveJavaBinary(javaHome);
    if (javaBin === undefined) {
        return {
            name: "android-java-runtime",
            ok: false,
            classification: "missing_dependency",
            detail: javaHome !== undefined
                ? "No java binary found under ".concat(javaHome, " (expected bin/java or a JDK subdir).")
                : "No java binary found on PATH.",
            remediation: "Install OpenJDK 17+ (`pkg install openjdk-17`), set JAVA_HOME to its root (e.g. $PREFIX/lib/jvm), or ensure `java` is on PATH.",
        };
    }
    var version;
    try {
        var versionResult = (0, node_child_process_1.spawnSync)(javaBin, ["-version"], {
            timeout: 15000,
            stdio: ["pipe", "pipe", "pipe"],
        });
        if (versionResult.error !== undefined)
            throw versionResult.error;
        version = versionResult.stderr.toString("utf8").trim();
    }
    catch (cause) {
        return {
            name: "android-java-runtime",
            ok: false,
            classification: "missing_dependency",
            detail: "Java runtime ".concat(javaBin, " is unavailable: ").concat(cause instanceof Error ? cause.message : String(cause), "."),
            remediation: "Install OpenJDK 17+ (`pkg install openjdk-17`) and set JAVA_HOME, or point REA_JAVA_HOME at an existing JDK.",
        };
    }
    var major = (_a = /^.*version "(\d+)/u.exec(version)) === null || _a === void 0 ? void 0 : _a[1];
    if (major === undefined) {
        return {
            name: "android-java-runtime",
            ok: false,
            classification: "config_drift",
            detail: "Java runtime ".concat(javaBin, " reported an unparseable version."),
            remediation: "Verify the selected Java runtime with `java -version`.",
        };
    }
    if (Number(major) < 17) {
        return {
            name: "android-java-runtime",
            ok: false,
            classification: "unsupported_host",
            detail: "Java runtime ".concat(javaBin, " is JDK ").concat(major, "; REA needs JDK 17 or newer."),
            remediation: "Install OpenJDK 17+ (`pkg install openjdk-17`).",
        };
    }
    return {
        name: "android-java-runtime",
        ok: true,
        classification: "healthy",
        detail: "Java runtime ".concat(javaBin, " is JDK ").concat(major, "."),
        details: { java_major: major, suggested_heap_mib: (0, hostPlatform_js_1.defaultAndroidJvmHeapMib)() },
    };
};
/** Probe the APK-first toolchain (apktool, aapt2, jadx). */
var inspectApkToolchain = function () {
    var summary = (0, androidToolchain_js_1.androidToolchainSummary)();
    var missing = [];
    if (summary.apktoolJar === undefined)
        missing.push("apktool.jar");
    if (summary.aapt2 === undefined)
        missing.push("aapt2");
    if (summary.jadxJar === undefined)
        missing.push("jadx");
    if (missing.length > 0) {
        return {
            name: "android-apk-toolchain",
            ok: false,
            classification: "missing_dependency",
            detail: "Missing APK analysis tools: ".concat(missing.join(", "), "."),
            remediation: "Install apktool (`pkg install apktool`) and aapt2, or place apktool.jar/jadx under the AndroidHarness workspace .harness directory.",
            details: __assign({}, summary),
        };
    }
    return {
        name: "android-apk-toolchain",
        ok: true,
        classification: "healthy",
        detail: "apktool, aapt2, and jadx are available for APK-first analysis.",
        details: __assign({}, summary),
    };
};
/** Probe Shizuku (rish) availability for system commands. */
var inspectShizuku = function () {
    var _a;
    var rish = (0, androidShizuku_js_1.findRish)();
    if (rish === undefined) {
        return {
            name: "android-shizuku",
            ok: false,
            classification: "missing_dependency",
            detail: "rish (Shizuku shell loader) was not found in any candidate location.",
            remediation: "Copy rish and rish_shizuku.dex from the Shizuku app into an app-readable directory (e.g. $PREFIX/bin or /data/local/tmp) and set RISH_PATH.",
        };
    }
    var status = (0, androidShizuku_js_1.shizukuStatus)();
    if (!status.available) {
        return {
            name: "android-shizuku",
            ok: false,
            classification: "runtime_failure",
            detail: "rish found at ".concat(rish, " but Shizuku service is not reachable (uid=").concat((_a = status.uid) !== null && _a !== void 0 ? _a : "unknown", ")."),
            remediation: "Start the Shizuku service (app or adb) and grant permission to this app, then rerun rea doctor.",
        };
    }
    return {
        name: "android-shizuku",
        ok: true,
        classification: "healthy",
        detail: "Shizuku is available via rish at ".concat(rish, " (uid=").concat(status.uid, ")."),
    };
};
/** Probe rizin (native binary reverse engineering). */
var inspectRizin = function () {
    var rizin = (0, androidToolchain_js_1.findRizin)();
    if (rizin === undefined) {
        return {
            name: "android-rizin",
            ok: false,
            classification: "missing_dependency",
            detail: "rizin was not found; native binary analysis is unavailable.",
            remediation: "Install rizin (`pkg install rizin`) for native binary reverse engineering.",
        };
    }
    return {
        name: "android-rizin",
        ok: true,
        classification: "healthy",
        detail: "rizin is available at ".concat(rizin, " (replaces Ghidra/Hopper/IDA on Android)."),
    };
};
/**
 * Probe Ghidra headless decompilation.
 *
 * Ghidra 11.0 DEV is bundled with REA Android V7 as a native ARM64 build.
 * The headless analyzeHeadless wrapper drives decompilation through the
 * native decompile binary, which requires libc++_shared.so with __ndk1
 * symbols. On some Android builds that shared library is unavailable, so
 * this check reports the decompile binary's executability as well as the
 * wrapper script's.
 */
var inspectGhidra = function () {
    var ghidra = (0, androidToolchain_js_1.findGhidra)();
    if (ghidra === undefined) {
        return {
            name: "android-ghidra",
            ok: false,
            classification: "missing_dependency",
            detail: "Ghidra 11.0 DEV was not found; native decompilation is unavailable.",
            remediation: "Extract ghidra-arm64.tar.gz into the scratch directory (scratch/ghidra/ghidra_11.0_DEV) or set GHIDRA_HOME to the Ghidra installation root.",
        };
    }
    var analyzeHeadless = join(ghidra, "support", "analyzeHeadless");
    var headlessExecutable = false;
    try {
        (0, node_fs_1.accessSync)(analyzeHeadless, node_fs_1.constants.F_OK | node_fs_1.constants.X_OK);
        headlessExecutable = true;
    }
    catch (_a) {
        // Not executable; report below.
    }
    var decompileBin = join(ghidra, "Ghidra", "Features", "Decompiler", "os", "linux_arm_64", "decompile");
    var decompileExecutable = false;
    try {
        (0, node_fs_1.accessSync)(decompileBin, node_fs_1.constants.F_OK | node_fs_1.constants.X_OK);
        decompileExecutable = true;
    }
    catch (_b) {
        // Not executable; report below.
    }
    if (!headlessExecutable) {
        return {
            name: "android-ghidra",
            ok: false,
            classification: "missing_dependency",
            detail: "Ghidra analyzeHeadless script is not executable at ".concat(analyzeHeadless, "."),
            remediation: "Run sh setup.sh to fix file permissions, or extract ghidra-arm64.tar.gz again into the scratch directory.",
        };
    }
    if (!decompileExecutable) {
        return {
            name: "android-ghidra",
            ok: false,
            classification: "missing_dependency",
            detail: "Ghidra native decompiler binary is missing or not executable at ".concat(decompileBin, ". Native decompilation to C pseudocode will fail; rizin fallback is used instead."),
            remediation: "Install libc++_shared.so from Android NDK r30 (arm64-v8a) into /tmp or set LD_LIBRARY_PATH to its directory, then rerun setup.sh. Without it, Ghidra headless decompilation falls back to rizin.",
        };
    }
    return {
        name: "android-ghidra",
        ok: true,
        classification: "healthy",
        detail: "Ghidra 11.0 DEV headless decompiler is available at ".concat(ghidra, " (analyzeHeadless + native decompile binary)."),
    };
};
/**
 * Compose Android host diagnostics. Returns an empty array on non-Android
 * hosts so callers can always spread the result into their check list.
 */
var inspectAndroidHost = function () {
    if (!(0, hostPlatform_js_1.isAndroidHost)())
        return [];
    return [
        inspectTermuxExecInterceptor(),
        inspectWritableTemp(),
        inspectJavaRuntime(),
        inspectApkToolchain(),
        inspectRizin(),
        inspectGhidra(),
        inspectShizuku(),
    ];
};
exports.inspectAndroidHost = inspectAndroidHost;
