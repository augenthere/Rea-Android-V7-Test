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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _KunaProjectReader_instances, _KunaProjectReader_blocks, _KunaProjectReader_assembly, _KunaProjectReader_index;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaProjectReader = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var KunaProjectFiles_js_1 = require("./KunaProjectFiles.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
var KunaLimits_js_1 = require("./KunaLimits.js");
var KunaUnavailable_js_1 = require("./KunaUnavailable.js");
var readSpan = function (operation, path, offset, length) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, buffer, bytesRead;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (length > KunaLimits_js_1.KUNA_FUNCTION_TEXT_BYTES)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "capacity", "Kuna's function text exceeds the buffered source-facet capacity; the complete export remains accessible locally.", {
                            limit_bytes: KunaLimits_js_1.KUNA_FUNCTION_TEXT_BYTES,
                            requested_bytes: length,
                            file: path,
                            byte_offset: offset,
                        }))];
                return [4 /*yield*/, (0, promises_1.open)(path, "r")];
            case 1:
                handle = _a.sent();
                _a.label = 2;
            case 2:
                _a.trys.push([2, , 4, 6]);
                buffer = Buffer.alloc(length);
                return [4 /*yield*/, handle.read(buffer, 0, length, offset)];
            case 3:
                bytesRead = (_a.sent()).bytesRead;
                if (bytesRead !== length)
                    throw new Error("".concat(path, " is shorter than its recorded span"));
                return [2 /*return*/, (0, result_js_1.ok)(buffer.toString("utf8"))];
            case 4: return [4 /*yield*/, handle.close()];
            case 5:
                _a.sent();
                return [7 /*endfinally*/];
            case 6: return [2 /*return*/];
        }
    });
}); };
/** One immutable export owns both its text ranges and its parsed label indexes. */
var KunaProjectReader = /** @class */ (function () {
    function KunaProjectReader(project, lifetime) {
        _KunaProjectReader_instances.add(this);
        this.project = project;
        this.lifetime = lifetime;
        _KunaProjectReader_blocks.set(this, void 0);
        _KunaProjectReader_assembly.set(this, void 0);
    }
    KunaProjectReader.prototype.pseudocode = function (address, operation) {
        return __awaiter(this, void 0, void 0, function () {
            var block, files, text;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        __classPrivateFieldSet(this, _KunaProjectReader_blocks, (_a = __classPrivateFieldGet(this, _KunaProjectReader_blocks, "f")) !== null && _a !== void 0 ? _a : new Map(this.project.functions.map(function (block) { return [block.address, block]; })), "f");
                        block = __classPrivateFieldGet(this, _KunaProjectReader_blocks, "f").get(address);
                        if (block === undefined)
                            return [2 /*return*/, (0, result_js_1.ok)({
                                    result: null,
                                    limitations: [
                                        "Kuna's export decompiles code entries only; this inventory entry, such as an import slot, has no body.",
                                    ],
                                })];
                        files = [
                            {
                                facet: "pseudocode",
                                path: this.project.manifest.files.c.path,
                                byteOffset: block.cOffset,
                                byteLength: block.cLength,
                            },
                        ];
                        if (block.error !== null)
                            return [2 /*return*/, (0, result_js_1.ok)({
                                    result: null,
                                    files: files,
                                    limitations: ["Kuna could not decompile this function: ".concat(block.error)],
                                })];
                        return [4 /*yield*/, readSpan(operation, (0, node_path_1.join)(this.project.directory, this.project.manifest.files.c.path), block.cOffset, block.cLength)];
                    case 1:
                        text = _b.sent();
                        if (!text.ok)
                            return [2 /*return*/, text];
                        return [2 /*return*/, (0, result_js_1.ok)({
                                result: text.value
                                    .slice(text.value.indexOf("\n") + 1)
                                    .replace(/\n+$/u, ""),
                                files: files,
                                limitations: [],
                            })];
                }
            });
        });
    };
    KunaProjectReader.prototype.assembly = function (address, operation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var index, span, text;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectReader_instances, "m", _KunaProjectReader_index).call(this, operation, signal)];
                    case 1:
                        index = _a.sent();
                        if (!index.ok)
                            return [2 /*return*/, index];
                        span = index.value.code.get(address);
                        if (span === undefined)
                            return [2 /*return*/, (0, result_js_1.err)((0, KunaUnavailable_js_1.kunaUnavailable)(operation, "Kuna's export lists no code at ".concat(address, "; import slots and data entries have no listing.")))];
                        return [4 /*yield*/, readSpan(operation, (0, node_path_1.join)(this.project.directory, this.project.manifest.files.asm.path), span.offset, span.length)];
                    case 2:
                        text = _a.sent();
                        if (!text.ok)
                            return [2 /*return*/, text];
                        return [2 /*return*/, (0, result_js_1.ok)({
                                result: text.value.replace(/\n+$/u, ""),
                                files: [
                                    {
                                        facet: "assembly",
                                        path: this.project.manifest.files.asm.path,
                                        byteOffset: span.offset,
                                        byteLength: span.length,
                                    },
                                ],
                                limitations: [],
                            })];
                }
            });
        });
    };
    KunaProjectReader.prototype.dataName = function (address, operation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var index;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _KunaProjectReader_instances, "m", _KunaProjectReader_index).call(this, operation, signal)];
                    case 1:
                        index = _b.sent();
                        return [2 /*return*/, index.ok ? (0, result_js_1.ok)((_a = index.value.data.get(address)) !== null && _a !== void 0 ? _a : null) : index];
                }
            });
        });
    };
    return KunaProjectReader;
}());
exports.KunaProjectReader = KunaProjectReader;
_KunaProjectReader_blocks = new WeakMap(), _KunaProjectReader_assembly = new WeakMap(), _KunaProjectReader_instances = new WeakSet(), _KunaProjectReader_index = function _KunaProjectReader_index(operation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var index;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    __classPrivateFieldSet(this, _KunaProjectReader_assembly, (_a = __classPrivateFieldGet(this, _KunaProjectReader_assembly, "f")) !== null && _a !== void 0 ? _a : this.lifetime.own((0, KunaProjectFiles_js_1.scanKunaAssembly)((0, node_fs_1.createReadStream)((0, node_path_1.join)(this.project.directory, this.project.manifest.files.asm.path), { signal: this.lifetime.signal }))), "f");
                    return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(__classPrivateFieldGet(this, _KunaProjectReader_assembly, "f"), signal)];
                case 1:
                    index = _b.sent();
                    if (index === AbortablePromise_js_1.ABORTED)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [2 /*return*/, index.ok
                            ? index
                            : (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, {
                                userMessage: "Kuna's .asm cannot be indexed: ".concat(index.error),
                            }))];
            }
        });
    });
};
