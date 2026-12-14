"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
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
exports.readBoundedFileBytes = void 0;
/** Read through EOF, returning undefined on overflow; leave the handle open. */
var readBoundedFileBytes = function (handle, maxBytes, signal, expectedSize) { return __awaiter(void 0, void 0, void 0, function () {
    var chunks, buffer_1, total_1, bytesRead, buffer, total, bytesRead;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!Number.isSafeInteger(maxBytes) || maxBytes < 0)
                    throw new RangeError("File byte limit must be a nonnegative safe integer");
                if (expectedSize !== undefined &&
                    (!Number.isSafeInteger(expectedSize) ||
                        expectedSize < 0 ||
                        expectedSize > maxBytes))
                    throw new RangeError("Expected file size must fit the byte limit");
                if (!(expectedSize === undefined)) return [3 /*break*/, 4];
                chunks = [];
                buffer_1 = Buffer.allocUnsafe(Math.min(64 * 1024, maxBytes + 1));
                total_1 = 0;
                _a.label = 1;
            case 1:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, handle.read(buffer_1, 0, Math.min(buffer_1.length, maxBytes - total_1 + 1), null)];
            case 2:
                bytesRead = (_a.sent()).bytesRead;
                if (bytesRead === 0)
                    return [2 /*return*/, Buffer.concat(chunks, total_1)];
                total_1 += bytesRead;
                if (total_1 > maxBytes)
                    return [2 /*return*/, undefined];
                chunks.push(Buffer.from(buffer_1.subarray(0, bytesRead)));
                _a.label = 3;
            case 3: return [3 /*break*/, 1];
            case 4:
                buffer = Buffer.allocUnsafe(expectedSize);
                if (expectedSize === 0)
                    return [2 /*return*/, buffer];
                total = 0;
                _a.label = 5;
            case 5:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, handle.read(buffer, total, expectedSize - total, null)];
            case 6:
                bytesRead = (_a.sent()).bytesRead;
                if (bytesRead === 0)
                    return [2 /*return*/, buffer.subarray(0, total)];
                total += bytesRead;
                if (total > maxBytes)
                    return [2 /*return*/, undefined];
                if (total === expectedSize)
                    return [2 /*return*/, buffer];
                _a.label = 7;
            case 7: return [3 /*break*/, 5];
            case 8: return [2 /*return*/];
        }
    });
}); };
exports.readBoundedFileBytes = readBoundedFileBytes;
