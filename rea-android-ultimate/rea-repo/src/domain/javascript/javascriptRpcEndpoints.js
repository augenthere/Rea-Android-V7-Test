"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptRpcScan = exports.isJavaScriptRpcClientFactory = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptGraphqlOperations_js_1 = require("./javascriptGraphqlOperations.js");
// tRPC proxies preserve router and procedure names as property names, so they
// survive identifier minification. Method names follow @trpc/react-query and
// @trpc/tanstack-react-query 11.19 documentation; cache-key helpers such as
// queryKey are excluded because they never issue a request.
var TRPC_HOOK_METHODS = new Set([
    "useQuery",
    "useSuspenseQuery",
    "useInfiniteQuery",
    "useSuspenseInfiniteQuery",
    "usePrefetchQuery",
    "usePrefetchInfiniteQuery",
    "useMutation",
    "useSubscription",
    "queryOptions",
    "infiniteQueryOptions",
    "mutationOptions",
    "subscriptionOptions",
]);
// @trpc/client 11.19 clientCallTypeMap methods; common outside tRPC (Apollo,
// database pools, stores), so they need corroborating evidence.
var TRPC_REQUEST_METHODS = new Set(["query", "mutate"]);
// @trpc/client 11.19 TRPCSubscriptionObserver callbacks; RxJS observers use
// next/error/complete instead.
var TRPC_SUBSCRIPTION_CALLBACKS = new Set([
    "onStarted",
    "onData",
    "onError",
    "onStopped",
    "onComplete",
    "onConnectionStateChange",
]);
// @trpc/client 11.19 client factories (createTRPCProxyClient is the
// deprecated alias of createTRPCClient).
var TRPC_CLIENT_FACTORIES = new Set([
    "createTRPCClient",
    "createTRPCProxyClient",
]);
// Built-in HTTP links documented by tRPC 11.19 that carry a `url` option.
var TRPC_URL_LINKS = new Set([
    "httpLink",
    "httpBatchLink",
    "httpBatchStreamLink",
    "httpSubscriptionLink",
]);
// Literals retained by @trpc/client 11.19 bundles (`this.name`, the default
// accept header key) or by the conventional transport path.
var TRPC_SOURCE_MARKERS = ["TRPCClientError", "trpc-accept", "/trpc"];
// Browser-owned roots whose methods share tRPC names, such as
// navigator.permissions.query.
var BROWSER_GLOBAL_NAMES = new Set([
    "window",
    "self",
    "globalThis",
    "document",
    "navigator",
    "location",
    "history",
    "console",
    "performance",
    "screen",
    "top",
    "parent",
    "frames",
]);
var PROCEDURE_SEGMENT = /^[A-Za-z_$][\w$]*$/u;
/** Read a static member path and the expression it starts from. */
var memberPath = function (callee) {
    var reversed = [];
    var current = callee;
    while (t.isMemberExpression(current) ||
        t.isOptionalMemberExpression(current)) {
        var property = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
        if (property === null || !PROCEDURE_SEGMENT.test(property))
            return undefined;
        reversed.push(property);
        current = current.object;
    }
    return { root: current, properties: reversed.reverse() };
};
var objectKeys = function (node) {
    return t.isObjectExpression(node)
        ? node.properties.flatMap(function (property) {
            if (!t.isObjectProperty(property) && !t.isObjectMethod(property))
                return [];
            var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
            return key === null ? [] : [key];
        })
        : [];
};
/** Bundlers use `(0, imported.factory)` to call an import without a receiver. */
var rpcFactoryName = function (callee) {
    var current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee).node;
    while (t.isSequenceExpression(current)) {
        var last = current.expressions.at(-1);
        if (last === undefined)
            return "";
        current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(last).node;
    }
    return (0, javascriptStaticAnalysisHelpers_js_1.calleeName)(current);
};
/** Whether an initializer has the syntax of a documented tRPC client factory. */
var isJavaScriptRpcClientFactory = function (node) {
    var _a;
    var call = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    return ((t.isCallExpression(call) || t.isOptionalCallExpression(call)) &&
        TRPC_CLIENT_FACTORIES.has((_a = rpcFactoryName(call.callee).split(".").pop()) !== null && _a !== void 0 ? _a : ""));
};
exports.isJavaScriptRpcClientFactory = isJavaScriptRpcClientFactory;
/** Recover the literal `url` option passed to a documented tRPC HTTP link. */
var trpcLinkUrl = function (node) {
    var name = rpcFactoryName(node.callee);
    var factory = name.slice(name.lastIndexOf(".") + 1);
    if (!TRPC_URL_LINKS.has(factory))
        return undefined;
    var options = node.arguments[0];
    if (!t.isObjectExpression(options))
        return undefined;
    var url = (0, javascriptAstValues_js_1.semanticFinalObjectStringProperty)(options, "url");
    return url === undefined
        ? undefined
        : { value: url, mechanism: "trpc:link:".concat(factory) };
};
/**
 * Create the per-source scan. Hook and option-factory methods are distinctive.
 * `query`/`mutate` need a root bound to a tRPC client factory, or a tRPC source
 * marker with a router path of at least two segments; `subscribe` needs the
 * marker and a tRPC observer argument. `this` roots, browser globals and RTK
 * Query `endpoints` chains are never procedures.
 */
var createJavaScriptRpcScan = function (source, clientRoots, index) {
    var marker;
    var hasMarker = function () {
        return (marker !== null && marker !== void 0 ? marker : (marker = TRPC_SOURCE_MARKERS.some(function (value) { return source.includes(value); })));
    };
    var graphql = (0, javascriptGraphqlOperations_js_1.createJavaScriptGraphqlScan)(index);
    var procedure = function (node) {
        var path = memberPath(node.callee);
        if (path === undefined || t.isThisExpression(path.root))
            return undefined;
        if (t.isIdentifier(path.root) && BROWSER_GLOBAL_NAMES.has(path.root.name))
            return undefined;
        var method = path.properties[path.properties.length - 1];
        var segments = path.properties.slice(0, -1);
        var first = segments[0];
        if (method === undefined || first === undefined)
            return undefined;
        if (BROWSER_GLOBAL_NAMES.has(first) || segments.includes("endpoints"))
            return undefined;
        var bound = clientRoots.has(path.root);
        var recognized = TRPC_HOOK_METHODS.has(method)
            ? true
            : TRPC_REQUEST_METHODS.has(method)
                ? bound || (segments.length >= 2 && hasMarker())
                : method === "subscribe" &&
                    (bound || hasMarker()) &&
                    objectKeys(node.arguments[1]).some(function (key) {
                        return TRPC_SUBSCRIPTION_CALLBACKS.has(key);
                    });
        return recognized
            ? { value: segments.join("."), mechanism: "trpc:procedure:".concat(method) }
            : undefined;
    };
    return {
        inspect: function (node) {
            var _a;
            if (t.isCallExpression(node) || t.isOptionalCallExpression(node))
                return (_a = trpcLinkUrl(node)) !== null && _a !== void 0 ? _a : procedure(node);
            return graphql.inspect(node);
        },
        finish: graphql.finish,
    };
};
exports.createJavaScriptRpcScan = createJavaScriptRpcScan;
