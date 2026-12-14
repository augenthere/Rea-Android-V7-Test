"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizePreciseCoverage = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
/** Validate source-range bounds against exact retained UTF-16 text without flattening nested counts. */
var normalizePreciseCoverage = function (parsed, sources, retained) {
    var retainedSources = new Map(retained.map(function (_a) {
        var script_id = _a.script_id, source = _a.source;
        return [script_id, source];
    }));
    var scripts = [];
    var excluded = 0;
    var _loop_1 = function (script) {
        if (!sources.belongsToDocument(script.scriptId)) {
            excluded += 1;
            return "continue";
        }
        var source = retainedSources.get(script.scriptId);
        scripts.push({
            script_id: script.scriptId,
            reported_url: sources.sourceUrl(script.scriptId, script.url),
            functions: script.functions.map(function (fn) { return ({
                name: fn.functionName,
                is_block_coverage: fn.isBlockCoverage,
                ranges: fn.ranges.map(function (range) {
                    if (range.endOffset < range.startOffset ||
                        ((source === null || source === void 0 ? void 0 : source.state) === "captured" &&
                            range.endOffset > source.utf16_units))
                        throw new analysisErrorCore_js_1.AnalysisOutputError(sources.session.operation, "Script ".concat(script.scriptId, " coverage range ").concat(range.startOffset, ":").concat(range.endOffset, " is outside retained source bounds."));
                    return {
                        start_offset: range.startOffset,
                        end_offset: range.endOffset,
                        count: range.count,
                        source_bounds: (source === null || source === void 0 ? void 0 : source.state) === "captured" ? "verified" : "unknown",
                    };
                }),
            }); }),
        });
    };
    for (var _i = 0, _a = parsed.result; _i < _a.length; _i++) {
        var script = _a[_i];
        _loop_1(script);
    }
    return {
        timestamp: parsed.timestamp,
        coverage: {
            state: "captured",
            reason: null,
            offset_units: "utf16-code-units",
            end_offset: "exclusive",
            scripts: scripts,
            excluded_scripts: excluded,
        },
    };
};
exports.normalizePreciseCoverage = normalizePreciseCoverage;
