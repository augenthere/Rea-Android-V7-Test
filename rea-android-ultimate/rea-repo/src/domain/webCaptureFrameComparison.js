"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fingerprintWebCaptureFrames = void 0;
var canonicalDigest_js_1 = require("./canonicalDigest.js");
/** Compare complete frame forests without treating capture-local IDs as identity. */
var fingerprintWebCaptureFrames = function (frames) {
    var _a, _b, _c;
    var byId = new Map(frames.map(function (frame) { return [frame.frame_id, frame]; }));
    if (byId.size !== frames.length)
        return null;
    var remaining = new Map(frames.map(function (frame) { return [frame.frame_id, 0]; }));
    for (var _i = 0, frames_1 = frames; _i < frames_1.length; _i++) {
        var frame = frames_1[_i];
        if (frame.parent_frame_id === null)
            continue;
        var count = remaining.get(frame.parent_frame_id);
        if (count === undefined)
            return null;
        remaining.set(frame.parent_frame_id, count + 1);
    }
    var ready = frames.filter(function (frame) { return remaining.get(frame.frame_id) === 0; });
    var children = new Map();
    var roots = [];
    var examined = 0;
    for (var index = 0; index < ready.length; index += 1) {
        var frame = ready[index];
        if (frame === undefined)
            throw new Error("Missing ready frame");
        var fingerprint = (0, canonicalDigest_js_1.digestCanonicalValue)({
            url: frame.url,
            origin: frame.origin,
            children: ((_a = children.get(frame.frame_id)) !== null && _a !== void 0 ? _a : []).sort(),
        });
        examined += 1;
        var parentId = frame.parent_frame_id;
        if (parentId === null) {
            roots.push(fingerprint);
            continue;
        }
        var siblings = (_b = children.get(parentId)) !== null && _b !== void 0 ? _b : [];
        siblings.push(fingerprint);
        children.set(parentId, siblings);
        var count = ((_c = remaining.get(parentId)) !== null && _c !== void 0 ? _c : 0) - 1;
        remaining.set(parentId, count);
        if (count === 0) {
            var parent_1 = byId.get(parentId);
            if (parent_1 === undefined)
                throw new Error("Missing admitted parent frame");
            ready.push(parent_1);
        }
    }
    // Cyclic ancestry never reaches the leaf queue and cannot prove equality.
    return examined === frames.length ? (0, canonicalDigest_js_1.digestCanonicalValue)(roots.sort()) : null;
};
exports.fingerprintWebCaptureFrames = fingerprintWebCaptureFrames;
