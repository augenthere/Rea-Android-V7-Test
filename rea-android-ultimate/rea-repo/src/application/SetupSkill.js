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
exports.readInstalledSkillIdentity = exports.installCanonicalSkill = exports.canonicalSkillNeedsInstall = exports.validateCanonicalSkillDirectories = exports.existingSkillDestinations = exports.skillDestinations = exports.SetupSkillInstallError = exports.readSkillFile = exports.isManagedSkillManifest = exports.MANAGED_SKILL_FILES = void 0;
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var write_file_atomic_1 = require("write-file-atomic");
var result_js_1 = require("../domain/result.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var identity_js_1 = require("../identity.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var SupportedClients_js_1 = require("./SupportedClients.js");
var SetupRecoveryBackup_js_1 = require("./SetupRecoveryBackup.js");
exports.MANAGED_SKILL_FILES = [
    "SKILL.md",
    "references/connection-and-recovery.md",
    "references/native-and-artifacts.md",
    "references/javascript-applications.md",
    "references/android-applications.md",
    "references/runtime-observation.md",
    "references/evidence-workflows.md",
];
var isManagedSkillManifest = function (content) {
    return content.startsWith("---\nname: ".concat(identity_js_1.PRODUCT_IDENTITY.skillName, "\n")) ||
        content.startsWith("---\r\nname: ".concat(identity_js_1.PRODUCT_IDENTITY.skillName, "\r\n"));
};
exports.isManagedSkillManifest = isManagedSkillManifest;
var readSkillFile = function (path, resources) {
    return readSkillFileState(path, resources).then(function (_a) {
        var bytes = _a.bytes;
        return bytes.toString("utf8");
    });
};
exports.readSkillFile = readSkillFile;
var readSkillFileState = function (path, resources) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, (0, RegularFileRead_js_1.withRegularFile)(path, function (handle, stats) { return __awaiter(void 0, void 0, void 0, function () {
                var bytes;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(handle, stats.size, undefined, stats.size)];
                        case 1:
                            bytes = _a.sent();
                            if (bytes === undefined || bytes.length !== stats.size)
                                throw new RegularFile_js_1.RegularFileChangedError(path);
                            return [2 /*return*/, { bytes: bytes, mode: stats.mode & 4095 }];
                    }
                });
            }); }, __assign({ symlinks: "reject" }, (resources === undefined ? {} : { resources: resources })))];
    });
}); };
var canonicalSkillContent = function (relativePath) {
    return (0, promises_1.readFile)(new URL("../../skills/".concat(identity_js_1.PRODUCT_IDENTITY.skillName, "/").concat(relativePath), import.meta.url), "utf8");
};
/** Expected failure while replacing a managed skill bundle. */
var SetupSkillInstallError = /** @class */ (function (_super) {
    __extends(SetupSkillInstallError, _super);
    function SetupSkillInstallError(input) {
        var _this = this;
        var message = __spreadArray([
            "REA skill ".concat(input.stage, " failed at ").concat(input.path, ": ").concat(input.reason, ".")
        ], (input.rollbackFailures.length === 0
            ? []
            : __spreadArray([
                "Rollback also failed for ".concat(input.rollbackFailures.map(function (_a) {
                    var path = _a.path, reason = _a.reason;
                    return "".concat(path, " (").concat(reason, ")");
                }).join(", "), ".")
            ], (input.recoveryBackupPaths.length === 0
                ? []
                : [
                    "Existing-file backups remain at ".concat(input.recoveryBackupPaths.join(", "), "."),
                ]), true)), true).join(" ");
        _this = _super.call(this, message, { cause: input.cause }) || this;
        _this._tag = "SetupSkillInstallError";
        _this.path = input.path;
        _this.stage = input.stage;
        _this.reason = input.reason;
        _this.rollbackFailures = input.rollbackFailures;
        _this.recoveryBackupPaths = input.recoveryBackupPaths;
        return _this;
    }
    Object.defineProperty(SetupSkillInstallError.prototype, "remediation", {
        get: function () {
            return "".concat(this.message, " Check permissions and rerun setup.");
        },
        enumerable: false,
        configurable: true
    });
    return SetupSkillInstallError;
}(Error));
exports.SetupSkillInstallError = SetupSkillInstallError;
var systemSkillInstallFileOperations = {
    mkdir: function (path) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, promises_1.mkdir)(path, { recursive: true })];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); },
    backup: function (source, destination) {
        return (0, promises_1.copyFile)(source, destination, node_fs_1.constants.COPYFILE_EXCL);
    },
    write: function (path, content, mode) {
        return (0, write_file_atomic_1.default)(path, content, { encoding: "utf8", mode: mode });
    },
    remove: function (path) { return (0, promises_1.rm)(path, { force: true }); },
};
/** Resolve the skill roots required by a client selection, or all owned roots. */
var skillDestinations = function (home, clientIds, environment, platform) {
    if (environment === void 0) { environment = {}; }
    if (platform === void 0) { platform = process.platform; }
    return (0, SupportedClients_js_1.clientSkillDirectories)(home, clientIds, environment, platform).map(function (_a) {
        var client = _a.client, directory = _a.directory;
        return ({
            client: client,
            path: (0, node_path_1.join)(directory, identity_js_1.PRODUCT_IDENTITY.skillName),
        });
    });
};
exports.skillDestinations = skillDestinations;
/** Resolve existing REA-owned skill roots using setup's canonical destinations. */
var existingSkillDestinations = function (home_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1], args_1, true), void 0, function (home, environment, platform, resources) {
        var existing, _a, _b, destination, issues, manifest, content, cause_1;
        if (environment === void 0) { environment = {}; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    existing = [];
                    _a = 0, _b = (0, exports.skillDestinations)(home, undefined, environment, platform);
                    _c.label = 1;
                case 1:
                    if (!(_a < _b.length)) return [3 /*break*/, 7];
                    destination = _b[_a];
                    _c.label = 2;
                case 2:
                    _c.trys.push([2, 5, , 6]);
                    return [4 /*yield*/, skillDirectoryIssues([destination])];
                case 3:
                    issues = _c.sent();
                    if (issues.some(function (_a) {
                        var kind = _a.kind;
                        return kind === "unreadable";
                    }))
                        throw skillDirectoryFailure(issues);
                    if (issues.length > 0)
                        return [3 /*break*/, 6];
                    manifest = (0, node_path_1.join)(destination.path, "SKILL.md");
                    return [4 /*yield*/, (0, exports.readSkillFile)(manifest, resources)];
                case 4:
                    content = _c.sent();
                    if ((0, exports.isManagedSkillManifest)(content))
                        existing.push(destination);
                    return [3 /*break*/, 6];
                case 5:
                    cause_1 = _c.sent();
                    if (cause_1 instanceof Error && "code" in cause_1 && cause_1.code === "ENOENT")
                        return [3 /*break*/, 6];
                    if (cause_1 instanceof RegularFileRead_js_1.RegularFileCleanupFailure ||
                        cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                        throw cause_1;
                    if (cause_1 instanceof RegularFile_js_1.NonRegularFileReadError)
                        return [3 /*break*/, 6];
                    throw cause_1;
                case 6:
                    _a++;
                    return [3 /*break*/, 1];
                case 7: return [2 /*return*/, existing];
            }
        });
    });
};
exports.existingSkillDestinations = existingSkillDestinations;
var readOptionalSkillState = function (path, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, readSkillFileState(path, resources)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_2 = _a.sent();
                if (cause_2 instanceof Error && "code" in cause_2 && cause_2.code === "ENOENT")
                    return [2 /*return*/, undefined];
                throw cause_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
var inspectSkillDirectory = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var directory, cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 1:
                directory = _a.sent();
                if (directory.isSymbolicLink())
                    return [2 /*return*/, (0, result_js_1.err)({
                            path: path,
                            kind: "symbolic_link",
                            detail: "Skill directory is a symbolic link.",
                        })];
                if (!directory.isDirectory())
                    return [2 /*return*/, (0, result_js_1.err)({
                            path: path,
                            kind: "not_directory",
                            detail: "Skill path is not a directory.",
                        })];
                return [2 /*return*/, (0, result_js_1.ok)(undefined)];
            case 2:
                cause_3 = _a.sent();
                if (cause_3 instanceof Error && "code" in cause_3 && cause_3.code === "ENOENT")
                    return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                return [2 /*return*/, (0, result_js_1.err)({
                        path: path,
                        kind: "unreadable",
                        detail: cause_3 instanceof Error ? cause_3.message : String(cause_3),
                    })];
            case 3: return [2 /*return*/];
        }
    });
}); };
var skillDirectoryIssues = function (destinations) { return __awaiter(void 0, void 0, void 0, function () {
    var issues, _i, destinations_1, path, root, references;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                issues = [];
                _i = 0, destinations_1 = destinations;
                _a.label = 1;
            case 1:
                if (!(_i < destinations_1.length)) return [3 /*break*/, 5];
                path = destinations_1[_i].path;
                return [4 /*yield*/, inspectSkillDirectory(path)];
            case 2:
                root = _a.sent();
                if (!root.ok) {
                    issues.push(root.error);
                    return [3 /*break*/, 4];
                }
                return [4 /*yield*/, inspectSkillDirectory((0, node_path_1.join)(path, "references"))];
            case 3:
                references = _a.sent();
                if (!references.ok)
                    issues.push(references.error);
                _a.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/, issues];
        }
    });
}); };
var skillDirectoryFailure = function (issues) {
    var _a, _b;
    return new SetupSkillInstallError({
        path: (_b = (_a = issues[0]) === null || _a === void 0 ? void 0 : _a.path) !== null && _b !== void 0 ? _b : "skill bundle",
        stage: "prepare",
        reason: "".concat(issues.map(function (_a) {
            var path = _a.path, detail = _a.detail;
            return "".concat(detail, " (").concat(path, ")");
        }).join(" "), " Use a regular skill directory, or run setup with --skill=false to configure the client without installing the skill"),
        rollbackFailures: [],
        recoveryBackupPaths: [],
        cause: issues,
    });
};
/** Validate only final selected roots; permission to install is separate from freshness. */
var validateCanonicalSkillDirectories = function (home_1, clientIds_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1, clientIds_1], args_1, true), void 0, function (home, clientIds, environment, platform) {
        var issues;
        if (environment === void 0) { environment = {}; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, skillDirectoryIssues((0, exports.skillDestinations)(home, clientIds, environment, platform))];
                case 1:
                    issues = _a.sent();
                    return [2 /*return*/, issues.length === 0
                            ? (0, result_js_1.ok)(undefined)
                            : (0, result_js_1.err)(skillDirectoryFailure(issues))];
            }
        });
    });
};
exports.validateCanonicalSkillDirectories = validateCanonicalSkillDirectories;
var canonicalSkillFiles = function (home_1, clientIds_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1, clientIds_1], args_1, true), void 0, function (home, clientIds, environment, platform, resources) {
        var destinations, admission;
        if (environment === void 0) { environment = {}; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    destinations = (0, exports.skillDestinations)(home, clientIds, environment, platform);
                    return [4 /*yield*/, (0, exports.validateCanonicalSkillDirectories)(home, clientIds, environment, platform)];
                case 1:
                    admission = _a.sent();
                    if (!admission.ok)
                        throw admission.error;
                    return [2 /*return*/, Promise.all(destinations.flatMap(function (_a) {
                            var root = _a.path;
                            return exports.MANAGED_SKILL_FILES.map(function (relativePath) { return __awaiter(void 0, void 0, void 0, function () {
                                var destination;
                                var _a;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            destination = (0, node_path_1.join)(root, relativePath);
                                            _a = {
                                                destination: destination
                                            };
                                            return [4 /*yield*/, canonicalSkillContent(relativePath)];
                                        case 1:
                                            _a.content = _b.sent();
                                            return [4 /*yield*/, readOptionalSkillState(destination, resources)];
                                        case 2: return [2 /*return*/, (_a.original = _b.sent(),
                                                _a)];
                                    }
                                });
                            }); });
                        }))];
            }
        });
    });
};
var inspectCanonicalSkill = function (home, clientIds, environment, platform, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var destinations, issues, _a, _b, canonical, manifest, failureCause, installedDestination, _i, destinations_2, destination, root, pathIssues, _c, rootCanonical, rootHasFiles, rootIssues, _d, MANAGED_SKILL_FILES_1, relativePath, destination_1, original, cause_4, content;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                destinations = (0, exports.skillDestinations)(home, clientIds, environment, platform);
                if (!(clientIds === undefined)) return [3 /*break*/, 1];
                _a = [];
                return [3 /*break*/, 3];
            case 1:
                _b = [[]];
                return [4 /*yield*/, skillDirectoryIssues(destinations)];
            case 2:
                _a = __spreadArray.apply(void 0, _b.concat([(_e.sent()), true]));
                _e.label = 3;
            case 3:
                issues = _a;
                if (issues.length > 0)
                    return [2 /*return*/, (0, result_js_1.err)({
                            _tag: "SkillInspectionFailure",
                            issues: issues,
                            cause: issues,
                            manifest: undefined,
                        })];
                canonical = true;
                installedDestination = false;
                _i = 0, destinations_2 = destinations;
                _e.label = 4;
            case 4:
                if (!(_i < destinations_2.length)) return [3 /*break*/, 18];
                destination = destinations_2[_i];
                root = destination.path;
                if (!(clientIds === undefined)) return [3 /*break*/, 6];
                return [4 /*yield*/, skillDirectoryIssues([destination])];
            case 5:
                _c = _e.sent();
                return [3 /*break*/, 7];
            case 6:
                _c = [];
                _e.label = 7;
            case 7:
                pathIssues = _c;
                if (pathIssues.length > 0) {
                    issues.push.apply(issues, pathIssues);
                    if (failureCause === undefined)
                        failureCause = pathIssues;
                    installedDestination = true;
                    canonical = false;
                    return [3 /*break*/, 17];
                }
                rootCanonical = true;
                rootHasFiles = false;
                rootIssues = [];
                _d = 0, MANAGED_SKILL_FILES_1 = exports.MANAGED_SKILL_FILES;
                _e.label = 8;
            case 8:
                if (!(_d < MANAGED_SKILL_FILES_1.length)) return [3 /*break*/, 16];
                relativePath = MANAGED_SKILL_FILES_1[_d];
                destination_1 = (0, node_path_1.join)(root, relativePath);
                original = void 0;
                _e.label = 9;
            case 9:
                _e.trys.push([9, 11, , 12]);
                return [4 /*yield*/, readOptionalSkillState(destination_1, resources)];
            case 10:
                original = _e.sent();
                return [3 /*break*/, 12];
            case 11:
                cause_4 = _e.sent();
                if (cause_4 instanceof RegularFileRead_js_1.RegularFileCleanupFailure ||
                    cause_4 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                    throw cause_4;
                rootIssues.push({
                    path: destination_1,
                    kind: "unreadable",
                    detail: causeReason(cause_4),
                });
                if (failureCause === undefined)
                    failureCause = cause_4;
                rootCanonical = false;
                rootHasFiles = true;
                return [3 /*break*/, 15];
            case 12:
                if (original !== undefined)
                    rootHasFiles = true;
                if (relativePath === "SKILL.md" && manifest === undefined)
                    manifest = original === null || original === void 0 ? void 0 : original.bytes.toString("utf8");
                if (!(original === undefined)) return [3 /*break*/, 13];
                rootCanonical = false;
                return [3 /*break*/, 15];
            case 13:
                if (!rootCanonical) return [3 /*break*/, 15];
                return [4 /*yield*/, canonicalSkillContent(relativePath)];
            case 14:
                content = _e.sent();
                rootCanonical = original.bytes.equals(Buffer.from(content, "utf8"));
                _e.label = 15;
            case 15:
                _d++;
                return [3 /*break*/, 8];
            case 16:
                if (clientIds !== undefined || rootHasFiles || rootIssues.length > 0) {
                    installedDestination || (installedDestination = rootHasFiles);
                    canonical = canonical && rootCanonical;
                    issues.push.apply(issues, rootIssues);
                }
                _e.label = 17;
            case 17:
                _i++;
                return [3 /*break*/, 4];
            case 18: return [2 /*return*/, issues.length === 0
                    ? (0, result_js_1.ok)({ canonical: canonical, manifest: manifest, installedDestination: installedDestination })
                    : (0, result_js_1.err)({
                        _tag: "SkillInspectionFailure",
                        issues: issues,
                        cause: failureCause,
                        manifest: manifest,
                    })];
        }
    });
}); };
/** Report whether setup would change any file in the managed REA skill bundle. */
var canonicalSkillNeedsInstall = function (home_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1], args_1, true), void 0, function (home, clientIds, environment, platform, resources) {
        var inspection, cause_5;
        if (clientIds === void 0) { clientIds = []; }
        if (environment === void 0) { environment = {}; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, inspectCanonicalSkill(home, clientIds, environment, platform, resources)];
                case 1:
                    inspection = _a.sent();
                    return [2 /*return*/, !inspection.ok || !inspection.value.canonical];
                case 2:
                    cause_5 = _a.sent();
                    if (cause_5 instanceof RegularFileRead_js_1.RegularFileCleanupFailure ||
                        cause_5 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                        throw cause_5;
                    // A copy needs attention; selected-root admission decides whether it may be installed.
                    void cause_5;
                    return [2 /*return*/, true];
                case 3: return [2 /*return*/];
            }
        });
    });
};
exports.canonicalSkillNeedsInstall = canonicalSkillNeedsInstall;
var causeReason = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var causePath = function (cause) {
    return cause instanceof Error && "path" in cause && typeof cause.path === "string"
        ? cause.path
        : undefined;
};
var restoreSkillFiles = function (attempted, operations) { return __awaiter(void 0, void 0, void 0, function () {
    var failures, _i, _a, _b, destination, original, cause_6;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                failures = [];
                _i = 0, _a = __spreadArray([], attempted, true).reverse();
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 9];
                _b = _a[_i], destination = _b.destination, original = _b.original;
                _c.label = 2;
            case 2:
                _c.trys.push([2, 7, , 8]);
                if (!(original === undefined)) return [3 /*break*/, 4];
                return [4 /*yield*/, operations.remove(destination)];
            case 3:
                _c.sent();
                return [3 /*break*/, 6];
            case 4: return [4 /*yield*/, operations.write(destination, original.bytes, original.mode)];
            case 5:
                _c.sent();
                _c.label = 6;
            case 6: return [3 /*break*/, 8];
            case 7:
                cause_6 = _c.sent();
                failures.push({ path: destination, reason: causeReason(cause_6) });
                return [3 /*break*/, 8];
            case 8:
                _i++;
                return [3 /*break*/, 1];
            case 9: return [2 /*return*/, failures];
        }
    });
}); };
/** Transactionally install the canonical skill bundle and optional references. */
var installCanonicalSkill = function (home_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1], args_1, true), void 0, function (home, clientIds, environment, platform, operations, resources) {
        var attempted, stage, failingPath, recoveryPaths, canonical, changed, _a, changed_1, _b, destination, original, preserved, _c, changed_2, file, _d, changed_3, _e, destination, content, cause_7, rollbackFailures;
        var _f, _g, _h;
        if (clientIds === void 0) { clientIds = []; }
        if (environment === void 0) { environment = {}; }
        if (platform === void 0) { platform = process.platform; }
        if (operations === void 0) { operations = systemSkillInstallFileOperations; }
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    attempted = [];
                    stage = "prepare";
                    failingPath = "skill bundle";
                    recoveryPaths = new Map();
                    _j.label = 1;
                case 1:
                    _j.trys.push([1, 16, , 18]);
                    return [4 /*yield*/, canonicalSkillFiles(home, clientIds, environment, platform, resources)];
                case 2:
                    canonical = _j.sent();
                    changed = canonical.filter(function (_a) {
                        var content = _a.content, original = _a.original;
                        return (original === null || original === void 0 ? void 0 : original.bytes.equals(Buffer.from(content, "utf8"))) !== true;
                    });
                    if (changed.length === 0)
                        return [2 /*return*/, (0, result_js_1.ok)("unchanged")];
                    stage = "backup";
                    _a = 0, changed_1 = changed;
                    _j.label = 3;
                case 3:
                    if (!(_a < changed_1.length)) return [3 /*break*/, 7];
                    _b = changed_1[_a], destination = _b.destination, original = _b.original;
                    failingPath = destination;
                    return [4 /*yield*/, operations.mkdir((0, node_path_1.dirname)(destination))];
                case 4:
                    _j.sent();
                    if (!(original !== undefined)) return [3 /*break*/, 6];
                    return [4 /*yield*/, (0, SetupRecoveryBackup_js_1.preserveCurrentRecoveryBackup)("".concat(destination, ".rea.backup"), destination, original.bytes, __assign({ copy: operations.backup }, (resources === undefined ? {} : { resources: resources })))];
                case 5:
                    preserved = _j.sent();
                    if (!preserved.ok)
                        throw new Error(preserved.error.detail);
                    recoveryPaths.set(destination, preserved.value);
                    _j.label = 6;
                case 6:
                    _a++;
                    return [3 /*break*/, 3];
                case 7:
                    stage = "write";
                    _c = 0, changed_2 = changed;
                    _j.label = 8;
                case 8:
                    if (!(_c < changed_2.length)) return [3 /*break*/, 11];
                    file = changed_2[_c];
                    failingPath = file.destination;
                    // An atomic writer can publish and then reject; include the target before
                    // entering it so rollback covers that ambiguous outcome.
                    attempted.push(file);
                    return [4 /*yield*/, operations.write(file.destination, file.content, (_g = (_f = file.original) === null || _f === void 0 ? void 0 : _f.mode) !== null && _g !== void 0 ? _g : 384)];
                case 9:
                    _j.sent();
                    _j.label = 10;
                case 10:
                    _c++;
                    return [3 /*break*/, 8];
                case 11:
                    stage = "readback";
                    _d = 0, changed_3 = changed;
                    _j.label = 12;
                case 12:
                    if (!(_d < changed_3.length)) return [3 /*break*/, 15];
                    _e = changed_3[_d], destination = _e.destination, content = _e.content;
                    failingPath = destination;
                    return [4 /*yield*/, readSkillFileState(destination, resources)];
                case 13:
                    if (!(_j.sent()).bytes.equals(Buffer.from(content, "utf8")))
                        throw new Error("skill readback mismatch: ".concat(destination));
                    _j.label = 14;
                case 14:
                    _d++;
                    return [3 /*break*/, 12];
                case 15: return [2 /*return*/, (0, result_js_1.ok)("installed")];
                case 16:
                    cause_7 = _j.sent();
                    if (stage === "prepare" && cause_7 instanceof SetupSkillInstallError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_7)];
                    failingPath = (_h = causePath(cause_7)) !== null && _h !== void 0 ? _h : failingPath;
                    return [4 /*yield*/, restoreSkillFiles(attempted, operations)];
                case 17:
                    rollbackFailures = _j.sent();
                    return [2 /*return*/, (0, result_js_1.err)(new SetupSkillInstallError({
                            path: failingPath,
                            stage: stage,
                            reason: causeReason(cause_7),
                            rollbackFailures: rollbackFailures,
                            recoveryBackupPaths: attempted.flatMap(function (_a) {
                                var destination = _a.destination, original = _a.original;
                                return original === undefined || recoveryPaths.get(destination) === undefined
                                    ? []
                                    : [recoveryPaths.get(destination)];
                            }),
                            cause: cause_7,
                        }))];
                case 18: return [2 /*return*/];
            }
        });
    });
};
exports.installCanonicalSkill = installCanonicalSkill;
/** Read installed skill metadata and compare every managed location. */
var readInstalledSkillIdentity = function (home_1, clientIds_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([home_1, clientIds_1], args_1, true), void 0, function (home, clientIds, environment, platform, resources) {
        var inspection, content, issues, toolCount;
        var _a, _b, _c;
        if (environment === void 0) { environment = {}; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, inspectCanonicalSkill(home, clientIds, environment, platform, resources)];
                case 1:
                    inspection = _d.sent();
                    if (inspection.ok && !inspection.value.installedDestination)
                        return [2 /*return*/, undefined];
                    content = inspection.ok
                        ? inspection.value.manifest
                        : inspection.error.manifest;
                    issues = inspection.ok ? [] : inspection.error.issues;
                    toolCount = content === undefined
                        ? undefined
                        : (_a = /^\s{2}tool_count:\s*(\d+)\s*$/mu.exec(content)) === null || _a === void 0 ? void 0 : _a[1];
                    return [2 /*return*/, __assign({ canonical: inspection.ok && inspection.value.canonical, version: content === undefined
                                ? null
                                : ((_c = (_b = /^\s{2}version:\s*"([^"]+)"\s*$/mu.exec(content)) === null || _b === void 0 ? void 0 : _b[1]) !== null && _c !== void 0 ? _c : null), toolCount: toolCount === undefined ? null : Number.parseInt(toolCount, 10) }, (issues.length === 0 ? {} : { issues: issues }))];
            }
        });
    });
};
exports.readInstalledSkillIdentity = readInstalledSkillIdentity;
