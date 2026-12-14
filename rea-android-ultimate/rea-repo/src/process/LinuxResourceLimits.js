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
exports.readLinuxResourceLimits = exports.clampLinuxResourceLimits = exports.prlimitArgumentVector = exports.BOUNDED_PRODUCER_LIMITS = void 0;
var promises_1 = require("node:fs/promises");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var rows = {
    address_space_bytes: "Max address space",
    file_bytes: "Max file size",
    cpu_seconds: "Max cpu time",
};
/** Bound the resident input copy and retained text before allocation/collection. */
exports.BOUNDED_PRODUCER_LIMITS = {
    input_bytes: 32 * 1024 * 1024,
    output_bytes: 4 * 1024 * 1024,
    command_timeout_ms: 30000,
    address_space_bytes: 1024 * 1024 * 1024,
    file_bytes: 64 * 1024 * 1024,
    cpu_seconds: 30,
};
/** Pin soft and hard ceilings together, then hand the producer argv to the limiter. */
var prlimitArgumentVector = function (limits, command) { return [
    "--as=".concat(limits.address_space_bytes, ":").concat(limits.address_space_bytes),
    "--fsize=".concat(limits.file_bytes, ":").concat(limits.file_bytes),
    "--cpu=".concat(limits.cpu_seconds, ":").concat(limits.cpu_seconds),
    "--core=0:0",
    "--",
    command,
]; };
exports.prlimitArgumentVector = prlimitArgumentVector;
/** Never raise either inherited soft policy or hard ceiling. */
var clampLinuxResourceLimits = function (configured, report) {
    var _a;
    var effective = __assign({}, configured);
    var _loop_1 = function (key) {
        var matches = report
            .split("\n")
            .filter(function (line) { return line.startsWith("".concat(rows[key], " ")); });
        var values = (_a = matches[0]) === null || _a === void 0 ? void 0 : _a.slice(rows[key].length).trim().split(/\s+/u);
        if (matches.length !== 1 || values === undefined || values.length !== 3)
            throw new Error("Cannot establish inherited Linux limit: ".concat(rows[key]));
        var ceiling = BigInt(configured[key]);
        for (var _c = 0, _d = values.slice(0, 2); _c < _d.length; _c++) {
            var token = _d[_c];
            if (token === "unlimited")
                continue;
            if (!/^[0-9]+$/u.test(token))
                throw new Error("Invalid inherited Linux limit: ".concat(rows[key]));
            var value = BigInt(token);
            if (value < ceiling)
                ceiling = value;
        }
        effective[key] = Number(ceiling);
    };
    for (var _i = 0, _b = Object.keys(rows); _i < _b.length; _i++) {
        var key = _b[_i];
        _loop_1(key);
    }
    return effective;
};
exports.clampLinuxResourceLimits = clampLinuxResourceLimits;
/** Read the trusted kernel report with a fixed allocation before spawning. */
var readLinuxResourceLimits = function (configured, resourceScope) { return __awaiter(void 0, void 0, void 0, function () {
    var file, owner, failure, buffer, bytesRead, cause_1, cleaned;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.open)("/proc/self/limits", "r")];
            case 1:
                file = _a.sent();
                owner = new OwnedFileHandle_js_1.OwnedFileHandle(file);
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, 5, 10]);
                buffer = Buffer.alloc(16 * 1024);
                return [4 /*yield*/, file.read(buffer, 0, buffer.length, 0)];
            case 3:
                bytesRead = (_a.sent()).bytesRead;
                if (bytesRead === buffer.length)
                    throw new Error("Inherited Linux limits exceed the report budget.");
                return [2 /*return*/, (0, exports.clampLinuxResourceLimits)(configured, buffer.subarray(0, bytesRead).toString("utf8"))];
            case 4:
                cause_1 = _a.sent();
                failure = cause_1;
                throw cause_1;
            case 5:
                if (!(resourceScope === undefined)) return [3 /*break*/, 7];
                return [4 /*yield*/, file.close()];
            case 6:
                _a.sent();
                return [3 /*break*/, 9];
            case 7: return [4 /*yield*/, resourceScope.release({
                    kind: "file-handle",
                    resource: "/proc/self/limits",
                    handle: owner,
                })];
            case 8:
                cleaned = _a.sent();
                if (cleaned.kind === "failed")
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure !== null && failure !== void 0 ? failure : cleaned.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleaned.cause, "/proc/self/limits"));
                _a.label = 9;
            case 9: return [7 /*endfinally*/];
            case 10: return [2 /*return*/];
        }
    });
}); };
exports.readLinuxResourceLimits = readLinuxResourceLimits;
