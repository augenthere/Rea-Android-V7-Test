"use strict";
/**
 * Android (Termux/AndroidHarness) toolchain discovery for APK-first workflows.
 *
 * REA already ships Android analysis (jadx/apktool) as a first-class target.
 * On an Android host the supporting binaries (aapt2, apktool, jadx) are often
 * installed by Termux or by AndroidHarness itself, but not always on PATH or
 * with their supporting jars in the expected location. This module locates
 * them so doctor and setup can report and repair the gaps.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.androidApktoolCommand = exports.androidToolchainSummary = exports.findGhidra = exports.findRizin = exports.findJadxJar = exports.findJadxRoot = exports.findAapt2 = exports.findApktoolJar = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var isExecutable = function (path) {
    try {
        (0, node_fs_1.accessSync)(path, node_fs_1.constants.F_OK | node_fs_1.constants.X_OK);
        return true;
    }
    catch (_a) {
        return false;
    }
};
/** Candidate apktool jar locations on an Android host. */
var APKTOOL_JAR_CANDIDATES = [
    process.env.REA_APKTOOL_JAR,
    "/storage/emulated/0/Android/data/com.androidharness.app/files/workspace/.harness/apktool.jar",
    "/data/local/tmp/androidharness/com.androidharness.app/files/workspace/.harness/apktool.jar",
    "/data/user/0/com.androidharness.app/files/.harness/apktool.jar",
];
/** Candidate jadx installation roots on an Android host. */
var JVM_ROOT_CANDIDATES = [
    process.env.REA_JADX_HOME,
    // Bundled with the workspace copy so the bridge JAR is self-contained.
    "/storage/emulated/0/Rea Android Ultimate - Archive/.harness/jadx",
    "/storage/emulated/0/Android/data/com.androidharness.app/files/workspace/.harness/jadx",
    "/data/local/tmp/androidharness/com.androidharness.app/files/workspace/.harness/jadx",
    "/data/user/0/com.androidharness.app/files/.harness/jadx",
];
var findApktoolJar = function () {
    for (var _i = 0, APKTOOL_JAR_CANDIDATES_1 = APKTOOL_JAR_CANDIDATES; _i < APKTOOL_JAR_CANDIDATES_1.length; _i++) {
        var candidate = APKTOOL_JAR_CANDIDATES_1[_i];
        if (candidate === undefined || candidate.length === 0)
            continue;
        if (!(0, node_path_1.isAbsolute)(candidate))
            continue;
        try {
            (0, node_fs_1.accessSync)(candidate, node_fs_1.constants.F_OK | node_fs_1.constants.R_OK);
            return candidate;
        }
        catch (_a) {
            // Try next candidate.
        }
    }
    return undefined;
};
exports.findApktoolJar = findApktoolJar;
var findAapt2 = function () {
    var _a;
    var fromPath = (_a = process.env.PATH) === null || _a === void 0 ? void 0 : _a.split(":").map(function (dir) { return (0, node_path_1.join)(dir, "aapt2"); }).find(isExecutable);
    if (fromPath !== undefined)
        return fromPath;
    var candidates = [
        "/data/local/tmp/androidharness/com.androidharness.app/linux/bin/aapt2",
        "/data/user/0/com.androidharness.app/files/linux/bin/aapt2",
    ];
    return candidates.find(isExecutable);
};
exports.findAapt2 = findAapt2;
/**
 * Find a jadx installation root, preferring one that contains the
 * jadx-headless-mcp bridge JAR. The bridge JAR provides the
 * JadxSession / SessionHolder / MCP Server classes that REA's APK
 * analysis requires. The plain jadx-1.5.6-all.jar engine lacks those
 * classes and cannot serve as the bridge.
 */
