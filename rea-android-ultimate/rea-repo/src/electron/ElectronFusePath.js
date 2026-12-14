"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.resolveElectronFuseTarget = exports.ElectronFusePathFailure = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var localPath_js_1 = require("../domain/localPath.js");
var FRAMEWORK_NAME = "Electron Framework.framework";
var BINARY_NAME = "Electron Framework";
var MAX_SYMLINK_HOPS = 32;
/** A selected path is not an admitted Electron bundle or regular file. */
var ElectronFusePathFailure = /** @class */ (function (_super) {
    __extends(ElectronFusePathFailure, _super);
    function ElectronFusePathFailure(reason, message) {
        var _this = _super.call(this, message) || this;
        _this.reason = reason;
        _this.name = "ElectronFusePathFailure";
        return _this;
    }
    return ElectronFusePathFailure;
}(Error));
exports.ElectronFusePathFailure = ElectronFusePathFailure;
/**
 * Admit a regular executable, a macOS app bundle, or an Electron Framework
 * binary reached through `Versions/Current` without leaving the framework.
 */
var resolveElectronFuseTarget = function (selectedPath, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var metadata, file, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, (0, promises_1.lstat)(selectedPath, { bigint: true })];
            case 1:
                metadata = _b.sent();
                if (!metadata.isSymbolicLink()) return [3 /*break*/, 3];
                return [4 /*yield*/, resolveFrameworkSymlink(selectedPath, signal)];
            case 2:
                file = _b.sent();
                return [3 /*break*/, 10];
            case 3:
                if (!metadata.isFile()) return [3 /*break*/, 7];
                if (!(frameworkRootOf(selectedPath) === null)) return [3 /*break*/, 4];
                _a = { path: selectedPath, metadata: metadata, nodes: [] };
                return [3 /*break*/, 6];
            case 4: return [4 /*yield*/, resolveFrameworkSymlink(selectedPath, signal)];
            case 5:
                _a = _b.sent();
                _b.label = 6;
            case 6:
                file = _a;
                return [3 /*break*/, 10];
            case 7:
                if (!metadata.isDirectory()) return [3 /*break*/, 9];
                return [4 /*yield*/, resolveBundleBinary(selectedPath, signal)];
            case 8:
                file = _b.sent();
                file = __assign(__assign({}, file), { nodes: __spreadArray([{ path: selectedPath, metadata: metadata }], file.nodes, true) });
                return [3 /*break*/, 10];
            case 9: throw new ElectronFusePathFailure("invalid_format", "Expected a regular file or Electron app bundle: ".concat(selectedPath));
            case 10: return [2 /*return*/, { selectedPath: selectedPath, file: file }];
        }
    });
}); };
exports.resolveElectronFuseTarget = resolveElectronFuseTarget;
var resolveFrameworkSymlink = function (selectedPath, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var root, nodes, relativePath, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                root = frameworkRootOf(selectedPath);
                if (root === null)
                    throw new ElectronFusePathFailure("invalid_format", "Expected a regular file without a symlink: ".concat(selectedPath));
                return [4 /*yield*/, requireFrameworkRoot(root, selectedPath)];
            case 1:
                nodes = _b.sent();
                relativePath = relativeInside(root, selectedPath);
                if (relativePath === null)
                    throw new ElectronFusePathFailure("invalid_value", "Framework symlink escapes ".concat(FRAMEWORK_NAME, ": ").concat(selectedPath));
                _a = requireFile;
                return [4 /*yield*/, resolveInside(root, relativePath, signal)];
            case 2: return [2 /*return*/, _a.apply(void 0, [_b.sent(), selectedPath,
                    nodes])];
        }
    });
}); };
var resolveBundleBinary = function (selectedPath, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var directory, name, file;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, resolveDirectorySuffix(selectedPath, signal)];
            case 1:
                directory = _a.sent();
                name = (0, node_path_1.basename)(directory.path);
                if (!(name === FRAMEWORK_NAME)) return [3 /*break*/, 3];
                return [4 /*yield*/, resolveKnownBinary(directory.path, selectedPath, signal)];
            case 2:
                file = _a.sent();
                return [3 /*break*/, 6];
            case 3:
                if (!name.endsWith(".app")) return [3 /*break*/, 5];
                return [4 /*yield*/, resolveKnownBinary(appendPath(directory.path, "Contents", "Frameworks", FRAMEWORK_NAME), selectedPath, signal)];
            case 4:
                file = _a.sent();
                return [3 /*break*/, 6];
            case 5: throw new ElectronFusePathFailure("invalid_format", "Expected an Electron .app bundle, ".concat(FRAMEWORK_NAME, " directory, or executable file: ").concat(selectedPath));
            case 6: return [2 /*return*/, __assign(__assign({}, file), { nodes: __spreadArray(__spreadArray([], directory.nodes, true), file.nodes, true) })];
        }
    });
}); };
/** Reduce directory suffixes only when doing so preserves filesystem selection. */
var resolveDirectorySuffix = function (selectedPath, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var path, pending, nodes, name_1, component, metadata;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                path = selectedPath;
                pending = [];
                nodes = [];
                _a.label = 1;
            case 1:
                if (!true) return [3 /*break*/, 3];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                name_1 = (0, node_path_1.basename)(path);
                // lstat("link/") follows a link; inspect the named component itself.
                if (name_1 !== "")
                    while (path.endsWith(node_path_1.sep))
                        path = path.slice(0, -1);
                if (name_1 === "." || name_1 === "..") {
                    pending.push(name_1);
                    path = (0, node_path_1.dirname)(path);
                    return [3 /*break*/, 1];
                }
                component = pending.pop();
                if (component === undefined)
                    return [2 /*return*/, { path: path, nodes: nodes }];
                if (component === ".")
                    return [3 /*break*/, 1];
                return [4 /*yield*/, (0, promises_1.lstat)(path, { bigint: true })];
            case 2:
                metadata = _a.sent();
                if (!metadata.isDirectory() || metadata.isSymbolicLink())
                    throw new ElectronFusePathFailure("invalid_value", "A bundle path ending in '..' requires a real directory before each parent segment: ".concat(selectedPath));
                nodes.push({ path: path, metadata: metadata });
                path = (0, node_path_1.dirname)(path);
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/];
        }
    });
}); };
/** `root` is the framework directory for both an `.app` and a framework selection. */
var resolveKnownBinary = function (root, bundle, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var nodes, _i, _a, candidate, selected;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, requireFrameworkRoot(root, bundle)];
            case 1:
                nodes = _b.sent();
                _i = 0, _a = [
                    BINARY_NAME,
                    "Versions/Current/".concat(BINARY_NAME),
                    "Versions/A/".concat(BINARY_NAME),
                ];
                _b.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                candidate = _a[_i];
                return [4 /*yield*/, resolveInside(root, candidate, signal)];
            case 3:
                selected = _b.sent();
                if (selected.kind === "file")
                    return [2 /*return*/, requireFile(selected, bundle, nodes)];
                if (selected.kind !== "absent")
                    throw pathWalkFailure(selected.kind, bundle);
                _b.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: throw new ElectronFusePathFailure("invalid_value", "Electron Framework binary was not found inside ".concat(bundle, "."));
        }
    });
}); };
var resolveInside = function (root, relativePath, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var pending, resolved, nodes, fileMetadata, hops, last, segment, absolute, metadata, cause_1, target, path;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                pending = relativePath.split("/").filter(function (segment) { return segment !== ""; });
                resolved = [];
                nodes = [];
                hops = 0;
                _b.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 8];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                segment = (_a = pending.shift()) !== null && _a !== void 0 ? _a : "";
                if (segment === ".")
                    return [3 /*break*/, 1];
                if (segment === "..") {
                    if (resolved.length === 0)
                        return [2 /*return*/, { kind: "escapes" }];
                    resolved.pop();
                    last = "directory";
                    return [3 /*break*/, 1];
                }
                absolute = appendPath.apply(void 0, __spreadArray(__spreadArray([root], resolved, false), [segment], false));
                if (!(0, localPath_js_1.isPathWithinRoot)(root, absolute))
                    return [2 /*return*/, { kind: "escapes" }];
                metadata = void 0;
                _b.label = 2;
            case 2:
                _b.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.lstat)(absolute, { bigint: true })];
            case 3:
                metadata = _b.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_1 = _b.sent();
                if (isMissing(cause_1))
                    return [2 /*return*/, { kind: "absent" }];
                throw cause_1;
            case 5:
                if (!metadata.isSymbolicLink()) return [3 /*break*/, 7];
                nodes.push({ path: absolute, metadata: metadata });
                hops += 1;
                if (hops > MAX_SYMLINK_HOPS)
                    return [2 /*return*/, { kind: "loop" }];
                return [4 /*yield*/, (0, promises_1.readlink)(absolute)];
            case 6:
                target = _b.sent();
                if ((0, node_path_1.isAbsolute)(target))
                    return [2 /*return*/, { kind: "escapes" }];
                pending.unshift.apply(pending, target.split("/").filter(function (part) { return part !== ""; }));
                return [3 /*break*/, 1];
            case 7:
                if (metadata.isDirectory()) {
                    nodes.push({ path: absolute, metadata: metadata });
                    resolved.push(segment);
                    last = "directory";
                    return [3 /*break*/, 1];
                }
                if (!metadata.isFile() || pending.length > 0)
                    return [2 /*return*/, { kind: "not-file" }];
                resolved.push(segment);
                fileMetadata = metadata;
                last = "file";
                return [3 /*break*/, 1];
            case 8:
                if (last !== "file" || fileMetadata === undefined)
                    return [2 /*return*/, { kind: "not-file" }];
                path = appendPath.apply(void 0, __spreadArray([root], resolved, false));
                return [2 /*return*/, (0, localPath_js_1.isPathWithinRoot)(root, path)
                        ? { kind: "file", path: path, metadata: fileMetadata, nodes: nodes }
                        : { kind: "escapes" }];
        }
    });
}); };
/** Validate the app-parent chain equally for app, framework, and binary selection. */
var requireFrameworkRoot = function (root, selectedPath) { return __awaiter(void 0, void 0, void 0, function () {
    var frameworks, contents, app;
    return __generator(this, function (_a) {
        frameworks = (0, node_path_1.dirname)(root);
        contents = (0, node_path_1.dirname)(frameworks);
        app = (0, node_path_1.dirname)(contents);
        if ((0, node_path_1.basename)(frameworks) === "Frameworks" &&
            (0, node_path_1.basename)(contents) === "Contents" &&
            (0, node_path_1.basename)(app).endsWith(".app"))
            return [2 /*return*/, requireRealDirectories((0, node_path_1.dirname)(app), [(0, node_path_1.basename)(app), "Contents", "Frameworks", FRAMEWORK_NAME], selectedPath)];
        else
            return [2 /*return*/, requireRealDirectories((0, node_path_1.dirname)(root), [(0, node_path_1.basename)(root)], selectedPath)];
        return [2 /*return*/];
    });
}); };
/**
 * Each named directory below `anchor` must be a real directory, so the
 * framework root cannot redirect the walk outside the selected bundle.
 */
