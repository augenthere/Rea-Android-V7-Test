"use strict";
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
exports.hasApplicableDyldOverrides = exports.embeddedDyldOverrides = void 0;
/** Retain recognized image-selection settings separately from diagnostic observations. */
var embeddedDyldOverrides = function (environment, platforms) {
    var overrides = [];
    for (var _i = 0, environment_1 = environment; _i < environment_1.length; _i++) {
        var setting = environment_1[_i];
        var delimiter = setting.indexOf("=");
        if (delimiter <= 0)
            continue;
        var variable = setting.slice(0, delimiter);
        var value = setting.slice(delimiter + 1);
        var effect = overrideEffect(variable, value);
        if (effect === undefined)
            continue;
        // ROOT_PATH is accepted only for simulator processes. Missing or unknown
        // platform metadata cannot establish that dyld ignores it.
        if (variable === "DYLD_ROOT_PATH" &&
            platforms.length > 0 &&
            platforms.every(function (platform) { return platform >= 1 && platform <= 12; }) &&
            !platforms.some(function (platform) { return [7, 8, 9, 12].includes(platform); }))
            continue;
        overrides.push(__assign({ variable: variable, value: value }, effect));
    }
    return overrides;
};
exports.embeddedDyldOverrides = embeddedDyldOverrides;
var overrideEffect = function (variable, value) {
    switch (variable) {
        // Empty directory components still produce /leaf candidates in dyld.
        // In particular, an empty fallback value is not a no-op.
        case "DYLD_LIBRARY_PATH":
            return { phase: "override", scope: "library" };
        case "DYLD_FRAMEWORK_PATH":
            return { phase: "override", scope: "framework" };
        case "DYLD_FALLBACK_LIBRARY_PATH":
            return { phase: "fallback", scope: "library" };
        case "DYLD_FALLBACK_FRAMEWORK_PATH":
            return { phase: "fallback", scope: "framework" };
        // Versioned paths map discovered images to their reported install names,
        // so the directory's kind does not establish the replaced image's kind.
        case "DYLD_VERSIONED_LIBRARY_PATH":
        case "DYLD_VERSIONED_FRAMEWORK_PATH":
        case "DYLD_IMAGE_SUFFIX":
            // Versioned paths scan directories; suffixes create path variants.
            // Empty directories cannot be scanned and empty suffixes repeat a path.
            return /[^:]/u.test(value)
                ? { phase: "override", scope: "all" }
                : undefined;
        case "DYLD_INSERT_LIBRARIES":
            return value === "" ? undefined : { phase: "override", scope: "all" };
        case "DYLD_ROOT_PATH":
        case "DYLD_OVERLAY_PATH":
            return value === "" ? undefined : { phase: "override", scope: "prefix" };
        default:
            return undefined;
    }
};
var isFrameworkInstallName = function (name, overrides) {
    var separator = name.lastIndexOf(".framework/");
    if (separator < 0)
        return false;
    var framework = name.slice(0, separator).split("/").at(-1);
    var leaf = name.slice(name.lastIndexOf("/") + 1);
    return (leaf === framework ||
        overrides.some(function (_a) {
            var variable = _a.variable, value = _a.value;
            return variable === "DYLD_IMAGE_SUFFIX" && leaf === "".concat(framework).concat(value);
        }));
};
/** Select only settings that can affect this dependency at its reached search phase. */
var hasApplicableDyldOverrides = function (overrides, installName, ordinarySearchFoundImage) {
    var kind = isFrameworkInstallName(installName, overrides)
        ? "framework"
        : "library";
    return overrides.some(function (_a) {
        var phase = _a.phase, scope = _a.scope;
        return (phase === "override" || !ordinarySearchFoundImage) &&
            (scope === "all" ||
                scope === kind ||
                (scope === "prefix" && !installName.startsWith("@")));
    });
};
exports.hasApplicableDyldOverrides = hasApplicableDyldOverrides;
