"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidFridaRemoteAddress = void 0;
/** Accept a Frida host address, optionally with a TCP port, without URL credentials or paths. */
var isValidFridaRemoteAddress = function (address) {
    if (address.length === 0 || address.length > 2048)
        return false;
    if (/[?@#\s\u0000-\u001f\u007f/]/u.test(address))
        return false;
    if (address.endsWith(":"))
        return false;
    try {
        var parsed = new URL("tcp://".concat(address));
        var port = parsed.port === "" ? undefined : Number(parsed.port);
        return (parsed.hostname.length > 0 &&
            (port === undefined || (port > 0 && port <= 65535)) &&
            parsed.username.length === 0 &&
            parsed.password.length === 0 &&
            (parsed.pathname === "" || parsed.pathname === "/") &&
            parsed.search.length === 0 &&
            parsed.hash.length === 0);
    }
    catch (_a) {
        return false;
    }
};
exports.isValidFridaRemoteAddress = isValidFridaRemoteAddress;
