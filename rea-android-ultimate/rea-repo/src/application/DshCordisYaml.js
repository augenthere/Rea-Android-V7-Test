"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _DshCordisYaml_instances, _DshCordisYaml_values, _DshCordisYaml_visiting, _DshCordisYaml_key;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DshCordisYaml = exports.CordisExpression = void 0;
var node_util_1 = require("node:util");
var yaml_1 = require("yaml");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
/** Expression source is never a literal value and is never evaluated by REA. */
var CordisExpression = /** @class */ (function () {
    function CordisExpression(source) {
        this.source = source;
        this.kind = "cordis-expression";
    }
    return CordisExpression;
}());
exports.CordisExpression = CordisExpression;
/** Immutable source graph; all alias resolution happens against this document. */
var DshCordisYaml = /** @class */ (function () {
    function DshCordisYaml(text) {
        var _a;
        _DshCordisYaml_instances.add(this);
        _DshCordisYaml_values.set(this, new Map());
        _DshCordisYaml_visiting.set(this, new Set());
        this.document = (0, yaml_1.parseDocument)(text, {
            customTags: [
                { tag: "tag:yaml.org,2002:js", resolve: function (source) { return source; } },
            ],
            logLevel: "silent",
        });
        if (this.document.errors.length > 0 || this.document.warnings.length > 0)
            throw new configurationErrors_js_1.ConfigurationError("Invalid or unsupported Cordis YAML", {
                cause: (_a = this.document.errors[0]) !== null && _a !== void 0 ? _a : this.document.warnings[0],
            });
        if (this.document.contents === null)
            this.document.contents = this.document.createNode([]);
        if (!(0, yaml_1.isSeq)(this.document.contents))
            throw new configurationErrors_js_1.ConfigurationError("Cordis patches must be a YAML operation list");
        this.value(this.document.contents);
        try {
            // Retain YAML's native alias-expansion admission before copying edits.
            // This value is discarded; source nodes own every Cordis interpretation.
            this.document.toJS();
        }
        catch (cause) {
            throw new configurationErrors_js_1.ConfigurationError("Unsafe Cordis YAML alias expansion", {
                cause: cause,
            });
        }
    }
    DshCordisYaml.prototype.resolve = function (node) {
        if (!(0, yaml_1.isAlias)(node))
            return node;
        var resolved = node.resolve(this.document);
        if (resolved === undefined)
            throw new configurationErrors_js_1.ConfigurationError("Cordis YAML contains an unresolved alias");
        return resolved;
    };
    DshCordisYaml.prototype.value = function (node) {
        var _this = this;
        var resolved = this.resolve(node);
        if (!(0, yaml_1.isNode)(resolved))
            return resolved;
        if (__classPrivateFieldGet(this, _DshCordisYaml_values, "f").has(resolved))
            return __classPrivateFieldGet(this, _DshCordisYaml_values, "f").get(resolved);
        if (__classPrivateFieldGet(this, _DshCordisYaml_visiting, "f").has(resolved))
            throw new configurationErrors_js_1.ConfigurationError("Cyclic Cordis YAML cannot be safely edited");
        __classPrivateFieldGet(this, _DshCordisYaml_visiting, "f").add(resolved);
        var value;
        if ((0, yaml_1.isScalar)(resolved))
            value =
                resolved.tag === "tag:yaml.org,2002:js"
                    ? new CordisExpression(String(resolved.value))
                    : resolved.value;
        else if ((0, yaml_1.isSeq)(resolved))
            value = resolved.items.map(function (item) { return _this.value(item); });
        else if ((0, yaml_1.isMap)(resolved)) {
            var entries = [];
            for (var _i = 0, _a = resolved.items; _i < _a.length; _i++) {
                var pair = _a[_i];
                entries.push([__classPrivateFieldGet(this, _DshCordisYaml_instances, "m", _DshCordisYaml_key).call(this, pair.key), this.value(pair.value)]);
            }
            value = Object.fromEntries(entries);
        }
        __classPrivateFieldGet(this, _DshCordisYaml_visiting, "f").delete(resolved);
        __classPrivateFieldGet(this, _DshCordisYaml_values, "f").set(resolved, value);
        return value;
    };
    DshCordisYaml.prototype.field = function (map, key) {
        var _this = this;
        var _a;
        return (_a = map === null || map === void 0 ? void 0 : map.items.findLast(function (pair) { return __classPrivateFieldGet(_this, _DshCordisYaml_instances, "m", _DshCordisYaml_key).call(_this, pair.key) === key; })) === null || _a === void 0 ? void 0 : _a.value;
    };
    /** Preserve unchanged nodes and carry their comments when replacing values. */
    DshCordisYaml.prototype.setValue = function (map, key, value) {
        var original = this.field(map, key);
        if ((0, node_util_1.isDeepStrictEqual)(this.value(original), value))
            return;
        var replacement = this.document.createNode(value);
        if ((0, yaml_1.isNode)(original) && (0, yaml_1.isNode)(replacement)) {
            if (original.comment !== undefined)
                replacement.comment = original.comment;
            if (original.commentBefore !== undefined)
                replacement.commentBefore = original.commentBefore;
        }
        map.set(key, replacement);
    };
    /** Copy from the source before edits; materialized nodes own no anchors. */
    DshCordisYaml.prototype.copy = function (node, invalidated) {
        var _this = this;
        if ((0, yaml_1.isAlias)(node)) {
            var target = this.resolve(node);
            return invalidated === undefined ||
                ((0, yaml_1.isNode)(target) && invalidated.has(target))
                ? this.copy(target)
                : node.clone();
        }
        if (!(0, yaml_1.isNode)(node))
            return node;
        var copied = node.clone();
        if ((invalidated === undefined || invalidated.has(node)) &&
            ((0, yaml_1.isScalar)(copied) || (0, yaml_1.isMap)(copied) || (0, yaml_1.isSeq)(copied)))
            delete copied.anchor;
        if ((0, yaml_1.isSeq)(node) && (0, yaml_1.isSeq)(copied))
            copied.items = node.items.map(function (item) {
                return _this.copy(item, invalidated);
            });
        if ((0, yaml_1.isMap)(node) && (0, yaml_1.isMap)(copied))
            copied.items.forEach(function (pair, index) {
                pair.key = _this.copy(node.items[index].key, invalidated);
                pair.value = _this.copy(node.items[index].value, invalidated);
            });
        return copied;
    };
    /** Replacing an anchor must not change untouched consumers of its old value. */
    DshCordisYaml.prototype.detach = function (node, invalidated) {
        var _this = this;
        var copied = this.copy(node, invalidated);
        if ((0, yaml_1.isNode)(copied))
            (0, yaml_1.visit)(copied, {
                Pair: function (_key, pair) {
                    if ((0, yaml_1.isAlias)(pair.key))
                        pair.key = _this.copy(_this.resolve(pair.key));
                },
                Value: function (_key, value) {
                    delete value.anchor;
                },
            });
        return copied;
    };
    DshCordisYaml.prototype.anchors = function (node) {
        if (!(0, yaml_1.isNode)(node))
            return [];
        var anchors = [];
        (0, yaml_1.visit)(node, {
            Value: function (_key, value) {
                if (value.anchor)
                    anchors.push(value);
            },
        });
        return anchors;
    };
    return DshCordisYaml;
}());
exports.DshCordisYaml = DshCordisYaml;
_DshCordisYaml_values = new WeakMap(), _DshCordisYaml_visiting = new WeakMap(), _DshCordisYaml_instances = new WeakSet(), _DshCordisYaml_key = function _DshCordisYaml_key(node) {
    var key = this.value(node);
    if (typeof key === "object" && key !== null)
        throw new configurationErrors_js_1.ConfigurationError("Cordis YAML mapping keys must be literal scalars");
    // Match YAML's JS object projection while retaining the original key node.
    return key === null ? "" : String(key);
};
