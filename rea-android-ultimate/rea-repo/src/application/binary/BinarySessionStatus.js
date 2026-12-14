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
exports.providerCapabilitySets = exports.binarySessionStatus = void 0;
var BinaryTargetSummary_js_1 = require("./BinaryTargetSummary.js");
var toolOutputSchemaPrimitives_js_1 = require("../../contracts/toolOutputSchemaPrimitives.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/** Project internal provider routing state into the caller-visible session status. */
var binarySessionStatus = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var routeCapabilities, capabilities, analysisProviderBinding, analysisProviderCandidates, common;
    var target = _b.target, route = _b.route, router = _b.router, runtimeUnavailability = _b.runtimeUnavailability, runId = _b.runId, runtimeLineageSnapshots = _b.runtimeLineageSnapshots, requestActivitySnapshots = _b.requestActivitySnapshots, providerOperationHealth = _b.providerOperationHealth, _c = _b.cleanupPending, cleanupPending = _c === void 0 ? false : _c, signal = _b.signal;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                routeCapabilities = __spreadArray([], route.capabilities.values(), true).filter(function (_a) {
                    var operation = _a.operation;
                    return operation !== "inventory_artifact";
                })
                    .sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.operation, right.operation);
                })
                    .map(function (descriptor) {
                    var unavailable = runtimeUnavailability.get(descriptor.operation);
                    return unavailable === undefined
                        ? descriptor
                        : __assign(__assign({}, descriptor), { available: false, reason: unavailable.reason });
                });
                capabilities = (0, exports.providerCapabilitySets)(routeCapabilities);
                analysisProviderBinding = route.binding === null
                    ? null
                    : {
                        provider: providerSummary(route.binding.identity),
                        selection_source: route.binding.selectionSource,
                        analysis_profile: structuredClone(route.binding.profile),
                    };
                return [4 /*yield*/, router.candidateStatuses(route, signal)];
            case 1:
                analysisProviderCandidates = (_d.sent()).map(function (candidate) { return ({
                    provider: providerSummary(candidate.provider),
                    availability: structuredClone(candidate.availability),
                    target_support: structuredClone(candidate.targetSupport),
                    selected: candidate.selected,
                    capabilities: (0, exports.providerCapabilitySets)(candidate.capabilities
                        .slice()
                        .filter(function (_a) {
                        var operation = _a.operation;
                        return operation !== "inventory_artifact";
                    })
                        .sort(function (left, right) {
                        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.operation, right.operation);
                    })),
                }); });
                common = {
                    cleanup_pending: cleanupPending,
                    capabilities: capabilities,
                    analysis_provider_binding: analysisProviderBinding,
                    analysis_provider_candidates: analysisProviderCandidates,
                    analysis_run: runId === undefined
                        ? null
                        : {
                            run_id: runId,
                            process_lineage: processLineageStatus(runtimeLineageSnapshots),
                        },
                    analysis_activity: requestActivityStatus(requestActivitySnapshots),
                    provider_operation_health: providerOperationHealthStatus(providerOperationHealth),
                };
                return [2 /*return*/, target === undefined
                        ? __assign({ open: false }, common) : __assign(__assign({ open: true }, common), (0, BinaryTargetSummary_js_1.binaryTargetSummary)(target))];
        }
    });
}); };
exports.binarySessionStatus = binarySessionStatus;
var requestActivityStatus = function (snapshots) {
    var providers = snapshots
        .slice()
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.provider.id, right.provider.id);
    })
        .map(function (_a) {
        var provider = _a.provider, active = _a.active, queuedRequests = _a.queuedRequests;
        return ({
            provider: providerSummary(provider),
            active: active === null
                ? null
                : {
                    request_id: active.requestId,
                    operation: active.operation,
                    elapsed_ms: active.elapsedMs,
                    caller_state: active.callerState,
                },
            queued_requests: queuedRequests,
        });
    });
    var active = snapshots.flatMap(function (snapshot) {
        return snapshot.active === null ? [] : [snapshot.active];
    });
    return {
        status: snapshots.length === 0
            ? "not_observed"
            : active.length > 0
                ? "busy"
                : "idle",
        providers: providers,
    };
};
var providerSummary = function (_a) {
    var id = _a.id, name = _a.name, version = _a.version;
    return ({ id: id, name: name, version: version });
};
var processLineageStatus = function (snapshots) {
    return snapshots.length === 0
        ? { status: "not_observed" }
        : {
            status: "snapshots",
            snapshots: snapshots
                .slice()
                .sort(function (left, right) {
                return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.provider.id, right.provider.id);
            })
                .map(function (_a) {
                var provider = _a.provider, observation = _a.observation;
                return ({
                    provider: providerSummary(provider),
                    observation: observation.status === "unavailable"
                        ? {
                            status: observation.status,
                            observed_at: observation.observedAt,
                            launcher_pid: observation.launcherPid,
                            process_group_id: observation.processGroupId,
                            reason: observation.reason,
                        }
                        : {
                            status: observation.status,
                            observed_at: observation.observedAt,
                            launcher_pid: observation.lineage.launcherPid,
                            launcher_parent_pid: observation.lineage.launcherParentPid,
                            process_group_id: observation.lineage.processGroupId,
                            descendants: observation.lineage.descendants.map(function (_a) {
                                var pid = _a.pid, parentPid = _a.parentPid, processGroupId = _a.processGroupId;
                                return ({
                                    pid: pid,
                                    parent_pid: parentPid,
                                    process_group_id: processGroupId,
                                });
                            }),
                        },
                });
            }),
        };
};
/** Group inline capability facts without merging distinct providers or states. */
/** Project provider descriptors once for binary and target-free status consumers. */
var providerCapabilitySets = function (descriptors) {
    var providers = new Map();
    for (var _i = 0, descriptors_1 = descriptors; _i < descriptors_1.length; _i++) {
        var descriptor = descriptors_1[_i];
        var key = JSON.stringify([
            descriptor.provider.id,
            descriptor.provider.name,
            descriptor.provider.version,
        ]);
        var provider = providers.get(key);
        if (provider === undefined)
            providers.set(key, {
                identity: descriptor.provider,
                descriptors: [descriptor],
            });
        else
            provider.descriptors.push(descriptor);
    }
    return __spreadArray([], providers.values(), true).map(function (_a) {
        var _b;
        var identity = _a.identity, owned = _a.descriptors;
        var sharedLimitations = commonLimitationsPrefix(owned);
        var groups = new Map();
        for (var _i = 0, owned_1 = owned; _i < owned_1.length; _i++) {
            var descriptor = owned_1[_i];
            var effects = enabledCapabilityEffects(descriptor);
            var limitations = descriptor.limitations.slice(sharedLimitations.length);
            var availabilityCode = (_b = descriptor.availabilityCode) !== null && _b !== void 0 ? _b : null;
            var status_1 = descriptor.available
                ? {
                    available: true,
                    reason: null,
                    availability_code: null,
                }
                : {
                    available: false,
                    reason: descriptor.reason,
                    availability_code: availabilityCode,
                };
            var key = JSON.stringify([
                effects,
                limitations,
                status_1.available,
                status_1.reason,
                status_1.availability_code,
            ]);
            var group = groups.get(key);
            if (group === undefined)
                groups.set(key, __assign({ operations: [descriptor.operation], effects: effects, limitations: limitations }, status_1));
            else
                group.operations.push(descriptor.operation);
        }
        return {
            provider: providerSummary(identity),
            shared_limitations: sharedLimitations,
            groups: __spreadArray([], groups.values(), true),
        };
    });
};
exports.providerCapabilitySets = providerCapabilitySets;
var commonLimitationsPrefix = function (descriptors) {
    var _a;
    var first = (_a = descriptors[0]) === null || _a === void 0 ? void 0 : _a.limitations;
    if (first === undefined)
        return [];
    var length = first.length;
    for (var _i = 0, _b = descriptors.slice(1); _i < _b.length; _i++) {
        var descriptor = _b[_i];
        length = Math.min(length, descriptor.limitations.length);
        var index = 0;
        while (index < length && first[index] === descriptor.limitations[index])
            index++;
        length = index;
    }
    return first.slice(0, length);
};
var enabledCapabilityEffects = function (descriptor) {
    var effectValues = {
        mutates_artifact: descriptor.effects.mutatesArtifact,
        launches_process: descriptor.effects.launchesProcess,
        may_show_ui: descriptor.effects.mayShowUi,
        may_access_network: descriptor.effects.mayAccessNetwork,
        may_write_filesystem: descriptor.effects.mayWriteFilesystem,
        changes_permissions: descriptor.effects.changesPermissions,
        requires_root: descriptor.effects.requiresRoot,
    };
    return toolOutputSchemaPrimitives_js_1.PROVIDER_EFFECT_NAMES.filter(function (name) { return effectValues[name]; });
};
var providerOperationHealthStatus = function (health) {
    if (health === undefined || health === null)
        return null;
    return {
        state: health.state,
        stage: health.stage,
        retry_action: health.retryAction,
        exit_code: health.exitCode,
        requests: health.requests.map(function (request) { return ({
            request_id: request.requestId,
            operation: request.operation,
            stage: request.stage,
        }); }),
    };
};
