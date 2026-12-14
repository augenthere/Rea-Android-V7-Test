"use strict";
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
var _GhidraResponseBuffer_options, _GhidraResponseBuffer_buffer, _GhidraResponseBuffer_fragments;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GhidraResponseBuffer = void 0;
/** Splits fragmented UTF-8 socket data into response lines. */
var GhidraResponseBuffer = /** @class */ (function () {
    function GhidraResponseBuffer(options) {
        _GhidraResponseBuffer_options.set(this, void 0);
        _GhidraResponseBuffer_buffer.set(this, "");
        _GhidraResponseBuffer_fragments.set(this, []);
        __classPrivateFieldSet(this, _GhidraResponseBuffer_options, options, "f");
    }
    /** Consume one decoded socket chunk. */
    GhidraResponseBuffer.prototype.push = function (chunk) {
        __classPrivateFieldGet(this, _GhidraResponseBuffer_fragments, "f").push(chunk);
        if (!chunk.includes("\n"))
            return;
        __classPrivateFieldSet(this, _GhidraResponseBuffer_buffer, __classPrivateFieldGet(this, _GhidraResponseBuffer_buffer, "f") + __classPrivateFieldGet(this, _GhidraResponseBuffer_fragments, "f").join(""), "f");
        __classPrivateFieldSet(this, _GhidraResponseBuffer_fragments, [], "f");
        var newline = __classPrivateFieldGet(this, _GhidraResponseBuffer_buffer, "f").indexOf("\n");
        while (newline >= 0) {
            var encodedLine = __classPrivateFieldGet(this, _GhidraResponseBuffer_buffer, "f").slice(0, newline);
            __classPrivateFieldSet(this, _GhidraResponseBuffer_buffer, __classPrivateFieldGet(this, _GhidraResponseBuffer_buffer, "f").slice(newline + 1), "f");
            var line = encodedLine.trim();
            if (line.length > 0)
                __classPrivateFieldGet(this, _GhidraResponseBuffer_options, "f").onLine(line);
            newline = __classPrivateFieldGet(this, _GhidraResponseBuffer_buffer, "f").indexOf("\n");
        }
    };
    /** Drop any incomplete line when a session closes. */
    GhidraResponseBuffer.prototype.reset = function () {
        __classPrivateFieldSet(this, _GhidraResponseBuffer_buffer, "", "f");
        __classPrivateFieldSet(this, _GhidraResponseBuffer_fragments, [], "f");
    };
    return GhidraResponseBuffer;
}());
exports.GhidraResponseBuffer = GhidraResponseBuffer;
_GhidraResponseBuffer_options = new WeakMap(), _GhidraResponseBuffer_buffer = new WeakMap(), _GhidraResponseBuffer_fragments = new WeakMap();
