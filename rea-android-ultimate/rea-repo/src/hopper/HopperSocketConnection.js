"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectHopperSocketOnce = void 0;
var node_net_1 = require("node:net");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var result_js_1 = require("../domain/result.js");
/** Open one abort-aware Hopper Unix-socket connection attempt. */
var connectHopperSocketOnce = function (socketPath, signal) {
    return new Promise(function (resolve) {
        var socket = (0, node_net_1.createConnection)(socketPath);
        var detach = function () {
            socket.off("connect", onConnect);
            socket.off("error", onError);
            signal.removeEventListener("abort", onAbort);
        };
        var onConnect = function () {
            detach();
            resolve((0, result_js_1.ok)(socket));
        };
        var onError = function (cause) {
            detach();
            socket.destroy();
            resolve((0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({ cause: cause })));
        };
        var onAbort = function () {
            detach();
            socket.destroy();
            resolve((0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError()));
        };
        socket.once("connect", onConnect);
        socket.once("error", onError);
        signal.addEventListener("abort", onAbort, { once: true });
        if (signal.aborted)
            onAbort();
    });
};
exports.connectHopperSocketOnce = connectHopperSocketOnce;
