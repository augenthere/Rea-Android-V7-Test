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
exports.parseJavaScriptSource = exports.parseRecoveredJavaScript = exports.isExplicitModuleSourcePath = exports.parserPluginsForPath = void 0;
var parser_1 = require("@babel/parser");
/**
 * Babel plugins for one source path. Single owner for TypeScript/JSX
 * mode selection (tsc + Babel `typescript` plugin semantics).
 *
 * - `dts:true` only for `.d.ts/.d.mts/.d.cts` ambient declarations;
 *   ordinary `.ts` keeps the missing-initializer diagnostic.
 * - `.js/.jsx/.mjs/.cjs` use JavaScript grammar with JSX. TypeScript reads
 *   some valid JavaScript differently (`c?x=>(a):y=>(b)` as a return type,
 *   `a<b>(c)` as a generic call), so it must not select their meaning.
 * - JSX enabled for `.tsx` and unknown paths; disabled for plain
 *   `.ts/.cts/.mts` (angle-bracket assertions, not JSX) and for all
 *   declaration files. `.mts` (including `.d.mts`) sets
 *   `disallowAmbiguousJSXLike`, matching tsc's `.mts` mode.
 * - `decorators-legacy` always present: without it decorated sources fail
 *   hard instead of reporting recovered syntax, losing every derived fact.
 * - Unknown paths retain the existing JSX- and TypeScript-capable contract
 *   (best-effort parse; failures surface via `errorRecovery`).
 */
var parserPluginsForPath = function (sourcePath) {
    var path = sourcePath !== null && sourcePath !== void 0 ? sourcePath : "";
    if (/\.(?:js|jsx|mjs|cjs)$/iu.test(path))
        return ["decorators-legacy", "jsx"];
    var dts = /\.d\.(?:ts|mts|cts)$/iu.test(path);
    var isTsLike = /\.(?:ts|cts|mts)$/iu.test(path);
    var isTsx = /\.tsx$/iu.test(path);
    var isMts = /\.mts$/iu.test(path);
    var typescript = [
        "typescript",
        __assign({ dts: dts }, (isMts ? { disallowAmbiguousJSXLike: true } : {})),
    ];
    var jsxCapable = !dts && (isTsx || !isTsLike);
    return jsxCapable
        ? ["decorators-legacy", "jsx", typescript]
        : ["decorators-legacy", typescript];
};
exports.parserPluginsForPath = parserPluginsForPath;
/** `.mjs` and `.mts` explicitly select module mode. */
var isExplicitModuleSourcePath = function (path) {
    return /\.m[jt]s$/iu.test(path !== null && path !== void 0 ? path : "");
};
exports.isExplicitModuleSourcePath = isExplicitModuleSourcePath;
var runtimeSourceTypeForPath = function (path) {
    return /\.cjs$/iu.test(path !== null && path !== void 0 ? path : "")
        ? "commonjs"
        : (0, exports.isExplicitModuleSourcePath)(path)
            ? "module"
            : "unambiguous";
};
/**
 * Parse a module or script with recovery. Babel tries module mode first and
 * keeps its strict-mode errors after falling back to a script, so a script
 * with errors is parsed again as a script. Strict errors that only the module
 * parse reports stay visible because the source may still be a module.
 */
var parseRecoveredJavaScript = function (source, sourcePath, options) {
    var sourceType = runtimeSourceTypeForPath(sourcePath);
    if (sourceType !== "unambiguous") {
        var normalizedOptions = __assign({}, options);
        if (sourceType === "commonjs") {
            // Babel owns these wrapper semantics in CommonJS mode and rejects
            // explicit script overrides, including the reference-import options.
            delete normalizedOptions.allowAwaitOutsideFunction;
            delete normalizedOptions.allowReturnOutsideFunction;
            delete normalizedOptions.allowNewTargetOutsideFunction;
        }
        return {
            file: (0, parser_1.parse)(source, __assign(__assign({}, normalizedOptions), { sourceType: sourceType, errorRecovery: true })),
            moduleOnlyErrors: [],
        };
    }
    var file = (0, parser_1.parse)(source, __assign(__assign({}, options), { sourceType: "unambiguous", errorRecovery: true }));
    if (file.program.sourceType !== "script" || file.errors.length === 0)
        return { file: file, moduleOnlyErrors: [] };
    var script = (0, parser_1.parse)(source, __assign(__assign({}, options), { sourceType: "script", errorRecovery: true }));
    var scriptErrors = new Set(script.errors.map(function (error) { return error.message; }));
    return {
        file: script,
        moduleOnlyErrors: file.errors
            .map(function (error) { return error.message; })
            .filter(function (message) { return !scriptErrors.has(message); }),
    };
};
exports.parseRecoveredJavaScript = parseRecoveredJavaScript;
/** Parse inert JavaScript or TypeScript facts without attaching comments to AST nodes. */
var parseJavaScriptSource = function (source, sourcePath) {
    try {
        var runtimeSourceType = runtimeSourceTypeForPath(sourcePath);
        var commonjs = runtimeSourceType === "commonjs";
        var options = {
            errorRecovery: true,
            attachComment: false,
            plugins: (0, exports.parserPluginsForPath)(sourcePath),
        };
        var file = (0, parser_1.parse)(source, __assign(__assign({}, options), { 
            // Inert artifact analysis retains module declarations even in .cjs assets.
            // Infer their syntax here; reference imports keep filename-mode diagnostics.
            sourceType: commonjs ? "unambiguous" : runtimeSourceType, allowReturnOutsideFunction: commonjs, allowNewTargetOutsideFunction: commonjs }));
        // Unambiguous mode retains module-only diagnostics after choosing a script.
        // The .cjs extension establishes wrapper mode, so obtain its own diagnostics.
        return commonjs &&
            file.program.sourceType === "script" &&
            file.errors.length > 0
            ? (0, parser_1.parse)(source, __assign(__assign({}, options), { sourceType: "commonjs" }))
            : file;
    }
    catch (cause) {
        // Unparseable source is represented by the null return.
        void cause;
        return null;
    }
};
exports.parseJavaScriptSource = parseJavaScriptSource;
