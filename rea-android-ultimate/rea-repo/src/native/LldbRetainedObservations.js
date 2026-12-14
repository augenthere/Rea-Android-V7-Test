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
exports.readPartialCapture = exports.readLldbObservationJournal = exports.readBoundedPrefix = exports.parseLldbObservationJournal = exports.projectLldbPartialObservation = exports.LLDB_OBSERVATION_JOURNAL_MAX_BYTES = void 0;
var promises_1 = require("node:fs/promises");
var nativeCallObservation_js_1 = require("../domain/native/nativeCallObservation.js");
/** Maximum journal size enforced by the LLDB bridge. */
exports.LLDB_OBSERVATION_JOURNAL_MAX_BYTES = 8 * 1024 * 1024;
var MAX_CAPTURE_BYTES = 1024 * 1024;
/** Join safely retained journal and process evidence into its failure contract. */
var projectLldbPartialObservation = function (input) {
    var _a, _b, _c;
    return ({
        kind: "native-call-observation",
        target: input.target,
        process: {
            pid: (_a = input.pid) !== null && _a !== void 0 ? _a : null,
            stdout: input.stdout,
            stderr: input.stderr,
            other_stops: input.journal.otherStops,
        },
        debugger: { version: input.version },
        events: input.journal.events,
        coverage: { status: "partial", reason: input.reason },
        limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
            "The LLDB run did not produce a complete native call observation result.",
            "The target SHA-256 identifies the selected artifact; LLDB did not verify the bytes loaded into the process.",
            "Captured output byte counts are observed lower bounds because LLDB did not report final stream counters."
        ], input.journal.limitations, true), ((_b = input.journalLimitations) !== null && _b !== void 0 ? _b : []), true), ((_c = input.limitations) !== null && _c !== void 0 ? _c : []), true), (input.pid === undefined ? ["The target PID was unavailable."] : []), true), (input.stdout === null
            ? ["The target stdout capture was unavailable."]
            : []), true), (input.stderr === null
            ? ["The target stderr capture was unavailable."]
            : []), true),
    });
};
exports.projectLldbPartialObservation = projectLldbPartialObservation;
/** Parse completed JSONL records while retaining valid records around bad ones. */
var parseLldbObservationJournal = function (bytes) {
    var completeText = Buffer.from(bytes).toString("utf8");
    var newline = completeText.lastIndexOf("\n");
    var hasTornTail = newline !== completeText.length - 1;
    var events = [];
    var otherStops = [];
    var limitations = [];
    var malformedCount = 0;
    var firstMalformedRow;
    var start = 0;
    var rowNumber = 0;
    while (start <= newline && newline >= 0) {
        var end = completeText.indexOf("\n", start);
        if (end < 0 || end > newline)
            break;
        var line = completeText.slice(start, end);
        start = end + 1;
        if (line.length === 0)
            continue;
        rowNumber += 1;
        var markMalformed = function () {
            malformedCount += 1;
            firstMalformedRow !== null && firstMalformedRow !== void 0 ? firstMalformedRow : (firstMalformedRow = rowNumber);
        };
        var row = void 0;
        try {
            row = JSON.parse(line);
        }
        catch (_a) {
            markMalformed();
            continue;
        }
        if (typeof row !== "object" ||
            row === null ||
            !("kind" in row) ||
            typeof row.kind !== "string") {
            markMalformed();
            continue;
        }
        if (row.kind === "event" && "event" in row) {
            var event_1 = nativeCallObservation_js_1.nativeCallEventSchema.safeParse(row.event);
            if (event_1.success)
                events.push(event_1.data);
            else
                markMalformed();
        }
        else if (row.kind === "other-stop" &&
            "reason" in row &&
            typeof row.reason === "string") {
            otherStops.push(row.reason);
        }
        else {
            markMalformed();
        }
    }
    if (malformedCount > 0)
        limitations.push("".concat(malformedCount, " observation journal row(s) were malformed or invalid and ignored (first at row ").concat(String(firstMalformedRow), ")."));
    if (hasTornTail)
        limitations.push("The final observation journal record was incomplete and was ignored.");
    return { events: events, otherStops: otherStops, limitations: limitations };
};
exports.parseLldbObservationJournal = parseLldbObservationJournal;
/** Keep reading a bounded prefix across short reads until EOF or the bound. */
var readBoundedPrefix = function (requestedBytes, readChunk) { return __awaiter(void 0, void 0, void 0, function () {
    var buffer, bytesRead, count;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                buffer = Buffer.alloc(requestedBytes);
                bytesRead = 0;
                _a.label = 1;
            case 1:
                if (!(bytesRead < requestedBytes)) return [3 /*break*/, 3];
                return [4 /*yield*/, readChunk(buffer, bytesRead, requestedBytes - bytesRead, bytesRead)];
            case 2:
                count = _a.sent();
                if (count === 0)
                    return [3 /*break*/, 3];
                if (count > requestedBytes - bytesRead)
                    throw new Error("The bounded read returned more bytes than requested");
                bytesRead += count;
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/, { buffer: buffer, bytesRead: bytesRead }];
        }
    });
}); };
exports.readBoundedPrefix = readBoundedPrefix;
var readPrefix = function (handle, requestedBytes) {
    return (0, exports.readBoundedPrefix)(requestedBytes, function (buffer, offset, length, position) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, handle.read(buffer, offset, length, position)];
            case 1: return [2 /*return*/, (_a.sent()).bytesRead];
        }
    }); }); });
};
/** Read at most the bridge's journal bound, checking size before allocation. */
var readLldbObservationJournal = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, size, length_1, _a, buffer, bytesRead, parsed, limitations, cause_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 4, 5, 7]);
                return [4 /*yield*/, (0, promises_1.open)(path, "r")];
            case 1:
                handle = _b.sent();
                return [4 /*yield*/, handle.stat()];
            case 2:
                size = (_b.sent()).size;
                length_1 = Math.min(size, exports.LLDB_OBSERVATION_JOURNAL_MAX_BYTES);
                return [4 /*yield*/, readPrefix(handle, length_1)];
            case 3:
                _a = _b.sent(), buffer = _a.buffer, bytesRead = _a.bytesRead;
                parsed = (0, exports.parseLldbObservationJournal)(buffer.subarray(0, bytesRead));
                limitations = __spreadArray(__spreadArray([], (size > exports.LLDB_OBSERVATION_JOURNAL_MAX_BYTES
                    ? [
                        "The observation journal exceeded 8 MiB; only its bounded prefix was read.",
                    ]
                    : []), true), (bytesRead < length_1
                    ? [
                        "The observation journal became shorter while being read; the available prefix was parsed.",
                    ]
                    : []), true);
                return [2 /*return*/, {
                        parsed: parsed,
                        limitations: limitations,
                    }];
            case 4:
                cause_1 = _b.sent();
                return [2 /*return*/, {
                        parsed: { events: [], otherStops: [], limitations: [] },
                        limitations: [
                            "The observation journal could not be read: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)),
                        ],
                    }];
            case 5: return [4 /*yield*/, (handle === null || handle === void 0 ? void 0 : handle.close().catch(function () { return undefined; }))];
            case 6:
                _b.sent();
                return [7 /*endfinally*/];
            case 7: return [2 /*return*/];
        }
    });
}); };
exports.readLldbObservationJournal = readLldbObservationJournal;
/** Retain an available output prefix without claiming an unreported total. */
var readPartialCapture = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, size, length_2, _a, buffer, bytesRead, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _c.trys.push([0, 4, 5, 7]);
                return [4 /*yield*/, (0, promises_1.open)(path, "r")];
            case 1:
                handle = _c.sent();
                return [4 /*yield*/, handle.stat()];
            case 2:
                size = (_c.sent()).size;
                length_2 = Math.min(size, MAX_CAPTURE_BYTES);
                return [4 /*yield*/, readPrefix(handle, length_2)];
            case 3:
                _a = _c.sent(), buffer = _a.buffer, bytesRead = _a.bytesRead;
                return [2 /*return*/, {
                        capture: {
                            text: buffer.subarray(0, bytesRead).toString("utf8"),
                            bytes: Math.max(size, bytesRead),
                            truncated: true,
                            complete: false,
                        },
                        limitations: bytesRead < length_2
                            ? [
                                "A target output capture became shorter while being read; its retained prefix may be incomplete.",
                            ]
                            : [],
                    }];
            case 4:
                _b = _c.sent();
                return [2 /*return*/, null];
            case 5: return [4 /*yield*/, (handle === null || handle === void 0 ? void 0 : handle.close().catch(function () { return undefined; }))];
            case 6:
                _c.sent();
                return [7 /*endfinally*/];
            case 7: return [2 /*return*/];
        }
    });
}); };
exports.readPartialCapture = readPartialCapture;