var findJadxRoot = function () {
    // First pass: prefer roots containing the bridge JAR (jadx-headless-mcp).
    for (var _i = 0, JVM_ROOT_CANDIDATES_1 = JVM_ROOT_CANDIDATES; _i < JVM_ROOT_CANDIDATES_1.length; _i++) {
        var candidate = JVM_ROOT_CANDIDATES_1[_i];
        if (candidate === undefined || candidate.length === 0)
            continue;
        if (!(0, node_path_1.isAbsolute)(candidate))
            continue;
        try {
            var libDir = (0, node_path_1.join)(candidate, "lib");
            var jars = (0, node_fs_1.readdirSync)(libDir).filter(function (name) { return name.startsWith("jadx") && name.endsWith("-all.jar"); });
            var bridge = jars.find(function (name) { return name.startsWith("jadx-headless-mcp"); });
            if (bridge !== undefined)
                return candidate;
        }
        catch (_a) {
            // Try next candidate.
        }
    }
    // Fall back to any jadx root containing a jadx-all jar (plain engine).
    for (var _b = 0, JVM_ROOT_CANDIDATES_2 = JVM_ROOT_CANDIDATES; _b < JVM_ROOT_CANDIDATES_2.length; _b++) {
        var candidate = JVM_ROOT_CANDIDATES_2[_b];
        if (candidate === undefined || candidate.length === 0)
            continue;
        if (!(0, node_path_1.isAbsolute)(candidate))
            continue;
        try {
            (0, node_fs_1.accessSync)((0, node_path_1.join)(candidate, "lib", "jadx-1.5.6-all.jar"), node_fs_1.constants.F_OK);
            return candidate;
        }
        catch (_c) {
            // Try next candidate.
        }
    }
    return undefined;
};
exports.findJadxRoot = findJadxRoot;
var findJadxJar = function () {
    var root = (0, exports.findJadxRoot)();
    if (root === undefined)
        return undefined;
    try {
        var jars = (0, node_fs_1.readdirSync)((0, node_path_1.join)(root, "lib")).filter(function (name) { return name.startsWith("jadx") && name.endsWith("-all.jar"); });
        // Prefer the bridge JAR (jadx-headless-mcp) over the plain jadx engine.
        // The bridge JAR contains JadxSession/SessionHolder/MCP Server classes;
        // the plain engine does not.
        var bridge = jars.find(function (name) { return name.startsWith("jadx-headless-mcp"); });
        var jar = bridge !== null && bridge !== void 0 ? bridge : jars[0];
        return jar === undefined ? undefined : (0, node_path_1.join)(root, "lib", jar);
    }
    catch (_a) {
        return undefined;
    }
};
exports.findJadxJar = findJadxJar;
var findRizin = function () {
    var _a;
    var fromPath = (_a = process.env.PATH) === null || _a === void 0 ? void 0 : _a.split(":").map(function (dir) { return (0, node_path_1.join)(dir, "rizin"); }).find(isExecutable);
    if (fromPath !== undefined)
        return fromPath;
    var candidates = [
        "/data/local/tmp/androidharness/com.androidharness.app/linux/bin/rizin",
        "/data/user/0/com.androidharness.app/files/linux/bin/rizin",
    ];
    return candidates.find(isExecutable);
};
exports.findRizin = findRizin;
/** Find the Ghidra installation root on an Android host.
 *
 * Ghidra is bundled with REA Android V7 as a headless ARM64 build. The
 * analyzeHeadless wrapper lives at <ghidra>/support/analyzeHeadless and the
 * native decompile binary lives at
 * <ghidra>/Ghidra/Features/Decompiler/os/linux_arm_64/decompile.
 */
var findGhidra = function () {
    var fromEnv = process.env.GHIDRA_HOME;
    if (fromEnv !== undefined && fromEnv.length > 0) {
        if ((0, node_path_1.isAbsolute)(fromEnv)) {
            try {
                (0, node_fs_1.accessSync)(fromEnv, node_fs_1.constants.F_OK | node_fs_1.constants.R_OK);
                return fromEnv;
            }
            catch (_a) {
                // Fall through to candidate search below.
            }
        }
    }
    var candidates = [
        "/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/ghidra/ghidra_11.0_DEV",
        "/data/user/0/com.androidharness.app/files/workspace/ghidra-install/ghidra_11.0_DEV",
        "/data/local/tmp/androidharness/com.androidharness.app/files/workspace/ghidra-install/ghidra_11.0_DEV",
    ];
    for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
        var candidate = candidates_1[_i];
        try {
            (0, node_fs_1.accessSync)((0, node_path_1.join)(candidate, "support", "analyzeHeadless"), node_fs_1.constants.F_OK | node_fs_1.constants.R_OK);
            return candidate;
        }
        catch (_b) {
            // Try next candidate.
        }
    }
    return undefined;
};
exports.findGhidra = findGhidra;
var androidToolchainSummary = function () { return ({
    apktoolJar: (0, exports.findApktoolJar)(),
    aapt2: (0, exports.findAapt2)(),
    jadxRoot: (0, exports.findJadxRoot)(),
    jadxJar: (0, exports.findJadxJar)(),
    rizin: (0, exports.findRizin)(),
}); };
exports.androidToolchainSummary = androidToolchainSummary;
var androidApktoolCommand = function () {
    var jar = (0, exports.findApktoolJar)();
    if (jar === undefined)
        return undefined;
    var java = process.env.JAVA_HOME
        ? "".concat(process.env.JAVA_HOME, "/bin/java")
        : "java";
    return "".concat(java, " -jar ").concat(jar);
};
exports.androidApktoolCommand = androidApktoolCommand;
