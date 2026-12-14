"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.admitWakaruVersion = exports.wakaruReleaseLine = void 0;
var semver_1 = require("semver");
var WakaruRelease_js_1 = require("./WakaruRelease.js");
/** Caller-facing accepted releases, naming the verified build. */
var wakaruReleaseLine = function () {
    return "Wakaru ".concat(WakaruRelease_js_1.WAKARU_ACCEPTED_RANGE, " (verified with ").concat(WakaruRelease_js_1.WAKARU_RELEASE.version, ")");
};
exports.wakaruReleaseLine = wakaruReleaseLine;
/** Classify a `wakaru <version>` banner against the accepted release range. */
var admitWakaruVersion = function (banner) {
    var token = banner.startsWith("wakaru ")
        ? banner.slice("wakaru ".length)
        : undefined;
    if (token === undefined ||
        (0, semver_1.valid)(token) !== token ||
        !(0, semver_1.satisfies)(token, WakaruRelease_js_1.WAKARU_ACCEPTED_RANGE))
        return {
            status: "unsupported",
            message: "Unsupported Wakaru version ".concat(banner.length === 0 ? "missing" : banner, "; accepted releases are ").concat((0, exports.wakaruReleaseLine)()),
        };
    if (token === WakaruRelease_js_1.WAKARU_RELEASE.version)
        return { status: "verified", version: token };
    return {
        status: "compatible",
        version: token,
        limitation: "This session uses Wakaru ".concat(token, ". The report parser is verified against ").concat(WakaruRelease_js_1.WAKARU_RELEASE.version, "; other ").concat(WakaruRelease_js_1.WAKARU_ACCEPTED_RANGE, " releases are accepted and the observed version is reported."),
    };
};
exports.admitWakaruVersion = admitWakaruVersion;
