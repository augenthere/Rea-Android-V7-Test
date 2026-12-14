"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHistoricalSourceSummary = void 0;
var referenceSourceGraph_js_1 = require("./referenceSourceGraph.js");
var outlineEntry = function (entry) {
    if (entry.kind !== "file")
        return entry;
    return {
        path: entry.path,
        kind: entry.kind,
        language: entry.language,
        size: entry.size,
        content_state: entry.content_state,
        classifications: entry.classifications,
        limitations: entry.limitations,
    };
};
/** Project one committed inventory without rereading or reinterpreting source. */
var createHistoricalSourceSummary = function (graph, outlineDepth) {
    var manifest = (0, referenceSourceGraph_js_1.createHistoricalSourceManifest)(graph);
    var counts = {
        entries: graph.entries.length,
        files: 0,
        directories: 0,
        symlinks: 0,
        unknown: 0,
        relationships: graph.relationships.length,
        parse_failures: graph.parse_failures.length,
        exclusions: graph.exclusions.length,
    };
    var contentStates = {
        hashed: 0,
        "redacted-secret": 0,
        excluded: 0,
        unreadable: 0,
        unknown: 0,
    };
    var treeStates = {
        enumerated: 0,
        partial: 0,
        excluded: 0,
        unreadable: 0,
        unknown: 0,
    };
    var knownBytes = 0n;
    var unknownSizeFiles = 0;
    var outline = [];
    for (var _i = 0, _a = graph.entries; _i < _a.length; _i++) {
        var entry = _a[_i];
        if (entry.kind === "file") {
            counts.files += 1;
            contentStates[entry.content_state] += 1;
            if (entry.size === null)
                unknownSizeFiles += 1;
            else
                knownBytes += BigInt(entry.size);
        }
        else if (entry.kind === "directory") {
            counts.directories += 1;
            treeStates[entry.tree_state] += 1;
        }
        else if (entry.kind === "symlink")
            counts.symlinks += 1;
        else
            counts.unknown += 1;
        // Canonical entries already use Unicode code-point order; filtering preserves it.
        if (entry.path.split("/").length <= outlineDepth)
            outline.push(outlineEntry(entry));
    }
    return {
        schema: "HistoricalSourceSummary",
        authority: graph.authority,
        root_alias: graph.root_alias,
        manifest: manifest,
        inventory_state: graph.inventory_state,
        provenance: graph.provenance,
        vcs: graph.vcs,
        languages: graph.languages,
        manifests: graph.manifests,
        counts: counts,
        file_content_states: contentStates,
        directory_tree_states: treeStates,
        file_sizes: {
            // Decimal text keeps large totals exact; this covers only known inventoried sizes.
            known_bytes: knownBytes.toString(),
            unknown_file_count: unknownSizeFiles,
        },
        exclusions: graph.exclusions,
        limitations: graph.limitations,
        outline: {
            depth: outlineDepth,
            entries: outline,
            omitted_entry_count: graph.entries.length - outline.length,
        },
    };
};
exports.createHistoricalSourceSummary = createHistoricalSourceSummary;
