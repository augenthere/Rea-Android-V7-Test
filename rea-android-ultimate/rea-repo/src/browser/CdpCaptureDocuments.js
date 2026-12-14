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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureAccessibility = exports.snapshotDocumentNodes = exports.snapshotDocuments = exports.walkFrameTrees = exports.frameTreeResources = exports.captureResources = exports.mainFrameUrl = exports.captureFrames = void 0;
exports.captureDom = captureDom;
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpSnapshotStrings_js_1 = require("./CdpSnapshotStrings.js");
var CdpCaptureEventHelpers_js_1 = require("./CdpCaptureEventHelpers.js");
var CdpCaptureDomSvg_js_1 = require("./CdpCaptureDomSvg.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Normalize every allowed frame, optionally selecting a leading frame. */
var captureFrames = function (result, allowedOrigins, maximum, completeness) {
    var _a;
    var root = (0, CdpCaptureValues_js_1.recordValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(result)) === null || _a === void 0 ? void 0 : _a.frameTree);
    if (root === undefined) {
        completeness === null || completeness === void 0 ? void 0 : completeness.exclude("frames", "invalid_protocol_value");
        return { items: [] };
    }
    var items = [];
    for (var _i = 0, _b = (0, exports.walkFrameTrees)(root, function (omittedCount) {
        return completeness === null || completeness === void 0 ? void 0 : completeness.exclude("frames", "invalid_protocol_value", omittedCount);
    }); _i < _b.length; _i++) {
        var tree = _b[_i];
        var frame = (0, CdpCaptureValues_js_1.recordValue)(tree.frame);
        var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.id);
        var sanitized = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(frame === null || frame === void 0 ? void 0 : frame.url, allowedOrigins);
        if (frame === undefined || frameId === undefined) {
            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("frames", "invalid_protocol_value");
            continue;
        }
        if (sanitized === undefined || sanitized.origin === null) {
            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("frames", (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)((0, CdpCaptureValues_js_1.cdpStringValue)(frame.url)));
            continue;
        }
        if (maximum !== undefined && items.length >= maximum)
            continue;
        var parentFrameId = (0, CdpCaptureValues_js_1.cdpStringValue)(frame.parentId);
        // Only the enclosing tree's root may legitimately omit parent evidence.
        if ((tree !== root || Object.hasOwn(frame, "parentId")) &&
            (parentFrameId === undefined || parentFrameId.length === 0))
            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("frames", "invalid_protocol_value");
        items.push({
            frame_id: frameId,
            parent_frame_id: parentFrameId !== null && parentFrameId !== void 0 ? parentFrameId : null,
            url: sanitized.url,
            origin: sanitized.origin,
        });
    }
    return { items: items };
};
exports.captureFrames = captureFrames;
/** Read the current main-frame URL from an untrusted Page.getFrameTree result. */
var mainFrameUrl = function (result) {
    var _a, _b;
    return (0, CdpCaptureValues_js_1.cdpStringValue)((_b = (0, CdpCaptureValues_js_1.recordValue)((_a = (0, CdpCaptureValues_js_1.recordValue)((0, CdpCaptureValues_js_1.requiredRecord)(result).frameTree)) === null || _a === void 0 ? void 0 : _a.frame)) === null || _b === void 0 ? void 0 : _b.url);
};
exports.mainFrameUrl = mainFrameUrl;
/** Normalize every allowed resource. */
var captureResources = function (result, allowedOrigins, completeness) {
    var _a, _b;
    var root = (0, CdpCaptureValues_js_1.recordValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(result)) === null || _a === void 0 ? void 0 : _a.frameTree);
    if (root === undefined) {
        completeness === null || completeness === void 0 ? void 0 : completeness.exclude("resources", "invalid_protocol_value");
        return { items: [] };
    }
    var items = [];
    for (var _i = 0, _c = (0, exports.frameTreeResources)(root, function (count) {
        return completeness === null || completeness === void 0 ? void 0 : completeness.exclude("resources", "invalid_protocol_value", count);
    }); _i < _c.length; _i++) {
        var resource = _c[_i];
        var url = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(resource.url, allowedOrigins);
        if (url === undefined || url.origin === null) {
            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("resources", (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)((0, CdpCaptureValues_js_1.cdpStringValue)(resource.url)));
            continue;
        }
        var type = (0, CdpCaptureValues_js_1.cdpStringValue)(resource.type);
        var mimeType = (0, CdpCaptureValues_js_1.cdpStringValue)(resource.mimeType);
        if (type === undefined || type.length === 0 || mimeType === undefined) {
            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("resources", "invalid_protocol_value");
            continue;
        }
        var rawContentSize = (0, CdpCaptureValues_js_1.numberValue)(resource.contentSize);
        var contentSize = rawContentSize !== undefined && rawContentSize >= 0
            ? rawContentSize
            : null;
        if (resource.contentSize !== undefined && contentSize === null)
            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("resources", "invalid_protocol_value");
        items.push({
            rawUrl: (_b = (0, CdpCaptureValues_js_1.cdpStringValue)(resource.url)) !== null && _b !== void 0 ? _b : "",
            url: url.url,
            origin: url.origin,
            type: type,
            mime_type: mimeType,
            content_size: contentSize,
        });
    }
    return { items: items };
};
exports.captureResources = captureResources;
/**
 * Yield resource records from every frame of a resource tree. A missing or
 * non-array `resources` list, or a non-record entry, is reported as invalid
 * rather than read as an empty frame.
 */
