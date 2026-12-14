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
var _CaptureRedaction_sensitiveByteValues;
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureObject = exports.capturePointer = exports.CaptureRedaction = void 0;
var lossless_json_1 = require("lossless-json");
var recordedTransportUrl_js_1 = require("../../domain/recordedTransportUrl.js");
var CREDENTIAL_HEADERS = new Set([
    "authorization",
    "proxy-authorization",
    "cookie",
    "set-cookie",
]);
/** Literal redaction and structural authentication exclusions preserve unrelated local evidence. */
var CaptureRedaction = /** @class */ (function () {
    function CaptureRedaction(sensitiveValues) {
        this.sensitiveValues = sensitiveValues;
        this.redactions = [];
        _CaptureRedaction_sensitiveByteValues.set(this, void 0);
        // An unpaired surrogate has no UTF-8 representation. Buffer.from would
        // invent replacement-character bytes and incorrectly discard real evidence.
        __classPrivateFieldSet(this, _CaptureRedaction_sensitiveByteValues, sensitiveValues.flatMap(function (value) {
            var encoded = Buffer.from(value, "utf8");
            return encoded.toString("utf8") === value ? [encoded] : [];
        }), "f");
    }
    /** Preserve exact text unless explicitly sensitive or known transport URL userinfo. */
    CaptureRedaction.prototype.text = function (value, pointer, transportUrl) {
        if (transportUrl === void 0) { transportUrl = false; }
        var result = value;
        if (transportUrl) {
            var credentials = (0, recordedTransportUrl_js_1.parseRecordedTransportUrl)(value).credentials;
            if (credentials === "ambiguous")
                return this.credential(pointer);
            if (credentials !== null) {
                result = "".concat(value.slice(0, credentials.start)).concat(value.slice(credentials.end));
                this.redactions.push({ pointer: pointer, reason: "transport-credential" });
            }
        }
        if (this.sensitiveValues.some(function (literal) { return value.includes(literal) || result.includes(literal); })) {
            this.redactions.push({ pointer: pointer, reason: "explicit-sensitive-value" });
            return null;
        }
        return result;
    };
    /** Remove a credential field's value without retaining its digest or encoded form. */
    CaptureRedaction.prototype.credential = function (pointer) {
        this.redactions.push({ pointer: pointer, reason: "transport-credential" });
        return null;
    };
    /** Check both retained spellings before projecting a producer JSON number. */
    CaptureRedaction.prototype.number = function (value, pointer, redact) {
        if (redact === void 0) { redact = true; }
        var reported = (0, lossless_json_1.isSafeNumber)(value.value) ? Number(value.value) : null;
        if (redact &&
            (this.text(value.value, pointer) === null ||
                (reported !== null && this.text(String(reported), pointer) === null)))
            return null;
        return { reported: reported, literal: value.value };
    };
    /** Known HAR credential surfaces; unknown extensions are ordinary caller-selected evidence. */
    CaptureRedaction.prototype.harCredential = function (pointer, parent) {
        return ((/^\/(request|response)\/headers\/\d+\/value$/.test(pointer) &&
            typeof parent.name === "string" &&
            CREDENTIAL_HEADERS.has(parent.name.toLowerCase())) ||
            /^\/(request|response)\/cookies\/\d+\/value$/.test(pointer));
    };
    /** Only actual request/redirect fields and known transport header URLs declare URL semantics. */
    CaptureRedaction.prototype.harTransportUrl = function (pointer, parent) {
        return (pointer === "/request/url" ||
            pointer === "/response/redirectURL" ||
            (/^\/(request|response)\/headers\/\d+\/value$/.test(pointer) &&
                typeof (parent === null || parent === void 0 ? void 0 : parent.name) === "string" &&
                ["location", "referer", "origin"].includes(parent.name.toLowerCase())));
    };
    /** Preserve bytes unless an explicitly declared UTF-8 literal occurs in them. */
    CaptureRedaction.prototype.sensitiveBytes = function (bytes) {
        return __classPrivateFieldGet(this, _CaptureRedaction_sensitiveByteValues, "f").some(function (value) { return bytes.includes(value); });
    };
    return CaptureRedaction;
}());
exports.CaptureRedaction = CaptureRedaction;
_CaptureRedaction_sensitiveByteValues = new WeakMap();
/** Escape a producer property for an RFC 6901 location. */
var capturePointer = function (parent, key) {
    return "".concat(parent, "/").concat(key.replaceAll("~", "~0").replaceAll("/", "~1"));
};
exports.capturePointer = capturePointer;
/** Structural record guard does not duck-type number/byte sidecar markers. */
var captureObject = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
exports.captureObject = captureObject;
