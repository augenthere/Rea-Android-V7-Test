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
var _FilesystemTreeView_instances, _FilesystemTreeView_entries, _FilesystemTreeView_images, _FilesystemTreeView_identities, _FilesystemTreeView_readEntry;
Object.defineProperty(exports, "__esModule", { value: true });
exports.traceDylibResolution = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var dyldPaths_js_1 = require("../../domain/apple/dyldPaths.js");
var dylibResolution_js_1 = require("../../domain/apple/dylibResolution.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var DirectoryArtifactReader_js_1 = require("../DirectoryArtifactReader.js");
var OrderedReads_js_1 = require("../OrderedReads.js");
var DylibFileAccess_js_1 = require("./DylibFileAccess.js");
var ArtifactResourceScope_js_1 = require("../ArtifactResourceScope.js");
var ArtifactFileOperation_js_1 = require("../ArtifactFileOperation.js");
var OPERATION = "trace_dylib_resolution";
/** Concurrent four-byte magic reads while enumerating bundle roots. */
var MAGIC_READ_CONCURRENCY = 8;
/** Lazily probed, symlink-preserving view of one analyzed directory. */
var FilesystemTreeView = /** @class */ (function () {
    function FilesystemTreeView(root, files, signal) {
        _FilesystemTreeView_instances.add(this);
        this.root = root;
        this.files = files;
        this.signal = signal;
        _FilesystemTreeView_entries.set(this, new Map());
        _FilesystemTreeView_images.set(this, new Map());
        _FilesystemTreeView_identities.set(this, new Map());
    }
    FilesystemTreeView.prototype.entry = function (path) {
        var cached = __classPrivateFieldGet(this, _FilesystemTreeView_entries, "f").get(path);
        if (cached !== undefined)
            return cached;
        var pending = __classPrivateFieldGet(this, _FilesystemTreeView_instances, "m", _FilesystemTreeView_readEntry).call(this, path);
        __classPrivateFieldGet(this, _FilesystemTreeView_entries, "f").set(path, pending);
        return pending;
    };
    FilesystemTreeView.prototype.image = function (path) {
        var _this = this;
        var cached = __classPrivateFieldGet(this, _FilesystemTreeView_images, "f").get(path);
        if (cached !== undefined)
            return cached;
        var pending = this.files
            .image((0, node_path_1.join)(this.root, path))
            .then(function (_a) {
            var facts = _a.facts, identity = _a.identity;
            __classPrivateFieldGet(_this, _FilesystemTreeView_identities, "f").set(path, identity);
            return facts;
        });
        __classPrivateFieldGet(this, _FilesystemTreeView_images, "f").set(path, pending);
        return pending;
    };
    /** Identity of the file whose header bytes `image()` parsed. */
    FilesystemTreeView.prototype.identity = function (path) {
        return __classPrivateFieldGet(this, _FilesystemTreeView_identities, "f").get(path);
    };
    return FilesystemTreeView;
}());
_FilesystemTreeView_entries = new WeakMap(), _FilesystemTreeView_images = new WeakMap(), _FilesystemTreeView_identities = new WeakMap(), _FilesystemTreeView_instances = new WeakSet(), _FilesystemTreeView_readEntry = function _FilesystemTreeView_readEntry(path) {
    return __awaiter(this, void 0, void 0, function () {
        var absolute, metadata, cause_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(this.signal);
                    absolute = (0, node_path_1.join)(this.root, path);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 5, , 6]);
                    return [4 /*yield*/, (0, promises_1.lstat)(absolute)];
                case 2:
                    metadata = _b.sent();
                    if (!metadata.isSymbolicLink()) return [3 /*break*/, 4];
                    _a = { kind: "symlink" };
                    return [4 /*yield*/, (0, promises_1.readlink)(absolute)];
                case 3: return [2 /*return*/, (_a.target = _b.sent(), _a)];
                case 4:
                    if (metadata.isDirectory())
                        return [2 /*return*/, { kind: "directory" }];
                    return [2 /*return*/, metadata.isFile() ? { kind: "file" } : undefined];
                case 5:
                    cause_1 = _b.sent();
                    if (missing(cause_1))
                        return [2 /*return*/, undefined];
                    throw cause_1;
                case 6: return [2 /*return*/];
            }
        });
    });
};
/** Resolve dyld load paths for the active Mach-O or every executable in its bundle. */
var traceDylibResolution = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var parsed, resources;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                parsed = dylibResolution_js_1.dylibResolutionInputSchema.safeParse(options.parameters);
                if (!parsed.success)
                    throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: parsed.error }, (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, options.parameters));
                resources = (_a = options.resourceScope) !== null && _a !== void 0 ? _a : new ArtifactResourceScope_js_1.ArtifactResourceScope();
                return [4 /*yield*/, resources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                        var root, files, target, _a, _b, view, _c, requested, unclassified, _d, _e, roots, trace, digests_1, _i, _f, path, _g, _h, _j, targetDigest, _k, cause_2;
                        var _l;
                        return __generator(this, function (_m) {
                            switch (_m.label) {
                                case 0:
                                    root = options.rootPath;
                                    _m.label = 1;
                                case 1:
                                    _m.trys.push([1, 18, , 19]);
                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                    return [4 /*yield*/, (0, promises_1.realpath)(options.rootPath)];
                                case 2:
                                    root = _m.sent();
                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                    files = new DylibFileAccess_js_1.DylibFileAccess(resources, root, options.signal);
                                    _a = node_path_1.relative;
                                    _b = [root];
                                    return [4 /*yield*/, (0, promises_1.realpath)(options.targetPath)];
                                case 3:
                                    target = _a.apply(void 0, _b.concat([_m.sent()]))
                                        .split(node_path_1.sep)
                                        .join("/");
                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                    view = new FilesystemTreeView(root, files, options.signal);
                                    if (!(parsed.data.roots !== undefined)) return [3 /*break*/, 4];
                                    _d = { roots: parsed.data.roots, unclassified: [] };
                                    return [3 /*break*/, 8];
                                case 4:
                                    if (!options.enumerateRoots) return [3 /*break*/, 6];
                                    return [4 /*yield*/, executableRoots(root, view, files, options.signal)];
                                case 5:
                                    _e = _m.sent();
                                    return [3 /*break*/, 7];
                                case 6:
                                    _e = { roots: [target], unclassified: [] };
                                    _m.label = 7;
                                case 7:
                                    _d = _e;
                                    _m.label = 8;
                                case 8:
                                    _c = _d, requested = _c.roots, unclassified = _c.unclassified;
                                    return [4 /*yield*/, requireMachoRoots(view, requested, parsed.data.roots !== undefined)];
                                case 9:
                                    roots = _m.sent();
                                    return [4 /*yield*/, (0, dylibResolution_js_1.traceDylibLoading)(view, __assign(__assign({ roots: roots, unclassified: unclassified }, (parsed.data.architecture === undefined
                                            ? {}
                                            : { architecture: parsed.data.architecture })), (options.signal === undefined ? {} : { signal: options.signal })))];
                                case 10:
                                    trace = _m.sent();
                                    digests_1 = new Map();
                                    _i = 0, _f = trace.images;
                                    _m.label = 11;
                                case 11:
                                    if (!(_i < _f.length)) return [3 /*break*/, 14];
                                    path = _f[_i].path;
                                    _h = (_g = digests_1).set;
                                    _j = [path];
                                    return [4 /*yield*/, files.sha256((0, node_path_1.join)(root, path), view.identity(path))];
                                case 12:
                                    _h.apply(_g, _j.concat([_m.sent()]));
                                    _m.label = 13;
                                case 13:
                                    _i++;
                                    return [3 /*break*/, 11];
                                case 14:
                                    if (!((_l = digests_1.get(target)) !== null && _l !== void 0)) return [3 /*break*/, 15];
                                    _k = _l;
                                    return [3 /*break*/, 17];
                                case 15: return [4 /*yield*/, files.sha256((0, node_path_1.join)(root, target), undefined)];
                                case 16:
                                    _k = (_m.sent());
                                    _m.label = 17;
                                case 17:
                                    targetDigest = _k;
                                    if (targetDigest !== options.targetSha256)
                                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Active target digest changed: expected ".concat(options.targetSha256, ", observed ").concat(targetDigest));
                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                    return [2 /*return*/, dylibResolution_js_1.dylibResolutionResultSchema.parse(__assign(__assign({}, trace), { root_path: options.rootPath, target_sha256: options.targetSha256, images: trace.images.map(function (image) { return (__assign(__assign({}, image), { sha256: digests_1.get(image.path) })); }) }))];
                                case 18:
                                    cause_2 = _m.sent();
                                    throw (0, DylibFileAccess_js_1.classifyDylibReadFailure)(root, cause_2);
                                case 19: return [2 /*return*/];
                            }
                        });
                    }); })];
            case 1: return [2 /*return*/, _b.sent()];
        }
    });
}); };
exports.traceDylibResolution = traceDylibResolution;
/**
 * Every Mach-O in the bundle with an executable slice is its own process root.
 * Mach-O files that do not parse are returned separately: whether they are
 * executables is unknown, so they make coverage partial instead of vanishing.
 */