var frameTreeResources = function (root, onInvalid) {
    var _i, _a, tree, _b, _c, entry, resource;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _i = 0, _a = (0, exports.walkFrameTrees)(root, onInvalid);
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 7];
                tree = _a[_i];
                if (!Array.isArray(tree.resources)) {
                    onInvalid(null);
                    return [3 /*break*/, 6];
                }
                _b = 0, _c = tree.resources;
                _d.label = 2;
            case 2:
                if (!(_b < _c.length)) return [3 /*break*/, 6];
                entry = _c[_b];
                resource = (0, CdpCaptureValues_js_1.recordValue)(entry);
                if (!(resource === undefined)) return [3 /*break*/, 3];
                onInvalid(1);
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, resource];
            case 4:
                _d.sent();
                _d.label = 5;
            case 5:
                _b++;
                return [3 /*break*/, 2];
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7: return [2 /*return*/];
        }
    });
};
exports.frameTreeResources = frameTreeResources;
var walkFrameTrees = function (root, onMalformedChild) {
    var pending, tree, rawChildren, children, index, child;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                pending = [root];
                _a.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 3];
                tree = pending.pop();
                if (tree === undefined)
                    return [2 /*return*/];
                rawChildren = tree.childFrames;
                if (rawChildren !== undefined && !Array.isArray(rawChildren))
                    onMalformedChild === null || onMalformedChild === void 0 ? void 0 : onMalformedChild(null);
                children = Array.isArray(rawChildren)
                    ? rawChildren.flatMap(function (child) {
                        var parsed = (0, CdpCaptureValues_js_1.recordValue)(child);
                        if (parsed === undefined)
                            onMalformedChild === null || onMalformedChild === void 0 ? void 0 : onMalformedChild(null);
                        return parsed === undefined ? [] : [parsed];
                    })
                    : [];
                for (index = children.length - 1; index >= 0; index -= 1) {
                    child = children[index];
                    if (child !== undefined)
                        pending.push(child);
                }
                return [4 /*yield*/, tree];
            case 2:
                _a.sent();
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/];
        }
    });
};
exports.walkFrameTrees = walkFrameTrees;
// Bound retained projections and outstanding CDP reads independently of page size.
// Eight leaves room for the session's other cancellation listeners.
var DOM_METADATA_BATCH_SIZE = 8;
/** Project one snapshot, requesting bounded batches of SVG identity facts. */
function captureDom(result, allowedOrigins, input, completeness) {
    var root, strings, nodes, urls, agentHints, excludedUrls, total, unresolvedSvgNodes, _i, _a, document_1, documentUrl, baseUrlValue, baseUrl, documentNodes, rawNodeTypes, rawNodeNames, rawNodeValues, rawParents, rawAttributes, backendNodeIds, baseIndex, ancestry, pendingMetadata, index, nodeType, nodeNameIndex, nodeValueIndex, parent_1, attributeIndexes, nodeName, nodeValue, attributes, nodeIndex, attributeNames, svgLink, svgQuery, backendNodeId, metadata, metadata;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                root = (0, CdpCaptureValues_js_1.requiredRecord)(result);
                strings = Array.isArray(root.strings)
                    ? root.strings.map(CdpCaptureValues_js_1.cdpStringValue)
                    : [];
                nodes = [];
                urls = [];
                agentHints = [];
                excludedUrls = 0;
                total = 0;
                unresolvedSvgNodes = 0;
                if (!Array.isArray(root.strings))
                    excludeDocumentEvidence(completeness, "invalid_protocol_value", null);
                _i = 0, _a = (0, exports.snapshotDocuments)(root.documents, function (count) {
                    return excludeDocumentEvidence(completeness, "invalid_protocol_value", count);
                });
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 8];
                document_1 = _a[_i];
                documentUrl = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(strings, document_1.documentURL);
                if (documentUrl === undefined) {
                    excludeDocumentEvidence(completeness, "invalid_protocol_value");
                    return [3 /*break*/, 7];
                }
                if ((0, CdpCaptureValues_js_1.allowedSanitizedUrl)(documentUrl, allowedOrigins) === undefined) {
                    excludeDocumentEvidence(completeness, (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)(documentUrl));
                    return [3 /*break*/, 7];
                }
                baseUrlValue = document_1.baseURL === undefined
                    ? documentUrl
                    : (0, CdpSnapshotStrings_js_1.cdpSnapshotValueString)(strings, document_1.baseURL);
                if (baseUrlValue === undefined) {
                    excludeDocumentEvidence(completeness, "invalid_protocol_value");
                    return [3 /*break*/, 7];
                }
                baseUrl = baseUrlValue || documentUrl;
                documentNodes = (0, exports.snapshotDocumentNodes)(document_1.nodes);
                if (documentNodes === undefined) {
                    excludeDocumentEvidence(completeness, "invalid_protocol_value");
                    return [3 /*break*/, 7];
                }
                rawNodeTypes = documentNodes.nodeTypes, rawNodeNames = documentNodes.nodeNames, rawNodeValues = documentNodes.nodeValues, rawParents = documentNodes.parents, rawAttributes = documentNodes.attributes, backendNodeIds = documentNodes.backendNodeIds;
                if (documentNodes.excessAttributes > 0)
                    excludeDocumentEvidence(completeness, "invalid_protocol_value", documentNodes.excessAttributes);
                baseIndex = total;
                total += rawNodeTypes.length;
                ancestry = (0, CdpCaptureDomSvg_js_1.createDocumentSvgAncestry)({
                    nodeTypes: rawNodeTypes,
                    nodeNames: rawNodeNames,
                    parents: rawParents,
                    strings: strings,
                    attributes: rawAttributes,
                });
                pendingMetadata = [];
                index = 0;
                _b.label = 2;
            case 2:
                if (!(index < rawNodeTypes.length)) return [3 /*break*/, 5];
                nodeType = rawNodeTypes[index];
                nodeNameIndex = rawNodeNames[index];
                nodeValueIndex = rawNodeValues[index];
                parent_1 = rawParents[index];
                attributeIndexes = numberArray(rawAttributes[index]);
                nodeName = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(strings, nodeNameIndex);
                nodeValue = (0, CdpSnapshotStrings_js_1.cdpSnapshotValueString)(strings, nodeValueIndex);
                if (nodeType === undefined ||
                    nodeName === undefined ||
                    nodeValue === undefined ||
                    parent_1 === undefined ||
                    parent_1 < -1 ||
                    parent_1 === index ||
                    parent_1 >= rawNodeTypes.length ||
                    attributeIndexes === undefined ||
                    !(0, CdpSnapshotStrings_js_1.cdpSnapshotAttributesResolve)(strings, attributeIndexes)) {
                    excludeDocumentEvidence(completeness, "invalid_protocol_value");
                    return [3 /*break*/, 4];
                }
                attributes = attributeIndexes;
                nodeIndex = baseIndex + index;
                attributeNames = uniqueAttributeNames(attributes, strings);
                svgLink = (0, CdpCaptureDomSvg_js_1.domSvgLink)(ancestry, index);
                if (svgLink.xmlDocument === undefined)
                    completeness === null || completeness === void 0 ? void 0 : completeness.exclude("metadata", "invalid_protocol_value");
                svgQuery = void 0;
                if (svgLink.xmlDocument === false &&
                    nodeType === 1 &&
                    attributeNames.includes("xlink:href") &&
                    !attributeNames.includes("href")) {
                    backendNodeId = (0, CdpCaptureValues_js_1.numberValue)(backendNodeIds[index]);
                    svgQuery =
                        backendNodeId !== undefined &&
                            Number.isSafeInteger(backendNodeId) &&
                            backendNodeId > 0
                            ? { backendNodeId: backendNodeId, nodeName: nodeName }
                            : null;
                }
                nodes.push({
                    index: nodeIndex,
                    parent_index: parent_1 < 0 ? -1 : baseIndex + parent_1,
                    node_type: nodeType,
                    node_name: nodeName,
                    node_value_length: nodeValue.length,
                    attribute_names: attributeNames,
                });
                pendingMetadata.push({
                    svgQuery: svgQuery,
                    options: __assign({ strings: strings, attributes: attributes, 
                        // The BASE element itself resolves against the document fallback URL.
                        baseUrl: nodeName.toLowerCase() === "base" ? documentUrl : baseUrl, documentUrl: documentUrl, nodeIndex: nodeIndex, nodeName: nodeName, allowedOrigins: allowedOrigins }, svgLink),
                });
                if (!(pendingMetadata.length === DOM_METADATA_BATCH_SIZE ||
                    index === rawNodeTypes.length - 1)) return [3 /*break*/, 4];
                return [5 /*yield**/, __values(captureDomMetadata(pendingMetadata, completeness))];
            case 3:
                metadata = _b.sent();
                urls.push.apply(urls, metadata.urls);
                agentHints.push.apply(agentHints, metadata.agentHints);
                excludedUrls += metadata.excludedUrls;
                unresolvedSvgNodes += metadata.unresolvedSvgNodes;
                pendingMetadata.length = 0;
                _b.label = 4;
            case 4:
                index += 1;
                return [3 /*break*/, 2];
            case 5:
                if (!(pendingMetadata.length > 0)) return [3 /*break*/, 7];
                return [5 /*yield**/, __values(captureDomMetadata(pendingMetadata, completeness))];
            case 6:
                metadata = _b.sent();
                urls.push.apply(urls, metadata.urls);
                agentHints.push.apply(agentHints, metadata.agentHints);
                excludedUrls += metadata.excludedUrls;
                unresolvedSvgNodes += metadata.unresolvedSvgNodes;
                pendingMetadata.length = 0;
                _b.label = 7;
            case 7:
                _i++;
                return [3 /*break*/, 1];
            case 8: return [2 /*return*/, {
                    total: total,
                    nodes: nodes,
                    urls: urls,
                    agentHints: agentHints,
                    excludedUrls: excludedUrls,
                    unresolvedSvgNodes: unresolvedSvgNodes,
                }];
        }
    });
}
/** Skipped document facts also make their derived URL and hint inventory incomplete. */
var excludeDocumentEvidence = function (completeness, reason, count) {
    if (count === void 0) { count = 1; }
    completeness === null || completeness === void 0 ? void 0 : completeness.exclude("dom", reason, count);
    completeness === null || completeness === void 0 ? void 0 : completeness.exclude("metadata", reason, count);
};
/**
 * Read DOMSnapshot documents. A snapshot always describes at least one
 * document, so a missing or empty list is invalid rather than an empty DOM.
 */
