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
exports.compatibleSlice = exports.expandPrefix = exports.joinPath = exports.directoryOf = exports.resolveTreePath = void 0;
var machoCpuIdentity_js_1 = require("./machoCpuIdentity.js");
var MAX_SYMLINK_HOPS = 32;
/**
 * Resolve a root-relative path one segment at a time, as `open` would:
 * symlinks are followed inside the root, `..` applies to the real parent,
 * and any escape above the root or through an absolute link stops.
 */
var resolveTreePath = function (view, input) { return __awaiter(void 0, void 0, void 0, function () {
    var pending, resolved, last, hops, segment, path, entry;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                pending = segmentsOf(input);
                resolved = [];
                hops = 0;
                _b.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 3];
                segment = (_a = pending.shift()) !== null && _a !== void 0 ? _a : "";
                if (segment === ".")
                    return [3 /*break*/, 1];
                if (segment === "..") {
                    if (resolved.length === 0)
                        return [2 /*return*/, { kind: "escapes" }];
                    resolved.pop();
                    last = { kind: "directory" };
                    return [3 /*break*/, 1];
                }
                path = __spreadArray(__spreadArray([], resolved, true), [segment], false).join("/");
                return [4 /*yield*/, view.entry(path)];
            case 2:
                entry = _b.sent();
                if (entry === undefined)
                    return [2 /*return*/, { kind: "absent" }];
                if (entry.kind === "symlink") {
                    hops += 1;
                    if (hops > MAX_SYMLINK_HOPS)
                        return [2 /*return*/, { kind: "absent" }];
                    if (entry.target.startsWith("/"))
                        return [2 /*return*/, { kind: "escapes" }];
                    pending.unshift.apply(pending, segmentsOf(entry.target));
                    return [3 /*break*/, 1];
                }
                if (entry.kind === "file" && pending.length > 0)
                    return [2 /*return*/, { kind: "absent" }];
                resolved.push(segment);
                last = entry;
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/, (last === null || last === void 0 ? void 0 : last.kind) === "file"
                    ? { kind: "file", path: resolved.join("/") }
                    : { kind: "not-file" }];
        }
    });
}); };
exports.resolveTreePath = resolveTreePath;
var segmentsOf = function (path) {
    var segments = path.split("/").filter(function (segment) { return segment !== ""; });
    // a trailing slash requires a directory, just like a final dot component.
    if (path.endsWith("/"))
        segments.push(".");
    return segments;
};
var directoryOf = function (path) {
    var index = path.lastIndexOf("/");
    return index < 0 ? "" : path.slice(0, index);
};
exports.directoryOf = directoryOf;
var joinPath = function (directory, rest) {
    return directory === "" ? rest : rest === "" ? directory : "".concat(directory, "/").concat(rest);
};
exports.joinPath = joinPath;
/** Expand one dyld path prefix relative to its owning image. */
var expandPrefix = function (raw, context) {
    var _a;
    var variable = /^@(executable_path|loader_path)(?:\/(.*))?$/u.exec(raw);
    if (variable !== null) {
        var rest = (_a = variable[2]) !== null && _a !== void 0 ? _a : "";
        if (variable[1] === "loader_path")
            return { scope: "target", path: (0, exports.joinPath)(context.ownerDirectory, rest) };
        return context.executable === null
            ? { scope: "undetermined", path: raw }
            : {
                scope: "target",
                path: (0, exports.joinPath)((0, exports.directoryOf)(context.executable), rest),
            };
    }
    if (raw.startsWith("/"))
        return { scope: "outside", path: raw };
    return { scope: "undetermined", path: raw };
};
exports.expandPrefix = expandPrefix;
/**
 * Slices a process may load, best first, following dyld's graded
 * architectures: an x86_64h process also accepts generic x86_64.
 */
var COMPATIBLE_ARCHITECTURES = {
    x86_64h: ["x86_64h", "x86_64"],
};
var compatibleSlice = function (slices, process) {
    var _a;
    var _loop_1 = function (architecture) {
        var slice = slices.find(function (item) {
            return item.architecture === architecture &&
                (process.architecture !== "arm64e" ||
                    (item.cpu_type === process.cpu_type &&
                        (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(item.cpu_subtype) ===
                            (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(process.cpu_subtype)));
        });
        if (slice !== undefined)
            return { value: slice };
    };
    for (var _i = 0, _b = (_a = COMPATIBLE_ARCHITECTURES[process.architecture]) !== null && _a !== void 0 ? _a : [
        process.architecture,
    ]; _i < _b.length; _i++) {
        var architecture = _b[_i];
        var state_1 = _loop_1(architecture);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return undefined;
};
exports.compatibleSlice = compatibleSlice;
