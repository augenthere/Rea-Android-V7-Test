"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _HopperResponseStream_instances, _HopperResponseStream_buffer, _HopperResponseStream_fragments, _HopperResponseStream_acceptLine;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HopperResponseStream = void 0;
var protocol_js_1 = require("./protocol.js");
/** Incrementally validates Hopper NDJSON response frames. */
var HopperResponseStream = /** @class */ (function () {
    function HopperResponseStream(options) {
        _HopperResponseStream_instances.add(this);
        this.options = options;
        _HopperResponseStream_buffer.set(this, "");
        _HopperResponseStream_fragments.set(this, []);
    }
    HopperResponseStream.prototype.push = function (chunk) {
        __classPrivateFieldGet(this, _HopperResponseStream_fragments, "f").push(chunk);
        if (!chunk.includes("\n"))
            return;
        __classPrivateFieldSet(this, _HopperResponseStream_buffer, __classPrivateFieldGet(this, _HopperResponseStream_buffer, "f") + __classPrivateFieldGet(this, _HopperResponseStream_fragments, "f").join(""), "f");
        __classPrivateFieldSet(this, _HopperResponseStream_fragments, [], "f");
        var newline = __classPrivateFieldGet(this, _HopperResponseStream_buffer, "f").indexOf("\n");
        while (newline >= 0) {
            var line = __classPrivateFieldGet(this, _HopperResponseStream_buffer, "f").slice(0, newline).trim();
            __classPrivateFieldSet(this, _HopperResponseStream_buffer, __classPrivateFieldGet(this, _HopperResponseStream_buffer, "f").slice(newline + 1), "f");
            if (line.length > 0 && !__classPrivateFieldGet(this, _HopperResponseStream_instances, "m", _HopperResponseStream_acceptLine).call(this, line))
                return;
            newline = __classPrivateFieldGet(this, _HopperResponseStream_buffer, "f").indexOf("\n");
        }
    };
    HopperResponseStream.prototype.reset = function () {
        __classPrivateFieldSet(this, _HopperResponseStream_buffer, "", "f");
        __classPrivateFieldSet(this, _HopperResponseStream_fragments, [], "f");
    };
    return HopperResponseStream;
}());
exports.HopperResponseStream = HopperResponseStream;
_HopperResponseStream_buffer = new WeakMap(), _HopperResponseStream_fragments = new WeakMap(), _HopperResponseStream_instances = new WeakSet(), _HopperResponseStream_acceptLine = function _HopperResponseStream_acceptLine(line) {
    var parsed = (0, protocol_js_1.parseBridgeMessageLine)(line);
    if (!parsed.ok) {
        this.options.abort(parsed.error.message, parsed.error);
        return false;
    }
    if (this.options.accept(parsed.value))
        return true;
    if (parsed.value.id >= this.options.nextRequestId() ||
        this.options.hasQueued(parsed.value.id)) {
        this.options.abort("Hopper returned an unknown response id");
        return false;
    }
    return true;
};
