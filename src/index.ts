#!/usr/bin/env node

import type { UniversePlaces } from "./api/schema.js";
import {
    getPlaceDetails,
    getRobloxJoinURI,
    getRobloxPlaceURL,
    getUniversePlaces,
} from "./api/wrappers.js";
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

if (options.placeIds.length > 0) {
    try {
        const placeDetails = await getPlaceDetails(
            options.placeIds,
            options.auth,
        );

        for (const placeInfo of placeDetails) {
            const universeId = String(placeInfo.universeId);

            if (scanUniverseIds.includes(universeId)) continue;

            scanUniverseIds.push(universeId);
        }
    } catch (err) {
        console.error(
            `Error while converting placeIds to universeIds: "${err}"`,
        );
    }
}

let results = new Map<string, UniversePlaces>();

for (const universeId of scanUniverseIds) {
    let universePlaces: UniversePlaces;

    try {
        universePlaces = await getUniversePlaces(universeId);
    } catch (err) {
        console.warn(
            `Error while getting universe "${universeId}"'s places: "${err}"`,
        );
        continue;
    }

    results.set(universeId, universePlaces);

    console.log(`Scanned universe "${universeId}" successfully.`);
}

console.log();

for (const [id, places] of results) {
    console.log(`Universe "${id}":\n`);

    for (const place of places.data) {
        console.log(`\tPlace "${place.id}":`);

        console.log(`\t\tName: "${place.name}"`);

        if (options.outputOpts.showDesc)
            console.log(`\t\tDescription: "${place.description}"`);

        console.log(`\t\tJoin URL: ${getRobloxJoinURI(place.id)}`);
        console.log(`\t\tRoblox page: ${getRobloxPlaceURL(place.id)}`);
    }

    console.log();
}
