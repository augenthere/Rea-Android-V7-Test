"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectMachoArchitectureName = exports.machoSubtypeRank = exports.MACHO_ARCHITECTURE_POLICIES = void 0;
var machoCpuIdentity_js_1 = require("../domain/apple/machoCpuIdentity.js");
/** One preference order for FAT subtype identities and Apple tool slice names. */
exports.MACHO_ARCHITECTURE_POLICIES = {
    x86: { cpuType: 7, subtypes: [{ subtype: 3, name: "i386" }] },
    x86_64: {
        cpuType: 0x01000007,
        subtypes: [{ subtype: 3, name: "x86_64" }],
    },
    arm: { cpuType: 12, subtypes: [], variantName: /^arm$/u },
    arm64: {
        cpuType: 0x0100000c,
        subtypes: [
            { subtype: 0, name: "arm64" },
            { subtype: 2, name: "arm64e" },
            { subtype: 1, name: "arm64v8" },
        ],
        variantName: /^arm64e\.[A-Za-z0-9_]+$/u,
    },
};
/** Unlisted subtypes follow the preferred slices in FAT table order. */
var machoSubtypeRank = function (policy, subtype) {
    var rank = policy.subtypes.findIndex(function (candidate) { return candidate.subtype === (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(subtype); });
    return rank < 0 ? policy.subtypes.length : rank;
};
exports.machoSubtypeRank = machoSubtypeRank;
/** Select a tool spelling using the same preference order as FAT selection. */
var selectMachoArchitectureName = function (policy, available) {
    var _a, _b;
    var selected;
    var bestRank = Number.POSITIVE_INFINITY;
    var _loop_1 = function (architecture) {
        if (architecture.cpu_type_code !== null &&
            architecture.cpu_type_code !== policy.cpuType)
            return "continue";
        var namedSubtype = policy.subtypes.find(function (_a) {
            var name = _a.name;
            return name === architecture.name;
        });
        var recognizedName = namedSubtype !== undefined || ((_a = policy.variantName) === null || _a === void 0 ? void 0 : _a.test(architecture.name));
        if (!recognizedName &&
            (architecture.cpu_type_code === null ||
                architecture.cpu_subtype_base === null))
            return "continue";
        // Parsed identity is authoritative. Names support thin/partial lipo records.
        var subtype = (_b = architecture.cpu_subtype_base) !== null && _b !== void 0 ? _b : namedSubtype === null || namedSubtype === void 0 ? void 0 : namedSubtype.subtype;
        var rank = subtype === undefined
            ? policy.subtypes.length
            : (0, exports.machoSubtypeRank)(policy, subtype);
        if (rank >= bestRank)
            return "continue";
        selected = architecture.name;
        bestRank = rank;
    };
    for (var _i = 0, available_1 = available; _i < available_1.length; _i++) {
        var architecture = available_1[_i];
        _loop_1(architecture);
    }
    return selected;
};
exports.selectMachoArchitectureName = selectMachoArchitectureName;
