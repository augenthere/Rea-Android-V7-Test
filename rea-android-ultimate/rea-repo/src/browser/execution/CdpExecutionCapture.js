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
exports.captureWebExecution = void 0;
var zod_1 = require("zod");
var browserObservationError_js_1 = require("../../domain/browserObservationError.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var CdpExecutionCollection_js_1 = require("./CdpExecutionCollection.js");
var CdpRuntimeProtocol_js_1 = require("./CdpRuntimeProtocol.js");
var CdpPreciseCoverage_js_1 = require("./CdpPreciseCoverage.js");
/** Capture one explicit resetting coverage sample and its request-source relationships. */
var captureWebExecution = function (input, sources) { return __awaiter(void 0, void 0, void 0, function () {
    var session, collection, window, requests, _i, _a, domain, started, _b, _c, waiting, reason, raw, requestItems, parsed, mainScripts, reportedIds_1, ids, retained, verifiedRequests, verifiedMainScripts, sample;
    var _d, _e, _f, _g, _h, _j, _k;
    return __generator(this, function (_l) {
        switch (_l.label) {
            case 0:
                session = sources.session;
                collection = new CdpExecutionCollection_js_1.CdpExecutionCollection(sources);
                window = collection.window, requests = collection.requests;
                _l.label = 1;
            case 1:
                _l.trys.push([1, , 18, 19]);
                _i = 0, _a = ["Page", "Runtime", "Debugger", "Network", "Profiler"];
                _l.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                domain = _a[_i];
                return [4 /*yield*/, session.enable(domain)];
            case 3:
                _l.sent();
                _l.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [4 /*yield*/, session.assertDocument()];
            case 6:
                _l.sent();
                sources.check();
                session.preciseCoverageMayBeActive = true;
                _c = (_b = zod_1.z.object({ timestamp: zod_1.z.number().min(0) })).parse;
                return [4 /*yield*/, session.command("Profiler.startPreciseCoverage", {
                        callCount: true,
                        detailed: true,
                        allowTriggeredUpdates: false,
                    })];
            case 7:
                started = _c.apply(_b, [_l.sent()]);
                sources.check();
                window.check();
                if (window.reason !== undefined)
                    throw new browserObservationError_js_1.BrowserObservationError(session.operation, "target_changed", {
                        detail: "Selected target ".concat(session.target.target_id, " ended with ").concat(window.reason, " before execution observation could be armed."),
                    });
                waiting = window.start(input.observation_ms);
                // Cancellation may arrive while asynchronous progress is being delivered.
                void waiting.catch(function () { return undefined; });
                return [4 /*yield*/, ((_d = session.options.progress) === null || _d === void 0 ? void 0 : _d.report({
                        phase: "browser_execution",
                        completed: 1,
                        total: 2,
                        message: "Browser execution observation armed; perform the requested action now",
                    }))];
            case 8:
                _l.sent();
                return [4 /*yield*/, waiting];
            case 9:
                reason = _l.sent();
                session.beginCompletion();
                if ((_e = session.options.signal) === null || _e === void 0 ? void 0 : _e.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(session.operation);
                sources.check();
                requests.check();
                raw = void 0;
                if (!(reason === "window_elapsed")) return [3 /*break*/, 12];
                return [4 /*yield*/, session.assertDocument()];
            case 10:
                _l.sent();
                return [4 /*yield*/, session.command("Profiler.takePreciseCoverage")];
            case 11:
                raw = _l.sent();
                _l.label = 12;
            case 12:
                collection.freezeMetadata();
                return [4 /*yield*/, session.command("Profiler.stopPreciseCoverage")];
            case 13:
                _l.sent();
                session.preciseCoverageMayBeActive = false;
                requestItems = requests.result();
                parsed = raw === undefined ? undefined : CdpRuntimeProtocol_js_1.preciseCoverageSchema.safeParse(raw);
                if (parsed !== undefined && !parsed.success)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(session.operation, "Malformed precise coverage: ".concat(parsed.error.message));
                mainScripts = __spreadArray([], sources.scripts.keys(), true).filter(function (id) {
                    return sources.belongsToDocument(id);
                });
                reportedIds_1 = new Set((parsed === null || parsed === void 0 ? void 0 : parsed.success) === true
                    ? parsed.data.result.map(function (script) { return script.scriptId; })
                    : []);
                ids = __spreadArray(__spreadArray([], mainScripts, true), requestItems
                    .flatMap(function (request) { return request.callsites.map(function (site) { return site.script_id; }); })
                    .filter(function (id) { return id.length > 0; }), true);
                return [4 /*yield*/, sources.read(ids)];
            case 14:
                retained = _l.sent();
                if (!(reason === "window_elapsed")) return [3 /*break*/, 16];
                return [4 /*yield*/, session.assertDocument()];
            case 15:
                _l.sent();
                _l.label = 16;
            case 16:
                sources.check();
                verifiedRequests = requests.result();
                verifiedMainScripts = mainScripts.filter(function (id) {
                    return sources.belongsToDocument(id);
                });
                sample = (parsed === null || parsed === void 0 ? void 0 : parsed.success) === true
                    ? (0, CdpPreciseCoverage_js_1.normalizePreciseCoverage)(parsed.data, sources, retained)
                    : undefined;
                return [4 /*yield*/, ((_f = session.options.progress) === null || _f === void 0 ? void 0 : _f.report({
                        phase: "browser_execution",
                        completed: 2,
                        total: 2,
                        message: "Browser execution observation ended",
                        terminal: true,
                    }))];
            case 17:
                _l.sent();
                return [2 /*return*/, {
                        browser: session.discovery.version,
                        target: session.target,
                        window: {
                            armed_at: (_g = window.armedAt) !== null && _g !== void 0 ? _g : new Date().toISOString(),
                            ended_at: (_h = window.endedAt) !== null && _h !== void 0 ? _h : new Date().toISOString(),
                            requested_ms: input.observation_ms,
                            end_reason: reason,
                            producer_started_seconds: started.timestamp,
                            producer_sampled_seconds: (_j = sample === null || sample === void 0 ? void 0 : sample.timestamp) !== null && _j !== void 0 ? _j : null,
                        },
                        coverage: (_k = sample === null || sample === void 0 ? void 0 : sample.coverage) !== null && _k !== void 0 ? _k : {
                            state: "unavailable",
                            reason: "The observation ended with ".concat(reason, "; no complete final precise-coverage sample was retained."),
                            offset_units: "utf16-code-units",
                            end_offset: "exclusive",
                            scripts: [],
                            excluded_scripts: 0,
                        },
                        requests: verifiedRequests,
                        excluded_requests: requests.excluded,
                        script_inventory: {
                            main_document_scripts: verifiedMainScripts.length,
                            not_reported_script_ids: verifiedMainScripts.filter(function (id) { return !reportedIds_1.has(id); }),
                            coverage_absence: "unknown",
                        },
                        sources: retained,
                        instrumentation: {
                            resets_execution_counters: true,
                            disables_optimized_execution: true,
                            takes_one_resetting_sample: sample !== undefined,
                            executes_selected_code: false,
                            cleanup: "confirmed",
                            page_ownership: "external",
                        },
                        limitations: [
                            "Website source ownership requires the selected main frame and a proven default execution world. Isolated, worker and unknown worlds are excluded from coverage/source joins; referenced producer context metadata is retained.",
                            "Precise coverage resets counters, retains execution records and prevents optimized execution until stopped. Timing and JIT behavior are affected.",
                            "Only the selected main document's proven frame/context scripts are attributed. Child frames, workers, service workers, WebAssembly and scripts without ownership metadata remain outside this operation.",
                            "V8 reports nested function/block ranges and counts, not a chronological trace. Counts must not be summed across overlapping ranges; zero counts concern this instrumented window only.",
                            "Previously parsed scripts may be absent from a precise sample. Their source inventory is retained, but missing coverage never means zero execution or an unexecuted function.",
                            "A detailed-coverage request does not guarantee block granularity for already compiled functions. When is_block_coverage is false, branch execution is unknown; REA preserves the function-only producer ranges.",
                            "The local armed/end clock and backend coverage timestamps are distinct clocks. Counters start when the backend accepts instrumentation, before the armed receipt, and end at the resetting sample after the requested window. Counts may include execution during those command intervals; requests are restricted to the locally armed window.",
                            "Source metadata is collected through the final resetting sample, then frozen for source joins. Known identities remain checked during asynchronous source completion; newly parsed scripts after that cutoff are outside this evidence.",
                            "Request callsites are producer-reported initiators associated by session script ID; they do not establish UI causality. Unresolved asynchronous parent IDs are retained without fetching their stacks.",
                            "Producer hashes and UTF-8 digests of retained text are distinct identities. Inline script locations use reported resource offsets; anonymous/eval/sourceURL names are declarations.",
                            "Metadata has an 8 MiB script budget and 8 MiB request budget; complete retained sources have a 32 MiB budget. Resource failures return no partial success. The externally owned browser's CPU and memory are not controlled by REA.",
                        ],
                    }];
            case 18:
                collection.close();
                return [7 /*endfinally*/];
            case 19: return [2 /*return*/];
        }
    });
}); };
exports.captureWebExecution = captureWebExecution;
