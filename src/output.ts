import type { UniversePlaces } from "./api/schema.js";
import {
    getPlaceDetails,
    getRobloxJoinURI,
    getRobloxPlaceURL,
    getUniversePlaces,
} from "./api/wrappers.js";
import type { ProgramOptions } from "./progOptions.js";

export async function outputResults(
    options: ProgramOptions,
    scanUniverseIds: string[],
) {
    if (options.placeIds.length > 0) {
        try {
            const placeDetails = await getPlaceDetails(
                options.placeIds,
                options.auth!,
            );

            for (const placeInfo of placeDetails) {
                const universeId = String(placeInfo.universeId);

                if (scanUniverseIds.includes(universeId)) continue;

                scanUniverseIds.push(universeId);
            }

            for (const placeId of options.placeIds) {
                if (
                    !placeDetails.find(
                        (info) => String(info.placeId) == placeId,
                    ) &&
                    options.outputOpts.verbose
                )
                    console.warn(
                        `Could not find a universe from the place "${placeId}" (the place might not exist)`,
                    );
            }
        } catch (err) {
            if (options.outputOpts.verbose)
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
            if (options.outputOpts.verbose)
                console.warn(
                    `Error while getting universe "${universeId}"'s places: "${err}"`,
                );
            continue;
        }

        results.set(universeId, universePlaces);

        if (options.outputOpts.verbose)
            console.log(`Scanned universe "${universeId}" successfully.`);
    }

    // add a space to decrease clutter if verbose is enabled,
    // so the previous messages are seperated from the output.
    if (options.outputOpts.verbose) console.log();

    for (const [id, places] of results) {
        console.log(`Universe "${id}":`);

        for (const place of places.data) {
            console.log(`\tPlace "${place.id}":`);

            console.log(`\t\tName: "${place.name}"`);

            if (options.outputOpts.showDesc)
                console.log(`\t\tDescription: "${place.description}"`);

            console.log(`\t\tJoin URL: ${getRobloxJoinURI(place.id)}`);
            console.log(
                `\t\tJoin Script: "game:GetService("TeleportService"):Teleport(${place.id})"`,
            );
            console.log(`\t\tRoblox page: ${getRobloxPlaceURL(place.id)}`);
        }

        console.log();
    }
}
