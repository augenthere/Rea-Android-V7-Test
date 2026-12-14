"use strict";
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
exports.resolveNativeDmgOwnership = exports.parseNativeDmgAttachOutput = exports.parseNativeDmgInfo = void 0;
var node_path_1 = require("node:path");
var plist_1 = require("plist");
var zod_1 = require("zod");
var systemEntitySchema = zod_1.z.object({
    "dev-entry": zod_1.z.string().startsWith("/dev/"),
    "mount-point": zod_1.z.string().optional(),
});
var attachOutputSchema = zod_1.z.object({
    "system-entities": zod_1.z.array(systemEntitySchema),
});
var infoOutputSchema = zod_1.z.object({
    images: zod_1.z.array(zod_1.z.object({
        "system-entities": zod_1.z.array(systemEntitySchema),
    })),
});
/** Parse hdiutil's current image inventory. */
var parseNativeDmgInfo = function (stdout) {
    return infoOutputSchema.parse((0, plist_1.parse)(stdout));
};
exports.parseNativeDmgInfo = parseNativeDmgInfo;
/** Parse hdiutil's attach response while preserving device and mount facts. */
var parseNativeDmgAttachOutput = function (stdout) { return attachOutputSchema.parse((0, plist_1.parse)(stdout)); };
exports.parseNativeDmgAttachOutput = parseNativeDmgAttachOutput;
/** Classify only fresh image groups tied to the exclusively owned mount root. */
var resolveNativeDmgOwnership = function (input) {
    var rootedImages = input.info.images.filter(function (image) {
        return image["system-entities"].some(function (_a) {
            var mountPoint = _a["mount-point"];
            return mountPoint !== undefined && isBelowRoot(input.mountRoot, mountPoint);
        });
    });
    if (rootedImages.length > 1)
        return {
            status: "unknown",
            reason: "multiple hdiutil image groups report mounts beneath the owned root",
        };
    var rootedImage = rootedImages[0];
    if (rootedImage !== undefined) {
        var hasOutsideMount = rootedImage["system-entities"].some(function (_a) {
            var mountPoint = _a["mount-point"];
            return mountPoint !== undefined && !isBelowRoot(input.mountRoot, mountPoint);
        });
        var groupDevices = rootedImage["system-entities"].map(function (_a) {
            var device = _a["dev-entry"];
            return device;
        });
        var devices = topLevelDevices(groupDevices);
        var overlapsBaseline = groupDevices.some(function (device) {
            return input.baselineDevices.has(device);
        });
        if (hasOutsideMount || overlapsBaseline || devices.length === 0)
            return {
                status: "unknown",
                reason: hasOutsideMount
                    ? "the image group contains a mount outside the owned root"
                    : overlapsBaseline
                        ? "the image group includes a device present before attachment"
                        : "the owned mount group contains no detachable device",
            };
        return { status: "owned", devices: devices, source: "info" };
    }
    if (input.attachOutputReturned) {
        var attachOwnership = ownershipFromAttachOutput(input.attachOutput, input.mountRoot, input.baselineDevices);
        if (attachOwnership.status === "owned") {
            return attachOwnership;
        }
        if (attachOwnership.status === "unknown")
            return attachOwnership;
    }
    var newlyListedDevice = input.info.images.some(function (image) {
        return image["system-entities"].some(function (_a) {
            var device = _a["dev-entry"];
            return !input.baselineDevices.has(device);
        });
    });
    if (newlyListedDevice)
        return {
            status: "unknown",
            reason: "hdiutil lists devices absent from the pre-attach baseline, but none is tied uniquely to the owned root; ownership is unknown",
        };
    return { status: "none" };
};
exports.resolveNativeDmgOwnership = resolveNativeDmgOwnership;
var ownershipFromAttachOutput = function (output, mountRoot, baselineDevices) {
    if (output === undefined)
        return {
            status: "unknown",
            reason: "hdiutil attach succeeded but its ownership facts were malformed",
        };
    var entities = output["system-entities"];
    var hasRootMount = entities.some(function (_a) {
        var mountPoint = _a["mount-point"];
        return mountPoint !== undefined && isBelowRoot(mountRoot, mountPoint);
    });
    var hasOutsideMount = entities.some(function (_a) {
        var mountPoint = _a["mount-point"];
        return mountPoint !== undefined && !isBelowRoot(mountRoot, mountPoint);
    });
    var devices = entities.map(function (_a) {
        var device = _a["dev-entry"];
        return device;
    });
    var uniqueDevices = topLevelDevices(devices);
    var overlapsBaseline = devices.some(function (device) {
        return baselineDevices.has(device);
    });
    if (hasRootMount) {
        if (hasOutsideMount || overlapsBaseline || uniqueDevices.length === 0)
            return {
                status: "unknown",
                reason: hasOutsideMount
                    ? "the attach result includes a mount outside the owned root"
                    : overlapsBaseline
                        ? "the attach result includes a device present before attachment"
                        : "the attach result's owned mount has no detachable device",
            };
        return { status: "owned", devices: uniqueDevices, source: "attach" };
    }
    if (devices.length === 0)
        return {
            status: "unknown",
            reason: "hdiutil attach succeeded without reporting device ownership facts",
        };
    if (devices.some(function (device) { return !baselineDevices.has(device); }))
        return {
            status: "unknown",
            reason: "the attach result reports new devices without a mount beneath the owned root",
        };
    return { status: "none" };
};
var topLevelDevices = function (devices) {
    var unique = __spreadArray([], new Set(devices), true);
    return unique.filter(function (device) {
        return !unique.some(function (parent) {
            return /^\/dev\/disk\d+$/u.test(parent) &&
                device.startsWith("".concat(parent, "s")) &&
                /^\d+$/u.test(device.slice(parent.length + 1));
        });
    });
};
var isBelowRoot = function (root, path) {
    var child = (0, node_path_1.relative)(root, (0, node_path_1.resolve)(path));
    return (child !== "" &&
        child !== "." &&
        child !== ".." &&
        !child.startsWith("..".concat(node_path_1.sep)));
};
