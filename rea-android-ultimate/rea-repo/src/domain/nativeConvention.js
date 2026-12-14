"use strict";
/** Path-segment conventions. These are inferences, not observations of runtime behavior. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSwiftRuntimeLibrary = exports.nativeRuntimeConvention = void 0;
var foldSegment = function (segment) {
    return segment.toLocaleLowerCase("en-US");
};
var REACT_NATIVE_SEGMENTS = new Set([
    "react.framework",
    "reactnative.framework",
    "libreactnative.so",
    "libreactnativejni.so",
    "libhermes_executor.so",
    "libhermes.so",
    "hermes.framework",
]);
var FLUTTER_SEGMENTS = new Set(["libflutter.so", "flutter.framework"]);
var UNITY_SEGMENTS = new Set(["libunity.so", "unityframework.framework"]);
/**
 * A runtime family named by one filename or directory segment.
 * Only recognized complete library and framework names establish a convention.
 */
var nativeRuntimeConvention = function (path) {
    for (var _i = 0, _a = path.split("/"); _i < _a.length; _i++) {
        var segment = _a[_i];
        var folded = foldSegment(segment);
        if (REACT_NATIVE_SEGMENTS.has(folded))
            return "react-native";
        if (FLUTTER_SEGMENTS.has(folded))
            return "flutter";
        if (UNITY_SEGMENTS.has(folded))
            return "unity";
    }
    return null;
};
exports.nativeRuntimeConvention = nativeRuntimeConvention;
/** Swift runtime libraries are `libswift*.dylib` segments, not every dynamic library. */
var isSwiftRuntimeLibrary = function (path) {
    return path
        .split("/")
        .some(function (segment) { return /^libswift.+\.dylib$/u.test(foldSegment(segment)); });
};
exports.isSwiftRuntimeLibrary = isSwiftRuntimeLibrary;
