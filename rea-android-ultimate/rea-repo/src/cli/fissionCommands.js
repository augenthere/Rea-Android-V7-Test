"use strict";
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
exports.registerFissionCommands = void 0;
var incur_1 = require("incur");
var fission_js_1 = require("../fission.js");
var registerFissionCommands = function (cli, logger) {
    // fission-available: Check if Fission is available
    cli.command("fission-available", {
        description: "Check if Fission decompiler is available",
        run: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, { available: (0, fission_js_1.isFissionAvailable)() }];
            });
        }); },
    });
    // fission-info: Show decompiler options
    cli.command("fission-info", {
        description: "Show available decompilers (Ghidra vs Fission) with pros/cons",
        run: function () { return __awaiter(void 0, void 0, void 0, function () {
            var options;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../fission.js"); }).then(function (m) { return m.getDecompilerOptions(); })];
                    case 1:
                        options = _a.sent();
                        return [2 /*return*/, { options: options }];
                }
            });
        }); },
    });
    // fission-decomp: Decompile using Fission
    cli.command("fission-decomp", {
        description: "Decompile native binary using Fission",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the native binary"),
        }),
        options: incur_1.z.object({
            addr: incur_1.z.string().optional().describe("Function address to decompile (hex)"),
            all: incur_1.z.boolean().optional().default(false).describe("Decompile all functions"),
            timeout: incur_1.z.number().optional().default(300000).describe("Timeout in ms"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var resourceRoot, result;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!require("node:fs").existsSync(args.path)) {
                            throw new Error("Binary not found: ".concat(args.path));
                        }
                        resourceRoot = "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android/share/fission";
                        if (!require("node:fs").existsSync(resourceRoot)) {
                            throw new Error("Fission resources not found. Run setup first.");
                        }
                        return [4 /*yield*/, (0, fission_js_1.runFissionDecomp)({
                                binaryPath: args.path,
                                resourceRoot: resourceRoot,
                                functionAddress: options.addr,
                                decompileAll: options.all,
                                timeoutMs: options.timeout,
                            })];
                    case 1:
                        result = _c.sent();
                        return [2 /*return*/, result];
                }
            });
        }); },
    });
    // fission-choose: Interactive decompiler selection
    cli.command("fission-choose", {
        description: "Interactive decompiler selection (Ghidra vs Fission)",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the native binary"),
        }),
        options: incur_1.z.object({
            addr: incur_1.z.string().optional().describe("Function address to decompile (hex)"),
            all: incur_1.z.boolean().optional().default(false).describe("Decompile all functions"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var options, available, ghidra, choice;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../fission.js"); }).then(function (m) { return m.getDecompilerOptions(); })];
                    case 1:
                        options = _c.sent();
                        console.log("\n╔════════════════════════════════════════════════════════════╗");
                        console.log("║          Choose Decompiler for Native Binary                 ║");
                        console.log("╚════════════════════════════════════════════════════════════╝\n");
                        available = options.filter(function (o) { return o.available; });
                        if (available.length === 0) {
                            console.log("No decompilers available!");
                            return [2 /*return*/, { error: "No decompilers available" }];
                        }
                        console.log("Available decompilers:\n");
                        available.forEach(function (opt, i) {
                            console.log("".concat(i + 1, ". ").concat(opt.name, " \u2014 ").concat(opt.description));
                            console.log("   Pros:");
                            opt.pros.forEach(function (p) { return console.log("     + ".concat(p)); });
                            console.log("   Cons:");
                            opt.cons.forEach(function (c) { return console.log("     - ".concat(c)); });
                            console.log("");
                        });
                        ghidra = options.find(function (o) { return o.name === "Ghidra"; });
                        choice = available.find(function (o) { return o.name === "Ghidra"; }) || available[0];
                        console.log("Auto-selecting: ".concat(choice.name, " (use REA CLI for interactive selection)"));
                        return [2 /*return*/, { selected: choice.name.toLowerCase(), reason: "Auto-selected ".concat(choice.name) }];
                }
            });
        }); },
    });
    // fission-decomp-all: Decompile all functions with Fission
    cli.command("fission-decomp-all", {
        description: "Decompile all functions in a binary using Fission",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the native binary"),
        }),
        options: incur_1.z.object({
            timeout: incur_1.z.number().optional().default(600000).describe("Timeout in ms"),
            output: incur_1.z.string().optional().describe("Output file path"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var result, fs;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../fission.js"); })];
                    case 1: return [4 /*yield*/, (_c.sent()).runFissionDecomp({
                            binaryPath: args.path,
                            resourceRoot: "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android/share/fission",
                            decompileAll: true,
                            timeoutMs: options.timeout,
                        })];
                    case 2:
                        result = _c.sent();
                        if (!(options.output && result.success && result.output)) return [3 /*break*/, 4];
                        return [4 /*yield*/, Promise.resolve().then(function () { return require("node:fs"); })];
                    case 3:
                        fs = _c.sent();
                        fs.writeFileSync(options.output, result.output);
                        _c.label = 4;
                    case 4: return [2 /*return*/, result];
                }
            });
        }); },
    });
};
exports.registerFissionCommands = registerFissionCommands;
