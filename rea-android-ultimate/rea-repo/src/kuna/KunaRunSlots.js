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
var _KunaRunSlots_instances, _KunaRunSlots_capacity, _KunaRunSlots_active, _KunaRunSlots_waiting, _KunaRunSlots_release;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KunaRunSlots = void 0;
var node_os_1 = require("node:os");
/**
 * Provider-wide admission for foreground decompile and reference walks.
 *
 * A single-function decompile analyzes the whole image again; one measured
 * run held about 360 MiB resident and close to one core on a 200 KiB Mach-O.
 * Foreground walks share the cores reserved beyond an export's `--jobs` workers.
 * Requests beyond that budget wait in FIFO order. A native cleanup owner
 * keeps its slot while it cannot prove that the process stopped.
 */
var KunaRunSlots = /** @class */ (function () {
    function KunaRunSlots(capacity) {
        _KunaRunSlots_instances.add(this);
        _KunaRunSlots_capacity.set(this, void 0);
        _KunaRunSlots_active.set(this, 0);
        _KunaRunSlots_waiting.set(this, []);
        __classPrivateFieldSet(this, _KunaRunSlots_capacity, Math.max(1, capacity), "f");
    }
    /** Slots for the cores an export with `jobs` workers leaves on this host. */
    KunaRunSlots.forHost = function (jobs) {
        return new KunaRunSlots((0, node_os_1.availableParallelism)() - jobs);
    };
    /** Wait for a slot; undefined when the signal aborts first. */
    KunaRunSlots.prototype.acquire = function (signal) {
        var _this = this;
        if (signal.aborted)
            return Promise.resolve(undefined);
        if (__classPrivateFieldGet(this, _KunaRunSlots_active, "f") < __classPrivateFieldGet(this, _KunaRunSlots_capacity, "f")) {
            __classPrivateFieldSet(this, _KunaRunSlots_active, __classPrivateFieldGet(this, _KunaRunSlots_active, "f") + 1, "f");
            return Promise.resolve(__classPrivateFieldGet(this, _KunaRunSlots_instances, "m", _KunaRunSlots_release).call(this));
        }
        return new Promise(function (resolve) {
            var grant = function () {
                signal.removeEventListener("abort", onAbort);
                __classPrivateFieldSet(_this, _KunaRunSlots_active, __classPrivateFieldGet(_this, _KunaRunSlots_active, "f") + 1, "f");
                resolve(__classPrivateFieldGet(_this, _KunaRunSlots_instances, "m", _KunaRunSlots_release).call(_this));
            };
            var onAbort = function () {
                var index = __classPrivateFieldGet(_this, _KunaRunSlots_waiting, "f").indexOf(grant);
                if (index !== -1)
                    __classPrivateFieldGet(_this, _KunaRunSlots_waiting, "f").splice(index, 1);
                resolve(undefined);
            };
            signal.addEventListener("abort", onAbort, { once: true });
            __classPrivateFieldGet(_this, _KunaRunSlots_waiting, "f").push(grant);
        });
    };
    return KunaRunSlots;
}());
exports.KunaRunSlots = KunaRunSlots;
_KunaRunSlots_capacity = new WeakMap(), _KunaRunSlots_active = new WeakMap(), _KunaRunSlots_waiting = new WeakMap(), _KunaRunSlots_instances = new WeakSet(), _KunaRunSlots_release = function _KunaRunSlots_release() {
    var _this = this;
    var released = false;
    return function () {
        var _a;
        if (released)
            return;
        released = true;
        __classPrivateFieldSet(_this, _KunaRunSlots_active, __classPrivateFieldGet(_this, _KunaRunSlots_active, "f") - 1, "f");
        (_a = __classPrivateFieldGet(_this, _KunaRunSlots_waiting, "f").shift()) === null || _a === void 0 ? void 0 : _a();
    };
};