var snapshotDocuments = function (value, onInvalid) {
    if (!Array.isArray(value) || value.length === 0) {
        onInvalid(null);
        return [];
    }
    return value.flatMap(function (item) {
        var document = (0, CdpCaptureValues_js_1.recordValue)(item);
        if (document === undefined)
            onInvalid(1);
        return document === undefined ? [] : [document];
    });
};
exports.snapshotDocuments = snapshotDocuments;
/** Missing or misaligned node arrays make the document's nodes unknown. */
var snapshotDocumentNodes = function (value) {
    var nodes = (0, CdpCaptureValues_js_1.recordValue)(value);
    if (nodes === undefined)
        return undefined;
    var nodeTypes = numberArray(nodes.nodeType);
    var nodeNames = numberArray(nodes.nodeName);
    var nodeValues = numberArray(nodes.nodeValue);
    var parents = numberArray(nodes.parentIndex);
    var attributes = Array.isArray(nodes.attributes)
        ? nodes.attributes
        : undefined;
    if (nodeTypes === undefined ||
        nodeNames === undefined ||
        nodeValues === undefined ||
        parents === undefined ||
        attributes === undefined ||
        nodeNames.length !== nodeTypes.length ||
        nodeValues.length !== nodeTypes.length ||
        parents.length !== nodeTypes.length)
        return undefined;
    return {
        nodeTypes: nodeTypes,
        nodeNames: nodeNames,
        nodeValues: nodeValues,
        parents: parents,
        attributes: attributes,
        backendNodeIds: Array.isArray(nodes.backendNodeId)
            ? nodes.backendNodeId
            : [],
        excessAttributes: Math.max(0, attributes.length - nodeTypes.length),
    };
};
exports.snapshotDocumentNodes = snapshotDocumentNodes;
function captureDomMetadata(pending, completeness) {
    var queries, kinds, _a, urls, agentHints, queryIndex, unresolvedSvgNodes, excludedUrls, _i, pending_1, _b, options, svgQuery, svgElement, kind, metadata, _c, _d, url;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                queries = pending.flatMap(function (_a) {
                    var svgQuery = _a.svgQuery;
                    return svgQuery == null ? [] : [svgQuery];
                });
                if (!(queries.length > 0)) return [3 /*break*/, 2];
                return [4 /*yield*/, queries];
            case 1:
                _a = _e.sent();
                return [3 /*break*/, 3];
            case 2:
                _a = [];
                _e.label = 3;
            case 3:
                kinds = _a;
                urls = [];
                agentHints = [];
                queryIndex = 0;
                unresolvedSvgNodes = 0;
                excludedUrls = 0;
                for (_i = 0, pending_1 = pending; _i < pending_1.length; _i++) {
                    _b = pending_1[_i], options = _b.options, svgQuery = _b.svgQuery;
                    svgElement = options.svgElement;
                    if (svgQuery !== undefined) {
                        kind = svgQuery === null ? undefined : kinds[queryIndex++];
                        svgElement = kind === true;
                        if (kind === undefined) {
                            unresolvedSvgNodes += 1;
                            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("metadata", "provider_unavailable");
                        }
                    }
                    metadata = domMetadata(__assign(__assign({}, options), { svgElement: svgElement }));
                    for (_c = 0, _d = metadata.urls; _c < _d.length; _c++) {
                        url = _d[_c];
                        urls.push(url);
                        if (url.destination_scope !== "approved") {
                            excludedUrls += 1;
                            completeness === null || completeness === void 0 ? void 0 : completeness.exclude("metadata", url.destination_scope === "outside_policy"
                                ? "disallowed_origin"
                                : "unsupported_url");
                        }
                    }
                    agentHints.push.apply(agentHints, metadata.agentHints);
                }
                return [2 /*return*/, { urls: urls, agentHints: agentHints, unresolvedSvgNodes: unresolvedSvgNodes, excludedUrls: excludedUrls }];
        }
    });
}
var captureAccessibility = function (results, options) {
    var all = results.flatMap(function (result) {
        var _a, _b, _c;
        var inventory = (0, CdpCaptureValues_js_1.admitRecords)((0, CdpCaptureValues_js_1.requiredRecord)(result).nodes);
        if (inventory === undefined) {
            (_a = options.completeness) === null || _a === void 0 ? void 0 : _a.exclude("accessibility", "invalid_protocol_value", null);
            return [];
        }
        var nodes = [];
        var malformedCount = 0;
        for (var _i = 0, inventory_1 = inventory; _i < inventory_1.length; _i++) {
            var entry = inventory_1[_i];
            var node = (0, CdpCaptureValues_js_1.recordValue)(entry);
            if (node === undefined ||
                (0, CdpCaptureValues_js_1.cdpStringValue)(node.nodeId) === undefined ||
                ((_b = (0, CdpCaptureValues_js_1.cdpStringValue)(node.nodeId)) === null || _b === void 0 ? void 0 : _b.length) === 0 ||
                typeof node.ignored !== "boolean") {
                malformedCount += 1;
                continue;
            }
            var parentId = (0, CdpCaptureValues_js_1.cdpStringValue)(node.parentId);
            if (node.parentId !== undefined &&
                (parentId === undefined || parentId.length === 0))
                malformedCount += 1;
            if (node.childIds !== undefined &&
                (!Array.isArray(node.childIds) ||
                    node.childIds.some(function (childId) {
                        var _a;
                        return (0, CdpCaptureValues_js_1.cdpStringValue)(childId) === undefined ||
                            ((_a = (0, CdpCaptureValues_js_1.cdpStringValue)(childId)) === null || _a === void 0 ? void 0 : _a.length) === 0;
                    })))
                malformedCount += 1;
            nodes.push(node);
        }
        if (malformedCount > 0)
            (_c = options.completeness) === null || _c === void 0 ? void 0 : _c.exclude("accessibility", "invalid_protocol_value", malformedCount);
        return nodes;
    });
    var nodeIds = new Set(all.flatMap(function (node) {
        var nodeId = (0, CdpCaptureValues_js_1.cdpStringValue)(node.nodeId);
        return nodeId === undefined ? [] : [nodeId];
    }));
    var excludedFields = 0;
    var nodes = all.map(function (node) {
        var _a, _b;
        var captureText = function (value) {
            var _a;
            var raw = (0, CdpCaptureValues_js_1.cdpStringValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(value)) === null || _a === void 0 ? void 0 : _a.value);
            if (raw === undefined)
                return null;
            if (!options.includeText) {
                excludedFields += 1;
                return null;
            }
            return raw;
        };
        return {
            node_id: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(node.nodeId)) !== null && _a !== void 0 ? _a : "",
            parent_id: (_b = (0, CdpCaptureValues_js_1.cdpStringValue)(node.parentId)) !== null && _b !== void 0 ? _b : null,
            role: axText(node.role),
            name: captureText(node.name),
            description: captureText(node.description),
            ignored: node.ignored === true,
            states: accessibilityStates(node.properties),
        };
    });
    return {
        total: all.length,
        nodes: nodes,
        hasUnobservedChildren: all.some(function (node) {
            return Array.isArray(node.childIds) &&
                node.childIds.some(function (childId) {
                    var id = (0, CdpCaptureValues_js_1.cdpStringValue)(childId);
                    return id !== undefined && !nodeIds.has(id);
                });
        }),
        textCapture: {
            status: options.unavailable
                ? "unavailable"
                : !options.includeText
                    ? "not_approved"
                    : "included",
            retained_bytes: nodes.reduce(function (total, node) {
                var _a, _b;
                return total +
                    Buffer.byteLength((_a = node.name) !== null && _a !== void 0 ? _a : "") +
                    Buffer.byteLength((_b = node.description) !== null && _b !== void 0 ? _b : "");
            }, 0),
            excluded_fields: excludedFields,
        },
    };
};
exports.captureAccessibility = captureAccessibility;
var ACCESSIBILITY_STATE_NAMES = new Set([
    "atomic",
    "autocomplete",
    "busy",
    "checked",
    "disabled",
    "editable",
    "expanded",
    "focusable",
    "focused",
    "hasPopup",
    "hidden",
    "invalid",
    "level",
    "live",
    "modal",
    "multiline",
    "multiselectable",
    "orientation",
    "pressed",
    "readonly",
    "required",
    "selected",
    "valuemax",
    "valuemin",
]);
var accessibilityStates = function (value) {
    var _a;
    var states = new Map();
    for (var _i = 0, _b = (0, CdpCaptureValues_js_1.recordsValue)(value); _i < _b.length; _i++) {
        var property = _b[_i];
        var name_1 = (0, CdpCaptureValues_js_1.cdpStringValue)(property.name);
        if (name_1 === undefined || !ACCESSIBILITY_STATE_NAMES.has(name_1))
            continue;
        var raw = (_a = (0, CdpCaptureValues_js_1.recordValue)(property.value)) === null || _a === void 0 ? void 0 : _a.value;
        var state = typeof raw === "boolean"
            ? raw
            : typeof raw === "number"
                ? (0, CdpCaptureValues_js_1.numberValue)(raw)
                : typeof raw === "string"
                    ? raw
                    : undefined;
        if (state !== undefined)
            states.set(name_1, state);
    }
    return __spreadArray([], states, true).sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    })
        .map(function (_a) {
        var name = _a[0], state = _a[1];
        return ({ name: name, value: state });
    });
};
var axText = function (value) { var _a, _b; return (_b = (0, CdpCaptureValues_js_1.cdpStringValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(value)) === null || _a === void 0 ? void 0 : _a.value)) !== null && _b !== void 0 ? _b : null; };
var uniqueAttributeNames = function (attributeIndexes, strings) {
    var names = [];
    var seen = new Set();
    for (var index = 0; index < attributeIndexes.length; index += 2) {
        var name_2 = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(strings, attributeIndexes[index]);
        if (name_2 === undefined)
            continue;
        if (seen.has(name_2))
            continue;
        seen.add(name_2);
        names.push(name_2);
    }
    return names;
};
var numberArray = function (value) {
    if (!Array.isArray(value))
        return undefined;
    return value.map(function (item) {
        var number = (0, CdpCaptureValues_js_1.numberValue)(item);
        return number !== undefined && Number.isSafeInteger(number)
            ? number
            : undefined;
    });
};
// Chrome reads an SVG XLink href only when href itself is absent, and an
// empty href still wins. HTML keeps the literal attribute name `xlink:href`.
// XML uses any prefix bound to the XLink namespace. Both are stored as href.
var hrefAttributeValue = function (pairs, attribute, options) {
    var declared = pairs.get(attribute);
    if (declared !== undefined)
        return declared;
    if (attribute !== "href" || !options.svgElement)
        return undefined;
    return options.xmlDocument ? options.xlinkHref : pairs.get("xlink:href");
};
var domMetadata = function (options) {
    var _a, _b, _c;
    var strings = options.strings, attributes = options.attributes, baseUrl = options.baseUrl, documentUrl = options.documentUrl, nodeIndex = options.nodeIndex, nodeName = options.nodeName, allowedOrigins = options.allowedOrigins;
    var pairs = new Map();
    for (var index = 0; index + 1 < attributes.length; index += 2) {
        // Chrome already folds HTML names; SVG/XML names remain case-sensitive.
        var name_3 = (0, CdpSnapshotStrings_js_1.cdpSnapshotString)(strings, attributes[index]);
        var value = (0, CdpSnapshotStrings_js_1.cdpSnapshotValueString)(strings, attributes[index + 1]);
        if (name_3 === undefined || value === undefined)
            continue;
        // HTML keeps the first declaration. A later repeat must not move dom_urls.
        if (!pairs.has(name_3))
            pairs.set(name_3, value);
    }
    var urls = [];
    for (var _i = 0, domUrlAttributes_1 = domUrlAttributes; _i < domUrlAttributes_1.length; _i++) {
        var attribute = domUrlAttributes_1[_i];
        var value = hrefAttributeValue(pairs, attribute, options);
        if (value === undefined)
            continue;
        var tagName = nodeName.toLowerCase();
        // Chrome strips HTML whitespace for FORM.action, while submit controls
        // use the document URL only for an exactly empty formaction attribute.
        var usesDocumentUrl = (tagName === "form" &&
            attribute === "action" &&
            /^[\t\n\f\r ]*$/u.test(value)) ||
            ((tagName === "button" || tagName === "input") &&
                attribute === "formaction" &&
                value === "");
        var destination = domDestination(usesDocumentUrl ? documentUrl : value, baseUrl, allowedOrigins);
        urls.push({
            node_index: nodeIndex,
            attribute: attribute,
            url: destination.url,
            destination_scope: destination.scope,
        });
    }
    var rel = ((_a = pairs.get("rel")) !== null && _a !== void 0 ? _a : "")
        .toLowerCase()
        // HTML link type tokens are separated by ASCII whitespace only.
        .split(/[\t\n\f\r ]+/u)
        .filter(function (value) { return agentRelValues.includes(value); });
    var href = (_c = (_b = urls.find(function (_a) {
        var attribute = _a.attribute;
        return attribute === "href";
    })) === null || _b === void 0 ? void 0 : _b.url) !== null && _c !== void 0 ? _c : null;
    var agentHints = nodeName.toLowerCase() === "link" && rel.length > 0
        ? rel.map(function (declaration) { return ({
            mechanism: "dom_link_rel",
            declaration: declaration,
            url: href,
            trust: "page-declared-untrusted",
        }); })
        : [];
    return { urls: urls, agentHints: agentHints };
};
var domDestination = function (value, baseUrl, allowedOrigins) {
    var _a, _b;
    try {
        var parsed = new URL(value, baseUrl);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:")
            return { url: null, scope: "unsupported" };
        if (!allowedOrigins.has(parsed.origin))
            return { url: null, scope: "outside_policy" };
        return {
            url: (_b = (_a = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(parsed.href, allowedOrigins)) === null || _a === void 0 ? void 0 : _a.url) !== null && _b !== void 0 ? _b : null,
            scope: "approved",
        };
    }
    catch (cause) {
        // Unparseable URLs are out of scope, not failures.
        void cause;
        return { url: null, scope: "unsupported" };
    }
};
var domUrlAttributes = [
    "href",
    "src",
    "action",
    "formaction",
    "poster",
];
var agentRelValues = ["mcp", "model-context", "ai-plugin", "service-desc"];
