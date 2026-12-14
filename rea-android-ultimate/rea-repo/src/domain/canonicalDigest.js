"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.digestCanonicalValue = void 0;
var node_crypto_1 = require("node:crypto");
/**
 * Streaming SHA-256 over canonical JSON. Hashing owner (avoids assembling
 * aggregate strings); `comparisonSemantics.canonicalJson` (canonicalize lib)
 * is the string-comparison owner. JSON object keys follow RFC 8785's UTF-16
 * code-unit order in both; entity-list ordering is a separate concern.
 */
var digestCanonicalValue = function (value, context) {
    if (context === void 0) { context = "Comparison"; }
    var hash = (0, node_crypto_1.createHash)("sha256");
    // Batch small emitted parts to cut hash.update crossings.
    // Flush cuts only at part boundaries, so the hashed byte stream is unchanged.
    var buffered = "";
    var emit = function (part) {
        buffered += part;
        if (buffered.length >= 8192) {
            hash.update(buffered);
            buffered = "";
        }
    };
    var encoded = emitCanonical(value, emit, new Set());
    if (!encoded)
        throw new TypeError("".concat(context, " could not canonicalize data"));
    if (buffered)
        hash.update(buffered);
    return hash.digest("hex");
};
exports.digestCanonicalValue = digestCanonicalValue;
var emitCanonical = function (value, emit, ancestors) {
    if (typeof value === "number" && !Number.isFinite(value))
        throw new Error(Number.isNaN(value) ? "NaN is not allowed" : "Infinity is not allowed");
    if (value === null || typeof value !== "object") {
        var encoded = JSON.stringify(value);
        if (encoded === undefined)
            return false;
        emit(encoded);
        return true;
    }
    if (ancestors.has(value))
        throw new Error("Circular reference detected");
    ancestors.add(value);
    try {
        if ("toJSON" in value && typeof value.toJSON === "function") {
            var normalized = value.toJSON();
            return emitCanonical(normalized, emit, ancestors);
        }
        if (Array.isArray(value)) {
            emit("[");
            var length_1 = value.length;
            for (var index = 0; index < length_1; index += 1) {
                if (index > 0)
                    emit(",");
                // Preserve canonicalize's sparse-array and unsupported-value behavior.
                if (!(index in value))
                    continue;
                var item = value[index];
                emitCanonical(item === undefined || typeof item === "symbol" ? null : item, emit, ancestors);
            }
            emit("]");
        }
        else {
            emit("{");
            var first = true;
            // Match canonicalize/RFC 8785, including supplementary-plane keys.
            for (var _i = 0, _a = Object.keys(value).sort(); _i < _a.length; _i++) {
                var key = _a[_i];
                if (Reflect.get(value, key) === undefined ||
                    typeof Reflect.get(value, key) === "symbol")
                    continue;
                var item = Reflect.get(value, key);
                if (!first)
                    emit(",");
                first = false;
                emit(JSON.stringify(key));
                emit(":");
                if (!emitCanonical(item, emit, ancestors))
                    emit("undefined");
            }
            emit("}");
        }
        return true;
    }
    finally {
        ancestors.delete(value);
    }
};
