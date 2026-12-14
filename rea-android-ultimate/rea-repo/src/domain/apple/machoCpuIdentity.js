"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.machoCpuSubtypeBase = void 0;
/** CPU subtype bits reserved for ABI/capability flags, not the base subtype. */
var CPU_SUBTYPE_CAPABILITY_MASK = 0xff000000;
/** Return the CPU subtype identity shared across capability-flag variations. */
var machoCpuSubtypeBase = function (cpuSubtype) {
    return cpuSubtype & ~CPU_SUBTYPE_CAPABILITY_MASK;
};
exports.machoCpuSubtypeBase = machoCpuSubtypeBase;