var requireRealDirectories = function (anchor, segments, selectedPath) { return __awaiter(void 0, void 0, void 0, function () {
    var current, nodes, _i, segments_1, segment, metadata, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                current = anchor;
                nodes = [];
                _i = 0, segments_1 = segments;
                _a.label = 1;
            case 1:
                if (!(_i < segments_1.length)) return [3 /*break*/, 7];
                segment = segments_1[_i];
                current = appendPath(current, segment);
                metadata = void 0;
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.lstat)(current, { bigint: true })];
            case 3:
                metadata = _a.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_2 = _a.sent();
                if (isMissing(cause_2))
                    throw new ElectronFusePathFailure("invalid_value", "Electron Framework binary was not found inside ".concat(selectedPath, "."));
                throw cause_2;
            case 5:
                nodes.push({ path: current, metadata: metadata });
                if (metadata.isSymbolicLink())
                    throw pathWalkFailure("escapes", selectedPath);
                if (!metadata.isDirectory())
                    throw pathWalkFailure("not-file", selectedPath);
                _a.label = 6;
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7: return [2 /*return*/, nodes];
        }
    });
}); };
var requireFile = function (walk, selectedPath, nodes) {
    if (walk.kind === "file")
        return {
            path: walk.path,
            metadata: walk.metadata,
            nodes: __spreadArray(__spreadArray([], nodes, true), walk.nodes, true),
        };
    if (walk.kind === "absent")
        throw new ElectronFusePathFailure("invalid_value", "Electron Framework symlink target was not found: ".concat(selectedPath));
    throw pathWalkFailure(walk.kind, selectedPath);
};
var pathWalkFailure = function (kind, path) {
    return new ElectronFusePathFailure("invalid_value", kind === "escapes"
        ? "Framework symlink escapes ".concat(FRAMEWORK_NAME, ": ").concat(path)
        : kind === "loop"
            ? "Framework symlink hop limit exceeded: ".concat(path)
            : "Electron Framework path is not a regular file: ".concat(path));
};
var frameworkRootOf = function (path) {
    var current = (0, node_path_1.dirname)(path);
    while ((0, node_path_1.basename)(current) !== FRAMEWORK_NAME) {
        var parent_1 = (0, node_path_1.dirname)(current);
        if (parent_1 === current)
            return null;
        current = parent_1;
    }
    return current;
};
var relativeInside = function (root, path) {
    // Keep dot segments until resolveInside has followed preceding symlinks.
    // Lexical normalization would select a different file for link/../ paths.
    var prefix = root.endsWith(node_path_1.sep) ? root : "".concat(root).concat(node_path_1.sep);
    if (!path.startsWith(prefix))
        return null;
    var value = path.slice(prefix.length);
    return value === "" ? null : value.split(node_path_1.sep).join("/");
};
/** Append known components without normalizing a caller-selected parent path. */
var appendPath = function (parent) {
    var segments = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        segments[_i - 1] = arguments[_i];
    }
    return "".concat(parent).concat(parent.endsWith(node_path_1.sep) ? "" : node_path_1.sep).concat(segments.join(node_path_1.sep));
};
var isMissing = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        ["ENOENT", "ENOTDIR"].includes(String(cause.code));
};
