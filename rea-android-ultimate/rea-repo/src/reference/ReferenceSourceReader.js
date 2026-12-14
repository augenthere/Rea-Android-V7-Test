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
exports.reconcileUnobservedSymlinkTargets = exports.readReferenceSource = void 0;
var node_path_1 = require("node:path");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var referenceSourcePathIdentity_js_1 = require("../domain/referenceSourcePathIdentity.js");
var result_js_1 = require("../domain/result.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ReferenceSourceReaderEntries_js_1 = require("./ReferenceSourceReaderEntries.js");
var ReferenceSourceReaderValidate_js_1 = require("./ReferenceSourceReaderValidate.js");
var PATH_RACE_LIMITATION = "Path identity is revalidated around operations; Node lacks portable descriptor-relative openat traversal, so a syscall-boundary pathname race remains.";
/** Read a source tree without intentionally following symbolic links. */
var readReferenceSource = function (root_1, resources_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([root_1, resources_1], args_1, true), void 0, function (root, resources, options) {
        var cause_1;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, resources.run(function () { return readSource(root, resources, options); })];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    cause_1 = _a.sent();
                    if (!(cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure))
                        throw cause_1;
                    return [2 /*return*/, (0, result_js_1.err)(__assign(__assign({ tag: "reference-source-reader", code: cause_1.reason === "cancelled" ? "cancelled" : "io", message: cause_1.message }, (cause_1.cleanup === undefined ? {} : { cleanup: cause_1.cleanup })), { cause: cause_1 }))];
                case 3: return [2 /*return*/];
            }
        });
    });
};
exports.readReferenceSource = readReferenceSource;
var readSource = function (root, resources, options) { return __awaiter(void 0, void 0, void 0, function () {
    var prepared, _a, canonicalRoot, rootIdentity, state, traversal, read;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!(0, ReferenceSourceReaderValidate_js_1.noFollowOpenSupported)())
                    return [2 /*return*/, (0, result_js_1.err)({
                            tag: "reference-source-reader",
                            code: "unsupported",
                            message: "Safe no-follow file opens are unavailable",
                        })];
                return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.prepareRoot)(root, options.signal)];
            case 1:
                prepared = _b.sent();
                if (!prepared.ok)
                    return [2 /*return*/, prepared];
                _a = prepared.value, canonicalRoot = _a.canonicalRoot, rootIdentity = _a.rootIdentity;
                state = __assign(__assign(__assign({ resources: resources, root: canonicalRoot, rootIdentity: rootIdentity }, (options.signal === undefined ? {} : { signal: options.signal })), (options.shouldExclude === undefined
                    ? {}
                    : { shouldExclude: options.shouldExclude })), { entries: [], exclusions: [], pending: [{ path: canonicalRoot }], bytesRead: 0 });
                return [4 /*yield*/, traverse(state)];
            case 2:
                traversal = _b.sent();
                if (!(0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal) &&
                    (traversal.ok || traversal.error.code !== "cancelled"))
                    (0, exports.reconcileUnobservedSymlinkTargets)(state.entries, state.exclusions, state.signal);
                state.entries.sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path);
                });
                read = {
                    root: canonicalRoot,
                    entries: state.entries,
                    bytesRead: state.bytesRead,
                    limitations: [PATH_RACE_LIMITATION],
                };
                return [2 /*return*/, traversal.ok ? (0, result_js_1.ok)(read) : (0, result_js_1.err)(__assign(__assign({}, traversal.error), { partial: read }))];
        }
    });
}); };
/**
 * Resolve internal link observations against the completed reader inventory.
 * If the closest containing directory failed before enumeration completed,
 * the target remains unknown; a broader failed ancestor cannot override a
 * successfully enumerated directory or a recorded exclusion.
 */
var reconcileUnobservedSymlinkTargets = function (entries, exclusions, signal) {
    if (exclusions === void 0) { exclusions = []; }
    var failedDirectories = new Map(entries.flatMap(function (entry) {
        return entry.status === "failed" &&
            entry.kind === "directory" &&
            entry.code !== "cancelled"
            ? [[entry.path, entry]]
            : [];
    }));
    if (failedDirectories.size === 0 || (0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
        return;
    var directoryEntries = entries.filter(function (entry) { return entry.kind === "directory"; });
    var directoryPaths = (0, referenceSourcePathIdentity_js_1.createReferenceSourcePathLookup)(directoryEntries.map(function (_a) {
        var path = _a.path;
        return path;
    }));
    var observedPaths = (0, referenceSourcePathIdentity_js_1.createReferenceSourcePathLookup)(entries.map(function (_a) {
        var path = _a.path;
        return path;
    }));
    var excludedPaths = (0, referenceSourcePathIdentity_js_1.createReferenceSourcePathLookup)(exclusions.map(function (_a) {
        var path = _a.path;
        return path;
    }));
    for (var _i = 0, _a = entries.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], entry = _b[1];
        if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
            return;
        if (entry.status !== "read" ||
            entry.kind !== "symlink" ||
            entry.targetState !== "internal" ||
            observedPaths.resolve(entry.target) !== undefined ||
            excludedPaths.resolve(entry.target) !== undefined)
            continue;
        var ancestor = nearestFailedAncestor(entry.target, directoryPaths, failedDirectories, excludedPaths, signal);
        if (ancestor === undefined)
            continue;
        entries[index] = {
            status: "failed",
            kind: "symlink",
            path: entry.path,
            code: ancestor.code,
            message: "Symbolic link target ".concat(JSON.stringify(entry.target), " was not inventoried because directory ").concat(JSON.stringify(ancestor.path), " could not be enumerated: ").concat(ancestor.message),
        };
    }
};
exports.reconcileUnobservedSymlinkTargets = reconcileUnobservedSymlinkTargets;
var nearestFailedAncestor = function (target, directoryPaths, failedDirectories, excludedPaths, signal) {
    for (var candidate = node_path_1.posix.dirname(target); candidate !== "." && candidate !== "/"; candidate = node_path_1.posix.dirname(candidate)) {
        if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
            return undefined;
        if (excludedPaths.resolve(candidate) !== undefined)
            return undefined;
        var observedDirectory = directoryPaths.resolve(candidate);
        if (observedDirectory !== undefined)
            return failedDirectories.get(observedDirectory);
    }
    if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
        return undefined;
    if (excludedPaths.resolve(".") !== undefined)
        return undefined;
    var observedRoot = directoryPaths.resolve(".");
    return observedRoot === undefined
        ? undefined
        : failedDirectories.get(observedRoot);
};
var traverse = function (state) { return __awaiter(void 0, void 0, void 0, function () {
    var current, result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(state.pending.length > 0)) return [3 /*break*/, 2];
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal))
                    return [2 /*return*/, (0, result_js_1.err)({
                            tag: "reference-source-reader",
                            code: "cancelled",
                            message: "Reference source traversal cancelled",
                        })];
                current = state.pending.pop();
                if (current === undefined)
                    return [3 /*break*/, 2];
                return [4 /*yield*/, (0, ReferenceSourceReaderEntries_js_1.traverseDirectory)(state, current)];
            case 1:
                result = _a.sent();
                if (!result.ok)
                    return [2 /*return*/, result];
                return [3 /*break*/, 0];
            case 2: return [2 /*return*/, (0, result_js_1.ok)(undefined)];
        }
    });
}); };
