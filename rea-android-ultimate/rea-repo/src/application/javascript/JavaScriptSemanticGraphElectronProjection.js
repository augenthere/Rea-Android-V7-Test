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
exports.projectElectronSemanticCallPaths = projectElectronSemanticCallPaths;
var javascriptStaticAnalysisHelpers_js_1 = require("../../domain/javascript/javascriptStaticAnalysisHelpers.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Give discovered process-boundary paths budget before bulk library definitions. */
function projectElectronSemanticCallPaths(file, paths, state) {
    var _i, paths_1, path, pathId, previous, previousKind, _a, _b, _c, index, step, node;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _i = 0, paths_1 = paths;
                _d.label = 1;
            case 1:
                if (!(_i < paths_1.length)) return [3 /*break*/, 4];
                path = paths_1[_i];
                return [4 /*yield*/];
            case 2:
                _d.sent();
                pathId = (0, javascriptStaticAnalysisHelpers_js_1.sha256Text)(JSON.stringify(path));
                previous = null;
                previousKind = void 0;
                for (_a = 0, _b = path.steps.entries(); _a < _b.length; _a++) {
                    _c = _b[_a], index = _c[0], step = _c[1];
                    node = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(state, file, {
                        kind: step.kind === "function"
                            ? "function"
                            : step.kind === "exposure"
                                ? "boundary"
                                : "call-site",
                        roleKey: "electron-path:".concat(pathId, ":").concat(String(index)),
                        location: step.location,
                        label: step.label,
                        functionNodeId: null,
                        properties: __assign(__assign({ path_id: pathId, entry: path.entry }, (path.entry_path === undefined
                            ? {}
                            : { entry_path: __spreadArray([], path.entry_path, true) })), { channel: path.channel, terminal: path.terminal, step_kind: step.kind, resolution: "candidate", conditions: path.conditions.map(function (c) { return ({
                                expression: c.expression,
                                location: {
                                    start: __assign({}, c.location.start),
                                    end: __assign({}, c.location.end),
                                },
                            }); }) }),
                    });
                    if (index === 0 && node !== null)
                        state.roots.add(node.node_id);
                    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(state, {
                        source: previous,
                        target: node,
                        relation: previousKind === "ipc"
                            ? "registers-listener"
                            : previousKind === "exposure" || previousKind === "factory"
                                ? "aliases"
                                : "calls",
                        resolution: "candidate",
                        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.inferredSemanticEvidenceAt)(file, step.location),
                        properties: __assign(__assign({ path_id: pathId, entry: path.entry }, (path.entry_path === undefined
                            ? {}
                            : { entry_path: __spreadArray([], path.entry_path, true) })), { channel: path.channel, basis: "lexical-wrapper-substitution" }),
                    });
                    previous = node;
                    previousKind = step.kind;
                }
                _d.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
