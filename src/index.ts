#!/usr/bin/env node

import { outputResults } from "./output.js";
import { getProgramOpts } from "./progOptions.js";

const options = getProgramOpts();

if (options.placeIds.length == 0 && options.universeIds.length == 0) {
    console.error("Nothing to scan.");
    process.exit(1);
}
if (!options.auth) {
    console.error(
        "No authentication provided. Pass --help to the command see how to provide it.",
    );
    process.exit(1);
}

const scanUniverseIds: string[] = [...options.universeIds];

outputResults(options, scanUniverseIds);
