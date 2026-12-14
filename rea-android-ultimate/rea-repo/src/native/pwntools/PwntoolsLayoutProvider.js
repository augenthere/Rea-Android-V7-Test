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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PwntoolsLayoutProvider = void 0;
var binaryLayout_js_1 = require("../../domain/native/binaryLayout.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var PwntoolsDecoder_js_1 = require("./PwntoolsDecoder.js");
var PwntoolsRelease_js_1 = require("./PwntoolsRelease.js");
var PrivateRuntimeRoot_js_1 = require("../../process/PrivateRuntimeRoot.js");
/** ELF-specific projection around the shared owned pwntools decoder boundary. */
var PwntoolsLayoutProvider = /** @class */ (function (_super) {
    __extends(PwntoolsLayoutProvider, _super);
    function PwntoolsLayoutProvider(environment, launcher, createRuntime) {
        if (createRuntime === void 0) { createRuntime = function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-elf-layout-" }); }; }
        return _super.call(this, {
            identity: PwntoolsRelease_js_1.PWNTOOLS_PROVIDER_IDENTITY,
            operation: "inspect_binary_layout",
            bridge: new URL("../../../bridge/pwntools/layout.py", import.meta.url),
            payloadSchema: binaryLayout_js_1.binaryLayoutPayloadSchema,
            project: function (_a) {
                var _b, _c;
                var input = _a.input, payload = _a.payload, snapshot = _a.snapshot, diagnostics = _a.diagnostics;
                var value = binaryLayout_js_1.binaryLayoutSchema.safeParse(__assign(__assign({}, payload), { artifact: {
                        path: input.path,
                        sha256: snapshot.sha256,
                        bytes: snapshot.bytes.length,
                    }, diagnostics: diagnostics }));
                if (!value.success)
                    throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_binary_layout", "ELF reply contains invalid source ranges or value meanings: ".concat((_c = (_b = value.error.issues[0]) === null || _b === void 0 ? void 0 : _b.message) !== null && _c !== void 0 ? _c : "schema mismatch"), { capturedOutput: diagnostics });
                for (var _i = 0, _d = value.data.packed_relative_relocations; _i < _d.length; _i++) {
                    var table = _d[_i];
                    var start = Number(BigInt(table.location.offset));
                    var length_1 = Number(BigInt(table.location.bytes));
                    if (!Buffer.from(table.encoded_bytes_base64, "base64").equals(snapshot.bytes.subarray(start, start + length_1)))
                        throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_binary_layout", "Reported packed relocation bytes differ from the selected snapshot at their original file range.", { capturedOutput: diagnostics });
                }
                return value.data;
            },
        }, environment, launcher, createRuntime) || this;
    }
    return PwntoolsLayoutProvider;
}(PwntoolsDecoder_js_1.PwntoolsDecoder));
exports.PwntoolsLayoutProvider = PwntoolsLayoutProvider;
