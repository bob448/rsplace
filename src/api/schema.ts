/**
 * From [Roblox Cloud Docs](https://create.roblox.com/docs/cloud/reference/domains/games#games_get_v1_games_multiget_place_details)
 * 
 * Original schema:
```json
[
  {
    "placeId": 0,
    "name": "string",
    "description": "string",
    "sourceName": "string",
    "sourceDescription": "string",
    "url": "string",
    "builder": "string",
    "builderId": 0,
    "hasVerifiedBadge": true,
    "isPlayable": true,
    "reasonProhibited": "string",
    "universeId": 0,
    "universeRootPlaceId": 0,
    "price": 0,
    "imageToken": "string",
    "fiatPurchaseData": {
      "localizedFiatPrice": "string",
      "basePriceId": "string"
    }
  }
]
```
 */
export interface PlaceDetails {
    placeId: number;
    name: string;
    description: string;
    sourceName: string;
    sourceDescription: string;
    url: string;
    builder: string;
    builderId: string;
    hasVerifiedBadge: boolean;
    isPlayable: boolean;
    reasonProhibited: string;
    universeId: number;
    universeRootPlaceId: number;
    price: number;
    imageToken: string;
    fiatPurchaseData: {
        localizedFiatPrice: string;
        basePrideId: string;
    };
}

/**
 * From [Roblox Cloud Docs](https://create.roblox.com/docs/cloud/reference/domains/develop#develop_get_v1_universes__universeId__places)
 * 
 * Original schema:
```json
{
  "previousPageCursor": "string",
  "nextPageCursor": "string",
  "data": [
    {
      "id": 0,
      "universeId": 0,
      "name": "string",
      "description": "string"
    }
  ]
}
```
 */
export interface UniversePlaces {
    previousPageCursor: string;
    nextPageCursor: string;
    data: {
        id: number;
        universeId: number;
        name: string;
        description: string;
    }[];
}

/**
 * From [Roblox Cloud Docs](https://create.roblox.com/docs/cloud/reference/domains/thumbnails#thumbnails_post_v1_batch)
 * 
 * Original Schema:

```json
{
  "data": [
    {
      "requestId": "string",
      "errorCode": 0,
      "errorMessage": "string",
      "targetId": 0,
      "state": "string",
      "imageUrl": "string",
      "version": "string"
    }
  ]
}
```
 */
export interface ThumbnailBatchItem {
    requestId: string | null;
    errorCode: number;
    errorMessage: string;
    targetId: number;
    state: string;
    imageUrl: string | null;
    version: string | null;
}

export interface ThumbnailBatch {
    data: ThumbnailBatchItem[];
}

/**
 * @see ThumbnailBatchRequest
 */
export interface ThumbnailBatchRequestItem {
    requestId?: string;
    targetId?: number;
    token?: string;
    alias?: string;
    type?: string;
    size?: string;
    format?: string;
    isCircular?: boolean;
    accessContext?: string;
    headShape?: string;
    includeBackground?: boolean;
    includeProfileFrame?: boolean;
}

/**
 * From [Roblox Cloud Docs](https://create.roblox.com/docs/cloud/reference/domains/thumbnails#thumbnails_post_v1_batch)
 * 
 * Original Schema:
 * 
```json
[
  {
    "requestId": "string",
    "targetId": 0,
    "token": "string",
    "alias": "string",
    "type": "Avatar",
    "size": "string",
    "format": "string",
    "isCircular": true,
    "accessContext": "string",
    "headShape": "string",
    "includeBackground": true,
    "includeProfileFrame": true
  }
]
```
 */
export type ThumbnailBatchRequest = ThumbnailBatchRequestItem[];
