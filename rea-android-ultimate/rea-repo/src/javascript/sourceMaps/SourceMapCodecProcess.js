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
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var webSourceLocation_js_1 = require("../../domain/webSourceLocation.js");
var TraceSourceMap_js_1 = require("./TraceSourceMap.js");
var SourceMapFormat_js_1 = require("./SourceMapFormat.js");
var SourceMapCodecProtocol_js_1 = require("./SourceMapCodecProtocol.js");
var zod_1 = require("zod");
/** Dedicated process entrypoint invoked only for an explicitly selected map. */
var execute = function () { return __awaiter(void 0, void 0, void 0, function () {
    var path, data, text, value, input, report, reply, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                path = process.argv[2];
                if (path === undefined)
                    throw new SourceMapFormat_js_1.SourceMapFormatFailure("format", "Codec request path is missing.");
                return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(path, webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes)];
            case 1:
                data = _a.sent();
                text = new TextDecoder("utf-8", { fatal: true }).decode(data.bytes);
                value = JSON.parse(text);
                input = SourceMapCodecProtocol_js_1.sourceMapCodecInputSchema.parse(value);
                if (Buffer.byteLength(input.text) > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.mapBytes)
                    throw new SourceMapFormat_js_1.SourceMapFormatFailure("limit", "Source map exceeds the 4 MiB codec input budget.");
                report = (0, TraceSourceMap_js_1.traceSourceMap)(input.text, input.url, input.position);
                reply = JSON.stringify(SourceMapCodecProtocol_js_1.sourceMapCodecReplySchema.parse({ state: "success", report: report }));
                if (Buffer.byteLength(reply) > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes)
                    throw new SourceMapFormat_js_1.SourceMapFormatFailure("limit", "Complete source-map point evidence exceeds the 32 MiB output budget; no partial evidence was returned.");
                return [2 /*return*/, reply];
            case 2:
                cause_1 = _a.sent();
                if (!(cause_1 instanceof SourceMapFormat_js_1.SourceMapFormatFailure ||
                    cause_1 instanceof zod_1.z.ZodError ||
                    cause_1 instanceof SyntaxError))
                    throw cause_1;
                return [2 /*return*/, JSON.stringify({
                        state: "failure",
                        reason: cause_1 instanceof SourceMapFormat_js_1.SourceMapFormatFailure ? cause_1.reason : "format",
                        message: cause_1.message,
                    })];
            case 3: return [2 /*return*/];
        }
    });
}); };
process.stdout.write(await execute());
