"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.classifyReferenceSourcePath = exports.detectReferenceSourceLanguage = void 0;
var node_path_1 = require("node:path");
var SOURCE_CLASSIFICATIONS = [
    "source",
    "test",
    "config",
    "manifest",
    "generated",
    "vendor",
    "documentation",
    "unknown",
];
var CODE_EXTENSIONS = new Set([
    "js",
    "mjs",
    "cjs",
    "jsx",
    "ts",
    "tsx",
    "mts",
    "cts",
    "py",
    "rs",
    "go",
    "java",
    "kt",
    "kts",
    "c",
    "h",
    "cpp",
    "hpp",
    "cc",
    "cxx",
    "swift",
    "m",
    "mm",
    "sh",
    "cs",
    "php",
]);
var LANGUAGE_BY_EXTENSION = new Map([
    ["js", "JavaScript"],
    ["mjs", "JavaScript"],
    ["cjs", "JavaScript"],
    ["jsx", "JSX"],
    ["ts", "TypeScript"],
    ["tsx", "TSX"],
    ["mts", "TypeScript"],
    ["cts", "TypeScript"],
    ["py", "Python"],
    ["rs", "Rust"],
    ["go", "Go"],
    ["java", "Java"],
    ["kt", "Kotlin"],
    ["kts", "Kotlin"],
    ["c", "C"],
    ["h", "C"],
    ["cpp", "C++"],
    ["hpp", "C++"],
    ["cc", "C++"],
    ["cxx", "C++"],
    ["swift", "Swift"],
    ["cs", "C#"],
    ["php", "PHP"],
    ["m", "Objective-C"],
    ["mm", "Objective-C++"],
    ["sh", "Shell"],
    ["json", "JSON"],
    ["jsonc", "JSON"],
    ["yaml", "YAML"],
    ["yml", "YAML"],
    ["toml", "TOML"],
    ["ini", "INI"],
    ["cfg", "INI"],
    ["conf", "INI"],
    ["md", "Markdown"],
    ["markdown", "Markdown"],
    ["txt", "Text"],
    ["html", "HTML"],
    ["htm", "HTML"],
    ["css", "CSS"],
    ["scss", "SCSS"],
    ["sass", "Sass"],
    ["less", "Less"],
    ["xml", "XML"],
    ["svg", "SVG"],
]);
var MANIFEST_FILENAMES = new Set([
    "package.json",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    "npm-shrinkwrap.json",
    "composer.json",
    "composer.lock",
    "gemfile",
    "gemfile.lock",
    "cargo.toml",
    "cargo.lock",
    "go.mod",
    "go.sum",
    "pom.xml",
    "build.gradle",
    "build.gradle.kts",
    "settings.gradle",
    "requirements.txt",
    "setup.py",
    "pyproject.toml",
    "pipfile",
    "pipfile.lock",
    "setup.cfg",
    "manifest.in",
    "cmakelists.txt",
    "meson.build",
    "configure",
    "configure.ac",
    "makefile",
    "makefile.am",
    "dockerfile",
    "docker-compose.yml",
    "docker-compose.yaml",
    "kubernetes.yml",
    "kubernetes.yaml",
    "kustomization.yml",
    "kustomization.yaml",
    ".releaserc",
    ".releaserc.json",
    ".releaserc.yml",
    ".releaserc.yaml",
    "release-please-config.json",
    "release-please-manifest.json",
]);
var CONFIG_FILENAMES = new Set([
    ".gitignore",
    ".gitattributes",
    ".gitmodules",
    ".editorconfig",
    ".npmrc",
    ".nvmrc",
    ".yarnrc",
    ".yarnrc.yml",
    "eslint.config.js",
    "eslint.config.mjs",
    "eslint.config.ts",
    ".prettierignore",
    ".prettierrc",
    ".prettierrc.json",
    ".oxlintrc.json",
    "tsconfig.json",
    "tsconfig.build.json",
    "jsconfig.json",
    "vitest.config.ts",
    "wrangler.json",
    "wrangler.jsonc",
    "dependabot.yml",
    ".github",
    ".husky",
]);
var DOCUMENTATION_EXTENSIONS = new Set([
    "md",
    "markdown",
    "mdx",
    "rst",
    "txt",
    "adoc",
    "asciidoc",
]);
var DOCUMENTATION_FILENAMES = new Set([
    "readme",
    "readme.md",
    "readme.markdown",
    "readme.txt",
    "changelog",
    "changelog.md",
    "changes.md",
    "history.md",
    "news.md",
    "license",
    "license.md",
    "license.txt",
    "copying",
    "copying.md",
    "authors",
    "authors.md",
    "contributing",
    "contributing.md",
    "code_of_conduct",
    "code_of_conduct.md",
    "security",
    "security.md",
    "support",
    "support.md",
    "faq",
    "faq.md",
]);
var GENERATED_DIRECTORY_NAMES = new Set([
    "dist",
    "build",
    "out",
    "target",
    "coverage",
    "htmlcov",
    "site",
    "public",
    ".next",
    ".nuxt",
    ".svelte-kit",
    ".astro",
    "storybook-static",
    ".codex",
    ".devin",
    ".factory",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
    ".tox",
    ".nyc_output",
]);
var GENERATED_DIRECTORY_PATHS = [["docs", "api"]];
var VENDOR_DIRECTORY_NAMES = new Set([
    "node_modules",
    "vendor",
    "bower_components",
    "third_party",
    "third-party",
    "thirdparty",
    "libs",
    "external",
]);
var SOURCE_DIRECTORY_NAMES = new Set([
    "src",
    "source",
    "sources",
    "lib",
    "libs",
    "packages",
    "pkg",
    "app",
    "apps",
    "bin",
    "scripts",
    "bridge",
    "components",
    "domain",
    "application",
    "server",
    "contracts",
    "hopper",
    "tests",
    "test",
    "__tests__",
    "spec",
    "specs",
    "testing",
    "fixtures",
]);
var TEST_DIRECTORY_NAMES = new Set([
    "tests",
    "test",
    "__tests__",
    "spec",
    "specs",
    "testing",
]);
var DOCUMENTATION_DIRECTORY_NAMES = new Set([
    "docs",
    "doc",
    "documentation",
    "guides",
    "examples",
    "tutorials",
    "wiki",
    "man",
]);
var filenameIsTest = function (filename) {
    var lower = filename.toLowerCase();
    if (lower.includes(".test.") || lower.includes(".spec."))
        return true;
    if (lower.startsWith("test_") || lower.startsWith("spec_"))
        return true;
    if (lower.endsWith("_test") || lower.endsWith("_spec"))
        return true;
    var stem = basenameParts(lower).base;
    return stem.endsWith("_test") || stem.endsWith("_spec");
};
var filenameIsGenerated = function (filename) {
    var lower = filename.toLowerCase();
    if (lower.endsWith(".min.js") || lower.endsWith(".min.css"))
        return true;
    if (lower.endsWith(".map"))
        return true;
    if (lower.endsWith(".lock"))
        return true;
    if (lower.endsWith(".d.ts") || lower.endsWith(".d.ts.map"))
        return true;
    if (lower.endsWith(".d.mts") || lower.endsWith(".d.mts.map"))
        return true;
    if (lower.endsWith(".d.cts") || lower.endsWith(".d.cts.map"))
        return true;
    return false;
};
var basenameParts = function (filename) {
    var lastDot = filename.lastIndexOf(".");
    if (lastDot <= 0)
        return { base: filename, ext: "" };
    return { base: filename.slice(0, lastDot), ext: filename.slice(lastDot + 1) };
};
var basenameMatch = function (filename, set) {
    var lower = filename.toLowerCase();
    return set.has(lower);
};
var isPathUnderAny = function (parts, names) { return parts.some(function (segment) { return names.has(segment); }); };
var containsDirectoryPath = function (parts, directory) {
    return parts.some(function (_, start) {
        return directory.every(function (segment, offset) { return parts[start + offset] === segment; });
    });
};
/** Detect a source language from a POSIX path. */
var detectReferenceSourceLanguage = function (path) {
    var _a;
    var filename = node_path_1.posix.basename(path);
    var lower = filename.toLowerCase();
    if (lower === "dockerfile" || lower.startsWith("dockerfile."))
        return "Dockerfile";
    if (lower.endsWith(".d.ts"))
        return "TypeScript";
    if (lower.endsWith(".d.mts"))
        return "TypeScript";
    if (lower.endsWith(".d.cts"))
        return "TypeScript";
    var parts = basenameParts(filename);
    var extension = parts.ext.toLowerCase();
    return (_a = LANGUAGE_BY_EXTENSION.get(extension)) !== null && _a !== void 0 ? _a : null;
};
exports.detectReferenceSourceLanguage = detectReferenceSourceLanguage;
/** Classify a reference source path deterministically. */
var classifyReferenceSourcePath = function (path) {
    var _a;
    var classifications = new Set();
    var parts = path
        .toLowerCase()
        .split("/")
        .filter(function (segment) { return segment !== ""; });
    var filename = (_a = parts[parts.length - 1]) !== null && _a !== void 0 ? _a : "";
    if (parts.length === 0) {
        classifications.add("source");
        return __spreadArray([], classifications, true).sort();
    }
    addDirectoryClassifications(parts, classifications);
    addFilenameClassifications(filename, classifications);
    if (filename.endsWith(".json") ||
        filename.endsWith(".yaml") ||
        filename.endsWith(".yml")) {
        if (!classifications.has("manifest") && !classifications.has("config"))
            classifications.add("config");
    }
    if (isPathUnderAny(parts, SOURCE_DIRECTORY_NAMES)) {
        if (!classifications.has("vendor") && !classifications.has("generated"))
            classifications.add("source");
    }
    if (classifications.size === 0) {
        if (filename === "license" || filename === "copying")
            classifications.add("documentation");
        else
            classifications.add("unknown");
    }
    return __spreadArray([], classifications, true).sort();
};
exports.classifyReferenceSourcePath = classifyReferenceSourcePath;
var addDirectoryClassifications = function (parts, classifications) {
    if (isPathUnderAny(parts, TEST_DIRECTORY_NAMES))
        classifications.add("test");
    if (isPathUnderAny(parts, DOCUMENTATION_DIRECTORY_NAMES))
        classifications.add("documentation");
    if (isPathUnderAny(parts, VENDOR_DIRECTORY_NAMES))
        classifications.add("vendor");
    if (isPathUnderAny(parts, GENERATED_DIRECTORY_NAMES) ||
        GENERATED_DIRECTORY_PATHS.some(function (directory) {
            return containsDirectoryPath(parts, directory);
        }))
        classifications.add("generated");
};
var addFilenameClassifications = function (filename, classifications) {
    var extension = basenameParts(filename).ext.toLowerCase();
    if (filenameIsTest(filename))
        classifications.add("test");
    if (filenameIsGenerated(filename))
        classifications.add("generated");
    if (basenameMatch(filename, MANIFEST_FILENAMES))
        classifications.add("manifest");
    if (basenameMatch(filename, CONFIG_FILENAMES))
        classifications.add("config");
    if (DOCUMENTATION_EXTENSIONS.has(extension))
        classifications.add("documentation");
    if (DOCUMENTATION_FILENAMES.has(filename.toLowerCase()))
        classifications.add("documentation");
    if (CODE_EXTENSIONS.has(extension))
        classifications.add("source");
};
