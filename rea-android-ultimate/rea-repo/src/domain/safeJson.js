"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeParseJson = void 0;
/** Parse JSON text, returning the failure reason instead of throwing. */
var safeParseJson = function (value) {
    try {
        return { ok: true, value: JSON.parse(value) };
    }
    catch (cause) {
        return {
            ok: false,
            error: cause instanceof Error ? cause.message : String(cause),
            cause: cause,
        };
    }
};
exports.safeParseJson = safeParseJson;
