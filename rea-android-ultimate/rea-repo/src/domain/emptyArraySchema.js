"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emptyArraySchema = void 0;
var zod_1 = require("zod");
/** An empty array whose JSON Schema is valid under Draft 2020-12. */
exports.emptyArraySchema = zod_1.z.array(zod_1.z.never()).length(0);