var executableRoots = function (root, view, files, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var roots, unclassified;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                roots = [];
                unclassified = [];
                // Bundles hold tens of thousands of files and few Mach-O images, so the
                // magic reads overlap the walk while results are classified in walk order.
                return [4 /*yield*/, (0, OrderedReads_js_1.consumeWithOrderedReads)(new DirectoryArtifactReader_js_1.DirectoryArtifactReader(root).entries(signal), MAGIC_READ_CONCURRENCY, function (entry) {
                        return entry.kind === "file" ? files.startsWithMachoMagic(entry) : undefined;
                    }, function (entry, macho) { return __awaiter(void 0, void 0, void 0, function () {
                        var facts;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    if (!macho)
                                        return [2 /*return*/];
                                    return [4 /*yield*/, view.image(entry.path)];
                                case 1:
                                    facts = _a.sent();
                                    if (facts.status === "malformed" || facts.status === "unsupported")
                                        unclassified.push(entry.path);
                                    else if (facts.status === "parsed" &&
                                        facts.slices.some(function (_a) {
                                            var type = _a.file_type;
                                            return type === "execute";
                                        }))
                                        roots.push(entry.path);
                                    return [2 /*return*/];
                            }
                        });
                    }); })];
            case 1:
                // Bundles hold tens of thousands of files and few Mach-O images, so the
                // magic reads overlap the walk while results are classified in walk order.
                _a.sent();
                return [2 /*return*/, {
                        roots: roots.sort(compare),
                        unclassified: unclassified.sort(compare),
                    }];
        }
    });
}); };
var compare = function (left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
};
/**
 * Resolve each root segment by segment, as dependency candidates are, so a
 * symlink in an intermediate directory cannot lead outside the analyzed root.
 * A root the caller selected that fails is an input error on that root; a
 * root REA derived itself keeps reporting an artifact failure.
 */
