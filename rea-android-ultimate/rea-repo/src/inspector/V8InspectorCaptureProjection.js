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
exports.finalizeInspectorCapture = exports.describeInspectorTargetLimitations = exports.createInspectorExclusionCounts = void 0;
var node_crypto_1 = require("node:crypto");
var JavaScriptRuntimeScope_js_1 = require("./JavaScriptRuntimeScope.js");
/** Empty durable-location exclusion counters. */
var createInspectorExclusionCounts = function () { return ({
    unsupported_location: 0,
}); };
exports.createInspectorExclusionCounts = createInspectorExclusionCounts;
/** Stable safety and protocol limitations shared by target-list Evidence. */
var describeInspectorTargetLimitations = function (attachmentStateUnknown) {
    if (attachmentStateUnknown === void 0) { attachmentStateUnknown = false; }
    return __spreadArray(__spreadArray([
        "REA attaches to an already-running exact target and never launches, resumes, evaluates, pauses, or mutates it.",
        "Only Runtime.enable and Debugger.enable are sent; source text, object values, EventEmitter activity, and Electron IPC are not inspected.",
        "The selected endpoint and target ID authorize observation; discovery file locations can remain unresolved and do not prove filesystem identity.",
        "Node discovery reports a best-effort pathname rather than an encoded file URL; lossy Windows paths and ambiguous underscores are preserved without guessing a file path.",
        "Every target exposed by the selected Inspector endpoint is eligible for observation; target IDs and locations are not authenticated as operating-system process identity."
    ], (attachmentStateUnknown
        ? [
            "Inspector discovery did not report the target's current debugger attachment state; it is retained as unknown, and observation rejects only targets explicitly marked attached.",
        ]
        : []), true), [
        "No runtime graph depth is traversed because passive Inspector events do not establish require/import caller edges.",
    ], false);
};
exports.describeInspectorTargetLimitations = describeInspectorTargetLimitations;
var LOCATION_AUTHORIZATION_WORKERS = 8;
/** Canonically authorize, deduplicate, and sort one bounded raw capture. */
var finalizeInspectorCapture = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var exclusions, scripts, draftsByUrl, _i, _c, draft, drafts, groups, authorizedGroups, nextGroup, stopScheduling, unresolvedScripts, worker, workerResults, _d, failedWorker, _e, authorizedGroups_1, group, drafts, decision, _f, drafts_1, draft, script, _g, _h, draft, location_1, script, items, contexts;
    var _j, _k;
    var input = _b.input, runtime = _b.runtime, target = _b.target, state = _b.state, _l = _b.authorizeLocation, authorizeLocation = _l === void 0 ? JavaScriptRuntimeScope_js_1.authorizeRuntimeLocation : _l, _m = _b.locationMode, locationMode = _m === void 0 ? "verify" : _m, signal = _b.signal;
    return __generator(this, function (_o) {
        switch (_o.label) {
            case 0:
                if (locationMode === "verify")
                    (0, JavaScriptRuntimeScope_js_1.throwIfRuntimeObservationCancelled)(signal);
                exclusions = (0, exports.createInspectorExclusionCounts)();
                scripts = new Map();
                draftsByUrl = new Map();
                if (locationMode === "verify")
                    for (_i = 0, _c = state.scripts; _i < _c.length; _i++) {
                        draft = _c[_i];
                        drafts = (_j = draftsByUrl.get(draft.rawUrl)) !== null && _j !== void 0 ? _j : [];
                        drafts.push(draft);
                        draftsByUrl.set(draft.rawUrl, drafts);
                    }
                groups = __spreadArray([], draftsByUrl, true);
                authorizedGroups = new Array(groups.length);
                nextGroup = 0;
                stopScheduling = false;
                unresolvedScripts = 0;
                worker = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var index, group, rawUrl, drafts, _a, _b, cause_1;
                    var _c;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                _d.trys.push([0, 5, , 6]);
                                _d.label = 1;
                            case 1:
                                if (stopScheduling)
                                    return [2 /*return*/];
                                (0, JavaScriptRuntimeScope_js_1.throwIfRuntimeObservationCancelled)(signal);
                                index = nextGroup;
                                nextGroup += 1;
                                group = groups[index];
                                if (group === undefined)
                                    return [2 /*return*/];
                                rawUrl = group[0], drafts = group[1];
                                _a = authorizedGroups;
                                _b = index;
                                _c = {
                                    drafts: drafts
                                };
                                return [4 /*yield*/, authorizeLocation(rawUrl, signal)];
                            case 2:
                                _a[_b] = (_c.decision = _d.sent(),
                                    _c);
                                (0, JavaScriptRuntimeScope_js_1.throwIfRuntimeObservationCancelled)(signal);
                                _d.label = 3;
                            case 3: return [3 /*break*/, 1];
                            case 4: return [3 /*break*/, 6];
                            case 5:
                                cause_1 = _d.sent();
                                stopScheduling = true;
                                throw cause_1;
                            case 6: return [2 /*return*/];
                        }
                    });
                }); };
                if (!(locationMode === "verify")) return [3 /*break*/, 2];
                return [4 /*yield*/, Promise.allSettled(Array.from({ length: Math.min(LOCATION_AUTHORIZATION_WORKERS, groups.length) }, worker))];
            case 1:
                _d = _o.sent();
                return [3 /*break*/, 3];
            case 2:
                _d = [];
                _o.label = 3;
            case 3:
                workerResults = _d;
                failedWorker = workerResults.find(function (result) { return result.status === "rejected"; });
                if (locationMode === "verify")
                    (0, JavaScriptRuntimeScope_js_1.throwIfRuntimeObservationCancelled)(signal);
                if ((failedWorker === null || failedWorker === void 0 ? void 0 : failedWorker.status) === "rejected")
                    throw failedWorker.reason;
                for (_e = 0, authorizedGroups_1 = authorizedGroups; _e < authorizedGroups_1.length; _e++) {
                    group = authorizedGroups_1[_e];
                    if (group === undefined)
                        continue;
                    drafts = group.drafts, decision = group.decision;
                    for (_f = 0, drafts_1 = drafts; _f < drafts_1.length; _f++) {
                        draft = drafts_1[_f];
                        if (!decision.allowed) {
                            exclusions[(0, JavaScriptRuntimeScope_js_1.inspectorExclusionKey)(decision.reason)] += 1;
                            continue;
                        }
                        script = scriptFromDraft(draft, decision.location);
                        scripts.set(script.script_key, script);
                    }
                }
                if (locationMode === "reported")
                    for (_g = 0, _h = state.scripts; _g < _h.length; _g++) {
                        draft = _h[_g];
                        location_1 = partialScriptLocation(draft.rawUrl);
                        if (location_1.kind === "unresolved")
                            unresolvedScripts += 1;
                        script = scriptFromDraft(draft, location_1);
                        scripts.set(script.script_key, script);
                    }
                items = __spreadArray([], scripts.values(), true).sort(function (left, right) {
                    return left.script_key < right.script_key
                        ? -1
                        : left.script_key > right.script_key
                            ? 1
                            : 0;
                });
                contexts = __spreadArray([], state.contexts.values(), true).map(function (context) { return ({
                    context_key: context.contextKey,
                    state: context.state,
                    name: context.name,
                    origin: context.origin,
                }); })
                    .sort(function (left, right) {
                    return left.context_key < right.context_key
                        ? -1
                        : left.context_key > right.context_key
                            ? 1
                            : 0;
                });
                if (locationMode === "verify")
                    (0, JavaScriptRuntimeScope_js_1.throwIfRuntimeObservationCancelled)(signal);
                return [2 /*return*/, {
                        runtime: runtime,
                        target: {
                            target_id: target.id,
                            protocol_type: target.type,
                            attached: target.attached,
                            location: target.location,
                            runtime_kind: (_k = input.runtime_kind) !== null && _k !== void 0 ? _k : "unknown",
                            runtime_kind_authority: input.runtime_kind === undefined
                                ? "not-declared"
                                : "caller-declared-unverified",
                        },
                        capture: {
                            observation_ms: input.observation_ms,
                            events_observed: state.eventsObserved,
                            events_retained: state.eventsRetained,
                            events_dropped: state.eventsDropped,
                            metadata_bytes_retained: state.metadataBytes,
                            truncated: state.truncated,
                            truncation_reasons: __spreadArray([], state.truncationReasons, true).sort(),
                        },
                        scripts: {
                            items: items,
                            observed_total: state.scriptsObserved,
                            excluded: __assign(__assign({}, exclusions), { invalid_protocol_value: state.invalidScripts }),
                        },
                        execution_contexts: contexts,
                        directly_observed: [
                            "Debugger.scriptParsed established script presence within the bounded capture window.",
                            "Runtime execution-context lifecycle events established context creation, destruction, or clearing.",
                        ],
                        unavailable_without_instrumentation: [
                            "require/import caller-to-callee edges",
                            "EventEmitter emissions and listener invocation",
                            "Electron IPC messages and handlers",
                            "script unload events",
                        ],
                        unknowns: __spreadArray(__spreadArray(__spreadArray([], (target.location.kind === "unresolved"
                            ? [
                                "The discovery-reported file location cannot be verified; loaded script locations are resolved independently from Debugger.scriptParsed.",
                            ]
                            : []), true), (unresolvedScripts === 0
                            ? []
                            : [
                                "".concat(String(unresolvedScripts), " observed script location").concat(unresolvedScripts === 1 ? " remains" : "s remain", " unverified; raw URLs and script metadata are retained."),
                            ]), true), [
                            "Scripts collected before attachment may have been garbage-collected and therefore omitted.",
                            "A bounded observation window cannot establish that an unobserved script or behavior never occurs.",
                            "The declared Node/Electron process role is not authenticated by the Inspector protocol.",
                        ], false),
                        limitations: (0, exports.describeInspectorTargetLimitations)(target.attached === null),
                    }];
        }
    });
}); };
exports.finalizeInspectorCapture = finalizeInspectorCapture;
var scriptFromDraft = function (draft, location) {
    var stable = JSON.stringify({
        location: location,
        execution_context_key: draft.executionContextKey,
        cdp_hash: draft.cdpHash,
        length: draft.length,
        is_module: draft.isModule,
    });
    return {
        script_key: "v8_script_".concat((0, node_crypto_1.createHash)("sha256").update(stable).digest("hex")),
        location: location,
        execution_context_key: draft.executionContextKey,
        cdp_hash: draft.cdpHash,
        length: draft.length,
        is_module: draft.isModule,
        status: "observed-loaded",
    };
};
var partialScriptLocation = function (reportedUrl) {
    var projection = (0, JavaScriptRuntimeScope_js_1.projectReportedRuntimeUrl)(reportedUrl);
    if (projection.allowed)
        return projection.location;
    return {
        kind: "unresolved",
        reported_url: reportedUrl,
        reason: "location-authorization-not-attempted",
    };
};
