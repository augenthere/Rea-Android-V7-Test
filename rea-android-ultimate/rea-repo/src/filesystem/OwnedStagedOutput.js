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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _OwnedStagedOutput_instances, _OwnedStagedOutput_file, _OwnedStagedOutput_fileIdentity, _OwnedStagedOutput_fileRemovedByOwner, _OwnedStagedOutput_publishedRename, _OwnedStagedOutput_closeAttempt, _OwnedStagedOutput_closed, _OwnedStagedOutput_identityFailure, _OwnedStagedOutput_cleanup, _OwnedStagedOutput_verifiedDirectory;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnedStagedOutput = void 0;
var promises_1 = require("node:fs/promises");
var identityOf = function (stats) { return ({
    dev: stats.dev,
    ino: stats.ino,
}); };
var sameIdentity = function (stats, identity) {
    return stats.dev === identity.dev && stats.ino === identity.ino;
};
/** One atomically staged file and directory retained through verified cleanup. */
var OwnedStagedOutput = /** @class */ (function () {
    function OwnedStagedOutput(directory, directoryIdentity) {
        _OwnedStagedOutput_instances.add(this);
        this.directory = directory;
        this.directoryIdentity = directoryIdentity;
        _OwnedStagedOutput_file.set(this, void 0);
        _OwnedStagedOutput_fileIdentity.set(this, void 0);
        _OwnedStagedOutput_fileRemovedByOwner.set(this, false);
        _OwnedStagedOutput_publishedRename.set(this, false);
        _OwnedStagedOutput_closeAttempt.set(this, void 0);
        _OwnedStagedOutput_closed.set(this, false);
        _OwnedStagedOutput_identityFailure.set(this, void 0);
    }
    OwnedStagedOutput.create = function (directory) {
        return __awaiter(this, void 0, void 0, function () {
            var stats, cause_1, owner;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, (0, promises_1.lstat)(directory)];
                    case 1:
                        stats = _a.sent();
                        if (!stats.isDirectory() || stats.isSymbolicLink())
                            return [2 /*return*/, new OwnedStagedOutput(directory, undefined)];
                        return [2 /*return*/, new OwnedStagedOutput(directory, identityOf(stats))];
                    case 2:
                        cause_1 = _a.sent();
                        owner = new OwnedStagedOutput(directory, undefined);
                        __classPrivateFieldSet(owner, _OwnedStagedOutput_identityFailure, cause_1, "f");
                        return [2 /*return*/, owner];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    OwnedStagedOutput.prototype.setFile = function (file) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, cause_2;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _OwnedStagedOutput_file, "f") !== undefined)
                            throw new Error("Staged output already owns a file handle");
                        __classPrivateFieldSet(this, _OwnedStagedOutput_file, file, "f");
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 3, , 4]);
                        _a = [this, _OwnedStagedOutput_fileIdentity];
                        _b = identityOf;
                        return [4 /*yield*/, file.handle.stat()];
                    case 2:
                        __classPrivateFieldSet.apply(void 0, _a.concat([_b.apply(void 0, [_c.sent()]), "f"]));
                        return [3 /*break*/, 4];
                    case 3:
                        cause_2 = _c.sent();
                        // The handle remains owned; cleanup will close it and refuse pathname removal.
                        __classPrivateFieldSet(this, _OwnedStagedOutput_identityFailure, cause_2, "f");
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /** Verify that the path still names the exact closed file before publication. */
    OwnedStagedOutput.prototype.assertReadyForPublication = function (content) {
        return __awaiter(this, void 0, void 0, function () {
            var stagedFile;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _OwnedStagedOutput_instances, "m", _OwnedStagedOutput_verifiedDirectory).call(this)];
                    case 1:
                        _a.sent();
                        if (__classPrivateFieldGet(this, _OwnedStagedOutput_fileIdentity, "f") === undefined)
                            throw new Error("Cannot verify staged file identity", {
                                cause: __classPrivateFieldGet(this, _OwnedStagedOutput_identityFailure, "f"),
                            });
                        return [4 /*yield*/, (0, promises_1.lstat)(content)];
                    case 2:
                        stagedFile = _a.sent();
                        if (!stagedFile.isFile() ||
                            stagedFile.isSymbolicLink() ||
                            !sameIdentity(stagedFile, __classPrivateFieldGet(this, _OwnedStagedOutput_fileIdentity, "f")))
                            throw new Error("Staged file identity changed: ".concat(content));
                        return [2 /*return*/];
                }
            });
        });
    };
    OwnedStagedOutput.prototype.closeFile = function () {
        var _a, _b;
        return (_b = (_a = __classPrivateFieldGet(this, _OwnedStagedOutput_file, "f")) === null || _a === void 0 ? void 0 : _a.close()) !== null && _b !== void 0 ? _b : Promise.resolve();
    };
    /** Record that the staged file moved to the published destination by rename. */
    OwnedStagedOutput.prototype.recordPublishedRename = function () {
        __classPrivateFieldSet(this, _OwnedStagedOutput_publishedRename, true, "f");
    };
    /** Close the owned descriptor and remove only the exact staged entries. */
    OwnedStagedOutput.prototype.close = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _OwnedStagedOutput_closed, "f"))
            return Promise.resolve();
        if (__classPrivateFieldGet(this, _OwnedStagedOutput_closeAttempt, "f") !== undefined)
            return __classPrivateFieldGet(this, _OwnedStagedOutput_closeAttempt, "f");
        var attempt = Promise.resolve().then(function () { return __classPrivateFieldGet(_this, _OwnedStagedOutput_instances, "m", _OwnedStagedOutput_cleanup).call(_this); });
        __classPrivateFieldSet(this, _OwnedStagedOutput_closeAttempt, attempt, "f");
        void attempt.then(function () {
            __classPrivateFieldSet(_this, _OwnedStagedOutput_closed, true, "f");
            __classPrivateFieldSet(_this, _OwnedStagedOutput_closeAttempt, undefined, "f");
        }, function () {
            __classPrivateFieldSet(_this, _OwnedStagedOutput_closeAttempt, undefined, "f");
        });
        return attempt;
    };
    return OwnedStagedOutput;
}());
exports.OwnedStagedOutput = OwnedStagedOutput;
_OwnedStagedOutput_file = new WeakMap(), _OwnedStagedOutput_fileIdentity = new WeakMap(), _OwnedStagedOutput_fileRemovedByOwner = new WeakMap(), _OwnedStagedOutput_publishedRename = new WeakMap(), _OwnedStagedOutput_closeAttempt = new WeakMap(), _OwnedStagedOutput_closed = new WeakMap(), _OwnedStagedOutput_identityFailure = new WeakMap(), _OwnedStagedOutput_instances = new WeakSet(), _OwnedStagedOutput_cleanup = function _OwnedStagedOutput_cleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var content, stagedFile, cause_3, remaining;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, this.closeFile()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _OwnedStagedOutput_instances, "m", _OwnedStagedOutput_verifiedDirectory).call(this)];
                case 2:
                    _a.sent();
                    content = "".concat(this.directory, "/content");
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, (0, promises_1.lstat)(content)];
                case 4:
                    stagedFile = _a.sent();
                    return [3 /*break*/, 6];
                case 5:
                    cause_3 = _a.sent();
                    if (errorCode(cause_3) === "ENOENT" &&
                        (__classPrivateFieldGet(this, _OwnedStagedOutput_file, "f") === undefined ||
                            __classPrivateFieldGet(this, _OwnedStagedOutput_fileRemovedByOwner, "f") ||
                            __classPrivateFieldGet(this, _OwnedStagedOutput_publishedRename, "f"))) {
                        stagedFile = undefined;
                    }
                    else if (errorCode(cause_3) === "ENOENT") {
                        throw new Error("Owned staged file disappeared: ".concat(content), {
                            cause: cause_3,
                        });
                    }
                    else {
                        throw cause_3;
                    }
                    return [3 /*break*/, 6];
                case 6:
                    if (!(stagedFile !== undefined)) return [3 /*break*/, 8];
                    if (!stagedFile.isFile() ||
                        stagedFile.isSymbolicLink() ||
                        __classPrivateFieldGet(this, _OwnedStagedOutput_fileIdentity, "f") === undefined ||
                        !sameIdentity(stagedFile, __classPrivateFieldGet(this, _OwnedStagedOutput_fileIdentity, "f")))
                        throw new Error("Staged file identity changed: ".concat(content));
                    return [4 /*yield*/, (0, promises_1.unlink)(content)];
                case 7:
                    _a.sent();
                    __classPrivateFieldSet(this, _OwnedStagedOutput_fileRemovedByOwner, true, "f");
                    _a.label = 8;
                case 8: return [4 /*yield*/, (0, promises_1.readdir)(this.directory)];
                case 9:
                    remaining = _a.sent();
                    if (remaining.length > 0)
                        throw new Error("Unexpected staging entries remain in ".concat(this.directory, ": ").concat(remaining.join(", ")));
                    return [4 /*yield*/, __classPrivateFieldGet(this, _OwnedStagedOutput_instances, "m", _OwnedStagedOutput_verifiedDirectory).call(this)];
                case 10:
                    _a.sent();
                    return [4 /*yield*/, (0, promises_1.rmdir)(this.directory)];
                case 11:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}, _OwnedStagedOutput_verifiedDirectory = function _OwnedStagedOutput_verifiedDirectory() {
    return __awaiter(this, void 0, void 0, function () {
        var directory;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (this.directoryIdentity === undefined)
                        throw new Error("Cannot verify staging directory ownership: ".concat(this.directory), {
                            cause: __classPrivateFieldGet(this, _OwnedStagedOutput_identityFailure, "f"),
                        });
                    return [4 /*yield*/, (0, promises_1.lstat)(this.directory)];
                case 1:
                    directory = _a.sent();
                    if (!directory.isDirectory() ||
                        directory.isSymbolicLink() ||
                        !sameIdentity(directory, this.directoryIdentity))
                        throw new Error("Staging directory identity changed: ".concat(this.directory));
                    return [2 /*return*/];
            }
        });
    });
};
var errorCode = function (cause) {
    return typeof cause === "object" && cause !== null && "code" in cause
        ? cause.code
        : undefined;
};
