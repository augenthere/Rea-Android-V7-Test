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
exports.buildVerificationResult = exports.verifyPinvoke = exports.collectNativeSymbols = void 0;
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var canonicalize_1 = require("canonicalize");
var evidence_js_1 = require("../evidence.js");
var hopperValues_js_1 = require("../hopperValues.js");
var nativeInspection_js_1 = require("../native/nativeInspection.js");
var managedNativeVerificationSchemas_js_1 = require("./managedNativeVerificationSchemas.js");
var digest = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Managed/native verification canonicalization failed");
    return (0, node_crypto_1.createHash)("sha256").update(serialized).digest("hex");
};
var moduleName = function (evidence) { var _a, _b; return (_b = (_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : null; };
var modulePath = function (evidence) { var _a, _b; return (_b = (_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.local_path) !== null && _b !== void 0 ? _b : null; };
var symbolsForEvidence = function (evidence) {
    if (evidence.operation === "inspect_macho") {
        var result = nativeInspection_js_1.inspectMachoSchema.parse(evidence.normalized_result);
        return {
            supported: true,
            symbols: result.exports.items.map(function (symbol) { return ({
                evidence_id: evidence.evidence_id,
                operation: evidence.operation,
                name: symbol.name,
                address: symbol.address,
                module_name: moduleName(evidence),
                module_path: modulePath(evidence),
                source: "macho-export",
            }); }),
        };
    }
    if (evidence.operation === "analyze_function") {
        var dossier = hopperValues_js_1.functionDossierSchema.parse(evidence.normalized_result);
        return {
            supported: true,
            symbols: [
                {
                    evidence_id: evidence.evidence_id,
                    operation: evidence.operation,
                    name: dossier.procedure.name,
                    address: dossier.procedure.address,
                    module_name: moduleName(evidence),
                    module_path: modulePath(evidence),
                    source: "function-dossier",
                },
            ],
        };
    }
    return { supported: false, symbols: [] };
};
var collectNativeSymbols = function (observations) {
    var symbols = [];
    var accepted = 0;
    var unsupported = 0;
    for (var _i = 0, observations_1 = observations; _i < observations_1.length; _i++) {
        var raw = observations_1[_i];
        var evidence = (0, evidence_js_1.parseEvidence)(raw);
        var extracted = symbolsForEvidence(evidence);
        if (!extracted.supported) {
            unsupported += 1;
        }
        else {
            accepted += 1;
            symbols.push.apply(symbols, extracted.symbols);
        }
    }
    return { symbols: symbols, accepted: accepted, unsupported: unsupported };
};
exports.collectNativeSymbols = collectNativeSymbols;
var normalizedSymbolName = function (native) {
    return native.source === "macho-export" && native.name.startsWith("_")
        ? native.name.slice(1)
        : native.name;
};
var sameSymbolName = function (expected, native) {
    return expected === normalizedSymbolName(native);
};
var normalizeModule = function (value) {
    return (0, node_path_1.basename)(value)
        .toLowerCase()
        .replace(/\.(dll|dylib|so|node|exe)$/u, "");
};
var nativeModuleIdentities = function (value) {
    var filename = (0, node_path_1.basename)(value).toLowerCase();
    var stem = normalizeModule(filename);
    var identities = new Set([stem]);
    if (/\.(dylib|so)$/u.test(filename) && stem.startsWith("lib"))
        identities.add(stem.slice("lib".length));
    return identities;
};
var moduleCompatible = function (scope, symbol) {
    if (scope === null || scope.trim().length === 0)
        return false;
    var expected = normalizeModule(scope);
    return [symbol.module_name, symbol.module_path]
        .filter(function (value) {
        return value !== null && normalizeModule(value).length > 0;
    })
        .some(function (value) { return nativeModuleIdentities(value).has(expected); });
};
var hasModuleIdentity = function (symbol) {
    return [symbol.module_name, symbol.module_path].some(function (value) { return value !== null && normalizeModule(value).length > 0; });
};
var candidateNames = function (managed) {
    var names = new Set([managed.import_name]);
    if (!managed.no_mangle) {
        if (managed.char_set === "unicode")
            names.add("".concat(managed.import_name, "W"));
        if (managed.char_set === "ansi")
            names.add("".concat(managed.import_name, "A"));
        if (managed.call_convention === "stdcall") {
            names.add("_".concat(managed.import_name));
            names.add("_".concat(managed.import_name, "@0"));
        }
    }
    return __spreadArray([], names, true);
};
var matchPinvoke = function (managed, symbols, supportedNativeEvidence) {
    var _a, _b;
    var names = candidateNames(managed);
    var allCandidates = symbols.filter(function (symbol) {
        return names.some(function (name) { return sameSymbolName(name, symbol); });
    });
    var first = allCandidates[0], remaining = allCandidates.slice(1);
    if (first === undefined)
        return {
            match: {
                status: "unresolved",
                basis: supportedNativeEvidence > 0
                    ? "no-native-candidate"
                    : "unsupported-native-evidence",
                confidence: "unknown",
                matched_native: null,
                candidates: [],
            },
        };
    var candidates = __spreadArray([first], remaining, true);
    var scopeKnown = managed.import_scope_name !== null &&
        managed.import_scope_name.trim().length > 0;
    var exact = candidates.find(function (symbol) {
        return managed.import_name === normalizedSymbolName(symbol) &&
            moduleCompatible(managed.import_scope_name, symbol);
    });
    var decorated = candidates.find(function (symbol) {
        return moduleCompatible(managed.import_scope_name, symbol);
    });
    var selected = (_b = (_a = exact !== null && exact !== void 0 ? exact : decorated) !== null && _a !== void 0 ? _a : (scopeKnown
        ? candidates.find(function (symbol) { return !hasModuleIdentity(symbol); })
        : undefined)) !== null && _b !== void 0 ? _b : first;
    if (exact !== undefined)
        return {
            match: {
                status: "verified",
                basis: selected.source === "macho-export"
                    ? "exact-export-name"
                    : "exact-function-name",
                confidence: "observed",
                matched_native: selected,
                candidates: candidates,
            },
        };
    if (decorated !== undefined)
        return {
            match: {
                basis: "decorated-name-candidate",
                status: "inferred",
                confidence: "inferred",
                matched_native: selected,
                candidates: candidates,
            },
        };
    if (!scopeKnown || !hasModuleIdentity(selected))
        return {
            match: {
                status: "unresolved",
                basis: "module-identity-unknown",
                confidence: "unknown",
                matched_native: selected,
                candidates: candidates,
            },
        };
    return {
        match: {
            status: "contradicted",
            basis: "module-mismatch",
            confidence: "unknown",
            matched_native: selected,
            candidates: candidates,
        },
    };
};
var pinvokeLimitations = function (match, managed) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (managed.import_scope_name === null ||
    managed.import_scope_name.trim().length === 0
    ? ["Managed declaration does not name an import scope/module."]
    : []), true), (match.status === "inferred"
    ? [
        "Native symbol matched a decorated candidate rather than the exact declared import name.",
    ]
    : []), true), (match.status === "contradicted"
    ? [
        "A symbol name candidate exists, but the supplied native Evidence module identity does not match the managed import scope.",
    ]
    : []), true), (match.status === "unresolved"
    ? match.basis === "module-identity-unknown"
        ? [
            "A native name candidate exists, but a required module identity is unavailable; module correspondence is unknown.",
        ]
        : [
            "No supplied native export/function Evidence matched this declared import.",
        ]
    : []), true); };
