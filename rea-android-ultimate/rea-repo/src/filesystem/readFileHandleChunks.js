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
exports.readFileHandleChunks = exports.FileReadCancelled = void 0;
var node_stream_1 = require("node:stream");
/** Cancellation observed by the descriptor read, retaining the caller's exact reason. */
var FileReadCancelled = /** @class */ (function (_super) {
    __extends(FileReadCancelled, _super);
    function FileReadCancelled(reason) {
        var _this = _super.call(this, "File read cancelled", { cause: reason }) || this;
        _this.reason = reason;
        _this.name = "FileReadCancelled";
        return _this;
    }
    return FileReadCancelled;
}(Error));
exports.FileReadCancelled = FileReadCancelled;
/** Stream positional reads while leaving descriptor cleanup to its owner. */
var readFileHandleChunks = function (handle, options) {
    var _a, _b, _c;
    if (options === void 0) { options = {}; }
    var start = fileOffset((_a = options.start) !== null && _a !== void 0 ? _a : 0);
    var unlimited = options.end === undefined || options.end === Infinity;
    var end = unlimited ? undefined : fileOffset(options.end);
    if (start === undefined ||
        (!unlimited && end === undefined) ||
        (end !== undefined && end < start))
        throw new RangeError("Invalid file read range");
    var readPending = false;
    var totalBytes = 0n;
    var coverage;
    var cancellationFailure = function () {
        var _a, _b, _c, _d;
        return (_c = (_a = options.cancellationFailure) === null || _a === void 0 ? void 0 : _a.call(options, (_b = options.signal) === null || _b === void 0 ? void 0 : _b.reason)) !== null && _c !== void 0 ? _c : new FileReadCancelled((_d = options.signal) === null || _d === void 0 ? void 0 : _d.reason);
    };
    var assertActive = function () {
        var _a;
        if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
            throw cancellationFailure();
    };
    var source = node_stream_1.Readable.from((function () {
        return __asyncGenerator(this, arguments, function () {
            var position, remaining, chunk, bytesRead;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        position = start;
                        _a.label = 1;
                    case 1:
                        if (!(end === undefined || position <= end)) return [3 /*break*/, 10];
                        assertActive();
                        remaining = end === undefined ? undefined : end - position + 1n;
                        chunk = Buffer.allocUnsafe(remaining === undefined || remaining > 64n * 1024n
                            ? 64 * 1024
                            : Number(remaining));
                        readPending = true;
                        bytesRead = void 0;
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, , 4, 5]);
                        return [4 /*yield*/, __await(handle.read(chunk, 0, chunk.length, position))];
                    case 3:
                        (bytesRead = (_a.sent()).bytesRead);
                        return [3 /*break*/, 5];
                    case 4:
                        readPending = false;
                        return [7 /*endfinally*/];
                    case 5:
                        totalBytes += BigInt(bytesRead);
                        if (bytesRead === 0)
                            coverage = Object.freeze({
                                kind: "complete",
                                bytes: totalBytes,
                                boundary: "eof",
                            });
                        else if (end !== undefined && position + BigInt(bytesRead) > end)
                            coverage = Object.freeze({
                                kind: "complete",
                                bytes: totalBytes,
                                boundary: "range",
                            });
                        assertActive();
                        if (!(bytesRead === 0)) return [3 /*break*/, 7];
                        return [4 /*yield*/, __await(void 0)];
                    case 6: return [2 /*return*/, _a.sent()];
                    case 7:
                        position += BigInt(bytesRead);
                        return [4 /*yield*/, __await(chunk.subarray(0, bytesRead))];
                    case 8: return [4 /*yield*/, _a.sent()];
                    case 9:
                        _a.sent();
                        return [3 /*break*/, 1];
                    case 10: return [2 /*return*/];
                }
            });
        });
    })(), {
        objectMode: false,
    });
    var onAbort = function () {
        // A native descriptor read cannot be interrupted. Its rejection remains
        // primary; a fulfilled read observes cancellation before yielding bytes.
        if (!readPending && !source.destroyed)
            source.destroy(cancellationFailure());
    };
    (_b = options.signal) === null || _b === void 0 ? void 0 : _b.addEventListener("abort", onAbort, { once: true });
    source.once("close", function () { var _a; return (_a = options.signal) === null || _a === void 0 ? void 0 : _a.removeEventListener("abort", onAbort); });
    if ((_c = options.signal) === null || _c === void 0 ? void 0 : _c.aborted)
        onAbort();
    return Object.assign(source, {
        readCoverage: function () {
            return coverage !== null && coverage !== void 0 ? coverage : Object.freeze({ kind: "incomplete", bytes: totalBytes });
        },
    });
};
exports.readFileHandleChunks = readFileHandleChunks;
var fileOffset = function (value) {
    if (typeof value === "bigint")
        return value >= 0n ? value : undefined;
    return Number.isSafeInteger(value) && value >= 0 ? BigInt(value) : undefined;
};
