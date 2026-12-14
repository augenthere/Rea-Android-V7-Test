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
exports.captureScripts = void 0;
var webInventory_js_1 = require("../domain/webInventory.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var captureScripts = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var context, events, rawResources, resources, frameIds, state, drafts, _i, _a, script, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                context = options.context, events = options.events, rawResources = options.rawResources, resources = options.resources, frameIds = options.frameIds;
                state = {
                    context: context,
                    events: events,
                    frameIds: frameIds,
                    rawResources: rawResources,
                    resources: resources,
                };
                drafts = [];
                _i = 0, _a = events.scripts.values();
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                script = _a[_i];
                _c = (_b = drafts).push;
                return [4 /*yield*/, buildScriptDraft(script, state)];
            case 2:
                _c.apply(_b, [_d.sent()]);
                _d.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4:
                if (!context.input.include_script_sources)
                    events.completeness.exclude("script_sources", "not_approved", events.scripts.size);
                return [2 /*return*/, keyAndBuildInventory(drafts, events.scripts.size)];
        }
    });
}); };
exports.captureScripts = captureScripts;
var buildScriptDraft = function (script, state) { return __awaiter(void 0, void 0, void 0, function () {
    var source, _a, inventoryScript;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (!state
                    .context.input.include_script_sources) return [3 /*break*/, 2];
                return [4 /*yield*/, captureScriptSource(script, state)];
            case 1:
                _a = _b.sent();
                return [3 /*break*/, 3];
            case 2:
                _a = (0, CdpCaptureValues_js_1.sourceExcluded)("source capture was not selected");
                _b.label = 3;
            case 3:
                source = _a;
                inventoryScript = {
                    frame_id: state.events.frameForScript(script, state.frameIds),
                    url: script.url,
                    cdp_hash: script.hash,
                    length: script.length,
                    is_module: script.isModule,
                    language: script.language,
                    source_map_url: script.sourceMapUrl,
                };
                return [2 /*return*/, {
                        item: __assign(__assign({}, inventoryScript), { origin: script.origin, resource_reconciliation: (0, webInventory_js_1.reconcileCapturedWebScript)(__assign(__assign({}, inventoryScript), { rawUrl: script.rawUrl }), state.rawResources, state.resources), source: source }),
                        sourceMapRawUrl: script.sourceMapRawUrl,
                    }];
        }
    });
}); };
var captureScriptSource = function (script, state) { return __awaiter(void 0, void 0, void 0, function () {
    var context, content, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                context = state.context;
                _a = CdpCaptureValues_js_1.requiredScriptSource;
                return [4 /*yield*/, context.connection.send("Debugger.getScriptSource", { scriptId: script.scriptId }, context.sessionId, context.signal)];
            case 1:
                content = _a.apply(void 0, [_b.sent(), context.operation]);
                return [2 /*return*/, (0, CdpCaptureValues_js_1.sourceResult)(content)];
        }
    });
}); };
var keyAndBuildInventory = function (drafts, scriptCount) {
    var _a;
    var keyed = drafts.map(function (draft) { return (__assign(__assign({}, draft), { base: (0, webInventory_js_1.stableWebScriptKey)(draft.item) })); });
    keyed.sort(function (left, right) {
        var _a, _b;
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.base, right.base) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(sourceDigest(left.item.source), sourceDigest(right.item.source)) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((_a = left.item.frame_id) !== null && _a !== void 0 ? _a : "", (_b = right.item.frame_id) !== null && _b !== void 0 ? _b : "");
    });
    var totals = new Map();
    for (var _i = 0, keyed_1 = keyed; _i < keyed_1.length; _i++) {
        var base = keyed_1[_i].base;
        totals.set(base, ((_a = totals.get(base)) !== null && _a !== void 0 ? _a : 0) + 1);
    }
    var seen = new Map();
    var sourceMapRequests = [];
    var items = keyed.map(function (_a) {
        var _b;
        var base = _a.base, item = _a.item, sourceMapRawUrl = _a.sourceMapRawUrl;
        var occurrence = ((_b = seen.get(base)) !== null && _b !== void 0 ? _b : 0) + 1;
        seen.set(base, occurrence);
        var scriptKey = totals.get(base) === 1 ? base : "".concat(base, "_").concat(String(occurrence));
        if (item.source_map_url !== null && sourceMapRawUrl !== null)
            sourceMapRequests.push({
                scriptKey: scriptKey,
                declaredUrl: item.source_map_url,
                fetchUrl: sourceMapRawUrl,
            });
        return __assign({ script_key: scriptKey }, item);
    });
    return {
        inventory: { total: scriptCount, items: items },
        sourceMapRequests: sourceMapRequests,
    };
};
var sourceDigest = function (source) { return (source.included ? source.artifact.sha256 : source.reason); };
