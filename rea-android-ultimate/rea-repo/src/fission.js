"use strict";
/**
 * Fission decompiler integration module.
 *
 * Provides Fission decompiler integration as an alternative to Ghidra.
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isFissionAvailable = isFissionAvailable;
exports.getDecompilerOptions = getDecompilerOptions;
exports.promptDecompilerChoice = promptDecompilerChoice;
exports.runFissionDecomp = runFissionDecomp;
var FISSION_HOME = "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android";
var FISSION_RESOURCE_ROOT = "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android/share/fission";
function isFissionAvailable() {
    var fs = require("node:fs");
    try {
        return require("node:fs").existsSync("".concat(FISSION_HOME, "/bin/fission_cli"));
    }
    catch (_a) {
        return false;
    }
}
function getDecompilerOptions() {
    var ghidraAvailable = true; // Ghidra is always available if setup completed
    var fissionAvailable = isFissionAvailable();
    return [
        {
            name: "Ghidra",
            description: "NSA's mature decompiler with Java-based analysis engine",
            pros: [
                "Mature, battle-tested decompiler (20+ years)",
                "Supports all major architectures (ARM64, x86, MIPS, PPC, etc.)",
                "Rich type recovery and symbol recovery",
                "Full GUI available on desktop",
                "Proven track record on complex binaries",
            ],
            cons: [
                "Requires JVM (Java 17) — heavier memory footprint",
                "Ghidra decompiler binary needs specific libc++_shared.so on Android",
                "Auto-analysis crashes on Android headless (requires -noanalysis workaround)",
                "Slower startup and analysis due to JVM warmup",
            ],
            available: ghidraAvailable,
        },
        {
            name: "Fission",
            description: "Rust-native, CLI-first decompiler with Ghidra SLEIGH specs",
            pros: [
                "Native Rust — no JVM overhead, faster startup",
                "Lower memory footprint (~180 MB RSS vs 512MB+ for Ghidra)",
                "Built-in semantic verification (emulator + solver)",
                "Native JSON output, MCP-native for AI agents",
                "Single binary + resources (~117 MB total)",
            ],
            cons: [
                "Pre-1.0 (pre-1.0, ~29 stars) — less mature",
                "No APK/DEX support (need JADX separately)",
                "Fewer architectures than Ghidra (core: ARM64, x86-64, ARM32, MIPS, PPC, RISC-V)",
                "SLEIGH specs must be bundled correctly (resource root required)",
                "Less mature type recovery and symbol recovery",
            ],
            available: fissionAvailable,
        },
    ];
}
function promptDecompilerChoice() {
    return __awaiter(this, void 0, void 0, function () {
        var options, available, defaultChoice;
        return __generator(this, function (_a) {
            options = getDecompilerOptions();
            console.log("\n╔════════════════════════════════════════════════════════════╗");
            console.log("║          Choose Decompiler for Native Binary                 ║");
            console.log("╚════════════════════════════════════════════════════════════╝\n");
            options.forEach(function (opt, i) {
                var status = opt.available ? "✅ Available" : "❌ Unavailable";
                console.log("".concat(i + 1, ". ").concat(opt.name, " \u2014 ").concat(status));
                console.log("   ".concat(opt.description, "\n"));
                console.log("   Pros:");
                opt.pros.forEach(function (p) { return console.log("     + ".concat(p)); });
                console.log("   Cons:");
                opt.cons.forEach(function (c) { return console.log("     - ".concat(c)); });
                console.log("");
            });
            available = options.filter(function (o) { return o.available; });
            defaultChoice = available.find(function (o) { return o.name === "Ghidra"; }) || available[0];
            return [2 /*return*/, {
                    selected: defaultChoice.name.toLowerCase(),
                    reason: "Defaulting to ".concat(defaultChoice.name, " (").concat(defaultChoice.available ? "available" : "unavailable", ")"),
                }];
        });
    });
}
function runFissionDecomp(config) {
    return __awaiter(this, void 0, void 0, function () {
        var spawn, fs, binaryName, outputPath, args, timeout;
        return __generator(this, function (_a) {
            spawn = require("node:child_process").spawn;
            fs = require("node:fs");
            if (!fs.existsSync(config.binaryPath)) {
                return [2 /*return*/, { success: false, error: "Binary not found: ".concat(config.binaryPath) }];
            }
            if (!config.resourceRoot || !require("node:fs").existsSync(config.resourceRoot)) {
                return [2 /*return*/, { success: false, error: "Fission resource root not found. Run setup first." }];
            }
            binaryName = config.binaryPath.split("/").pop() || "binary";
            outputPath = config.functionAddress
                ? "/tmp/fission_decomp_".concat(Date.now(), ".txt")
                : "/tmp/fission_decomp_".concat(binaryName, "_").concat(Date.now(), ".txt");
            args = [
                "--resource-root",
                config.resourceRoot,
                "decomp",
                config.binaryPath,
            ];
            if (config.functionAddress) {
                args.push("--addr", config.functionAddress);
            }
            else if (config.decompileAll) {
                args.push("--all");
            }
            else {
                // Default: try to decompile entry point or first function
                args.push("--all");
            }
            timeout = config.timeoutMs || 300000;
            return [2 /*return*/, new Promise(function (resolve) {
                    var child = spawn("".concat(FISSION_HOME, "/bin/fission_cli"), args, {
                        timeout: config.timeoutMs || 300000,
                        env: __assign(__assign({}, process.env), { FISSION_RESOURCE_ROOT: config.resourceRoot }),
                    });
                    var stdout = "";
                    var stderr = "";
                    child.stdout.on("data", function (data) { return (stdout += data.toString()); });
                    child.stderr.on("data", function (data) { return (stderr += data.toString()); });
                    child.on("close", function (code) {
                        if (code === 0 && stdout.trim()) {
                            var funcCount = (stdout.match(/^Function:|^=====/gm) || []).length;
                            resolve({ success: true, output: stdout, functionsFound: funcCount });
                        }
                        else {
                            resolve({ success: false, error: stderr || "Exit code ".concat(code) });
                        }
                    });
                    child.on("error", function (err) {
                        resolve({ success: false, error: err.message });
                    });
                })];
        });
    });
}
exports.default = {
    isFissionAvailable: isFissionAvailable,
    getDecompilerOptions: getDecompilerOptions,
    promptDecompilerChoice: promptDecompilerChoice,
    runFissionDecomp: runFissionDecomp,
};
