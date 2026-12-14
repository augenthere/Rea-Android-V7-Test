"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var zod_1 = require("zod");
var EvmBytecodeCarrier_js_1 = require("./EvmBytecodeCarrier.js");
var EvmoleInterfaceAdapter_js_1 = require("./EvmoleInterfaceAdapter.js");
var SolidityMetadata_js_1 = require("./SolidityMetadata.js");
var EvmoleRelease_js_1 = require("./EvmoleRelease.js");
var requestSchema = zod_1.z.strictObject({
    snapshot_path: zod_1.z.string(),
    reply_path: zod_1.z.string(),
    failure_marker_path: zod_1.z.string(),
    encoding: zod_1.z.enum(["raw", "hex"]),
});
var UnsupportedContainer = /** @class */ (function (_super) {
    __extends(UnsupportedContainer, _super);
    function UnsupportedContainer() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return UnsupportedContainer;
}(Error));
var main = function () { return __awaiter(void 0, void 0, void 0, function () {
    var requestPath, request, _a, _b, _c, _d, reply, bytes, _e, modulePath, metadata, _f, _g, _h, _j, engine, _k, _l, inferred, cause_1, encoded, cause_2, markerFailure_1;
    var _m;
    return __generator(this, function (_o) {
        switch (_o.label) {
            case 0:
                requestPath = process.argv[2];
                if (requestPath === undefined)
                    throw new Error("Owned worker request path missing.");
                _b = (_a = requestSchema).parse;
                _d = (_c = JSON).parse;
                return [4 /*yield*/, (0, promises_1.readFile)(requestPath, "utf8")];
            case 1:
                request = _b.apply(_a, [_d.apply(_c, [_o.sent()])]);
                _o.label = 2;
            case 2:
                _o.trys.push([2, 7, , 8]);
                _e = EvmBytecodeCarrier_js_1.decodeEvmBytecodeCarrier;
                return [4 /*yield*/, (0, promises_1.readFile)(request.snapshot_path)];
            case 3:
                bytes = _e.apply(void 0, [_o.sent(), request.encoding]);
                if (bytes[0] === 0xef && bytes[1] === 0x00)
                    throw new UnsupportedContainer("Container marker EF00 is outside the verified flat-bytecode interface profile.");
                modulePath = import.meta.resolve("evmole/no_tla");
                _g = (_f = zod_1.z
                    .object({ version: zod_1.z.literal("0.9.3") }))
                    .parse;
                _j = (_h = JSON).parse;
                return [4 /*yield*/, (0, promises_1.readFile)(new URL("../package.json", modulePath), "utf8")];
            case 4:
                metadata = _g.apply(_f, [_j.apply(_h, [_o.sent()])]);
                return [4 /*yield*/, Promise.resolve().then(function () { return require("evmole/no_tla"); })];
            case 5:
                engine = _o.sent();
                _l = (_k = engine).initSync;
                _m = {};
                return [4 /*yield*/, (0, promises_1.readFile)(new URL(import.meta.resolve("evmole/evmole_bg.wasm")))];
            case 6:
                _l.apply(_k, [(_m.module = _o.sent(),
                        _m)]);
                inferred = (0, EvmoleInterfaceAdapter_js_1.projectEvmoleInterface)(engine.contractInfo(Buffer.from(bytes).toString("hex"), {
                    selectors: true,
                    arguments: true,
                    stateMutability: true,
                }));
                reply = {
                    ok: true,
                    version: metadata.version,
                    bytecode: {
                        sha256: (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex"),
                        bytes: bytes.length,
                        hex: Buffer.from(bytes).toString("hex"),
                        metadata: (0, SolidityMetadata_js_1.inspectSolidityMetadata)(bytes),
                    },
                    raw: inferred.raw,
                };
                return [3 /*break*/, 8];
            case 7:
                cause_1 = _o.sent();
                reply = {
                    ok: false,
                    reason: cause_1 instanceof EvmBytecodeCarrier_js_1.EvmCarrierFailure
                        ? "format"
                        : cause_1 instanceof UnsupportedContainer
                            ? "unsupported"
                            : "decoder",
                    message: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                };
                return [3 /*break*/, 8];
            case 8:
                encoded = JSON.stringify(reply);
                if (Buffer.byteLength(encoded) > EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.outputBytes)
                    encoded = JSON.stringify({
                        ok: false,
                        reason: "output-limit",
                        message: "Complete interface evidence exceeds the 16 MiB reply budget.",
                    });
                _o.label = 9;
            case 9:
                _o.trys.push([9, 11, , 18]);
                return [4 /*yield*/, (0, promises_1.writeFile)(request.reply_path, encoded, { flag: "wx", mode: 384 })];
            case 10:
                _o.sent();
                return [3 /*break*/, 18];
            case 11:
                cause_2 = _o.sent();
                if (!(cause_2 instanceof Error && "code" in cause_2 && cause_2.code === "EFBIG")) return [3 /*break*/, 16];
                _o.label = 12;
            case 12:
                _o.trys.push([12, 14, , 15]);
                return [4 /*yield*/, (0, promises_1.writeFile)(request.failure_marker_path, "F", {
                        flag: "wx",
                        mode: 384,
                    })];
            case 13:
                _o.sent();
                return [3 /*break*/, 15];
            case 14:
                markerFailure_1 = _o.sent();
                process.stderr.write("File-size failure marker unavailable: ".concat(markerFailure_1 instanceof Error ? markerFailure_1.message : String(markerFailure_1), "\n"));
                return [3 /*break*/, 15];
            case 15:
                process.exitCode = EvmoleRelease_js_1.EVM_FILE_SIZE_FAILURE_EXIT;
                return [3 /*break*/, 17];
            case 16: throw cause_2;
            case 17: return [3 /*break*/, 18];
            case 18: return [2 /*return*/];
        }
    });
}); };
await main();
