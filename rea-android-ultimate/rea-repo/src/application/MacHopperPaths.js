"use strict";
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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.macHopperRenamedLauncherCandidates = exports.macHopperCanonicalLauncherCandidates = exports.macHopperApplicationRoots = exports.macHopperUserApplicationPath = exports.MAC_HOPPER_SYSTEM_LAUNCHER = exports.MAC_HOPPER_USER_APPLICATIONS_DIRECTORY = exports.MAC_HOPPER_APPLICATION_NAME = exports.MAC_HOPPER_APPLICATION_DIRECTORY = void 0;
exports.macHopperLauncherCandidates = macHopperLauncherCandidates;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
exports.MAC_HOPPER_APPLICATION_DIRECTORY = "/Applications";
exports.MAC_HOPPER_APPLICATION_NAME = "Hopper Disassembler.app";
exports.MAC_HOPPER_USER_APPLICATIONS_DIRECTORY = "Applications";
exports.MAC_HOPPER_SYSTEM_LAUNCHER = (0, node_path_1.join)(exports.MAC_HOPPER_APPLICATION_DIRECTORY, exports.MAC_HOPPER_APPLICATION_NAME, "Contents/MacOS/hopper");
var macHopperUserApplicationPath = function (homeDirectory) {
    return (0, node_path_1.join)(homeDirectory, exports.MAC_HOPPER_USER_APPLICATIONS_DIRECTORY, exports.MAC_HOPPER_APPLICATION_NAME);
};
exports.macHopperUserApplicationPath = macHopperUserApplicationPath;
var macHopperApplicationRoots = function (homeDirectory) { return [
    exports.MAC_HOPPER_APPLICATION_DIRECTORY,
    (0, node_path_1.join)(homeDirectory, exports.MAC_HOPPER_USER_APPLICATIONS_DIRECTORY),
]; };
exports.macHopperApplicationRoots = macHopperApplicationRoots;
var macHopperCanonicalLauncherCandidates = function (homeDirectory) { return [
    exports.MAC_HOPPER_SYSTEM_LAUNCHER,
    (0, node_path_1.join)((0, exports.macHopperUserApplicationPath)(homeDirectory), "Contents/MacOS/hopper"),
]; };
exports.macHopperCanonicalLauncherCandidates = macHopperCanonicalLauncherCandidates;
/** Build deterministic candidates from the discovered app bundle names. */
var macHopperRenamedLauncherCandidates = function (homeDirectory, bundleNamesByRoot) {
    return (0, exports.macHopperApplicationRoots)(homeDirectory).flatMap(function (root) {
        var _a;
        return __spreadArray([], new Set((_a = bundleNamesByRoot.get(root)) !== null && _a !== void 0 ? _a : []), true).filter(function (name) {
            return /^Hopper.*\.app$/iu.test(name) &&
                name.toLocaleLowerCase("en-US") !==
                    exports.MAC_HOPPER_APPLICATION_NAME.toLocaleLowerCase("en-US");
        })
            .sort()
            .map(function (name) { return (0, node_path_1.join)(root, name, "Contents/MacOS/hopper"); });
    });
};
exports.macHopperRenamedLauncherCandidates = macHopperRenamedLauncherCandidates;
var localBundleNames = function (root) {
    try {
        return (0, node_fs_1.readdirSync)(root, { withFileTypes: true })
            .filter(function (entry) { return entry.isDirectory() && /^Hopper.*\.app$/iu.test(entry.name); })
            .map(function (_a) {
            var name = _a.name;
            return name;
        });
    }
    catch (cause) {
        // Missing or unreadable optional app directories contain no candidates.
        void cause;
        return [];
    }
};
/** Yield canonical paths first; enumerate renamed bundles only if needed. */
function macHopperLauncherCandidates(homeDirectory) {
    var _i, _a, root;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [5 /*yield**/, __values((0, exports.macHopperCanonicalLauncherCandidates)(homeDirectory))];
            case 1:
                _b.sent();
                _i = 0, _a = (0, exports.macHopperApplicationRoots)(homeDirectory);
                _b.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                root = _a[_i];
                return [5 /*yield**/, __values((0, exports.macHopperRenamedLauncherCandidates)(homeDirectory, new Map([[root, localBundleNames(root)]])))];
            case 3:
                _b.sent();
                _b.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [2 /*return*/];
        }
    });
}
