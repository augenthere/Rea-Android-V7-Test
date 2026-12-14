"use strict";
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.canonicalJsonDigestSteps = canonicalJsonDigestSteps;
var node_crypto_1 = require("node:crypto");
/** Hash owned, validated JSON in bounded steps without a document-sized string. */
function canonicalJsonDigestSteps(value) {
    var hash, ancestors, stack, encodedKeys, remainingKeyCodeUnits, buffered, flushed, emit, frame, end, last, next, item, element, key, property, encodedKey;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                hash = (0, node_crypto_1.createHash)("sha256");
                ancestors = new Set();
                stack = [{ kind: "value", value: value }];
                encodedKeys = new Map();
                remainingKeyCodeUnits = 8192;
                buffered = "";
                flushed = false;
                emit = function (part) {
                    buffered += part;
                    if (buffered.length >= 8192) {
                        hash.update(buffered);
                        buffered = "";
                        flushed = true;
                    }
                };
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 8, 9]);
                _a.label = 2;
            case 2:
                if (!(stack.length > 0)) return [3 /*break*/, 7];
                if (!flushed) return [3 /*break*/, 4];
                flushed = false;
                return [4 /*yield*/];
            case 3:
                _a.sent();
                _a.label = 4;
            case 4:
                frame = stack.pop();
                if (frame === undefined)
                    return [3 /*break*/, 7];
                if (frame.kind === "separator") {
                    emit(":");
                    return [3 /*break*/, 2];
                }
                if (frame.kind === "string") {
                    if (frame.index === frame.value.length) {
                        emit('"');
                        return [3 /*break*/, 2];
                    }
                    end = Math.min(frame.index + 8192, frame.value.length);
                    last = frame.value.charCodeAt(end - 1);
                    next = frame.value.charCodeAt(end);
                    if (end < frame.value.length &&
                        last >= 0xd800 &&
                        last <= 0xdbff &&
                        next >= 0xdc00 &&
                        next <= 0xdfff)
                        end -= 1;
                    emit(JSON.stringify(frame.value.slice(frame.index, end)).slice(1, -1));
                    frame.index = end;
                    stack.push(frame);
                    return [3 /*break*/, 2];
                }
                item = void 0;
                if (frame.kind === "array") {
                    if (frame.index === frame.length) {
                        emit("]");
                        ancestors.delete(frame.value);
                        return [3 /*break*/, 2];
                    }
                    element = frame.value[frame.index];
                    if (element === undefined)
                        throw new TypeError("Canonical JSON digest requires dense JSON arrays");
                    if (frame.index++ > 0)
                        emit(",");
                    stack.push(frame);
                    item = element;
                }
                else if (frame.kind === "object") {
                    if (frame.index === frame.keys.length) {
                        emit("}");
                        ancestors.delete(frame.value);
                        return [3 /*break*/, 2];
                    }
                    key = frame.keys[frame.index++];
                    if (key === undefined)
                        throw new TypeError("Canonical JSON object changed during hashing");
                    property = frame.value[key];
                    if (property === undefined) {
                        stack.push(frame);
                        return [3 /*break*/, 2];
                    }
                    if (frame.written++ > 0)
                        emit(",");
                    if (key.length > 8192) {
                        emit('"');
                        stack.push(frame, { kind: "value", value: property }, { kind: "separator" }, { kind: "string", value: key, index: 0 });
                        return [3 /*break*/, 2];
                    }
                    encodedKey = encodedKeys.get(key);
                    if (encodedKey === undefined) {
                        encodedKey = JSON.stringify(key);
                        if (encodedKey.length <= remainingKeyCodeUnits) {
                            encodedKeys.set(key, encodedKey);
                            remainingKeyCodeUnits -= encodedKey.length;
                        }
                    }
                    emit(encodedKey);
                    emit(":");
                    stack.push(frame);
                    item = property;
                }
                else {
                    item = frame.value;
                }
                if (!flushed) return [3 /*break*/, 6];
                flushed = false;
                return [4 /*yield*/];
            case 5:
                _a.sent();
                _a.label = 6;
            case 6:
                if (typeof item === "string" && item.length > 8192) {
                    emit('"');
                    stack.push({ kind: "string", value: item, index: 0 });
                }
                else if (item === null || typeof item !== "object") {
                    if (typeof item === "number" && !Number.isFinite(item))
                        throw new Error(Number.isNaN(item)
                            ? "NaN is not allowed"
                            : "Infinity is not allowed");
                    emit(JSON.stringify(item));
                }
                else {
                    if (ancestors.has(item))
                        throw new Error("Circular reference detected");
                    ancestors.add(item);
                    if (Array.isArray(item)) {
                        emit("[");
                        stack.push({
                            kind: "array",
                            value: item,
                            length: item.length,
                            index: 0,
                        });
                    }
                    else {
                        emit("{");
                        stack.push({
                            kind: "object",
                            value: item,
                            keys: Object.keys(item).sort(),
                            index: 0,
                            written: 0,
                        });
                    }
                }
                return [3 /*break*/, 2];
            case 7:
                if (buffered !== "")
                    hash.update(buffered);
                return [2 /*return*/, hash.digest("hex")];
            case 8:
                stack.length = 0;
                ancestors.clear();
                encodedKeys.clear();
                buffered = "";
                return [7 /*endfinally*/];
            case 9: return [2 /*return*/];
        }
    });
}
