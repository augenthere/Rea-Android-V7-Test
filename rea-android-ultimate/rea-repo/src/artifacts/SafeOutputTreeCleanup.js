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
exports.removeOwnedTree = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var SafeOutputTreeIdentity_js_1 = require("./SafeOutputTreeIdentity.js");
/** Remove only tracked files and empty directories, preserving successful progress. */
var removeOwnedTree = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var outputRoot, rootIdentity, directories, files, filesByDirectory, _i, files_1, entry, directory, group, postorder, _a, postorder_1, _b, path, identity, parentPath, parentIdentity;
    var _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                outputRoot = input.outputRoot, rootIdentity = input.rootIdentity, directories = input.directories, files = input.files;
                filesByDirectory = new Map();
                for (_i = 0, files_1 = files; _i < files_1.length; _i++) {
                    entry = files_1[_i];
                    directory = (0, node_path_1.dirname)(entry[0]);
                    group = (_c = filesByDirectory.get(directory)) !== null && _c !== void 0 ? _c : [];
                    group.push(entry);
                    filesByDirectory.set(directory, group);
                }
                postorder = __spreadArray([], directories, true).sort(function (_a, _b) {
                    var left = _a[0];
                    var right = _b[0];
                    return right.slice(outputRoot.length).split(node_path_1.sep).length -
                        left.slice(outputRoot.length).split(node_path_1.sep).length;
                });
                _a = 0, postorder_1 = postorder;
                _f.label = 1;
            case 1:
                if (!(_a < postorder_1.length)) return [3 /*break*/, 8];
                _b = postorder_1[_a], path = _b[0], identity = _b[1];
                return [4 /*yield*/, removeFiles(path, identity, (_d = filesByDirectory.get(path)) !== null && _d !== void 0 ? _d : [], files)];
            case 2:
                _f.sent();
                parentPath = (0, node_path_1.dirname)(path);
                parentIdentity = parentPath === outputRoot ? rootIdentity : directories.get(parentPath);
                if (parentIdentity === undefined)
                    throw (0, SafeOutputTreeIdentity_js_1.replacedDirectory)(parentPath);
                return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(parentPath, parentIdentity)];
            case 3:
                _f.sent();
                return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(path, identity)];
            case 4:
                _f.sent();
                return [4 /*yield*/, requireEmpty(path)];
            case 5:
                _f.sent();
                return [4 /*yield*/, (0, promises_1.rmdir)(path)];
            case 6:
                _f.sent();
                directories.delete(path);
                _f.label = 7;
            case 7:
                _a++;
                return [3 /*break*/, 1];
            case 8: return [4 /*yield*/, removeFiles(outputRoot, rootIdentity, (_e = filesByDirectory.get(outputRoot)) !== null && _e !== void 0 ? _e : [], files)];
            case 9:
                _f.sent();
                return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(outputRoot, rootIdentity)];
            case 10:
                _f.sent();
                return [4 /*yield*/, requireEmpty(outputRoot)];
            case 11:
                _f.sent();
                return [4 /*yield*/, (0, promises_1.rmdir)(outputRoot)];
            case 12:
                _f.sent();
                return [2 /*return*/];
        }
    });
}); };
exports.removeOwnedTree = removeOwnedTree;
var removeFiles = function (directory, identity, filesInDirectory, retainedFiles) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, filesInDirectory_1, _a, path, fileIdentity;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _i = 0, filesInDirectory_1 = filesInDirectory;
                _b.label = 1;
            case 1:
                if (!(_i < filesInDirectory_1.length)) return [3 /*break*/, 6];
                _a = filesInDirectory_1[_i], path = _a[0], fileIdentity = _a[1];
                return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(directory, identity)];
            case 2:
                _b.sent();
                return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertFilePathIdentity)(path, fileIdentity)];
            case 3:
                _b.sent();
                return [4 /*yield*/, (0, promises_1.unlink)(path)];
            case 4:
                _b.sent();
                retainedFiles.delete(path);
                _b.label = 5;
            case 5:
                _i++;
                return [3 /*break*/, 1];
            case 6: return [2 /*return*/];
        }
    });
}); };
var requireEmpty = function (directory) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.readdir)(directory)];
            case 1:
                if ((_a.sent()).length > 0)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Unowned entries remain in extraction directory: ".concat(directory));
                return [2 /*return*/];
        }
    });
}); };
