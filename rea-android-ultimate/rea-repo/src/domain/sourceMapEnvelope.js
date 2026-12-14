"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.flattenSourceMapLeaves = exports.sourceMapJsonText = void 0;
/**
 * Return the JSON parsing view of retained source-map text. ECMA-426 permits
 * HTTP responses to start with `)]}'`; the first line is transport framing.
 * Keep the original text for artifact identity and Evidence provenance.
 * https://tc39.es/ecma426/#sec-fetchsourcemap
 */
var sourceMapJsonText = function (text) {
    var withoutBom = text.replace(/^\uFEFF/u, "");
    if (!withoutBom.startsWith(")]}'"))
        return withoutBom;
    var newline = withoutBom.search(/[\r\n]/u);
    return newline === -1 ? "" : withoutBom.slice(newline);
};
exports.sourceMapJsonText = sourceMapJsonText;
var isRecord = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
/** Whether a parsed value has the version-3 map shape. */
var isVersion3Map = function (value) {
    return isRecord(value) && value.version === 3;
};
/**
 * Collect leaf maps from an indexed source-map envelope, or undefined when
 * the envelope is not a version-3 map. A map carrying neither `mappings`
 * nor `sections` yields itself as the single leaf; callers decide whether
 * that leaf is valid content.
 */
var flattenSourceMapLeaves = function (root) {
    if (!isVersion3Map(root))
        return undefined;
    var leaves = [];
    var pending = [root];
    while (pending.length > 0) {
        var map = pending.pop();
        if (!isVersion3Map(map))
            return undefined;
        if (Array.isArray(map.sections)) {
            for (var index = map.sections.length - 1; index >= 0; index -= 1) {
                var section = map.sections[index];
                if (!isRecord(section) || !isRecord(section.map))
                    return undefined;
                pending.push(section.map);
            }
        }
        else
            leaves.push(map);
    }
    return leaves;
};
exports.flattenSourceMapLeaves = flattenSourceMapLeaves;
