import type { ThumbnailBatch, UniversePlaces } from "./api/schema.js";
import {
    getPlaceDetails,
    getRobloxJoinURI,
    getRobloxPlaceURL,
    getThumbnailBatch,
    getUniversePlaces,
} from "./api/wrappers.js";
import type { ProgramOptions } from "./progOptions.js";

export async function outputResults(
    options: ProgramOptions,
    scanUniverseIds: string[],
) {
    // convert placeIds to universeIds
    // this part needs authentication
    if (options.placeIds.length > 0) {
        try {
            const placeDetails = await getPlaceDetails(
                options.placeIds,
                options.auth!,
            );

            // push converted universeId to the scan list
            for (const placeInfo of placeDetails) {
                const universeId = String(placeInfo.universeId);

                if (scanUniverseIds.includes(universeId)) continue;

                scanUniverseIds.push(universeId);
            }

            // notify user of placeIds that were not converted
            // only if verbose is on
            if (options.outputOpts.verbose)
                for (const placeId of options.placeIds) {
                    if (
                        !placeDetails.find(
                            (info) => String(info.placeId) == placeId,
                        )
                    )
                        console.warn(
                            `Could not find a universe from the place "${placeId}" (the place might not exist)`,
                        );
                }
        } catch (err) {
            // something went wrong while converting the placeIds
            if (options.outputOpts.verbose)
                console.error(
                    `Error while converting placeIds to universeIds: "${err}"`,
                );
        }
    }

    let foundUniversePlaces = new Map<string, UniversePlaces>();

    // scan every universe for its places
    // then push the result to the `results` map
    // for the final output
    for (const universeId of scanUniverseIds) {
        let universePlaces: UniversePlaces;

        try {
            universePlaces = await getUniversePlaces(universeId);
        } catch (err) {
            // something went wrong while requesting the universe's places
            if (options.outputOpts.verbose)
                console.warn(
                    `Error while getting universe "${universeId}"'s places: "${err}"`,
                );
            continue;
        }

        // add the result to the `results` array
        foundUniversePlaces.set(universeId, universePlaces);

        if (options.outputOpts.verbose)
            console.log(`Scanned universe "${universeId}" successfully.`);
    }

    let foundThumbnails = new Map<number, string>();

    // get the place thumbnails
    if (options.outputOpts.showThumbs)
        for (const [_id, places] of foundUniversePlaces) {
            let thumbnailBatch: ThumbnailBatch;

            try {
                thumbnailBatch = await getThumbnailBatch(
                    places.data.map((place) => {
                        return {
                            targetId: place.id,
                            size: "768x432",
                            format: "png",
                            type: "GameThumbnail",
                        };
                    }),
                );
            } catch (err) {
                // something went wrong while trying to get the place thumbnails
                if (options.outputOpts.verbose)
                    console.error(
                        `Error while getting place thumbnails: "${err}"`,
                    );
                continue;
            }

            for (const batchResp of thumbnailBatch.data) {
                if (batchResp.errorCode != 0) {
                    // an error is present within this response
                    if (options.outputOpts.verbose)
                        console.error(
                            `Error while getting place ${batchResp.targetId}'s thumbnail: "${batchResp.errorMessage}"`,
                        );
                    continue;
                }

                foundThumbnails.set(batchResp.targetId, batchResp.imageUrl!);

                if (options.outputOpts.verbose)
                    console.log(
                        `Successfully got place ${batchResp.targetId}'s thumbnail`,
                    );
            }
        }

    // add a space to decrease clutter if verbose is enabled,
    // so the previous messages are seperated from the output.
    if (options.outputOpts.verbose) console.log();

    // output the results
    for (const [id, places] of foundUniversePlaces) {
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

            if (options.outputOpts.showThumbs)
                console.log(
                    `\t\tThumbnail URL: "${foundThumbnails.get(place.id)}"`,
                );
        }

        // add a space to decrease clutter
        console.log();
    }
}