var requireMachoRoots = function (view, roots, callerSelected) { return __awaiter(void 0, void 0, void 0, function () {
    var resolved, _loop_1, _i, _a, _b, index, path;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                resolved = [];
                _loop_1 = function (index, path) {
                    var reject, lookup;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                reject = function (reason, message) {
                                    return callerSelected
                                        ? new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                            { path: ["roots", index], reason: "invalid_value", message: message },
                                        ])
                                        : new ArtifactReader_js_1.ArtifactReaderFailure(reason, message);
                                };
                                return [4 /*yield*/, (0, dyldPaths_js_1.resolveTreePath)(view, path)];
                            case 1:
                                lookup = _d.sent();
                                if (lookup.kind === "escapes")
                                    throw reject("path", "Root ".concat(path, " resolves outside the analyzed root"));
                                if (lookup.kind !== "file")
                                    throw reject("path", "Root ".concat(path, " is not a regular file in the analyzed root"));
                                return [4 /*yield*/, view.image(lookup.path)];
                            case 2:
                                if ((_d.sent()).status === "not-mach-o")
                                    throw reject("format", "Root ".concat(path, " is not a Mach-O image"));
                                if (!resolved.includes(lookup.path))
                                    resolved.push(lookup.path);
                                return [2 /*return*/];
                        }
                    });
                };
                _i = 0, _a = roots.entries();
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                _b = _a[_i], index = _b[0], path = _b[1];
                return [5 /*yield**/, _loop_1(index, path)];
            case 2:
                _c.sent();
                _c.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, resolved];
        }
    });
}); };
var missing = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        (cause.code === "ENOENT" || cause.code === "ENOTDIR");
};
