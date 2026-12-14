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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _DshCordisDocument_instances, _DshCordisDocument_yaml, _DshCordisDocument_operations, _DshCordisDocument_fields, _DshCordisDocument_entryNode, _DshCordisDocument_insertions, _DshCordisDocument_unknownSelector, _DshCordisDocument_unknownStructure, _DshCordisDocument_editabilityError, _DshCordisDocument_map, _DshCordisDocument_id, _DshCordisDocument_field, _DshCordisDocument_readFields, _DshCordisDocument_entry;
Object.defineProperty(exports, "__esModule", { value: true });
exports.dshClientRegistrationEntry = exports.serializeDshDocument = exports.editDshDocument = exports.parseDshCordisDocument = exports.dshDocument = exports.DshCordisDocument = exports.DSH_CLIENT_PACKAGE = exports.DSH_ENTRY_ID = void 0;
var yaml_1 = require("yaml");
var environment_js_1 = require("../config/environment.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var result_js_1 = require("../domain/result.js");
var DshCordisYaml_js_1 = require("./DshCordisYaml.js");
exports.DSH_ENTRY_ID = "rea-mcp";
exports.DSH_CLIENT_PACKAGE = "@deepseek-ai/dsh-mcp-client";
var LAUNCHER_KEYS = new Set(["serverName", "transport", "command", "args"]);
var SELECTOR_KEYS = new Set(["id", "name"]);
var isRecord = function (value) {
    return typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        !(value instanceof DshCordisYaml_js_1.CordisExpression);
};
/** One interpretation of identity, ordered patch applicability and source nodes. */
var DshCordisDocument = /** @class */ (function () {
    function DshCordisDocument(text) {
        var _this = this;
        _DshCordisDocument_instances.add(this);
        _DshCordisDocument_yaml.set(this, void 0);
        _DshCordisDocument_operations.set(this, void 0);
        _DshCordisDocument_fields.set(this, new Map());
        _DshCordisDocument_entryNode.set(this, void 0);
        _DshCordisDocument_insertions.set(this, void 0);
        _DshCordisDocument_unknownSelector.set(this, false);
        _DshCordisDocument_unknownStructure.set(this, false);
        _DshCordisDocument_editabilityError.set(this, void 0);
        __classPrivateFieldSet(this, _DshCordisDocument_yaml, new DshCordisYaml_js_1.DshCordisYaml(text), "f");
        var root = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").document.contents;
        if (!(0, yaml_1.isSeq)(root))
            throw new configurationErrors_js_1.ConfigurationError("Cordis patches must be a list");
        var operations = [];
        var insertions = 0;
        var malformedStructure = false;
        for (var _i = 0, _a = root.items; _i < _a.length; _i++) {
            var source = _a[_i];
            var map = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_map).call(this, source);
            if (map === undefined) {
                if (__classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").value(source) instanceof DshCordisYaml_js_1.CordisExpression)
                    __classPrivateFieldSet(this, _DshCordisDocument_unknownStructure, true, "f");
                else
                    malformedStructure = true;
                continue;
            }
            var inserted = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").resolve(__classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").field(map, "insert"));
            var targetId = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_id).call(this, map);
            var unknownApplicability = targetId !== undefined;
            var insertedValue = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").value(inserted);
            var invalidEntries = (0, yaml_1.isSeq)(inserted)
                ? inserted.items.filter(function (entry) { return __classPrivateFieldGet(_this, _DshCordisDocument_instances, "m", _DshCordisDocument_map).call(_this, entry) === undefined; })
                : [];
            if (insertedValue instanceof DshCordisYaml_js_1.CordisExpression ||
                invalidEntries.some(function (entry) { return __classPrivateFieldGet(_this, _DshCordisDocument_yaml, "f").value(entry) instanceof DshCordisYaml_js_1.CordisExpression; }))
                __classPrivateFieldSet(this, _DshCordisDocument_unknownStructure, true, "f");
            else if (insertedValue != null && !(0, yaml_1.isSeq)(inserted))
                malformedStructure = true;
            else if (invalidEntries.length > 0)
                malformedStructure = true;
            var ownedRows = (0, yaml_1.isSeq)(inserted)
                ? inserted.items.flatMap(function (entry, index) {
                    return __classPrivateFieldGet(_this, _DshCordisDocument_instances, "m", _DshCordisDocument_id).call(_this, entry) === exports.DSH_ENTRY_ID ? [index] : [];
                })
                : [];
            var direct = !(0, yaml_1.isSeq)(inserted) && targetId === exports.DSH_ENTRY_ID;
            operations.push({ source: source, map: map, ownedRows: ownedRows, direct: direct, unknownApplicability: unknownApplicability });
            if ((0, yaml_1.isSeq)(inserted)) {
                for (var _b = 0, ownedRows_1 = ownedRows; _b < ownedRows_1.length; _b++) {
                    var index = ownedRows_1[_b];
                    var entry = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_map).call(this, inserted.items[index]);
                    if (entry === undefined)
                        continue;
                    insertions += 1;
                    __classPrivateFieldSet(this, _DshCordisDocument_entryNode, entry, "f");
                    __classPrivateFieldGet(this, _DshCordisDocument_fields, "f").clear();
                    __classPrivateFieldSet(this, _DshCordisDocument_unknownSelector, false, "f");
                    __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_readFields).call(this, entry);
                }
            }
            else if (direct) {
                if (insertions === 0)
                    continue;
                // Cordis uses name as a selector, not a rename operation.
                var selector = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").value(__classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").field(map, "name"));
                if (selector instanceof DshCordisYaml_js_1.CordisExpression ||
                    (selector && __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_field).call(this, "name") instanceof DshCordisYaml_js_1.CordisExpression)) {
                    __classPrivateFieldSet(this, _DshCordisDocument_unknownSelector, true, "f");
                    continue;
                }
                if (selector && selector !== __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_field).call(this, "name"))
                    continue;
                __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_readFields).call(this, map, new Set(["id", "name"]));
            }
        }
        __classPrivateFieldSet(this, _DshCordisDocument_operations, operations, "f");
        __classPrivateFieldSet(this, _DshCordisDocument_insertions, insertions, "f");
        __classPrivateFieldSet(this, _DshCordisDocument_editabilityError, __classPrivateFieldGet(this, _DshCordisDocument_unknownStructure, "f")
            ? new configurationErrors_js_1.ConfigurationError("Expression-backed Cordis patches have unknown structure; use literal patches before setup")
            : malformedStructure
                ? new configurationErrors_js_1.ConfigurationError("Malformed Cordis patches cannot be edited safely; use mapping entries and insert lists before setup")
                : operations.some(function (op) { return op.unknownApplicability && op.ownedRows.length > 0; })
                    ? new configurationErrors_js_1.ConfigurationError("Cordis REA insertion targets a group with unknown activity; use a direct insertion before setup")
                    : __classPrivateFieldGet(this, _DshCordisDocument_unknownSelector, "f")
                        ? new configurationErrors_js_1.ConfigurationError("Expression-backed Cordis name selectors have unknown applicability; use literal selectors before setup", {
                            settings: [
                                {
                                    setting: "name",
                                    constraint: "Use literal selectors before setup",
                                },
                            ],
                        })
                        : undefined, "f");
        var config = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_field).call(this, "config");
        // Ownership survives malformed config so uninstall can remove the source row.
        this.config = insertions === 0 ? undefined : isRecord(config) ? config : {};
    }
    Object.defineProperty(DshCordisDocument.prototype, "carriesEntry", {
        get: function () {
            return __classPrivateFieldGet(this, _DshCordisDocument_operations, "f").some(function (op) { return op.direct || op.ownedRows.length > 0; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DshCordisDocument.prototype, "hasUnknownStructure", {
        get: function () {
            return __classPrivateFieldGet(this, _DshCordisDocument_unknownStructure, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DshCordisDocument.prototype, "editabilityError", {
        get: function () {
            return __classPrivateFieldGet(this, _DshCordisDocument_editabilityError, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DshCordisDocument.prototype, "ready", {
        get: function () {
            var disabled = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_field).call(this, "disabled");
            return (__classPrivateFieldGet(this, _DshCordisDocument_insertions, "f") === 1 &&
                __classPrivateFieldGet(this, _DshCordisDocument_editabilityError, "f") === undefined &&
                __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_field).call(this, "name") === exports.DSH_CLIENT_PACKAGE &&
                (disabled === undefined || disabled === false));
        },
        enumerable: false,
        configurable: true
    });
    /** Validate literals without treating expression source as an environment value. */
    DshCordisDocument.prototype.environment = function (overrides, validation) {
        var _a;
        if (overrides === void 0) { overrides = {}; }
        if (validation === void 0) { validation = "effective"; }
        var config = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_field).call(this, "config");
        if (config instanceof DshCordisYaml_js_1.CordisExpression)
            return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Expression-backed Cordis config cannot be safely edited", {
                settings: [
                    {
                        setting: "config",
                        constraint: "Use a literal mapping to preserve caller fields during setup",
                    },
                ],
            }));
        if (config !== undefined && !isRecord(config))
            return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Cordis REA config must be a mapping", {
                settings: [
                    {
                        setting: "config",
                        constraint: "Use a literal mapping before setup",
                    },
                ],
            }));
        var raw = (_a = this.config) === null || _a === void 0 ? void 0 : _a.env;
        if (raw !== undefined && !isRecord(raw))
            return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Cordis server environment must be a mapping"));
        var literals = {};
        var unresolvedSettings = new Set();
        for (var _i = 0, _b = Object.entries(raw !== null && raw !== void 0 ? raw : {}); _i < _b.length; _i++) {
            var _c = _b[_i], key = _c[0], value = _c[1];
            if (value instanceof DshCordisYaml_js_1.CordisExpression) {
                if (overrides[key] === undefined)
                    unresolvedSettings.add(key);
                continue;
            }
            if (typeof value !== "string")
                return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Invalid Cordis server environment", {
                    settings: [
                        {
                            setting: "env.".concat(key),
                            constraint: "Environment values must be strings or Cordis expressions",
                        },
                    ],
                }));
            literals[key] = value;
        }
        var environment = __assign(__assign({}, literals), overrides);
        var validated = validation === "fragment"
            ? (0, environment_js_1.parseEnvironmentValues)(environment, unresolvedSettings)
            : (0, environment_js_1.parseEnvironment)(environment, unresolvedSettings);
        return validated.ok ? (0, result_js_1.ok)(environment) : validated;
    };
    DshCordisDocument.prototype.desired = function (command, overrides) {
        var _a;
        if (__classPrivateFieldGet(this, _DshCordisDocument_editabilityError, "f") !== undefined)
            return (0, result_js_1.err)(__classPrivateFieldGet(this, _DshCordisDocument_editabilityError, "f"));
        var environment = this.environment(overrides);
        if (!environment.ok)
            return environment;
        var env = __assign(__assign({}, (isRecord((_a = this.config) === null || _a === void 0 ? void 0 : _a.env) ? this.config.env : {})), overrides);
        var desired = __assign(__assign({}, this.config), (0, exports.dshClientRegistrationEntry)(command));
        delete desired.env;
        if (Object.keys(env).length > 0)
            desired.env = env;
        return (0, result_js_1.ok)(desired);
    };
    /** Plan every replacement from source snapshots before changing an output tree. */
    DshCordisDocument.prototype.serialize = function (desired) {
        var _this = this;
        if (__classPrivateFieldGet(this, _DshCordisDocument_editabilityError, "f") !== undefined &&
            (__classPrivateFieldGet(this, _DshCordisDocument_unknownStructure, "f") || desired !== undefined))
            throw __classPrivateFieldGet(this, _DshCordisDocument_editabilityError, "f");
        var root = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").document.contents;
        if (!(0, yaml_1.isSeq)(root))
            throw new configurationErrors_js_1.ConfigurationError("Cordis patches must be a list");
        var replacements = new Map();
        var invalidated = new Set(__classPrivateFieldGet(this, _DshCordisDocument_operations, "f").flatMap(function (op) {
            return op.direct || op.ownedRows.length > 0
                ? __classPrivateFieldGet(_this, _DshCordisDocument_yaml, "f").anchors(op.source)
                : [];
        }));
        var carried = false;
        var _loop_1 = function (op) {
            if (op.direct) {
                replacements.set(op.source, undefined);
                return "continue";
            }
            if (op.ownedRows.length === 0)
                return "continue";
            var copy = __classPrivateFieldGet(this_1, _DshCordisDocument_yaml, "f").detach(op.map, invalidated);
            if (!(0, yaml_1.isMap)(copy))
                throw new configurationErrors_js_1.ConfigurationError("Cordis operation is not a mapping");
            var inserted = __classPrivateFieldGet(this_1, _DshCordisDocument_yaml, "f").detach(__classPrivateFieldGet(this_1, _DshCordisDocument_yaml, "f").resolve(__classPrivateFieldGet(this_1, _DshCordisDocument_yaml, "f").field(op.map, "insert")), invalidated);
            if (!(0, yaml_1.isSeq)(inserted))
                throw new configurationErrors_js_1.ConfigurationError("Cordis insertion is not a list");
            copy.set("insert", inserted);
            var owned = new Set(op.ownedRows);
            inserted.items = inserted.items.flatMap(function (entry, index) {
                if (!owned.has(index))
                    return [entry];
                if (carried || desired === undefined)
                    return [];
                carried = true;
                return [__classPrivateFieldGet(_this, _DshCordisDocument_instances, "m", _DshCordisDocument_entry).call(_this, desired, invalidated)];
            });
            if (inserted.items.length === 0)
                copy.delete("insert");
            // An emptied operation keeps caller fields unless it would patch REA's row.
            var kept = inserted.items.length > 0 ||
                (__classPrivateFieldGet(this_1, _DshCordisDocument_instances, "m", _DshCordisDocument_id).call(this_1, op.map) !== exports.DSH_ENTRY_ID &&
                    copy.items.some(function (pair) { return !SELECTOR_KEYS.has(__classPrivateFieldGet(_this, _DshCordisDocument_yaml, "f").value(pair.key)); }));
            replacements.set(op.source, kept ? copy : undefined);
        };
        var this_1 = this;
        for (var _i = 0, _a = __classPrivateFieldGet(this, _DshCordisDocument_operations, "f"); _i < _a.length; _i++) {
            var op = _a[_i];
            _loop_1(op);
        }
        var output = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").document.clone();
        var outputRoot = output.contents;
        if (!(0, yaml_1.isSeq)(outputRoot))
            throw new configurationErrors_js_1.ConfigurationError("Cordis patches must be a list");
        outputRoot.items = root.items.flatMap(function (source) {
            var copy = replacements.has(source)
                ? replacements.get(source)
                : __classPrivateFieldGet(_this, _DshCordisDocument_yaml, "f").copy(source, invalidated);
            return copy === undefined ? [] : [copy];
        });
        if (!carried && desired !== undefined)
            outputRoot.items.push(output.createNode({
                insert: [
                    { id: exports.DSH_ENTRY_ID, name: exports.DSH_CLIENT_PACKAGE, config: desired },
                ],
            }));
        return output.toString({ lineWidth: 0 });
    };
    return DshCordisDocument;
}());
exports.DshCordisDocument = DshCordisDocument;
_DshCordisDocument_yaml = new WeakMap(), _DshCordisDocument_operations = new WeakMap(), _DshCordisDocument_fields = new WeakMap(), _DshCordisDocument_entryNode = new WeakMap(), _DshCordisDocument_insertions = new WeakMap(), _DshCordisDocument_unknownSelector = new WeakMap(), _DshCordisDocument_unknownStructure = new WeakMap(), _DshCordisDocument_editabilityError = new WeakMap(), _DshCordisDocument_instances = new WeakSet(), _DshCordisDocument_map = function _DshCordisDocument_map(node) {
    var map = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").resolve(node);
    return (0, yaml_1.isMap)(map) ? map : undefined;
}, _DshCordisDocument_id = function _DshCordisDocument_id(node) {
    var id = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").value(__classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").field(__classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_map).call(this, node), "id"));
    if (id instanceof DshCordisYaml_js_1.CordisExpression)
        throw new configurationErrors_js_1.ConfigurationError("Expression-backed Cordis IDs have unknown ownership; use literal IDs before changing registrations");
    return id;
}, _DshCordisDocument_field = function _DshCordisDocument_field(key) {
    return __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").value(__classPrivateFieldGet(this, _DshCordisDocument_fields, "f").get(key));
}, _DshCordisDocument_readFields = function _DshCordisDocument_readFields(map, omitted) {
    if (omitted === void 0) { omitted = new Set(); }
    for (var _i = 0, _a = map.items; _i < _a.length; _i++) {
        var pair = _a[_i];
        var key = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").value(pair.key);
        if (typeof key === "string" && !omitted.has(key))
            __classPrivateFieldGet(this, _DshCordisDocument_fields, "f").set(key, pair.value);
    }
}, _DshCordisDocument_entry = function _DshCordisDocument_entry(desired, invalidated) {
    var entry = __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").detach(__classPrivateFieldGet(this, _DshCordisDocument_entryNode, "f"), invalidated);
    if (!(0, yaml_1.isMap)(entry))
        throw new configurationErrors_js_1.ConfigurationError("Cordis entry is not a mapping");
    __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").setValue(entry, "id", exports.DSH_ENTRY_ID);
    __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").setValue(entry, "name", exports.DSH_CLIENT_PACKAGE);
    entry.delete("disabled");
    for (var _i = 0, _a = __classPrivateFieldGet(this, _DshCordisDocument_fields, "f"); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], value = _b[1];
        if (["id", "name", "config", "disabled"].includes(key))
            continue;
        entry.set(key, __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").detach(value, invalidated));
    }
    var sourceConfig = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_map).call(this, __classPrivateFieldGet(this, _DshCordisDocument_fields, "f").get("config"));
    var config = sourceConfig === undefined
        ? __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").document.createNode({})
        : __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").detach(sourceConfig, invalidated);
    if (!(0, yaml_1.isMap)(config))
        throw new configurationErrors_js_1.ConfigurationError("Cordis registration config is not a mapping");
    // Caller nodes keep their tags and spelling; only literal launcher values change.
    for (var _c = 0, LAUNCHER_KEYS_1 = LAUNCHER_KEYS; _c < LAUNCHER_KEYS_1.length; _c++) {
        var key = LAUNCHER_KEYS_1[_c];
        __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").setValue(config, key, desired[key]);
    }
    var env = __classPrivateFieldGet(this, _DshCordisDocument_instances, "m", _DshCordisDocument_map).call(this, __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").field(sourceConfig, "env"));
    var desiredEnv = desired.env;
    if (isRecord(desiredEnv)) {
        var nextEnv = env === undefined
            ? __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").document.createNode({})
            : __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").detach(env, invalidated);
        if (!(0, yaml_1.isMap)(nextEnv))
            throw new configurationErrors_js_1.ConfigurationError("Cordis environment is not a mapping");
        for (var _d = 0, _e = Object.entries(desiredEnv); _d < _e.length; _d++) {
            var _f = _e[_d], key = _f[0], value = _f[1];
            __classPrivateFieldGet(this, _DshCordisDocument_yaml, "f").setValue(nextEnv, key, value);
        }
        config.set("env", nextEnv);
    }
    else
        config.delete("env");
    entry.set("config", config);
    return entry;
};
var DshCordisEdit = /** @class */ (function () {
    function DshCordisEdit(source, desired) {
        this.source = source;
        this.desired = desired;
    }
    return DshCordisEdit;
}());
var dshDocument = function (document) {
    if (!(document.cordis instanceof DshCordisDocument))
        throw new configurationErrors_js_1.ConfigurationError("Missing Cordis document owner");
    return document.cordis;
};
exports.dshDocument = dshDocument;
var parseDshCordisDocument = function (text) {
    var source = new DshCordisDocument(text);
    return {
        document: { cordis: source },
        servers: source.config === undefined ? {} : { rea: source.config },
        serversPath: [],
        dialect: "dsh",
        legacyServers: {},
    };
};
exports.parseDshCordisDocument = parseDshCordisDocument;
var editDshDocument = function (parsed, desired) { return ({
    cordis: new DshCordisEdit((0, exports.dshDocument)(parsed.document), desired),
}); };
exports.editDshDocument = editDshDocument;
var serializeDshDocument = function (document) {
    if (!(document.cordis instanceof DshCordisEdit))
        throw new configurationErrors_js_1.ConfigurationError("Missing Cordis edit plan");
    return document.cordis.source.serialize(document.cordis.desired);
};
exports.serializeDshDocument = serializeDshDocument;
var dshClientRegistrationEntry = function (command, environment) {
    if (environment === void 0) { environment = {}; }
    var _a = command[0], executable = _a === void 0 ? "rea" : _a, args = command.slice(1);
    return __assign({ serverName: "rea", transport: "stdio", command: executable, args: args }, (Object.keys(environment).length === 0
        ? {}
        : { env: __assign({}, environment) }));
};
exports.dshClientRegistrationEntry = dshClientRegistrationEntry;
