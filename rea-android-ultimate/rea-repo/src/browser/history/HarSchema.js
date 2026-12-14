"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHarValidator = void 0;
var node_module_1 = require("node:module");
var node_net_1 = require("node:net");
var ajv_1 = require("ajv");
var zod_1 = require("zod");
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
var CaptureRedaction_js_1 = require("./CaptureRedaction.js");
/** Validate using the unchanged, pinned upstream HAR 1.2 draft-06 schemas. */
var createHarValidator = function () {
    var require = (0, node_module_1.createRequire)(import.meta.url);
    var schemas = zod_1.z
        .record(zod_1.z.string(), zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()))
        .parse(require("har-schema"));
    var ajv = new ajv_1.Ajv({ strict: false, allErrors: false, ownProperties: true });
    ajv.addMetaSchema(require("ajv/dist/refs/json-schema-draft-06.json"));
    var plugin = require("ajv-formats");
    if (typeof plugin !== "function")
        throw new Error("Pinned AJV formats plugin is unavailable");
    plugin(ajv);
    for (var _i = 0, _a = Object.values(schemas); _i < _a.length; _i++) {
        var schema = _a[_i];
        ajv.addSchema(schema);
    }
    var validate = ajv.getSchema("har.json#");
    if (validate === undefined)
        throw new Error("Pinned HAR root schema is unavailable");
    return function (value) {
        var _a, _b, _c;
        var adaptedPlaywrightEntries = allowObservedProducerRepresentations(value);
        if (!validate(value)) {
            var error = (_a = validate.errors) === null || _a === void 0 ? void 0 : _a[0];
            // AJV messages name the violated constraint, such as the missing
            // property, without restating any captured value.
            throw new CaptureFormatError_js_1.CaptureFormatError("format", error === undefined
                ? "HAR schema validation failed: unknown constraint."
                : "HAR schema validation failed: ".concat(error.keyword, " (").concat((_b = error.message) !== null && _b !== void 0 ? _b : "no detail", ")."), (_c = error === null || error === void 0 ? void 0 : error.instancePath) !== null && _c !== void 0 ? _c : "");
        }
        return adaptedPlaywrightEntries;
    };
};
exports.createHarValidator = createHarValidator;
/** Adapt only observed producer representations in the disposable validation copy. */
var allowObservedProducerRepresentations = function (value) {
    if (!(0, CaptureRedaction_js_1.captureObject)(value) || !(0, CaptureRedaction_js_1.captureObject)(value.log))
        return [];
    var log = value.log;
    if (!(0, CaptureRedaction_js_1.captureObject)(log.creator) || !Array.isArray(log.entries))
        return [];
    var mitmproxy = log.creator.name === "mitmproxy" && log.creator.version === "12.2.3";
    var playwright = log.creator.name === "Playwright" && log.creator.version === "1.58.2";
    if (!mitmproxy && !playwright)
        return [];
    var adaptedPlaywrightEntries = [];
    for (var _i = 0, _a = log.entries.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], ordinal = _b[0], entry = _b[1];
        var candidate = entry;
        if (!(0, CaptureRedaction_js_1.captureObject)(candidate))
            continue;
        var address = candidate.serverIPAddress;
        if (playwright &&
            typeof address === "string" &&
            address.startsWith("[") &&
            address.endsWith("]") &&
            (0, node_net_1.isIP)(address.slice(1, -1)) === 6) {
            candidate.serverIPAddress = address.slice(1, -1);
            adaptedPlaywrightEntries.push(ordinal);
        }
        if (!mitmproxy)
            continue;
        var request = candidate.request;
        if (!(0, CaptureRedaction_js_1.captureObject)(request))
            continue;
        var body = request.postData;
        if ((0, CaptureRedaction_js_1.captureObject)(body) && body.text === null)
            delete body.text;
    }
    return adaptedPlaywrightEntries;
};
