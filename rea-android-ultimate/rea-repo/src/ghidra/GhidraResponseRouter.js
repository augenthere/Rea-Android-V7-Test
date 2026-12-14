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
var _GhidraResponseRouter_options;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GhidraResponseRouter = void 0;
var result_js_1 = require("../domain/result.js");
var protocol_js_1 = require("./protocol.js");
/** Routes validated response IDs without giving the wire protocol client state. */
var GhidraResponseRouter = /** @class */ (function () {
    function GhidraResponseRouter(options) {
        _GhidraResponseRouter_options.set(this, void 0);
        __classPrivateFieldSet(this, _GhidraResponseRouter_options, options, "f");
    }
    /** Parse and settle one complete response line. */
    GhidraResponseRouter.prototype.route = function (line) {
        var parsed = (0, protocol_js_1.parseGhidraResponseLine)(line);
        if (!parsed.ok) {
            __classPrivateFieldGet(this, _GhidraResponseRouter_options, "f").protocolFailure(parsed.error.message, parsed.error);
            return;
        }
        if (!__classPrivateFieldGet(this, _GhidraResponseRouter_options, "f").pending.has(parsed.value.id)) {
            if (parsed.value.id >= __classPrivateFieldGet(this, _GhidraResponseRouter_options, "f").nextId())
                __classPrivateFieldGet(this, _GhidraResponseRouter_options, "f").protocolFailure("Ghidra returned an unknown response id");
            return;
        }
        var result = (0, protocol_js_1.ghidraResponseResult)(parsed.value);
        __classPrivateFieldGet(this, _GhidraResponseRouter_options, "f").pending.settle(parsed.value.id, result.ok ? result : (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraResponseRouter_options, "f").remoteFailure(result.error)));
    };
    return GhidraResponseRouter;
}());
exports.GhidraResponseRouter = GhidraResponseRouter;
_GhidraResponseRouter_options = new WeakMap();
