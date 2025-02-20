const requestParams = `components=country:GB&region=UK&key=${process.env.GOOGLE_MAP_APY_KEY}`;

export const findPlaces = (input: string) =>
    fetch(
        `https://maps.googleapis.com/maps/api/place/queryautocomplete/json?${requestParams}&input=${input}`
    )
        .then((res) => res.json())
        .then((res) => res.predictions);

export const getPlaceDetail = (placeId: string) =>
    fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?${requestParams}&place_id=${placeId}`
    )
        .then((res) => res.json())
        .then((res) => res.result);
