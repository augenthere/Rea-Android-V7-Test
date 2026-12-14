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
exports.captureElectronScripts = void 0;
var canonicalDigest_js_1 = require("../domain/canonicalDigest.js");
var webContentArtifact_js_1 = require("../domain/webContentArtifact.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var ElectronFileScope_js_1 = require("./ElectronFileScope.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Normalize local script metadata and optionally approved source. */
var captureElectronScripts = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var total, items, seen, _i, _a, script, path, identity, scriptKey, capturedSource;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                total = 0;
                items = [];
                seen = new Set();
                _i = 0, _a = input.scripts;
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                script = _a[_i];
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)(script.rawUrl)];
            case 2:
                path = _b.sent();
                if (path === undefined) {
                    input.completeness.exclude("scripts", "out_of_target_scope");
                    return [3 /*break*/, 4];
                }
                identity = {
                    frame_id: script.frameId !== null && input.frameIds.has(script.frameId)
                        ? script.frameId
                        : null,
                    file_path: path,
                    cdp_hash: script.hash,
                    length: script.length,
                    is_module: script.isModule,
                    language: script.language,
                };
                scriptKey = "electron_script_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(identity, "CDP capture"));
                if (seen.has(scriptKey))
                    return [3 /*break*/, 4];
                seen.add(scriptKey);
                total += 1;
                return [4 /*yield*/, captureScriptSource(input, script)];
            case 3:
                capturedSource = _b.sent();
                items.push(__assign(__assign({ script_key: scriptKey }, identity), { source: capturedSource.source }));
                _b.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5:
                if (!input.request.include_script_sources)
                    input.completeness.exclude("script_sources", "not_approved", total);
                return [2 /*return*/, {
                        total: total,
                        items: items.sort(function (left, right) {
                            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.script_key, right.script_key);
                        }),
                    }];
        }
    });
}); };
exports.captureElectronScripts = captureElectronScripts;
var captureScriptSource = function (input, script) { return __awaiter(void 0, void 0, void 0, function () {
    var text, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!input.request.include_script_sources)
                    return [2 /*return*/, {
                            source: {
                                included: false,
                                reason: "source capture was not selected",
                            },
                        }];
                _a = CdpCaptureValues_js_1.requiredScriptSource;
                return [4 /*yield*/, input.connection.send("Debugger.getScriptSource", { scriptId: script.scriptId }, input.sessionId, input.signal)];
            case 1:
                text = _a.apply(void 0, [_b.sent(), "inspect_electron_page"]);
                return [2 /*return*/, {
                        source: {
                            included: true,
                            artifact: (0, webContentArtifact_js_1.createWebTextArtifact)(text, "text/javascript"),
                        },
                    }];
        }
    });
}); };
