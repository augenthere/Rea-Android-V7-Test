"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isJavaScriptSemanticOwnershipRelation = void 0;
var OWNERSHIP_RELATIONS = new Set([
    "acquires",
    "aggregates",
    "awaits",
    "chains",
    "connects-stdio",
    "creates-promise",
    "detaches-task",
    "owns",
    "releases",
    "returns-task",
    "spawns",
]);
/** Whether one relation participates in bidirectional ownership traversal. */
var isJavaScriptSemanticOwnershipRelation = function (relation) { return OWNERSHIP_RELATIONS.has(relation); };
exports.isJavaScriptSemanticOwnershipRelation = isJavaScriptSemanticOwnershipRelation;
