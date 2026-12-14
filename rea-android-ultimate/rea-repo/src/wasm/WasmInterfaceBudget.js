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
var _WasmInterfaceBudget_remaining;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WasmInterfaceBudget = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var wasmInterface_js_1 = require("../domain/wasm/wasmInterface.js");
/** Eager typed observations share the existing WABT output capacity, not an agent token estimate. */
var WasmInterfaceBudget = /** @class */ (function () {
    function WasmInterfaceBudget() {
        _WasmInterfaceBudget_remaining.set(this, wasmInterface_js_1.WASM_INTERFACE_REPRESENTATION_BYTES);
    }
    WasmInterfaceBudget.prototype.reserve = function (bytes) {
        if (!Number.isSafeInteger(bytes) || bytes < 0 || bytes > __classPrivateFieldGet(this, _WasmInterfaceBudget_remaining, "f"))
            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_wasm_artifact", "capacity", "Typed WASM interface decoding exceeds the WABT output representation budget", { maximum_bytes: wasmInterface_js_1.WASM_INTERFACE_REPRESENTATION_BYTES });
        __classPrivateFieldSet(this, _WasmInterfaceBudget_remaining, __classPrivateFieldGet(this, _WasmInterfaceBudget_remaining, "f") - bytes, "f");
    };
    return WasmInterfaceBudget;
}());
exports.WasmInterfaceBudget = WasmInterfaceBudget;
_WasmInterfaceBudget_remaining = new WeakMap();
