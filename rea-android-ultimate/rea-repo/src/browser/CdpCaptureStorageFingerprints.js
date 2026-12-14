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
exports.captureStorageFingerprints = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var CdpOptionalCommand_js_1 = require("./CdpOptionalCommand.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
/** Capture stable hashes of approved storage content without returning values. */
var captureStorageFingerprints = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var state, run, complete;
    var context = _b.context, origin = _b.origin, cookieUrl = _b.cookieUrl, local = _b.local, session = _b.session, indexedDbNames = _b.indexedDbNames, caches = _b.caches, limitations = _b.limitations;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                state = {
                    items: [],
                    complete: local.complete && session.complete,
                };
                run = { context: context, limitations: limitations, state: state };
                addStorageItems(state, "local_storage", local.items);
                addStorageItems(state, "session_storage", session.items);
                return [4 /*yield*/, addCookies(run, cookieUrl)];
            case 1:
                _c.sent();
                return [4 /*yield*/, addIndexedDb(run, origin, indexedDbNames)];
            case 2:
                _c.sent();
                return [4 /*yield*/, addCaches(run, caches)];
            case 3:
                _c.sent();
                state.items.sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("".concat(left.scope, ":").concat(left.identity_sha256), "".concat(right.scope, ":").concat(right.identity_sha256));
                });
                complete = state.complete && state.items.every(function (_a) {
                    var complete = _a.complete;
                    return complete;
                });
                return [2 /*return*/, { items: state.items, complete: complete }];
        }
    });
}); };
exports.captureStorageFingerprints = captureStorageFingerprints;
var addStorageItems = function (state, scope, items) {
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        addFingerprint(state, {
            scope: scope,
            identity: item.key,
            value: item.value,
            complete: true,
        });
    }
};
var addCookies = function (run, pageUrl) { return __awaiter(void 0, void 0, void 0, function () {
    var raw, cookieValues, cookies, _i, cookies_1, cookie, name_1, value, domain, path;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                run.limitations.push("Cookie fingerprints cover cookies applicable to the current main-frame URL, not every path on its origin.");
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(run.context, "Network.getCookies", { urls: [pageUrl] }, run.limitations)];
            case 1:
                raw = _c.sent();
                if (raw === undefined) {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                cookieValues = (_a = (0, CdpCaptureValues_js_1.recordValue)(raw)) === null || _a === void 0 ? void 0 : _a.cookies;
                if (!Array.isArray(cookieValues)) {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                cookies = (0, CdpCaptureValues_js_1.recordsValue)(cookieValues);
                if (cookies.length !== cookieValues.length)
                    run.state.complete = false;
                for (_i = 0, cookies_1 = cookies; _i < cookies_1.length; _i++) {
                    cookie = cookies_1[_i];
                    name_1 = (0, CdpCaptureValues_js_1.cdpStringValue)(cookie.name);
                    value = (0, CdpCaptureValues_js_1.cdpStringValue)(cookie.value);
                    domain = (0, CdpCaptureValues_js_1.cdpStringValue)(cookie.domain);
                    path = (0, CdpCaptureValues_js_1.cdpStringValue)(cookie.path);
                    if (name_1 === undefined ||
                        value === undefined ||
                        domain === undefined ||
                        path === undefined) {
                        run.state.complete = false;
                        continue;
                    }
                    addFingerprint(run.state, {
                        scope: "cookie",
                        identity: {
                            domain: domain,
                            path: path,
                            name: name_1,
                            partition_key: (_b = cookie.partitionKey) !== null && _b !== void 0 ? _b : null,
                        },
                        value: value,
                        complete: true,
                    });
                }
                return [2 /*return*/];
        }
    });
}); };
var addIndexedDb = function (run, origin, names) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, names_1, databaseName, raw, database, stores, _a, stores_1, store, objectStoreName;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _i = 0, names_1 = names;
                _c.label = 1;
            case 1:
                if (!(_i < names_1.length)) return [3 /*break*/, 7];
                databaseName = names_1[_i];
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(run.context, "IndexedDB.requestDatabase", { securityOrigin: origin, databaseName: databaseName }, run.limitations)];
            case 2:
                raw = _c.sent();
                database = (0, CdpCaptureValues_js_1.recordValue)((_b = (0, CdpCaptureValues_js_1.recordValue)(raw)) === null || _b === void 0 ? void 0 : _b.databaseWithObjectStores);
                if (raw === undefined || database === undefined) {
                    run.state.complete = false;
                    return [3 /*break*/, 6];
                }
                if ((0, CdpCaptureValues_js_1.cdpStringValue)(database.name) !== databaseName) {
                    run.state.complete = false;
                    return [3 /*break*/, 6];
                }
                if (!Array.isArray(database.objectStores)) {
                    run.state.complete = false;
                    return [3 /*break*/, 6];
                }
                stores = (0, CdpCaptureValues_js_1.recordsValue)(database.objectStores);
                if (stores.length !== database.objectStores.length)
                    run.state.complete = false;
                addFingerprint(run.state, {
                    scope: "indexed_db_schema",
                    identity: databaseName,
                    value: stores.map(indexedDbStoreSchema),
                    complete: stores.length === database.objectStores.length &&
                        indexedDbSchemaComplete(stores),
                });
                _a = 0, stores_1 = stores;
                _c.label = 3;
            case 3:
                if (!(_a < stores_1.length)) return [3 /*break*/, 6];
                store = stores_1[_a];
                objectStoreName = (0, CdpCaptureValues_js_1.cdpStringValue)(store.name);
                if (objectStoreName === undefined) {
                    run.state.complete = false;
                    return [3 /*break*/, 5];
                }
                return [4 /*yield*/, addIndexedDbRecords(run, {
                        origin: origin,
                        databaseName: databaseName,
                        objectStoreName: objectStoreName,
                    })];
            case 4:
                _c.sent();
                _c.label = 5;
            case 5:
                _a++;
                return [3 /*break*/, 3];
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7: return [2 /*return*/];
        }
    });
}); };
var indexedDbStoreSchema = function (store) {
    var _a;
    return ({
        name: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(store.name)) !== null && _a !== void 0 ? _a : null,
        key_path: stableValue(store.keyPath),
        auto_increment: store.autoIncrement === true,
        indexes: (0, CdpCaptureValues_js_1.recordsValue)(store.indexes).map(function (index) {
            var _a;
            return ({
                name: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(index.name)) !== null && _a !== void 0 ? _a : null,
                key_path: stableValue(index.keyPath),
                unique: index.unique === true,
                multi_entry: index.multiEntry === true,
            });
        }),
    });
};
var indexedDbSchemaComplete = function (stores) {
    return stores.every(function (store) {
        return (0, CdpCaptureValues_js_1.cdpStringValue)(store.name) !== undefined &&
            indexedDbKeyPathComplete(store.keyPath) &&
            typeof store.autoIncrement === "boolean" &&
            Array.isArray(store.indexes) &&
            (0, CdpCaptureValues_js_1.recordsValue)(store.indexes).length === store.indexes.length &&
            (0, CdpCaptureValues_js_1.recordsValue)(store.indexes).every(function (index) {
                return (0, CdpCaptureValues_js_1.cdpStringValue)(index.name) !== undefined &&
                    indexedDbKeyPathComplete(index.keyPath) &&
                    typeof index.unique === "boolean" &&
                    typeof index.multiEntry === "boolean";
            });
    });
};
var indexedDbKeyPathComplete = function (value) {
    var keyPath = (0, CdpCaptureValues_js_1.recordValue)(value);
    if (keyPath === undefined)
        return false;
    switch (keyPath.type) {
        case "null":
            return true;
        case "string":
            return typeof keyPath.string === "string";
        case "array":
            return (Array.isArray(keyPath.array) &&
                keyPath.array.every(function (key) { return typeof key === "string"; }));
        default:
            return false;
    }
};
var addIndexedDbRecords = function (run, input) { return __awaiter(void 0, void 0, void 0, function () {
    var skipCount, raw, result, entries, _i, entries_1, entry, key, primaryKey, value;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                skipCount = 0;
                _a.label = 1;
            case 1:
                if (!true) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(run.context, "IndexedDB.requestData", {
                        securityOrigin: input.origin,
                        databaseName: input.databaseName,
                        objectStoreName: input.objectStoreName,
                        skipCount: skipCount,
                        pageSize: STORAGE_ENTRY_PAGE_SIZE,
                    }, run.limitations)];
            case 2:
                raw = _a.sent();
                result = (0, CdpCaptureValues_js_1.recordValue)(raw);
                if (raw === undefined || result === undefined) {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                if (!Array.isArray(result.objectStoreDataEntries) ||
                    typeof result.hasMore !== "boolean") {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                entries = (0, CdpCaptureValues_js_1.recordsValue)(result.objectStoreDataEntries);
                if (entries.length !== result.objectStoreDataEntries.length)
                    run.state.complete = false;
                for (_i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
                    entry = entries_1[_i];
                    key = stableValue(entry.key);
                    primaryKey = stableValue(entry.primaryKey);
                    value = entry.value === undefined ? undefined : stableValue(entry.value);
                    addFingerprint(run.state, {
                        scope: "indexed_db_record",
                        identity: {
                            database: input.databaseName,
                            store: input.objectStoreName,
                            key: key,
                            primaryKey: primaryKey,
                        },
                        value: value,
                        complete: remoteObjectComplete(entry.key) &&
                            remoteObjectComplete(entry.primaryKey) &&
                            remoteObjectComplete(entry.value),
                    });
                }
                if (result.hasMore !== true)
                    return [2 /*return*/];
                if (entries.length === 0 ||
                    skipCount > Number.MAX_SAFE_INTEGER - entries.length) {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                skipCount += entries.length;
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/];
        }
    });
}); };
var addCaches = function (run, caches) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, caches_1, cache, skipCount, returnCount, raw, result, entries, _a, entries_2, entry;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _i = 0, caches_1 = caches;
                _b.label = 1;
            case 1:
                if (!(_i < caches_1.length)) return [3 /*break*/, 9];
                cache = caches_1[_i];
                skipCount = 0;
                returnCount = void 0;
                _b.label = 2;
            case 2:
                if (!(returnCount === undefined || skipCount < returnCount)) return [3 /*break*/, 8];
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(run.context, "CacheStorage.requestEntries", { cacheId: cache.id, skipCount: skipCount, pageSize: STORAGE_ENTRY_PAGE_SIZE }, run.limitations)];
            case 3:
                raw = _b.sent();
                result = (0, CdpCaptureValues_js_1.recordValue)(raw);
                if (raw === undefined || result === undefined) {
                    run.state.complete = false;
                    return [3 /*break*/, 8];
                }
                if (!Array.isArray(result.cacheDataEntries) ||
                    typeof result.returnCount !== "number" ||
                    !Number.isSafeInteger(result.returnCount) ||
                    result.returnCount < 0) {
                    run.state.complete = false;
                    return [3 /*break*/, 8];
                }
                entries = (0, CdpCaptureValues_js_1.recordsValue)(result.cacheDataEntries);
                if (entries.length !== result.cacheDataEntries.length)
                    run.state.complete = false;
                _a = 0, entries_2 = entries;
                _b.label = 4;
            case 4:
                if (!(_a < entries_2.length)) return [3 /*break*/, 7];
                entry = entries_2[_a];
                return [4 /*yield*/, addCacheEntry(run, cache, entry)];
            case 5:
                _b.sent();
                _b.label = 6;
            case 6:
                _a++;
                return [3 /*break*/, 4];
            case 7:
                returnCount = result.returnCount;
                if (skipCount + entries.length >= returnCount)
                    return [3 /*break*/, 8];
                if (entries.length === 0 ||
                    skipCount > Number.MAX_SAFE_INTEGER - entries.length) {
                    run.state.complete = false;
                    return [3 /*break*/, 8];
                }
                skipCount += entries.length;
                return [3 /*break*/, 2];
            case 8:
                _i++;
                return [3 /*break*/, 1];
            case 9: return [2 /*return*/];
        }
    });
}); };
var addCacheEntry = function (run, cache, entry) { return __awaiter(void 0, void 0, void 0, function () {
    var requestURL, requestMethod, headerRecords, requestHeaders, raw, body, decoded, complete;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                requestURL = (0, CdpCaptureValues_js_1.cdpStringValue)(entry.requestURL);
                requestMethod = (0, CdpCaptureValues_js_1.cdpStringValue)(entry.requestMethod);
                if (requestURL === undefined || requestMethod === undefined) {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                if (!Array.isArray(entry.requestHeaders)) {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                headerRecords = (0, CdpCaptureValues_js_1.recordsValue)(entry.requestHeaders);
                requestHeaders = headerRecords.flatMap(function (header) {
                    var name = (0, CdpCaptureValues_js_1.cdpStringValue)(header.name);
                    var value = (0, CdpCaptureValues_js_1.cdpStringValue)(header.value);
                    return name === undefined || value === undefined ? [] : [{ name: name, value: value }];
                });
                if (headerRecords.length !== entry.requestHeaders.length ||
                    requestHeaders.length !== headerRecords.length) {
                    run.state.complete = false;
                    return [2 /*return*/];
                }
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(run.context, "CacheStorage.requestCachedResponse", { cacheId: cache.id, requestURL: requestURL, requestHeaders: requestHeaders }, run.limitations)];
            case 1:
                raw = _c.sent();
                body = (0, CdpCaptureValues_js_1.cdpStringValue)((_b = (0, CdpCaptureValues_js_1.recordValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(raw)) === null || _a === void 0 ? void 0 : _a.response)) === null || _b === void 0 ? void 0 : _b.body);
                decoded = body === undefined ? null : decodeBase64(body);
                complete = decoded !== null;
                if (!complete)
                    run.state.complete = false;
                addFingerprint(run.state, {
                    scope: "cache_entry",
                    identity: { cache: cache.name, requestURL: requestURL, requestMethod: requestMethod, requestHeaders: requestHeaders },
                    value: decoded !== null && decoded !== void 0 ? decoded : undefined,
                    complete: complete,
                });
                return [2 /*return*/];
        }
    });
}); };
var addFingerprint = function (state, input) {
    state.items.push({
        scope: input.scope,
        identity_sha256: digest(input.identity),
        value_sha256: input.value === undefined ? null : digest(input.value),
        complete: input.complete &&
            stableValueComplete(input.identity) &&
            stableValueComplete(input.value),
    });
};
var STORAGE_ENTRY_PAGE_SIZE = 1000;
var digest = function (value) {
    return (0, node_crypto_1.createHash)("sha256").update(encodedValue(value)).digest("hex");
};
var encodedValue = function (value) {
    if (value instanceof Uint8Array)
        return value;
    var encoded = (0, canonicalize_1.default)(stableValue(value));
    if (encoded === undefined)
        throw new TypeError("Expected canonical JSON");
    return encoded;
};
var stableValue = function (value) {
    if (value === null ||
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean")
        return value;
    if (Array.isArray(value))
        return value.map(function (item) { return stableValue(item); });
    var record = (0, CdpCaptureValues_js_1.recordValue)(value);
    if (record === undefined)
        return String(value);
    return Object.fromEntries(Object.entries(record)
        .filter(function (_a) {
        var key = _a[0];
        return key !== "objectId" && key !== "customPreview";
    })
        .sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    })
        .map(function (_a) {
        var key = _a[0], item = _a[1];
        return [key, stableValue(item)];
    }));
};
var stableValueComplete = function (value) {
    if (value instanceof Uint8Array)
        return true;
    if (value === null ||
        value === undefined ||
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean")
        return true;
    if (Array.isArray(value))
        return value.every(function (item) { return stableValueComplete(item); });
    var record = (0, CdpCaptureValues_js_1.recordValue)(value);
    if (record === undefined)
        return false;
    var entries = Object.entries(record).filter(function (_a) {
        var key = _a[0];
        return key !== "objectId" && key !== "customPreview";
    });
    return entries.every(function (_a) {
        var item = _a[1];
        return stableValueComplete(item);
    });
};
var remoteObjectComplete = function (value) {
    var record = (0, CdpCaptureValues_js_1.recordValue)(value);
    if (record === undefined ||
        record.objectId !== undefined ||
        record.preview !== undefined ||
        record.customPreview !== undefined ||
        !stableValueComplete(record))
        return false;
    switch (record.type) {
        case "undefined":
            return (record.value === undefined && record.unserializableValue === undefined);
        case "string":
        case "boolean":
            return (typeof record.value === record.type &&
                record.unserializableValue === undefined);
        case "number":
            return record.unserializableValue === undefined
                ? typeof record.value === "number" && Number.isFinite(record.value)
                : record.value === undefined &&
                    typeof record.unserializableValue === "string" &&
                    ["-0", "NaN", "Infinity", "-Infinity"].includes(record.unserializableValue);
        case "bigint":
            return (record.value === undefined &&
                typeof record.unserializableValue === "string" &&
                /^-?\d+n$/u.test(record.unserializableValue));
        case "object":
            return (record.unserializableValue === undefined &&
                (record.subtype === "null"
                    ? record.value === null
                    : record.value !== null && typeof record.value === "object"));
        default:
            return false;
    }
};
var decodeBase64 = function (value) {
    if (value.length % 4 !== 0 ||
        !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/u.test(value))
        return null;
    return Buffer.from(value, "base64");
};
