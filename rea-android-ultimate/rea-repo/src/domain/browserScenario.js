"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.browserScenarioSchema = exports.browserScenarioInputSchema = void 0;
var zod_1 = require("zod");
var browserScenarioValues_js_1 = require("./browserScenarioValues.js");
exports.browserScenarioInputSchema = zod_1.z.strictObject({
    browser: browserScenarioValues_js_1.browserScenarioBrowserSchema.describe("Required launch/connect selection. Launch uses the selected executable and an owned temporary profile; connect uses one loopback CDP endpoint and target."),
    start_url: browserScenarioValues_js_1.browserScenarioUrlSchema.describe("Required initial HTTP(S) URL. Query values must be declared separately as public literals or secret references."),
    environment: browserScenarioValues_js_1.browserScenarioEnvironmentSchema,
    actions: zod_1.z
        .array(browserScenarioValues_js_1.browserScenarioActionSchema)
        .min(1)
        .describe("Required sequence of explicit browser actions."),
    storage: browserScenarioValues_js_1.browserScenarioStorageSchema,
    secrets: zod_1.z
        .array(browserScenarioValues_js_1.browserScenarioSecretSchema)
        .default([])
        .describe("Optional environment-variable references for values used in actions, URLs, storage, or replay, and for redacting matching observed text. Secret values are never supplied inline."),
    capture: browserScenarioValues_js_1.browserScenarioCaptureSchema,
});
var addIssue = function (context, path, message) { return context.addIssue({ code: "custom", path: path, message: message }); };
var assertUnique = function (values, path, label, context) {
    if (new Set(values).size !== values.length)
        addIssue(context, path, "".concat(label, " must be unique"));
};
var secretReferencesInValue = function (value) { return ((value === null || value === void 0 ? void 0 : value.source) === "secret" ? [value.secret_id] : []); };
var destinationSecretReferences = function (destination) {
    return destination.query.flatMap(function (_a) {
        var value = _a.value;
        return secretReferencesInValue(value);
    });
};
var actionSecretReferences = function (action) {
    if (action.action === "fill" || action.action === "select_option")
        return secretReferencesInValue(action.value);
    if (action.action === "goto")
        return destinationSecretReferences(action.destination);
    return [];
};
var validateStorage = function (scenario) {
    var references = [];
    scenario.storage.cookies.forEach(function (cookie) {
        references.push.apply(references, secretReferencesInValue(cookie.value));
        references.push.apply(references, destinationSecretReferences(cookie.destination));
    });
    for (var _i = 0, _a = ["local_storage", "session_storage"]; _i < _a.length; _i++) {
        var collection = _a[_i];
        scenario.storage[collection].forEach(function (storage) {
            for (var _i = 0, _a = storage.entries; _i < _a.length; _i++) {
                var entry = _a[_i];
                references.push.apply(references, secretReferencesInValue(entry.value));
            }
        });
    }
    return references;
};
var validateSecretReferences = function (scenario, references, context) {
    var declared = new Set(scenario.secrets.map(function (_a) {
        var id = _a.secret_id;
        return id;
    }));
    for (var _i = 0, references_1 = references; _i < references_1.length; _i++) {
        var reference = references_1[_i];
        if (!declared.has(reference))
            addIssue(context, ["secrets"], "Secret reference ".concat(reference, " is not declared"));
    }
};
var validateBrowserScenario = function (scenario, context) {
    assertUnique(scenario.actions.map(function (_a) {
        var id = _a.step_id;
        return id;
    }), ["actions"], "Action step IDs", context);
    assertUnique(scenario.secrets.map(function (_a) {
        var id = _a.secret_id;
        return id;
    }), ["secrets"], "Secret IDs", context);
    assertUnique(scenario.secrets.map(function (_a) {
        var name = _a.environment_variable;
        return name;
    }), ["secrets"], "Secret environment variables", context);
    var references = scenario.actions.flatMap(actionSecretReferences);
    references.push.apply(references, destinationSecretReferences(scenario.start_url));
    references.push.apply(references, validateStorage(scenario));
    validateSecretReferences(scenario, references, context);
};
/** Strict provider-neutral contract for one controlled browser scenario. */
exports.browserScenarioSchema = exports.browserScenarioInputSchema.superRefine(validateBrowserScenario);
