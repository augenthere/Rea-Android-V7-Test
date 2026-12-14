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
exports.ghidraResponseResult = exports.parseGhidraResponseLine = exports.GhidraRemoteError = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var responseSchema = zod_1.z.discriminatedUnion("ok", [
    zod_1.z.strictObject({
        id: zod_1.z.number().int().positive(),
        ok: zod_1.z.literal(true),
        result: jsonValue_js_1.jsonValueSchema,
    }),
    zod_1.z.strictObject({
        id: zod_1.z.number().int().positive(),
        ok: zod_1.z.literal(false),
        error: zod_1.z
            .object({
            code: zod_1.z.string().min(1),
            message: zod_1.z.string().min(1),
        })
            .strict(),
    }),
]);
/** Expected operation failure returned by the authenticated Java bridge. */
var GhidraRemoteError = /** @class */ (function (_super) {
    __extends(GhidraRemoteError, _super);
    function GhidraRemoteError(code, message) {
        var _this = _super.call(this, message) || this;
        _this.code = code;
        _this.name = "GhidraRemoteError";
        return _this;
    }
    return GhidraRemoteError;
}(Error));
exports.GhidraRemoteError = GhidraRemoteError;
/** Parse one complete Java-bridge response without accepting extra fields. */
var parseGhidraResponseLine = function (line) {
    try {
        var parsed = JSON.parse(line);
        var response = responseSchema.safeParse(parsed);
        return response.success
            ? (0, result_js_1.ok)(response.data)
            : (0, result_js_1.err)(new Error("Ghidra bridge response has an invalid shape"));
    }
    catch (cause) {
        return (0, result_js_1.err)(new Error("Ghidra bridge response is not valid JSON", { cause: cause }));
    }
};
exports.parseGhidraResponseLine = parseGhidraResponseLine;
/** Project one validated response into its result or remote failure. */
var ghidraResponseResult = function (response) {
    return response.ok
        ? (0, result_js_1.ok)(response.result)
        : (0, result_js_1.err)(new GhidraRemoteError(response.error.code, response.error.message));
};
exports.ghidraResponseResult = ghidraResponseResult;
