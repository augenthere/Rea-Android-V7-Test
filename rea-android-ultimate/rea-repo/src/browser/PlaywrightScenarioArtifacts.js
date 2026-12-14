"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.capturePlaywrightStepArtifacts = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var browserScenarioCaptureValues_js_1 = require("../domain/browserScenarioCaptureValues.js");
var historyValueSchema = zod_1.z.strictObject({
    length: zod_1.z.number().int().min(0),
    navigation_entries: zod_1.z.array(zod_1.z.strictObject({
        type: zod_1.z.string(),
        name: zod_1.z.string(),
    })),
});
var storageValueSchema = zod_1.z.strictObject({
    local_storage: zod_1.z.array(zod_1.z.tuple([zod_1.z.string(), zod_1.z.string()])),
    session_storage: zod_1.z.array(zod_1.z.tuple([zod_1.z.string(), zod_1.z.string()])),
});
var notRequested = function () { return ({ state: "not_requested" }); };
var missing = function (reason) { return ({ state: "missing", reason: reason }); };
var textArtifact = function (text) {
    var bytes = Buffer.from(text);
    return {
        state: "captured",
        value: {
            sha256: (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex"),
            bytes: bytes.byteLength,
            text: text,
        },
    };
};
var captureScreenshot = function (page) { return __awaiter(void 0, void 0, void 0, function () {
    var bytes, sha256, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, page.screenshot({
                        type: "png",
                        fullPage: false,
                        animations: "disabled",
                        caret: "hide",
                    })];
            case 1:
                bytes = _a.sent();
                sha256 = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
                return [2 /*return*/, {
                        state: "captured",
                        value: {
                            sha256: sha256,
                            bytes: bytes.byteLength,
                            media_type: "image/png",
                            data_base64: bytes.toString("base64"),
                        },
                    }];
            case 2:
                cause_1 = _a.sent();
                void cause_1;
                return [2 /*return*/, missing("screenshot capture failed")];
            case 3: return [2 /*return*/];
        }
    });
}); };
var captureDom = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var page, secrets, _a, _b, _c, cause_2;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                page = input.page, secrets = input.secrets;
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                _a = textArtifact;
                _c = (_b = secrets).redact;
                return [4 /*yield*/, page.content()];
            case 2: return [2 /*return*/, _a.apply(void 0, [_c.apply(_b, [_d.sent()])])];
            case 3:
                cause_2 = _d.sent();
                void cause_2;
                return [2 /*return*/, missing("DOM capture failed")];
            case 4: return [2 /*return*/];
        }
    });
}); };
var captureAccessibility = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var page, secrets, text, cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                page = input.page, secrets = input.secrets;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, page.locator("html").ariaSnapshot()];
            case 2:
                text = _a.sent();
                return [2 /*return*/, textArtifact(secrets.redact(text))];
            case 3:
                cause_3 = _a.sent();
                void cause_3;
                return [2 /*return*/, missing("accessibility capture failed")];
            case 4: return [2 /*return*/];
        }
    });
}); };
var navigationType = function (value) {
    switch (value) {
        case "navigate":
        case "reload":
        case "back_forward":
        case "prerender":
            return value;
        default:
            return "unknown";
    }
};
var captureHistory = function (page, secrets) { return __awaiter(void 0, void 0, void 0, function () {
    var raw, _a, _b, value, cause_4;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _c.trys.push([0, 2, , 3]);
                _b = (_a = historyValueSchema).parse;
                return [4 /*yield*/, page.evaluate("(() => ({\n        length: window.history.length,\n        navigation_entries: performance.getEntriesByType(\"navigation\").map(\n          entry => ({\n            type: typeof entry.type === \"string\" ? entry.type : \"unknown\",\n            name: entry.name\n          })\n        )\n      }))()")];
            case 1:
                raw = _b.apply(_a, [_c.sent()]);
                value = {
                    length: raw.length,
                    current_url: secrets.sanitizeUrl(page.url()),
                    navigation_entries: raw.navigation_entries.map(function (_a) {
                        var type = _a.type, name = _a.name;
                        return ({
                            type: navigationType(type),
                            name: secrets.sanitizeUrl(name),
                        });
                    }),
                };
                return [2 /*return*/, { state: "captured", value: value }];
            case 2:
                cause_4 = _c.sent();
                void cause_4;
                return [2 /*return*/, missing("history capture failed")];
            case 3: return [2 /*return*/];
        }
    });
}); };
var captureStorage = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var context, page, secrets, pageUrl, cookies, _a, pageStorage, _b, _c, value, cause_5;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                context = input.context, page = input.page, secrets = input.secrets;
                _d.label = 1;
            case 1:
                _d.trys.push([1, 6, , 7]);
                pageUrl = new URL(page.url());
                if (!(pageUrl.protocol === "http:" || pageUrl.protocol === "https:")) return [3 /*break*/, 3];
                return [4 /*yield*/, context.cookies(pageUrl.href)];
            case 2:
                _a = _d.sent();
                return [3 /*break*/, 4];
            case 3:
                _a = [];
                _d.label = 4;
            case 4:
                cookies = _a;
                _c = (_b = storageValueSchema).parse;
                return [4 /*yield*/, page.evaluate("(() => ({\n        local_storage: Object.entries(window.localStorage),\n        session_storage: Object.entries(window.sessionStorage)\n      }))()")];
            case 5:
                pageStorage = _c.apply(_b, [_d.sent()]);
                value = {
                    cookies: cookies.map(function (cookie) { return (__assign({ name: secrets.redact(cookie.name), domain: secrets.redact(cookie.domain), path: secrets.redact(cookie.path), secure: cookie.secure, http_only: cookie.httpOnly, same_site: cookie.sameSite }, secrets.fingerprint(cookie.value))); }),
                    local_storage: pageStorage.local_storage.map(function (_a) {
                        var name = _a[0], value = _a[1];
                        return (__assign({ name: secrets.redact(name) }, secrets.fingerprint(value)));
                    }),
                    session_storage: pageStorage.session_storage.map(function (_a) {
                        var name = _a[0], value = _a[1];
                        return (__assign({ name: secrets.redact(name) }, secrets.fingerprint(value)));
                    }),
                };
                return [2 /*return*/, { state: "captured", value: value }];
            case 6:
                cause_5 = _d.sent();
                void cause_5;
                return [2 /*return*/, missing("storage capture failed")];
            case 7: return [2 /*return*/];
        }
    });
}); };
/** Capture selected step artifacts without retaining data after scope loss. */
var capturePlaywrightStepArtifacts = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var context, page, secrets, requested, state, _a, _b;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                context = input.context, page = input.page, secrets = input.secrets, requested = input.requested;
                state = function (kind, capture) { return (!requested.has(kind) ? Promise.resolve(notRequested()) : capture()); };
                _b = (_a = browserScenarioCaptureValues_js_1.browserStepArtifactsSchema).parse;
                _c = {};
                return [4 /*yield*/, state("screenshot", function () { return captureScreenshot(page); })];
            case 1:
                _c.screenshot = _d.sent();
                return [4 /*yield*/, state("dom", function () { return captureDom({ page: page, secrets: secrets }); })];
            case 2:
                _c.dom = _d.sent();
                return [4 /*yield*/, state("accessibility", function () {
                        return captureAccessibility({ page: page, secrets: secrets });
                    })];
            case 3:
                _c.accessibility = _d.sent();
                return [4 /*yield*/, state("url", function () { return __awaiter(void 0, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            return [2 /*return*/, ({
                                    state: "captured",
                                    value: secrets.sanitizeUrl(page.url()),
                                })];
                        });
                    }); })];
            case 4:
                _c.url = _d.sent();
                return [4 /*yield*/, state("history", function () { return captureHistory(page, secrets); })];
            case 5:
                _c.history = _d.sent();
                return [4 /*yield*/, state("storage", function () {
                        return captureStorage({ context: context, page: page, secrets: secrets });
                    })];
            case 6: return [2 /*return*/, _b.apply(_a, [(_c.storage = _d.sent(),
                        _c)])];
        }
    });
}); };
exports.capturePlaywrightStepArtifacts = capturePlaywrightStepArtifacts;
