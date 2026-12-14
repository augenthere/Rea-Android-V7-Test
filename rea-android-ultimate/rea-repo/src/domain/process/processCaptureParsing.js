"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseProcessCapture = void 0;
var processCapture_js_1 = require("./processCapture.js");
var verifiedCaptures = new WeakSet();
var isVerifiedCapture = function (capture) { return verifiedCaptures.has(capture); };
var attachProof = function (capture) {
    verifiedCaptures.add(capture);
    if (isVerifiedCapture(capture))
        return capture;
    throw new TypeError("Process Capture proof ownership failed");
};
/** Parse unknown input and reject invalid commitments or semantics. */
var parseProcessCapture = function (input) {
    var parsed = processCapture_js_1.processCaptureSchema.safeParse(input);
    if (parsed.success)
        return attachProof(parsed.data);
    var issues = parsed.error.issues.flatMap(function (issue) {
        return issue.code === "custom"
            ? [{ path: issue.path.join("."), message: issue.message }]
            : [];
    });
    if (issues.length > 0)
        throw new TypeError("Invalid process capture: ".concat(issues.map(function (_a) {
            var path = _a.path, message = _a.message;
            return "".concat(path, ": ").concat(message);
        }).join("; ")));
    throw parsed.error;
};
exports.parseProcessCapture = parseProcessCapture;