var verifyPinvoke = function (_a) {
    var item = _a.item, managedEvidenceId = _a.managedEvidenceId, native = _a.native;
    var managed = {
        token: item.token,
        member_token: item.member_token,
        member_name: item.member_name,
        import_name: item.import_name,
        import_scope_name: item.import_scope_name,
        no_mangle: item.no_mangle,
        char_set: item.char_set,
        call_convention: item.call_convention,
        declaration_verification: item.verification,
    };
    var selection = matchPinvoke(item, native.symbols, native.accepted);
    var limitations = pinvokeLimitations(selection.match, item);
    return {
        verification: managedNativeVerificationSchemas_js_1.pinvokeVerificationSchema.parse(__assign(__assign({ item_id: "mnv_pinvoke_".concat(digest({
                managedEvidenceId: managedEvidenceId,
                token: item.token,
                importName: item.import_name,
                importScope: item.import_scope_name,
                candidates: selection.match.candidates,
            })), managed: managed }, selection.match), { evidence_links: __spreadArray([
                managedEvidenceId
            ], new Set(selection.match.candidates.map(function (_a) {
                var id = _a.evidence_id;
                return id;
            })), true), limitations: limitations })),
    };
};
exports.verifyPinvoke = verifyPinvoke;
var countStatuses = function (items) { return ({
    verified: items.filter(function (_a) {
        var status = _a.status;
        return status === "verified";
    }).length,
    inferred: items.filter(function (_a) {
        var status = _a.status;
        return status === "inferred";
    }).length,
    unresolved: items.filter(function (_a) {
        var status = _a.status;
        return status === "unresolved";
    }).length,
    contradicted: items.filter(function (_a) {
        var status = _a.status;
        return status === "contradicted";
    }).length,
}); };
var buildVerificationResult = function (_a) {
    var _b, _c;
    var managedEvidence = _a.managedEvidence, managed = _a.managed, native = _a.native, pinvokeImports = _a.pinvokeImports, input = _a.input;
    var counts = countStatuses(pinvokeImports);
    var nativeBodyUnresolved = managed.native_implementations.filter(function (_a) {
        var kind = _a.boundary_kind;
        return kind !== "pinvoke";
    }).length;
    var coverage = {
        status: managed.coverage.state === "complete" && native.unsupported === 0
            ? "complete-within-inputs"
            : "partial",
    };
    return {
        algorithm: {
            name: "rea-managed-native-verification",
            token_identity: "build-local",
            token_to_address_mapping: "not-inferred",
        },
        managed_boundary: {
            evidence_id: managedEvidence.evidence_id,
            artifact_sha256: managed.artifact.sha256,
            artifact_path: managed.artifact.path,
            mvid: (_c = (_b = managed.module) === null || _b === void 0 ? void 0 : _b.mvid) !== null && _c !== void 0 ? _c : null,
            metadata_status: managed.metadata.status,
            pinvoke_imports_total: managed.pinvoke_imports.length,
            native_implementations_total: managed.native_implementations.length,
            coverage_state: managed.coverage.state,
        },
        native_observations: {
            total: input.native_observations.length,
            accepted: native.accepted,
            unsupported: native.unsupported,
            symbols: native.symbols.length,
        },
        summary: __assign(__assign({}, counts), { native_body_unresolved: nativeBodyUnresolved }),
        pinvoke_imports: __spreadArray([], pinvokeImports, true),
        native_implementations: {
            unresolved: nativeBodyUnresolved,
            reason: "Managed metadata tokens and RVAs are not translated to native provider addresses by this workflow; C++/CLI, ReadyToRun, and native-body mappings require explicit provider-supported bridge evidence.",
        },
        coverage: coverage,
        evidence_links: __spreadArray([
            managedEvidence.evidence_id
        ], input.native_observations.map(function (_a) {
            var id = _a.evidence_id;
            return id;
        }), true),
        limitations: __spreadArray(__spreadArray([
            "P/Invoke verification checks declared import names against supplied native export or function-name Evidence only.",
            "A matching native symbol verifies that a candidate export/function was observed; it does not prove CLR binding, marshaling behavior, call reachability, or runtime loading.",
            "Missing supplied native symbols are reported as unresolved, not proof that a dependency cannot exist.",
            "Managed metadata tokens and method RVAs are not interpreted as native addresses."
        ], (managed.coverage.state === "complete"
            ? []
            : ["Managed boundary input is partial or unavailable."]), true), (native.unsupported === 0
            ? []
            : [
                "Some native Evidence operations were unsupported by this workflow.",
            ]), true),
    };
};
exports.buildVerificationResult = buildVerificationResult;
