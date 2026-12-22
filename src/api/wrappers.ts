import {
    placeDetailsEndpoint,
    thumbnailBatchEndpoint,
    universePlacesEndpoint,
} from "./endpoints.js";
import type {
    PlaceDetails,
    ThumbnailBatch,
    ThumbnailBatchRequest,
    UniversePlaces,
} from "./schema.js";

export function ensureOk(response: Response): boolean {
    if (!response.ok)
        throw new Error(
            `Response was not OK. Status: ${response.status}, "${response.statusText}"`,
        );

    return response.ok;
}

export async function requestPlaceDetails(
    placeIds: string[],
    auth: string,
): Promise<Response> {
    const placeIdsParameter =
        placeIds.length == 0
            ? ""
            : placeIds.map((placeId) => `placeIds=${placeId}`).join("&");

    const endpoint =
        placeDetailsEndpoint +
        (placeIdsParameter.length == 0 ? "" : "?") +
        placeIdsParameter;

    const response = await fetch(endpoint, {
        headers: [["Cookie", auth]],
    });

    return response;
}

export async function getPlaceDetails(
    placeIds: string[],
    auth: string,
): Promise<PlaceDetails[]> {
    const response = await requestPlaceDetails(placeIds, auth);

    ensureOk(response);

    return (await response.json()) as PlaceDetails[];
}

export async function requestUniversePlaces(
    universeId: string,
): Promise<Response> {
    const response = fetch(
        universePlacesEndpoint.replace("{universeId}", universeId),
    );

    return response;
}

export async function getUniversePlaces(
    universeId: string,
): Promise<UniversePlaces> {
    const response = await requestUniversePlaces(universeId);

    ensureOk(response);

    return (await response.json()) as UniversePlaces;
}

/**
 * Generates a roblox join URI using the `roblox://` protocol.
 *
 * Further documentation: [Github](https://github.com/selvoxel/corestrap/wiki/A-deep-dive-on-how-the-Roblox-bootstrapper-works/770304f91ca64afb95829a221c3516c045584b49)
 *
 * @param placeId the placeid to use
 * @returns the roblox protocol for joining that place
 */
export function getRobloxJoinURI(placeId: any): string {
    return `roblox://experiences/start?placeId=${placeId}`;
}

export function getRobloxPlaceURL(placeId: any): string {
    return `https://www.roblox.com/games/${placeId}`;
}

export async function requestThumbnailBatch(
    request: ThumbnailBatchRequest,
    placeId?: string,
): Promise<Response> {
    let headers: [string, any][] = [];

    if (placeId !== undefined) headers = [["Roblox-Place-Id", placeId]];

    const response = await fetch(thumbnailBatchEndpoint, {
        headers,
        body: JSON.stringify(request),
        method: "POST",
    });

    return response;
}

export async function getThumbnailBatch(
    request: ThumbnailBatchRequest,
    placeId?: string,
): Promise<ThumbnailBatch> {
    const response = await requestThumbnailBatch(request, placeId);

    ensureOk(response);

    return (await response.json()) as ThumbnailBatch;
}
