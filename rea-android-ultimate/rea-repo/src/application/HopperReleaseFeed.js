"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLinuxHopperReleases = exports.parseLinuxHopperRelease = exports.HopperReleaseError = exports.HOPPER_LINUX_PRIMARY_FINGERPRINT = exports.HOPPER_DOWNLOAD_PREFIX = exports.HOPPER_PUBLIC_KEY_URL = exports.HOPPER_RELEASES_URL = void 0;
var zod_1 = require("zod");
var result_js_1 = require("../domain/result.js");
var HopperDownload_js_1 = require("./HopperDownload.js");
/** Vendor endpoints, shared by installation and existing-build inspection. */
exports.HOPPER_RELEASES_URL = "https://www.hopperapp.com/include/files-api.php?request=releases&public=true";
exports.HOPPER_PUBLIC_KEY_URL = "https://www.hopperapp.com/hopper-public-key.asc";
exports.HOPPER_DOWNLOAD_PREFIX = "https://www.hopperapp.com:443/downloader/public/";
/** Stable publisher identity; signing subkeys are admitted through this primary. */
exports.HOPPER_LINUX_PRIMARY_FINGERPRINT = "7C2D73BAFAF5B9A710A69DA1A26DF815099B1BCD";
var platforms = {
    deb: "Ubuntu / Mint",
    rpm: "Fedora",
    arch: "Arch",
};
var suffixes = { deb: ".deb", rpm: ".rpm", arch: ".pkg.tar.xz" };
var HopperReleaseError = /** @class */ (function (_super) {
    __extends(HopperReleaseError, _super);
    function HopperReleaseError(reason, message, options) {
        var _this = _super.call(this, message, options) || this;
        _this.reason = reason;
        _this._tag = "HopperReleaseError";
        _this.name = _this._tag;
        return _this;
    }
    return HopperReleaseError;
}(Error));
exports.HopperReleaseError = HopperReleaseError;
var sha256 = zod_1.z.string().regex(/^[a-f0-9]{64}$/u);
var releaseSchema = zod_1.z
    .object({
    version: zod_1.z.string().min(1),
    filename: zod_1.z.string().url(),
    file_length: zod_1.z
        .string()
        .regex(/^[1-9]\d*$/u)
        .refine(function (text) {
        var count = Number(text);
        return Number.isSafeInteger(count) && count <= HopperDownload_js_1.HOPPER_DOWNLOAD_BYTES;
    }),
    file_hash: zod_1.z.string().regex(/^[a-f0-9]{40}$/u),
    main_exe_hash: sha256,
    signature: zod_1.z
        .string()
        .min(1)
        .refine(function (text) { return Buffer.from(text, "base64").toString("base64") === text; }),
    public: zod_1.z.literal("1"),
    beta: zod_1.z.literal("0"),
})
    .passthrough();
var parseLinuxHopperRelease = function (raw, family) {
    var parsed = releaseSchema.safeParse(raw);
    if (!parsed.success)
        return (0, result_js_1.err)(new HopperReleaseError("release_metadata", "The Hopper release omitted valid package identity or signature metadata."));
    var url = new URL(parsed.data.filename);
    if (url.origin !== "https://www.hopperapp.com" ||
        url.username !== "" ||
        url.password !== "" ||
        url.search !== "" ||
        url.hash !== "" ||
        !url.pathname.startsWith("/downloader/public/Hopper-") ||
        !url.pathname.endsWith("-Linux-demo".concat(suffixes[family])))
        return (0, result_js_1.err)(new HopperReleaseError("release_metadata", "The Hopper release is outside the official public Linux demo channel."));
    return (0, result_js_1.ok)(parsed.data);
};
exports.parseLinuxHopperRelease = parseLinuxHopperRelease;
var parseLinuxHopperReleases = function (raw) {
    var feed = zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).safeParse(raw);
    if (!feed.success)
        return (0, result_js_1.err)(new HopperReleaseError("release_metadata", "The Hopper releases response is not an object."));
    return (0, result_js_1.ok)({
        deb: (0, exports.parseLinuxHopperRelease)(feed.data[platforms.deb], "deb"),
        rpm: (0, exports.parseLinuxHopperRelease)(feed.data[platforms.rpm], "rpm"),
        arch: (0, exports.parseLinuxHopperRelease)(feed.data[platforms.arch], "arch"),
    });
};
exports.parseLinuxHopperReleases = parseLinuxHopperReleases;
