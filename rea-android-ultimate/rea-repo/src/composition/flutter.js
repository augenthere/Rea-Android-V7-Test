"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFlutterBuildAnalysisProvider = void 0;
var FlutterBuildProvider_js_1 = require("../flutter/FlutterBuildProvider.js");
/** Construct one Flutter provider; it needs no external tools. */
var createFlutterBuildAnalysisProvider = function () { return new FlutterBuildProvider_js_1.FlutterBuildProvider(); };
exports.createFlutterBuildAnalysisProvider = createFlutterBuildAnalysisProvider;
