"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.presentOmittableDefaults = void 0;
var incur_1 = require("incur");
var INPUT_GROUPS = ["args", "env", "options"];
// Incur types its router key without vars, env, or globals; accept any CLI.
var registeredCommands = incur_1.Cli.toCommands;
/**
 * Advertise parser-filled defaults as omittable CLI inputs.
 *
 * Incur derives `--schema`, the `--llms` manifests, and help synopses from
 * Zod's output view, where a defaulted field always has a value and is
 * therefore listed as required. Callers may omit such a field, so each one is
 * wrapped as optional while its default, constraints, metadata, and parsed
 * value stay unchanged.
 */
var presentOmittableDefaults = function (cli) {
    var commands = registeredCommands.get(cli);
    if (commands !== undefined)
        presentCommands(commands);
};
exports.presentOmittableDefaults = presentOmittableDefaults;
var presentCommands = function (commands) {
    for (var _i = 0, _a = commands.values(); _i < _a.length; _i++) {
        var entry = _a[_i];
        if ("_group" in entry) {
            presentCommands(entry.commands);
            if (entry.root !== undefined)
                presentInputs(entry.root);
        }
        else if (!("_alias" in entry) && !("_fetch" in entry))
            presentInputs(entry);
    }
};
var presentInputs = function (command) {
    for (var _i = 0, INPUT_GROUPS_1 = INPUT_GROUPS; _i < INPUT_GROUPS_1.length; _i++) {
        var group = INPUT_GROUPS_1[_i];
        var schema = command[group];
        if (schema instanceof incur_1.z.ZodObject)
            command[group] = withOmittableDefaults(schema);
    }
};
var withOmittableDefaults = function (schema) {
    var omittable = Object.entries(schema.shape).filter(function (_a) {
        var field = _a[1];
        return fillsOmission(field);
    });
    if (omittable.length === 0)
        return schema;
    return schema.safeExtend(Object.fromEntries(omittable.map(function (_a) {
        var key = _a[0], field = _a[1];
        return [key, optionalWithMetadata(field)];
    })));
};
/** Zod accepts an omitted value (`optin`) but always produces one (`optout`). */
var fillsOmission = function (field) {
    return field._zod.optin === "optional" && field._zod.optout === undefined;
};
var optionalWithMetadata = function (field) {
    var metadata = field.meta();
    return metadata === undefined
        ? field.optional()
        : field.optional().meta(metadata);
};
