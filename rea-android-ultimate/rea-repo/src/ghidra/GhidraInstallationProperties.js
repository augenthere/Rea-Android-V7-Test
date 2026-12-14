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
Object.defineProperty(exports, "__esModule", { value: true });
exports.readGhidraInstallationProperties = exports.MAX_GHIDRA_INSTALLATION_PROPERTIES_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var readStableFileBytes_js_1 = require("../filesystem/readStableFileBytes.js");
var GhidraInstallationPolicy_js_1 = require("./GhidraInstallationPolicy.js");
var GhidraFileArtifacts_js_1 = require("./GhidraFileArtifacts.js");
/** Metadata admission budget, not a Java Properties format limit. */
exports.MAX_GHIDRA_INSTALLATION_PROPERTIES_BYTES = 1024 * 1024;
/** Preserve Java's Latin-1 byte mapping and follow the caller's selected symlinks. */
var readGhidraInstallationProperties = function (path, options) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1, physical, completed, diagnostics;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, options.resourceOwner.run(function () {
                        return (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(path, {
                            retain: function (resource) {
                                return options.resourceOwner.retain({ close: function () { return resource.lease.release(); } }, resource.resource);
                            },
                        }, options.signal, function (file) { return __awaiter(void 0, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, (0, readStableFileBytes_js_1.readStableFileBytes)(file, path, exports.MAX_GHIDRA_INSTALLATION_PROPERTIES_BYTES, __assign({ symlinks: "follow" }, (options.signal === undefined
                                            ? {}
                                            : { signal: options.signal })))];
                                    case 1: return [2 /*return*/, (_a.sent()).toString("latin1")];
                                }
                            });
                        }); }, "follow");
                    })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                physical = (0, ArtifactFileOperation_js_1.artifactFilePrimaryFailure)(cause_1);
                if (!(cause_1 instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure) &&
                    physical instanceof Error &&
                    "code" in physical &&
                    "syscall" in physical &&
                    physical.syscall === "open" &&
                    (physical.code === "ENOENT" || physical.code === "ENOTDIR"))
                    return [2 /*return*/, undefined];
                completed = cause_1 instanceof ArtifactFileOperation_js_1.ArtifactFileCancelled
                    ? cause_1.fileCancellation.outcome.value
                    : cause_1 instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure &&
                        cause_1.fileCleanupFailure.outcome.kind === "completed"
                        ? cause_1.fileCleanupFailure.outcome.value
                        : undefined;
                diagnostics = __assign(__assign({ path: path, stage: "installation_properties" }, (physical instanceof RegularFile_js_1.NonRegularFileReadError
                    ? { system_code: physical.code }
                    : {})), (typeof completed !== "string"
                    ? {}
                    : {
                        completed_properties: {
                            bytes: Buffer.byteLength(completed, "latin1"),
                            sha256: (0, node_crypto_1.createHash)("sha256")
                                .update(completed, "latin1")
                                .digest("hex"),
                            properties: jsonValue_js_1.jsonValueSchema.parse((0, GhidraInstallationPolicy_js_1.ghidraApplicationProperties)(completed)),
                        },
                    }));
                throw (0, GhidraFileArtifacts_js_1.ghidraFileFailure)(cause_1, "ghidra:installation", diagnostics);
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.readGhidraInstallationProperties = readGhidraInstallationProperties;
