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
exports.DEFAULT_REFERENCE_SOURCE_IGNORE_PATTERNS = exports.projectReferenceSourceImportError = void 0;
var IMPORT_FAILURE_GUIDANCE = {
    cancelled: {
        category: "cancelled",
        message: "Reference source import was cancelled. Start it again when ready.",
    },
    "invalid-root": {
        category: "invalid_input",
        message: "Reference source directory could not be opened. Check that the path exists, is readable, and points to a directory.",
    },
    unsupported: {
        category: "unsupported_host",
        message: "Safe no-follow file opens are unavailable on this host. Import the source tree with REA on Linux (including WSL) or macOS.",
    },
    io: {
        category: "execution_failure",
        message: "Reference source files could not be read. Check directory permissions and try again.",
    },
    parse: {
        category: "execution_failure",
        message: "Reference source could not be indexed. Check that the source tree is readable, then try again.",
    },
};
/** Safe CLI projection for a historical-source import failure. */
var projectReferenceSourceImportError = function (error) {
    var primary = IMPORT_FAILURE_GUIDANCE[error.code];
    var cleanupMessage = error.cleanup === undefined
        ? ""
        : " Cleanup failed during import for ".concat(error.cleanup.resources.join(", "), ": ").concat(error.cleanup.reason, ".");
    return __assign(__assign({ category: primary.category, message: "".concat(error.message, " ").concat(primary.message).concat(cleanupMessage) }, (error.cleanup === undefined ? {} : { cleanup: error.cleanup })), (error.partial === undefined ? {} : { partial: error.partial }));
};
exports.projectReferenceSourceImportError = projectReferenceSourceImportError;
exports.DEFAULT_REFERENCE_SOURCE_IGNORE_PATTERNS = [
    ".git/",
    ".git/hooks/",
    "node_modules/",
    "dist/",
    "build/",
    "coverage/",
    "htmlcov/",
    ".coverage",
    "*.log",
];
