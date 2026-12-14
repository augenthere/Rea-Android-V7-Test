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
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.acquireHopperReleaseCacheLease = exports.acquireLinuxHopperApplicationLease = exports.acquireHopperTargetLease = exports.HOPPER_TARGET_LEASE_DIRECTORY = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_net_1 = require("node:net");
var node_path_1 = require("node:path");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var safeJson_js_1 = require("../domain/safeJson.js");
/** Shared private parent of Hopper lease sockets; it outlives individual sessions. */
exports.HOPPER_TARGET_LEASE_DIRECTORY = (0, node_path_1.join)("/tmp", "rea-hopper-".concat((_b = (_a = process.getuid) === null || _a === void 0 ? void 0 : _a.call(process)) !== null && _b !== void 0 ? _b : 0));
/** Keep two REA processes from opening duplicate Hopper documents for one target/profile. */
var acquireHopperTargetLease = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var targetPath, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.realpath)(input.targetPath)];
            case 1:
                targetPath = _a.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_1 = _a.sent();
                throw new hopperErrors_js_1.HopperStartError({
                    cause: cause_1,
                    userMessage: "REA could not resolve Hopper target ".concat(JSON.stringify(input.targetPath), " to a canonical path before reserving the document. Confirm that the target exists and its path is accessible."),
                });
            case 3: return [2 /*return*/, acquireLease(__assign(__assign({}, input), { identity: {
                        targetPath: targetPath,
                        targetKind: input.targetKind,
                        loaderArgs: input.loaderArgs,
                    } }))];
        }
    });
}); };
exports.acquireHopperTargetLease = acquireHopperTargetLease;
/** Reserve the Linux demo's singleton application before it can forward a target to another owner. */
var acquireLinuxHopperApplicationLease = function (input) {
    return acquireLease(__assign(__assign({}, input), { identity: { application: "linux-hopper-demo" } }));
};
exports.acquireLinuxHopperApplicationLease = acquireLinuxHopperApplicationLease;
/** Serialize approved publication/repair of one canonical signed-package entry. */
var acquireHopperReleaseCacheLease = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _a = acquireLease;
                _b = {
                    runId: input.runId
                };
                _c = {};
                return [4 /*yield*/, (0, promises_1.realpath)(input.cacheDirectory)];
            case 1: return [2 /*return*/, _a.apply(void 0, [(_b.identity = (_c.cacheDirectory = _d.sent(),
                        _c.launcherSha256 = input.launcherSha256,
                        _c.operation = "signed-package-retention",
                        _c),
                        _b)])];
        }
    });
}); };
exports.acquireHopperReleaseCacheLease = acquireHopperReleaseCacheLease;
var acquireLease = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var directory, key, socketPath, owner, acquisition, recoveryPath, recovered, cause_2;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                directory = (_a = input.directory) !== null && _a !== void 0 ? _a : exports.HOPPER_TARGET_LEASE_DIRECTORY;
                return [4 /*yield*/, ensureLeaseDirectory(directory)];
            case 1:
                _b.sent();
                key = (0, node_crypto_1.createHash)("sha256")
                    .update(JSON.stringify(input.identity))
                    .digest("hex")
                    .slice(0, 32);
                socketPath = (0, node_path_1.join)(directory, "".concat(key, ".sock"));
                owner = { runId: input.runId, processId: process.pid };
                return [4 /*yield*/, tryAcquireLease(socketPath, owner)];
            case 2:
                acquisition = _b.sent();
                if (typeof acquisition !== "string")
                    return [2 /*return*/, acquisition];
                recoveryPath = "".concat(socketPath, ".recovery");
                return [4 /*yield*/, reserveRecovery(recoveryPath)];
            case 3:
                _b.sent();
                _b.label = 4;
            case 4:
                _b.trys.push([4, , 10, 16]);
                return [4 /*yield*/, tryAcquireLease(socketPath, owner)];
            case 5:
                recovered = _b.sent();
                if (!(recovered === "stale")) return [3 /*break*/, 7];
                return [4 /*yield*/, (0, promises_1.rm)(socketPath, { force: true })];
            case 6:
                _b.sent();
                _b.label = 7;
            case 7:
                if (!(typeof recovered === "string")) return [3 /*break*/, 9];
                return [4 /*yield*/, tryAcquireLease(socketPath, owner)];
            case 8:
                recovered = _b.sent();
                _b.label = 9;
            case 9:
                if (typeof recovered !== "string")
                    return [2 /*return*/, recovered];
                throw new hopperErrors_js_1.HopperStartError({
                    userMessage: "REA could not reserve Hopper for this request. Close competing REA sessions and retry.",
                });
            case 10:
                _b.trys.push([10, 12, , 15]);
                return [4 /*yield*/, (0, promises_1.rmdir)(recoveryPath)];
            case 11:
                _b.sent();
                return [3 /*break*/, 15];
            case 12:
                cause_2 = _b.sent();
                if (!(typeof recovered !== "string" && (recovered === null || recovered === void 0 ? void 0 : recovered.acquired))) return [3 /*break*/, 14];
                return [4 /*yield*/, recovered.lease.release()];
            case 13:
                _b.sent();
                _b.label = 14;
            case 14: throw new hopperErrors_js_1.HopperStartError({
                cause: cause_2,
                userMessage: "REA could not remove its Hopper recovery directory at ".concat(JSON.stringify(recoveryPath), ". Check this directory's write access before retrying."),
            });
            case 15: return [7 /*endfinally*/];
            case 16: return [2 /*return*/];
        }
    });
}); };
var reserveRecovery = function (recoveryPath) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_3, busy;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.mkdir)(recoveryPath, { mode: 448 })];
            case 1:
                _a.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_3 = _a.sent();
                busy = typeof cause_3 === "object" &&
                    cause_3 !== null &&
                    Reflect.get(cause_3, "code") === "EEXIST";
                throw new hopperErrors_js_1.HopperStartError({
                    cause: cause_3,
                    userMessage: busy
                        ? "REA could not reserve Hopper lease recovery at ".concat(JSON.stringify(recoveryPath), "; the existing socket was left unchanged. Retry after concurrent startup finishes. If recovery was interrupted, stop REA sessions and remove this recovery directory before retrying.")
                        : "REA could not create its Hopper recovery directory at ".concat(JSON.stringify(recoveryPath), "; the existing socket was left unchanged. Check the parent directory's write access before retrying."),
                });
            case 3: return [2 /*return*/];
        }
    });
}); };
var tryAcquireLease = function (socketPath, owner) { return __awaiter(void 0, void 0, void 0, function () {
    var server, existingOwner, cause_4, released;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                server = (0, node_net_1.createServer)(function (socket) { return sendOwner(socket, owner); });
                // The lease lives exactly as long as its owning process. A lease retained
                // after unconfirmed cleanup must not keep a completed one-shot command
                // alive; process exit leaves a stale socket that later acquirers recover.
                server.unref();
                return [4 /*yield*/, bind(server, socketPath)];
            case 1:
                if (!!(_a.sent())) return [3 /*break*/, 3];
                return [4 /*yield*/, readOwner(socketPath)];
            case 2:
                existingOwner = _a.sent();
                return [2 /*return*/, typeof existingOwner === "string"
                        ? existingOwner
                        : { acquired: false, owner: existingOwner }];
            case 3:
                _a.trys.push([3, 5, , 7]);
                return [4 /*yield*/, (0, promises_1.chmod)(socketPath, 384)];
            case 4:
                _a.sent();
                return [3 /*break*/, 7];
            case 5:
                cause_4 = _a.sent();
                return [4 /*yield*/, closeServer(server)];
            case 6:
                _a.sent();
                throw cause_4;
            case 7:
                released = false;
                return [2 /*return*/, {
                        acquired: true,
                        lease: {
                            socketPath: socketPath,
                            release: function () { return __awaiter(void 0, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            if (released)
                                                return [2 /*return*/];
                                            // Node removes a bound Unix socket on close. A second unlink here
                                            // could remove a new owner's socket bound after that close.
                                            return [4 /*yield*/, closeServer(server)];
                                        case 1:
                                            // Node removes a bound Unix socket on close. A second unlink here
                                            // could remove a new owner's socket bound after that close.
                                            _a.sent();
                                            released = true;
                                            return [2 /*return*/];
                                    }
                                });
                            }); },
                        },
                    }];
        }
    });
}); };
var ensureLeaseDirectory = function (directory) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_5, handle, directoryStat, posixPermissionsApply, afterChmod, cause_6, accessDenied;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _c.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.mkdir)(directory, { recursive: true, mode: 448 })];
            case 1:
                _c.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_5 = _c.sent();
                throw new hopperErrors_js_1.HopperStartError({
                    cause: cause_5,
                    userMessage: "REA could not create its private Hopper lease directory.",
                });
            case 3:
                _c.trys.push([3, 9, 10, 12]);
                return [4 /*yield*/, (0, promises_1.open)(directory, node_fs_1.constants.O_RDONLY |
                        ((_a = node_fs_1.constants.O_DIRECTORY) !== null && _a !== void 0 ? _a : 0) |
                        ((_b = node_fs_1.constants.O_NOFOLLOW) !== null && _b !== void 0 ? _b : 0))];
            case 4:
                handle = _c.sent();
                return [4 /*yield*/, handle.stat()];
            case 5:
                directoryStat = _c.sent();
                if (directoryStat.isSymbolicLink() ||
                    directoryStat.isDirectory() === false ||
                    (process.getuid !== undefined && directoryStat.uid !== process.getuid()))
                    throw new hopperErrors_js_1.HopperStartError({
                        userMessage: "REA's Hopper lease directory is not a private directory owned by this user.",
                    });
                posixPermissionsApply = process.getuid !== undefined;
                if (!(posixPermissionsApply && (directoryStat.mode & 63) !== 0)) return [3 /*break*/, 8];
                return [4 /*yield*/, handle.chmod(448)];
            case 6:
                _c.sent();
                return [4 /*yield*/, handle.stat()];
            case 7:
                afterChmod = _c.sent();
                if (afterChmod.isSymbolicLink() ||
                    afterChmod.isDirectory() === false ||
                    (afterChmod.mode & 63) !== 0)
                    throw new hopperErrors_js_1.HopperStartError({
                        userMessage: "REA's Hopper lease directory permissions could not be secured.",
                    });
                _c.label = 8;
            case 8: return [3 /*break*/, 12];
            case 9:
                cause_6 = _c.sent();
                if (cause_6 instanceof hopperErrors_js_1.HopperStartError)
                    throw cause_6;
                accessDenied = process.getuid !== undefined &&
                    cause_6 instanceof Error &&
                    "code" in cause_6 &&
                    cause_6.code === "EACCES";
                throw new hopperErrors_js_1.HopperStartError({
                    cause: cause_6,
                    userMessage: accessDenied
                        ? "REA could not access its Hopper lease directory at ".concat(JSON.stringify(directory), ". Check its ownership and parent-directory access. For a directory you own, restore owner-only read, write, and search permissions (0700), then retry.")
                        : "REA could not inspect its private Hopper lease directory.",
                });
            case 10: return [4 /*yield*/, (handle === null || handle === void 0 ? void 0 : handle.close())];
            case 11:
                _c.sent();
                return [7 /*endfinally*/];
            case 12: return [2 /*return*/];
        }
    });
}); };
var bind = function (server, socketPath) {
    return new Promise(function (resolveBind, reject) {
        var onError = function (error) {
            server.removeListener("listening", onListening);
            if (error.code === "EADDRINUSE")
                resolveBind(false);
            else
                reject(error);
        };
        var onListening = function () {
            server.removeListener("error", onError);
            resolveBind(true);
        };
        server.once("error", onError);
        server.once("listening", onListening);
        server.listen(socketPath);
    });
};
var sendOwner = function (socket, owner) {
    socket.end("".concat(JSON.stringify(owner), "\n"));
};
var readOwner = function (socketPath) {
    return new Promise(function (resolveOwner, rejectOwner) {
        var socket = (0, node_net_1.createConnection)(socketPath);
        var response = "";
        var settled = false;
        var fail = function (reason, cause) {
            if (settled)
                return;
            settled = true;
            clearTimeout(timer);
            socket.destroy();
            rejectOwner(new hopperErrors_js_1.HopperStartError({
                cause: cause,
                userMessage: "REA could not verify the existing Hopper lease (".concat(reason, "); it was left unchanged. Retry when the owning REA session is responsive."),
            }));
        };
        var timer = setTimeout(function () { return fail("owner response timed out"); }, 250);
        var finish = function (owner) {
            if (settled)
                return;
            settled = true;
            clearTimeout(timer);
            socket.destroy();
            resolveOwner(owner);
        };
        socket.on("data", function (chunk) {
            response += chunk.toString("utf8");
            var newline = response.indexOf("\n");
            if (newline < 0)
                return;
            var parsed = (0, safeJson_js_1.safeParseJson)(response.slice(0, newline));
            if (!parsed.ok) {
                fail("malformed owner response");
                return;
            }
            var value = parsed.value;
            var runId = typeof value === "object" && value !== null
                ? Reflect.get(value, "runId")
                : undefined;
            var processId = typeof value === "object" && value !== null
                ? Reflect.get(value, "processId")
                : undefined;
            if (typeof runId === "string" &&
                runId.length > 0 &&
                typeof processId === "number" &&
                Number.isSafeInteger(processId) &&
                processId > 0)
                finish({ runId: runId, processId: processId });
            else
                fail("invalid owner identity");
        });
        socket.on("error", function (cause) {
            var _a;
            if (cause.code === "ENOENT")
                finish("missing");
            else if (cause.code === "ECONNREFUSED")
                finish("stale");
            else
                fail((_a = cause.code) !== null && _a !== void 0 ? _a : "owner connection failed", cause);
        });
        socket.on("end", function () { return fail("owner closed without a complete response"); });
    });
};
var closeServer = function (server) {
    return new Promise(function (resolveClose, reject) {
        if (!server.listening) {
            resolveClose();
            return;
        }
        server.close(function (error) { return (error ? reject(error) : resolveClose()); });
    });
};
