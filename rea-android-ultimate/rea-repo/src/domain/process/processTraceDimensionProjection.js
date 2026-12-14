"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.traceCoversObservedDimension = exports.dimensionsForTraceSources = void 0;
/** Map declared trace sources to process-comparison dimensions. */
var dimensionsForTraceSources = function (sources) {
    var dimensions = new Set();
    for (var _i = 0, sources_1 = sources; _i < sources_1.length; _i++) {
        var source = sources_1[_i];
        if (source.startsWith("terminal_"))
            dimensions.add("terminal");
        else if (source === "interaction")
            dimensions.add("interaction");
        else if (source === "lifecycle")
            dimensions.add("exit");
        else if (source === "filesystem")
            dimensions.add("filesystem");
        else if (source === "process")
            dimensions.add("process");
    }
    return dimensions;
};
exports.dimensionsForTraceSources = dimensionsForTraceSources;
/** Whether a trace specification covers every observed source in a dimension. */
var traceCoversObservedDimension = function (dimension, sources, left, right) {
    var any = function (leftValues, rightValues) { return leftValues.length > 0 || rightValues.length > 0; };
    switch (dimension) {
        case "terminal":
            return ((!any(left.frames, right.frames) || sources.has("terminal_raw")) &&
                (!any(left.rendered_frames, right.rendered_frames) ||
                    sources.has("terminal_rendered")));
        case "interaction":
            return sources.has("interaction");
        case "exit":
            return sources.has("lifecycle");
        case "filesystem":
            return sources.has("filesystem");
        case "process":
            return sources.has("process");
    }
};
exports.traceCoversObservedDimension = traceCoversObservedDimension;
