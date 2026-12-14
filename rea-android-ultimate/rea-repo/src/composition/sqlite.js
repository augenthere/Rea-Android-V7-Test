"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSqliteDatabaseService = void 0;
var SqliteDatabaseService_js_1 = require("../application/sqlite/SqliteDatabaseService.js");
var SqliteDatabaseProvider_js_1 = require("../sqlite/SqliteDatabaseProvider.js");
/** Compose local snapshot inspection without opening a native analysis provider. */
var createSqliteDatabaseService = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new SqliteDatabaseService_js_1.SqliteDatabaseService(new SqliteDatabaseProvider_js_1.SqliteDatabaseProvider(environment));
};
exports.createSqliteDatabaseService = createSqliteDatabaseService;
