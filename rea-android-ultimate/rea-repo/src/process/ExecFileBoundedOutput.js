"use strict";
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
exports.execFileBoundedOutput = void 0;
var node_child_process_1 = require("node:child_process");
/** Drain both streams while retaining bounded head and tail evidence. */
var execFileBoundedOutput = function (executable, args, options) {
    return new Promise(function (resolve) {
        var child = (0, node_child_process_1.spawn)(executable, __spreadArray([], args, true), {
            env: options.env,
            stdio: ["ignore", "pipe", "pipe"],
        });
        var headLimit = Math.ceil(options.limit / 2);
        var tailLimit = options.limit - headLimit;
        var stdout = { head: Buffer.alloc(0), tail: Buffer.alloc(0), total: 0 };
        var stderr = { head: Buffer.alloc(0), tail: Buffer.alloc(0), total: 0 };
        var outputTruncated = false;
        var capture = function (stream) {
            return function (chunk) {
                stream.total += chunk.length;
                var headCount = Math.min(chunk.length, Math.max(0, headLimit - stream.head.length));
                if (headCount > 0)
                    stream.head = Buffer.concat([
                        stream.head,
                        chunk.subarray(0, headCount),
                    ]);
                var rest = chunk.subarray(headCount);
                if (rest.length > 0 && tailLimit > 0)
                    stream.tail = Buffer.concat([stream.tail, rest]).subarray(-tailLimit);
                if (stream.total > options.limit)
                    outputTruncated = true;
            };
        };
        child.stdout.on("data", capture(stdout));
        child.stderr.on("data", capture(stderr));
        var spawnError;
        child.on("error", function (error) {
            spawnError = error;
        });
        child.on("close", function (code, signal) {
            var _a, _b;
            resolve({
                exitCode: (_b = (_a = spawnError === null || spawnError === void 0 ? void 0 : spawnError.code) !== null && _a !== void 0 ? _a : code) !== null && _b !== void 0 ? _b : signal,
                stdout: retainedOutput(stdout, options.limit),
                stderr: retainedOutput(stderr, options.limit),
                outputTruncated: outputTruncated,
            });
        });
    });
};
exports.execFileBoundedOutput = execFileBoundedOutput;
var retainedOutput = function (stream, limit) {
    return stream.total > limit
        ? "".concat(stream.head.toString("utf8"), " \u2026 [output omitted] \u2026 ").concat(stream.tail.toString("utf8"))
        : Buffer.concat([stream.head, stream.tail]).toString("utf8");
};
