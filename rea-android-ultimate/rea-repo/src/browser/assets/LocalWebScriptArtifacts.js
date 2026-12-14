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
var _LocalWebScriptArtifacts_instances, _LocalWebScriptArtifacts_load;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalWebScriptArtifacts = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../../artifacts/ArtifactResourceScope.js");
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var ArtifactPaths_js_1 = require("../../artifacts/ArtifactPaths.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var webScriptExport_js_1 = require("../../domain/webScriptExport.js");
var WebArtifactReads_js_1 = require("./WebArtifactReads.js");
/** Read one digest-verified captured source under the manifest's current location. */
var LocalWebScriptArtifacts = /** @class */ (function () {
    function LocalWebScriptArtifacts(operation, resources) {
        if (resources === void 0) { resources = new ArtifactResourceScope_js_1.ArtifactResourceScope(); }
        _LocalWebScriptArtifacts_instances.add(this);
        this.operation = operation;
        this.resources = resources;
    }
    LocalWebScriptArtifacts.prototype.close = function () {
        return this.resources.close();
    };
    /** Read the selected source; relocated exports retain their reported original root. */
    LocalWebScriptArtifacts.prototype.load = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.resources.run(function () { return __classPrivateFieldGet(_this, _LocalWebScriptArtifacts_instances, "m", _LocalWebScriptArtifacts_load).call(_this, input, options); })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        cause_1 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)((0, WebArtifactReads_js_1.webArtifactReadError)(cause_1, {
                                operation: this.operation,
                                field: ["manifest_path"],
                                targetPath: input.manifest_path,
                                callerSelected: true,
                            }, options === null || options === void 0 ? void 0 : options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return LocalWebScriptArtifacts;
}());
exports.LocalWebScriptArtifacts = LocalWebScriptArtifacts;
_LocalWebScriptArtifacts_instances = new WeakSet(), _LocalWebScriptArtifacts_load = function _LocalWebScriptArtifacts_load(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var field, targetPath, callerSelected, manifestBytes, manifest, selected, portable, root, sourcePath, sourceBytes, source, cause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    field = ["manifest_path"];
                    targetPath = input.manifest_path;
                    callerSelected = true;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 6, , 7]);
                    return [4 /*yield*/, (0, WebArtifactReads_js_1.readWebArtifactJson)(input.manifest_path, 32 * 1024 * 1024, options === null || options === void 0 ? void 0 : options.signal, this.resources)];
                case 2:
                    manifestBytes = _a.sent();
                    manifest = webScriptExport_js_1.webScriptExportManifestSchema.parse(manifestBytes.value);
                    field = ["script_index"];
                    selected = manifest.scripts[input.script_index];
                    if (selected === undefined)
                        throw new WebArtifactReads_js_1.WebArtifactFormatFailure("No script at index ".concat(String(input.script_index), "; manifest contains ").concat(String(manifest.scripts.length), " scripts."));
                    if (selected.content.state !== "exported")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("web-module-artifacts", this.operation, "selected_source_unavailable", {
                                userMessage: "Selected script ".concat(String(input.script_index), " has unavailable source bytes (").concat(selected.content.reason, "): ").concat(selected.content.message, " Capture source bytes before tracing this script."),
                            }))];
                    portable = (0, ArtifactPaths_js_1.normalizeArtifactPath)(selected.content.relative_path);
                    if (portable !== selected.content.relative_path)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Selected source path changes during normalization: ".concat(selected.content.relative_path));
                    if (process.platform === "win32" && portable.includes("\\"))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Windows source path cannot contain backslashes as literal name characters: ".concat(JSON.stringify(portable)));
                    root = (0, node_path_1.resolve)((0, node_path_1.dirname)(input.manifest_path));
                    sourcePath = (0, node_path_1.join)(root, "files", portable);
                    targetPath = sourcePath;
                    callerSelected = false;
                    return [4 /*yield*/, assertContained(root, sourcePath)];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(sourcePath, 16 * 1024 * 1024, options === null || options === void 0 ? void 0 : options.signal, undefined, this.resources)];
                case 4:
                    sourceBytes = _a.sent();
                    return [4 /*yield*/, assertContained(root, sourcePath)];
                case 5:
                    _a.sent();
                    if (sourceBytes.sha256 !== selected.content.sha256 ||
                        sourceBytes.bytes.length !== selected.content.bytes)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Selected source identity mismatch: ".concat(sourcePath, "; expected sha256=").concat(selected.content.sha256, ", bytes=").concat(String(selected.content.bytes), "; observed sha256=").concat(sourceBytes.sha256, ", bytes=").concat(String(sourceBytes.bytes.length), "."), undefined, {
                            logicalPath: selected.content.relative_path,
                            declaredSha256: selected.content.sha256,
                            calculatedSha256: sourceBytes.sha256,
                            unpacked: false,
                        });
                    source = (0, WebArtifactReads_js_1.decodeWebArtifact)(sourceBytes.bytes);
                    return [2 /*return*/, (0, result_js_1.ok)({
                            manifest: manifest,
                            manifestFile: {
                                path: input.manifest_path,
                                sha256: manifestBytes.sha256,
                                bytes: manifestBytes.bytes.length,
                            },
                            sourceFile: {
                                path: sourcePath,
                                sha256: sourceBytes.sha256,
                                bytes: sourceBytes.bytes.length,
                            },
                            source: source,
                        })];
                case 6:
                    cause_2 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)((0, WebArtifactReads_js_1.webArtifactReadError)(cause_2, { operation: this.operation, field: field, targetPath: targetPath, callerSelected: callerSelected }, options === null || options === void 0 ? void 0 : options.signal))];
                case 7: return [2 /*return*/];
            }
        });
    });
};
var assertContained = function (root, path) { return __awaiter(void 0, void 0, void 0, function () {
    var canonicalRoot, canonicalFile, fromRoot, directory, stat, parent_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.realpath)(root)];
            case 1:
                canonicalRoot = _a.sent();
                return [4 /*yield*/, (0, promises_1.realpath)(path)];
            case 2:
                canonicalFile = _a.sent();
                fromRoot = (0, node_path_1.relative)(canonicalRoot, canonicalFile);
                if (fromRoot === ".." ||
                    fromRoot.startsWith("..".concat(node_path_1.sep)) ||
                    (0, node_path_1.isAbsolute)(fromRoot))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Selected source escapes its manifest directory: ".concat(path));
                directory = (0, node_path_1.dirname)(path);
                _a.label = 3;
            case 3:
                if (!(directory !== root)) return [3 /*break*/, 5];
                return [4 /*yield*/, (0, promises_1.lstat)(directory)];
            case 4:
                stat = _a.sent();
                if (!stat.isDirectory() || stat.isSymbolicLink())
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Selected source directory is a symlink or not a directory: ".concat(directory));
                parent_1 = (0, node_path_1.dirname)(directory);
                if (parent_1 === directory)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Selected source has no containing manifest directory.");
                directory = parent_1;
                return [3 /*break*/, 3];
            case 5: return [2 /*return*/];
        }
    });
}); };
