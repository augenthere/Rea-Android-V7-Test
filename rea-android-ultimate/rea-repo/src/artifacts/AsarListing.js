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
exports.readAsarListing = void 0;
var promises_1 = require("node:timers/promises");
var zod_1 = require("zod");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Capacity for expanded paths and listing records, independent of packed bytes. */
var MAX_LISTING_BYTES = 64 * 1024 * 1024;
var nodeSchema = zod_1.z.looseObject({
    files: zod_1.z
        .custom(function (value) {
        return value !== null && typeof value === "object" && !Array.isArray(value);
    })
        .optional(),
    link: zod_1.z.string().optional(),
    size: zod_1.z.number().nonnegative().safe().optional(),
    offset: zod_1.z.string().optional(),
    unpacked: zod_1.z.boolean().optional(),
    executable: zod_1.z.boolean().optional(),
    integrity: zod_1.z
        .looseObject({ algorithm: zod_1.z.string(), hash: zod_1.z.string() })
        .optional(),
});
function ownChildren(files) {
    var _a, _b, _c, _i, name_1;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _a = files;
                _b = [];
                for (_c in _a)
                    _b.push(_c);
                _i = 0;
                _d.label = 1;
            case 1:
                if (!(_i < _b.length)) return [3 /*break*/, 4];
                _c = _b[_i];
                if (!(_c in _a)) return [3 /*break*/, 3];
                name_1 = _c;
                if (!Object.hasOwn(files, name_1)) return [3 /*break*/, 3];
                return [4 /*yield*/, [name_1, files[name_1]]];
            case 2:
                _d.sent();
                _d.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
/** Decode each node once; admit expanded paths before concatenation and retain no recursive lookup. */
var readAsarListing = function (header, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var root, entries, pending, retainedBytes, examined, frame, next, _a, name_2, raw, units, path, metadata;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                root = nodeSchema.parse(header);
                if (root.files === undefined)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR root has no files table");
                entries = [];
                pending = [{ parent: "", children: ownChildren(root.files) }];
                retainedBytes = 0;
                examined = 0;
                _b.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 4];
                if (!(examined++ % 128 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 2:
                _b.sent();
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "ASAR operation cancelled");
                _b.label = 3;
            case 3:
                frame = pending.at(-1);
                if (frame === undefined)
                    return [3 /*break*/, 4];
                next = frame.children.next();
                if (next.done) {
                    pending.pop();
                    return [3 /*break*/, 1];
                }
                _a = next.value, name_2 = _a[0], raw = _a[1];
                // A header member is one component, not a host path to normalize. POSIX
                // backslashes remain literal; Windows cannot represent them as components.
                if (name_2.length === 0 ||
                    name_2 === "." ||
                    name_2 === ".." ||
                    name_2.includes("/") ||
                    name_2.includes("\0") ||
                    (process.platform === "win32" && name_2.includes("\\")))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "ASAR header has an unsafe path component");
                units = frame.parent.length + name_2.length + (frame.parent.length === 0 ? 0 : 1);
                // UTF-16 storage, plus records and traversal bookkeeping. Charge every
                // occurrence even when the engine can share a string prefix.
                retainedBytes += units * 2 + 256;
                if (retainedBytes > MAX_LISTING_BYTES)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "ASAR expanded listing exceeds its 64 MiB representation budget");
                path = frame.parent.length === 0 ? name_2 : "".concat(frame.parent, "/").concat(name_2);
                metadata = nodeSchema.parse(raw);
                if (metadata.files === undefined &&
                    metadata.link === undefined &&
                    metadata.size === undefined)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR entry has no directory, link or file metadata");
                entries.push({ path: path, metadata: metadata });
                if (metadata.files !== undefined)
                    pending.push({
                        parent: path,
                        children: ownChildren(metadata.files),
                    });
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, entries.sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path);
                })];
        }
    });
}); };
exports.readAsarListing = readAsarListing;
