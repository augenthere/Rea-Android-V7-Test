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
exports.installedCaskAppdir = exports.probeHomebrew = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
/** Standard executable names and locations used to discover Homebrew. */
var HOMEBREW_COMMANDS = [
    "brew",
    "/opt/homebrew/bin/brew",
    "/usr/local/bin/brew",
];
/**
 * Return the first defined result from standard Homebrew executables.
 * A probe returning `undefined` means that location was unavailable or failed;
 * other falsy values are successful results and stop discovery.
 */
var probeHomebrew = function (probe) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, HOMEBREW_COMMANDS_1, command, result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _i = 0, HOMEBREW_COMMANDS_1 = HOMEBREW_COMMANDS;
                _a.label = 1;
            case 1:
                if (!(_i < HOMEBREW_COMMANDS_1.length)) return [3 /*break*/, 4];
                command = HOMEBREW_COMMANDS_1[_i];
                return [4 /*yield*/, probe(command)];
            case 2:
                result = _a.sent();
                if (result !== undefined)
                    return [2 /*return*/, result];
                _a.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, undefined];
        }
    });
}); };
exports.probeHomebrew = probeHomebrew;
var caskDirectoriesSchema = zod_1.z
    .object({ appdir: zod_1.z.string().min(1).optional() })
    .loose();
var caskConfigSchema = zod_1.z
    .object({
    default: caskDirectoriesSchema.optional(),
    env: caskDirectoriesSchema.optional(),
    explicit: caskDirectoriesSchema.optional(),
})
    .loose();
/**
 * Read the application directory Homebrew recorded when it installed a cask,
 * in Homebrew's precedence: explicit option, then environment, then default.
 * Reading the Caskroom avoids `brew` cask commands, which refresh Homebrew's
 * API and bootsnap caches.
 */
var installedCaskAppdir = function (caskroom, token, home) { return __awaiter(void 0, void 0, void 0, function () {
    var text, cause_1, parsed, config, appdir;
    var _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                _f.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.readFile)((0, node_path_1.join)(caskroom, token, ".metadata", "config.json"), "utf8")];
            case 1:
                text = _f.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_1 = _f.sent();
                // An absent or unreadable receipt means the cask is not installed here.
                void cause_1;
                return [2 /*return*/, undefined];
            case 3:
                try {
                    parsed = JSON.parse(text);
                }
                catch (cause) {
                    // A malformed receipt does not identify an application directory.
                    void cause;
                    return [2 /*return*/, undefined];
                }
                config = caskConfigSchema.safeParse(parsed);
                if (!config.success)
                    return [2 /*return*/, undefined];
                appdir = (_d = (_b = (_a = config.data.explicit) === null || _a === void 0 ? void 0 : _a.appdir) !== null && _b !== void 0 ? _b : (_c = config.data.env) === null || _c === void 0 ? void 0 : _c.appdir) !== null && _d !== void 0 ? _d : (_e = config.data.default) === null || _e === void 0 ? void 0 : _e.appdir;
                if (appdir === undefined)
                    return [2 /*return*/, undefined];
                return [2 /*return*/, appdir.startsWith("~/") ? (0, node_path_1.join)(home, appdir.slice(2)) : appdir];
        }
    });
}); };
exports.installedCaskAppdir = installedCaskAppdir;
