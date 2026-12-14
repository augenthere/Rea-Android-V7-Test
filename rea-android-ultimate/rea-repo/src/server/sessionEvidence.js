"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordSessionEvidenceSources = void 0;
var result_js_1 = require("../domain/result.js");
/** Record source evidence in order, stopping at the first session rejection. */
var recordSessionEvidenceSources = function (recordEvidence, sources) {
    for (var _i = 0, sources_1 = sources; _i < sources_1.length; _i++) {
        var source = sources_1[_i];
        var recorded = recordEvidence === null || recordEvidence === void 0 ? void 0 : recordEvidence(source);
        if (recorded !== undefined && !recorded.ok)
            return recorded;
    }
    return (0, result_js_1.ok)(null);
};
exports.recordSessionEvidenceSources = recordSessionEvidenceSources;
