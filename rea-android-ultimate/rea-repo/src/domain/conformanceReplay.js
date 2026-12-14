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
exports.packageReplayResultSchema = exports.scenarioReplayResultSchema = void 0;
exports.replayConformancePackage = replayConformancePackage;
var zod_1 = require("zod");
var conformancePackage_js_1 = require("./conformancePackage.js");
var conformanceTrustGate_js_1 = require("./conformanceTrustGate.js");
/** Result of a single scenario replay. */
exports.scenarioReplayResultSchema = zod_1.z.strictObject({
    scenario_id: zod_1.z.string().min(1),
    status: zod_1.z.enum(["pass", "fail", "error", "skipped"]),
    exit_code: zod_1.z.number().int().nullable(),
    duration_ms: zod_1.z.number().int().nonnegative(),
    output: zod_1.z.string().default(""),
    error: zod_1.z.string().nullable(),
});
/** Result of replaying an entire conformance package. */
exports.packageReplayResultSchema = zod_1.z
    .strictObject({
    package_id: zod_1.z.string().min(1),
    total_scenarios: zod_1.z.number().int().positive(),
    passed: zod_1.z.number().int().nonnegative(),
    failed: zod_1.z.number().int().nonnegative(),
    errored: zod_1.z.number().int().nonnegative(),
    skipped: zod_1.z.number().int().nonnegative(),
    scenario_results: zod_1.z.array(exports.scenarioReplayResultSchema),
    trust_gate_results: zod_1.z.array(conformanceTrustGate_js_1.trustGateResultSchema),
    drift_detected: zod_1.z.boolean(),
    first_drift: zod_1.z
        .strictObject({
        scenario_id: zod_1.z.string().min(1),
        dimension: zod_1.z.string().min(1),
        evidence_id: zod_1.z.string().min(1),
        message: zod_1.z.string(),
    })
        .nullable(),
})
    .superRefine(function (result, context) {
    var count = function (status) {
        return result.scenario_results.filter(function (item) { return item.status === status; }).length;
    };
    var countMismatch = result.passed !== count("pass") ||
        result.failed !== count("fail") ||
        result.errored !== count("error") ||
        result.skipped !== count("skipped");
    var driftDetected = result.trust_gate_results.some(function (_a) {
        var verdict = _a.verdict;
        return verdict === "fail";
    });
    if (result.total_scenarios !== result.scenario_results.length ||
        countMismatch)
        context.addIssue({
            code: "custom",
            message: "Scenario totals must summarize scenario results",
            path: ["total_scenarios"],
        });
    if (result.drift_detected !== driftDetected)
        context.addIssue({
            code: "custom",
            message: "Drift status must summarize trust-gate failures",
            path: ["drift_detected"],
        });
    if (!driftDetected && result.first_drift !== null)
        context.addIssue({
            code: "custom",
            message: "A drift witness requires a failed trust gate",
            path: ["first_drift"],
        });
});
/**
 * Default no-op scenario runner that skips all scenarios.
 * Real CI replays inject an actual runner.
 */
function defaultRunner() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, {
                    scenario_id: "unknown",
                    status: "skipped",
                    exit_code: null,
                    duration_ms: 0,
                    output: "",
                    error: "no runner provided",
                }];
        });
    });
}
/**
 * Replay a conformance package from a clean checkout.
 * Runs each scenario, evaluates trust gates, and detects drift
 * between the captured run and the committed package.
 */
function replayConformancePackage(packageInput_1, actualEvidence_1) {
    return __awaiter(this, arguments, void 0, function (packageInput, actualEvidence, runner, options) {
        var parsed, pkg, scenarioResults, passed, failed, errored, skipped, _i, _a, scenario, result, trustGateResults, driftGates, drift_detected, first_drift_gate, first_drift;
        if (runner === void 0) { runner = defaultRunner; }
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    parsed = (0, conformancePackage_js_1.parseConformancePackage)(packageInput);
                    if (!parsed.ok)
                        throw new TypeError("invalid conformance package: ".concat(parsed.error.message));
                    pkg = parsed.value;
                    scenarioResults = [];
                    passed = 0;
                    failed = 0;
                    errored = 0;
                    skipped = 0;
                    _i = 0, _a = pkg.scenarios;
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 4];
                    scenario = _a[_i];
                    return [4 /*yield*/, runner(scenario.scenario_id, scenario.fixture_path)];
                case 2:
                    result = _b.sent();
                    scenarioResults.push(result);
                    switch (result.status) {
                        case "pass":
                            passed++;
                            break;
                        case "fail":
                            failed++;
                            break;
                        case "error":
                            errored++;
                            break;
                        case "skipped":
                            skipped++;
                            break;
                    }
                    _b.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    trustGateResults = (0, conformanceTrustGate_js_1.evaluatePackageTrustGates)(pkg, actualEvidence, options);
                    driftGates = trustGateResults.filter(function (r) { return r.verdict === "fail"; });
                    drift_detected = driftGates.length > 0;
                    first_drift_gate = driftGates[0];
                    first_drift = (first_drift_gate === null || first_drift_gate === void 0 ? void 0 : first_drift_gate.first_divergence)
                        ? {
                            scenario_id: first_drift_gate.scenario_id,
                            dimension: first_drift_gate.first_divergence.dimension,
                            evidence_id: first_drift_gate.first_divergence.evidence_id,
                            message: first_drift_gate.first_divergence.message,
                        }
                        : null;
                    return [2 /*return*/, exports.packageReplayResultSchema.parse({
                            package_id: pkg.package_id,
                            total_scenarios: pkg.scenarios.length,
                            passed: passed,
                            failed: failed,
                            errored: errored,
                            skipped: skipped,
                            scenario_results: scenarioResults,
                            trust_gate_results: trustGateResults,
                            drift_detected: drift_detected,
                            first_drift: first_drift,
                        })];
            }
        });
    });
}
