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
exports.registerBlaCommands = void 0;
var incur_1 = require("incur");
var bla_detect_js_1 = require("../bla-detect.js");
var bla_budget_js_1 = require("../bla-budget.js");
var bla_deobfuscate_js_1 = require("../bla-deobfuscate.js");
var bla_decanary_js_1 = require("../bla-decanary.js");
var bla_unseal_js_1 = require("../bla-unseal.js");
var bla_runtime_js_1 = require("../bla-runtime.js");
var registerBlaCommands = function (cli, logger) {
    // bla-detect: Detect BLA hardening signatures
    cli.command("bla-detect", {
        description: "Detect BLA (Budget Limiting / Anti-analysis) hardening signatures in a target",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the target file"),
        }),
        options: incur_1.z.object({
            sidecars: incur_1.z.string().optional().describe("Comma-separated sidecar file names"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var fs, content, sidecarFiles, result;
            var _c, _d;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("node:fs"); })];
                    case 1:
                        fs = _e.sent();
                        content = fs.readFileSync(args.path, "utf-8");
                        sidecarFiles = (_d = (_c = options.sidecars) === null || _c === void 0 ? void 0 : _c.split(",").map(function (s) { return s.trim(); })) !== null && _d !== void 0 ? _d : [];
                        result = (0, bla_detect_js_1.detectBla)({ content: content, path: args.path, sidecarFiles: sidecarFiles });
                        return [2 /*return*/, result];
                }
            });
        }); },
    });
    // bla-budget: Auto-raise budgets for BLA targets
    cli.command("bla-budget", {
        description: "Auto-raise REA analysis budgets when BLA hardening is detected",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the target file"),
        }),
        options: incur_1.z.object({
            confidence: incur_1.z.number().optional().default(0.4).describe("Confidence threshold for BLA detection"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var fs, content, detection, budget;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("node:fs"); })];
                    case 1:
                        fs = _c.sent();
                        content = fs.readFileSync(args.path, "utf-8");
                        detection = (0, bla_detect_js_1.detectBla)({ content: content, path: args.path });
                        budget = (0, bla_budget_js_1.autoRaiseBudget)(detection.confidence, options.confidence);
                        return [2 /*return*/, { detection: detection, budget: budget }];
                }
            });
        }); },
    });
    // bla-deobfuscate: Decrypt BLA-encrypted strings
    cli.command("bla-deobfuscate", {
        description: "Decrypt BLA-encrypted strings (AST Span XOR + keystream)",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the target file"),
        }),
        options: incur_1.z.object({
            key: incur_1.z.string().optional().describe("Hex decryption key"),
            nonce: incur_1.z.string().optional().default("00").describe("Hex nonce"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var fs, content, tokens, key, nonce, results;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("node:fs"); })];
                    case 1:
                        fs = _c.sent();
                        content = fs.readFileSync(args.path, "utf-8");
                        tokens = (0, bla_deobfuscate_js_1.extractEncryptedStrings)(content);
                        key = options.key ? Buffer.from(options.key, "hex") : new Uint8Array(0);
                        nonce = options.nonce ? Buffer.from(options.nonce, "hex") : new Uint8Array([0]);
                        results = tokens.map(function (token) {
                            var cipher = Buffer.from(token, "hex");
                            return (0, bla_deobfuscate_js_1.decryptBlaString)({ cipher: new Uint8Array(cipher) }, new Uint8Array(key), new Uint8Array(nonce));
                        });
                        return [2 /*return*/, { tokens: tokens, results: results }];
                }
            });
        }); },
    });
    // bla-decanary: Strip BLA canaries
    cli.command("bla-decanary", {
        description: "Strip BLA canaries, shadow state machines, and honey tokens from source",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the source file"),
        }),
        options: incur_1.z.object({
            output: incur_1.z.string().optional().describe("Output file path"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var fs, content, result;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("node:fs"); })];
                    case 1:
                        fs = _c.sent();
                        content = fs.readFileSync(args.path, "utf-8");
                        result = (0, bla_decanary_js_1.stripCanaries)(content);
                        if (options.output) {
                            fs.writeFileSync(options.output, result.cleaned);
                        }
                        return [2 /*return*/, result];
                }
            });
        }); },
    });
    // bla-unseal: Neutralize sidecar entanglement
    cli.command("bla-unseal", {
        description: "Detect SHA-256 seals, neutralize verification, handle sidecar files",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Path to the source file"),
        }),
        options: incur_1.z.object({
            sidecars: incur_1.z.string().optional().describe("Comma-separated sidecar file names"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var fs, content, sidecarFiles, result;
            var _c, _d;
            var args = _b.args, options = _b.options;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("node:fs"); })];
                    case 1:
                        fs = _e.sent();
                        content = fs.readFileSync(args.path, "utf-8");
                        sidecarFiles = (_d = (_c = options.sidecars) === null || _c === void 0 ? void 0 : _c.split(",").map(function (s) { return s.trim(); })) !== null && _d !== void 0 ? _d : [];
                        result = (0, bla_unseal_js_1.unseal)(content, sidecarFiles);
                        return [2 /*return*/, result];
                }
            });
        }); },
    });
    // bla-clean-env: Clean analysis environment
    cli.command("bla-clean-env", {
        description: "Clean analysis environment (hide Frida/CDP/Node Inspector, spoof process name)",
        options: incur_1.z.object({
            processName: incur_1.z.string().optional().default("python3").describe("Process name to spoof"),
            hideFrida: incur_1.z.boolean().optional().default(true).describe("Hide Frida env vars"),
            hideCdp: incur_1.z.boolean().optional().default(true).describe("Hide CDP env vars"),
            hideNodeInspector: incur_1.z.boolean().optional().default(true).describe("Hide Node Inspector env vars"),
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var result;
            var options = _b.options;
            return __generator(this, function (_c) {
                result = (0, bla_runtime_js_1.cleanEnvironment)({
                    processName: options.processName,
                    hideFrida: options.hideFrida,
                    hideCdp: options.hideCdp,
                    hideNodeInspector: options.hideNodeInspector,
                });
                return [2 /*return*/, result];
            });
        }); },
    });
};
exports.registerBlaCommands = registerBlaCommands;
