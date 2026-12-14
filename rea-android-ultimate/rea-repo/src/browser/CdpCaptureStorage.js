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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureStorage = void 0;
var CdpOptionalCommand_js_1 = require("./CdpOptionalCommand.js");
var CdpCaptureStorageFingerprints_js_1 = require("./CdpCaptureStorageFingerprints.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
/** Capture redacted storage metadata for an authorized page and its origin. */
var captureStorage = function (context, pageUrl, limitations) { return __awaiter(void 0, void 0, void 0, function () {
    var origin, quota, _a, local, _b, session, _c, indexedRaw, _d, indexedValues, indexed, cacheRaw, _e, cacheField, caches, fingerprints, _f, structuredStorageComplete, keysExclusion;
    var _g, _h, _j, _k;
    return __generator(this, function (_l) {
        switch (_l.label) {
            case 0:
                origin = new URL(pageUrl).origin;
                _a = CdpCaptureValues_js_1.recordValue;
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(context, "Storage.getUsageAndQuota", { origin: origin }, limitations)];
            case 1:
                quota = _a.apply(void 0, [_l.sent()]);
                if (!context.input.include_storage_keys) return [3 /*break*/, 3];
                return [4 /*yield*/, storageItems(context, origin, true, limitations)];
            case 2:
                _b = _l.sent();
                return [3 /*break*/, 4];
            case 3:
                _b = emptyStorageItems;
                _l.label = 4;
            case 4:
                local = _b;
                if (!context.input.include_storage_keys) return [3 /*break*/, 6];
                return [4 /*yield*/, storageItems(context, origin, false, limitations)];
            case 5:
                _c = _l.sent();
                return [3 /*break*/, 7];
            case 6:
                _c = emptyStorageItems;
                _l.label = 7;
            case 7:
                session = _c;
                if (!context.input.include_storage_keys) return [3 /*break*/, 9];
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(context, "IndexedDB.requestDatabaseNames", { securityOrigin: origin }, limitations)];
            case 8:
                _d = _l.sent();
                return [3 /*break*/, 10];
            case 9:
                _d = undefined;
                _l.label = 10;
            case 10:
                indexedRaw = _d;
                indexedValues = (_g = (0, CdpCaptureValues_js_1.recordValue)(indexedRaw)) === null || _g === void 0 ? void 0 : _g.databaseNames;
                indexed = stringArray(indexedValues);
                if (!context.input.include_storage_keys) return [3 /*break*/, 12];
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(context, "CacheStorage.requestCacheNames", { securityOrigin: origin }, limitations)];
            case 11:
                _e = _l.sent();
                return [3 /*break*/, 13];
            case 12:
                _e = undefined;
                _l.label = 13;
            case 13:
                cacheRaw = _e;
                cacheField = (_h = (0, CdpCaptureValues_js_1.recordValue)(cacheRaw)) === null || _h === void 0 ? void 0 : _h.caches;
                caches = capturedCaches((0, CdpCaptureValues_js_1.recordsValue)(cacheField));
                if (!context.input.include_storage_fingerprints) return [3 /*break*/, 15];
                return [4 /*yield*/, (0, CdpCaptureStorageFingerprints_js_1.captureStorageFingerprints)({
                        context: context,
                        origin: origin,
                        cookieUrl: pageUrl,
                        local: local,
                        session: session,
                        indexedDbNames: indexed,
                        caches: caches,
                        limitations: limitations,
                    })];
            case 14:
                _f = _l.sent();
                return [3 /*break*/, 16];
            case 15:
                _f = { items: [], complete: false };
                _l.label = 16;
            case 16:
                fingerprints = _f;
                structuredStorageComplete = indexedRaw !== undefined &&
                    Array.isArray(indexedValues) &&
                    indexed.length === indexedValues.length &&
                    // Like IndexedDB names, a missing, non-array or partly unusable cache
                    // list is an incomplete enumeration rather than an empty one.
                    Array.isArray(cacheField) &&
                    caches.length === cacheField.length;
                keysExclusion = !context.input.include_storage_keys
                    ? undefined
                    : local.exclusion === "provider_unavailable" ||
                        session.exclusion === "provider_unavailable" ||
                        indexedRaw === undefined ||
                        cacheRaw === undefined
                        ? "provider_unavailable"
                        : !local.complete || !session.complete || !structuredStorageComplete
                            ? "invalid_protocol_value"
                            : undefined;
                return [2 /*return*/, {
                        keysExclusion: keysExclusion,
                        value: {
                            origin: origin,
                            usage_bytes: (_j = (0, CdpCaptureValues_js_1.numberValue)(quota === null || quota === void 0 ? void 0 : quota.usage)) !== null && _j !== void 0 ? _j : null,
                            quota_bytes: (_k = (0, CdpCaptureValues_js_1.numberValue)(quota === null || quota === void 0 ? void 0 : quota.quota)) !== null && _k !== void 0 ? _k : null,
                            local_storage_keys: local.items.map(function (_a) {
                                var key = _a.key;
                                return key;
                            }),
                            session_storage_keys: session.items.map(function (_a) {
                                var key = _a.key;
                                return key;
                            }),
                            indexed_db_names: __spreadArray([], indexed, true),
                            cache_names: caches.map(function (_a) {
                                var name = _a.name;
                                return name;
                            }),
                            content_fingerprints: __spreadArray([], fingerprints.items, true),
                            fingerprint_algorithm: "sha256",
                            fingerprints_complete: fingerprints.complete && structuredStorageComplete,
                            values_redacted: true,
                        },
                    }];
        }
    });
}); };
exports.captureStorage = captureStorage;
var emptyStorageItems = {
    items: [],
    complete: false,
};
var capturedCaches = function (values) {
    return values.flatMap(function (cache) {
        var name = (0, CdpCaptureValues_js_1.cdpStringValue)(cache.cacheName);
        var id = (0, CdpCaptureValues_js_1.cdpStringValue)(cache.cacheId);
        return name === undefined || id === undefined ? [] : [{ name: name, id: id }];
    });
};
var storageItems = function (context, origin, isLocalStorage, limitations) { return __awaiter(void 0, void 0, void 0, function () {
    var raw, entries, items;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(context, "DOMStorage.getDOMStorageItems", { storageId: { securityOrigin: origin, isLocalStorage: isLocalStorage } }, limitations)];
            case 1:
                raw = _b.sent();
                entries = (_a = (0, CdpCaptureValues_js_1.recordValue)(raw)) === null || _a === void 0 ? void 0 : _a.entries;
                if (raw === undefined || !Array.isArray(entries))
                    return [2 /*return*/, {
                            items: [],
                            complete: false,
                            exclusion: raw === undefined ? "provider_unavailable" : "invalid_protocol_value",
                        }];
                items = entries.flatMap(function (entry) {
                    if (!Array.isArray(entry))
                        return [];
                    var key = (0, CdpCaptureValues_js_1.cdpStringValue)(entry[0]);
                    var value = (0, CdpCaptureValues_js_1.cdpStringValue)(entry[1]);
                    return key === undefined || value === undefined ? [] : [{ key: key, value: value }];
                });
                return [2 /*return*/, { items: items, complete: items.length === entries.length }];
        }
    });
}); };
var stringArray = function (value) {
    return Array.isArray(value)
        ? value.flatMap(function (item) {
            var text = (0, CdpCaptureValues_js_1.cdpStringValue)(item);
            return text === undefined ? [] : [text];
        })
        : [];
};
