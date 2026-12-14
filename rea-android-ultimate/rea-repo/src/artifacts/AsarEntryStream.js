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
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readValidatedAsarEntry = exports.closeAsarHandle = void 0;
var node_stream_1 = require("node:stream");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
/** Close an ASAR file handle before honoring cancellation of an empty member. */
var closeAsarHandle = function (close, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, close()];
            case 1:
                _a.sent();
                abortIfNeeded(signal);
                return [2 /*return*/];
        }
    });
}); };
exports.closeAsarHandle = closeAsarHandle;
/** Validate and contextualize bytes read from one ASAR member source. */
var readValidatedAsarEntry = function (source, expectedBytes, entryPath, archivePath, signal) {
    var expectedExtent = expectedBytes === undefined ? undefined : BigInt(expectedBytes);
    var completionFailure = function () {
        var coverage = source.readCoverage();
        if (coverage.kind !== "complete")
            return new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR entry read coverage is incomplete: ".concat(entryPath));
        if (expectedExtent !== undefined && coverage.bytes !== expectedExtent)
            return new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR entry size disagrees with its header: ".concat(entryPath));
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
            return new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "ASAR operation cancelled", { cause: signal.reason });
        return undefined;
    };
    var output = node_stream_1.Readable.from((function () {
        return __asyncGenerator(this, arguments, function () {
            var iterator, next, chunk, coverage, failure_1, failure, cause_1, _a;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        iterator = source[Symbol.asyncIterator]();
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 7, 8, 12]);
                        _c.label = 2;
                    case 2:
                        if (!true) return [3 /*break*/, 6];
                        return [4 /*yield*/, __await(iterator.next())];
                    case 3:
                        next = _c.sent();
                        if (next.done)
                            return [3 /*break*/, 6];
                        chunk = next.value;
                        if (!Buffer.isBuffer(chunk) && !(chunk instanceof Uint8Array))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR entry did not return bytes: ".concat(entryPath));
                        coverage = source.readCoverage();
                        if (expectedExtent !== undefined && coverage.bytes > expectedExtent)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR entry exceeded its declared size: ".concat(entryPath));
                        if (coverage.kind === "complete" && (signal === null || signal === void 0 ? void 0 : signal.aborted)) {
                            failure_1 = completionFailure();
                            if (failure_1 !== undefined)
                                throw failure_1;
                        }
                        return [4 /*yield*/, __await(chunk)];
                    case 4: return [4 /*yield*/, _c.sent()];
                    case 5:
                        _c.sent();
                        return [3 /*break*/, 2];
                    case 6:
                        failure = completionFailure();
                        if (failure !== undefined)
                            throw failure;
                        return [3 /*break*/, 12];
                    case 7:
                        cause_1 = _c.sent();
                        throw asarFailure(archivePath, "read ".concat(entryPath), cause_1);
                    case 8:
                        _c.trys.push([8, 10, , 11]);
                        return [4 /*yield*/, __await(((_b = iterator.return) === null || _b === void 0 ? void 0 : _b.call(iterator)))];
                    case 9:
                        _c.sent();
                        return [3 /*break*/, 11];
                    case 10:
                        _a = _c.sent();
                        return [3 /*break*/, 11];
                    case 11:
                        if (!source.destroyed)
                            source.destroy();
                        return [7 /*endfinally*/];
                    case 12: return [2 /*return*/];
                }
            });
        });
    })());
    var onSourceError = function (cause) {
        var completedCancellation = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
            cause.reason === "cancelled" &&
            source.readCoverage().kind === "complete"
            ? completionFailure()
            : undefined;
        output.destroy(completedCancellation !== null && completedCancellation !== void 0 ? completedCancellation : asarFailure(archivePath, "read ".concat(entryPath), cause));
    };
    source.on("error", onSourceError);
    source.once("close", function () { return source.removeListener("error", onSourceError); });
    var onAbort = function () {
        if (source.readCoverage().kind === "complete" &&
            !output.destroyed &&
            (source.errored === null ||
                (source.errored instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                    source.errored.reason === "cancelled"))) {
            var failure = completionFailure();
            if (failure !== undefined)
                output.destroy(failure);
        }
    };
    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
    output.once("close", function () {
        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
        if (!source.destroyed)
            source.destroy();
    });
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        onAbort();
    return output;
};
exports.readValidatedAsarEntry = readValidatedAsarEntry;
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "ASAR operation cancelled", {
            cause: signal.reason,
        });
};
var asarFailure = function (path, operation, cause) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return cause;
    if (isFilesystemFailure(cause))
        return new ArtifactReader_js_1.ArtifactReaderFailure("io", "Could not ".concat(operation, " ASAR at ").concat(path, ": ").concat(cause.message), { cause: cause });
    return new ArtifactReader_js_1.ArtifactReaderFailure("format", "Malformed ASAR during ".concat(operation, ": ").concat(path), { cause: cause });
};
var isFilesystemFailure = function (cause) {
    return cause instanceof Error &&
        "errno" in cause &&
        typeof cause.errno === "number" &&
        "syscall" in cause &&
        typeof cause.syscall === "string";
};
