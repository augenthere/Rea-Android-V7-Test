"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRuntimeTargetLocation = exports.projectReportedRuntimeUrl = exports.authorizeRuntimeLocation = exports.inspectorExclusionKey = exports.throwIfRuntimeObservationCancelled = void 0;
var node_url_1 = require("node:url");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var ElectronFileScope_js_1 = require("../browser/ElectronFileScope.js");
/** Throw the operation's typed cancellation error whenever its signal is aborted. */
var throwIfRuntimeObservationCancelled = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new analysisErrorCore_js_1.AnalysisCancelledError("observe_javascript_runtime");
};
exports.throwIfRuntimeObservationCancelled = throwIfRuntimeObservationCancelled;
/**
 * Wire bucket for inspector script exclusions. The V8 observation schemas
 * fix the `unsupported_location` key, so every canonical denial reason maps
 * onto it; the reason itself stays available on the decision for logs and
 * limitations text.
 */
var inspectorExclusionKey = function (reason) {
    // Every canonical denial collapses onto the fixed V8 wire bucket.
    void reason;
    return "unsupported_location";
};
exports.inspectorExclusionKey = inspectorExclusionKey;
/** Resolve a protocol location exposed by the explicitly selected Inspector endpoint. */
var authorizeRuntimeLocation = function (value, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var filePath;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                (0, exports.throwIfRuntimeObservationCancelled)(signal);
                if (!value.startsWith("file:")) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, ElectronFileScope_js_1.authorizedElectronFile)(value)];
            case 1:
                filePath = _a.sent();
                (0, exports.throwIfRuntimeObservationCancelled)(signal);
                return [2 /*return*/, filePath === undefined
                        ? { allowed: false, reason: "not_approved" }
                        : { allowed: true, location: { kind: "file", file_path: filePath } }];
            case 2: return [2 /*return*/, (0, exports.projectReportedRuntimeUrl)(value)];
        }
    });
}); };
exports.authorizeRuntimeLocation = authorizeRuntimeLocation;
/** Project non-file Inspector URLs without filesystem access. */
var projectReportedRuntimeUrl = function (value) {
    if (value.startsWith("node:") && value.length > 0)
        return {
            allowed: true,
            location: { kind: "builtin", specifier: value },
        };
    var url;
    try {
        url = new URL(value);
    }
    catch (cause) {
        // Non-URL input is outside the authorized runtime scope.
        void cause;
        return { allowed: false, reason: "unsupported_url" };
    }
    if (!["http:", "https:"].includes(url.protocol))
        return { allowed: false, reason: "unsupported_url" };
    var parsedOrigin = browserObservation_js_1.browserOriginSchema.safeParse(url.origin);
    if (!parsedOrigin.success)
        return { allowed: false, reason: "unsupported_url" };
    return {
        allowed: true,
        location: {
            kind: "url",
            origin: parsedOrigin.data,
            sanitized_url: (0, browserObservation_js_1.sanitizeBrowserUrl)(value).url,
        },
    };
};
exports.projectReportedRuntimeUrl = projectReportedRuntimeUrl;
/** Interpret Node's lossy discovery metadata separately from scriptParsed URLs. */
var authorizeRuntimeTargetLocation = function (value, context) { return __awaiter(void 0, void 0, void 0, function () {
    var reportedPath, decision;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (context.type !== "node" ||
                    !/^node\.js\/v/iu.test(context.product) ||
                    !value.startsWith("file://"))
                    return [2 /*return*/, (0, exports.authorizeRuntimeLocation)(value)];
                reportedPath = value.slice("file://".length);
                if (!reportedPath.startsWith("/") && !/^[a-z]:[/\\_]/iu.test(reportedPath))
                    return [2 /*return*/, (0, exports.authorizeRuntimeLocation)(value)];
                if (!(process.platform !== "win32" && !/[_"\\]/u.test(reportedPath))) return [3 /*break*/, 2];
                if (!reportedPath.startsWith("/")) return [3 /*break*/, 2];
                return [4 /*yield*/, (0, exports.authorizeRuntimeLocation)((0, node_url_1.pathToFileURL)(reportedPath).href)];
            case 1:
                decision = _a.sent();
                if (decision.allowed)
                    return [2 /*return*/, decision];
                _a.label = 2;
            case 2: return [2 /*return*/, {
                    allowed: true,
                    location: {
                        kind: "unresolved",
                        reported_url: value,
                        reason: "unverifiable-file-location",
                    },
                }];
        }
    });
}); };
exports.authorizeRuntimeTargetLocation = authorizeRuntimeTargetLocation;
