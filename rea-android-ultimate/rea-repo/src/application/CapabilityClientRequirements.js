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
exports.clientRequirementsFor = exports.NO_CLIENT_FEATURES = void 0;
/** Empty MCP client feature declaration used when the caller supplies none. */
exports.NO_CLIENT_FEATURES = {
    elicitation_form: false,
    elicitation_url: false,
    roots: false,
    sampling: false,
};
/** Project a tool's client requirements against the negotiated feature set. */
var clientRequirementsFor = function (_name, clientFeatures) {
    var requirements = { required: [], optional: [] };
    return {
        required: __spreadArray([], requirements.required, true),
        optional: __spreadArray([], requirements.optional, true),
        missing_required: requirements.required.filter(function (feature) { return !clientFeatures[feature]; }),
        missing_optional: requirements.optional.filter(function (feature) { return !clientFeatures[feature]; }),
    };
};
exports.clientRequirementsFor = clientRequirementsFor;
