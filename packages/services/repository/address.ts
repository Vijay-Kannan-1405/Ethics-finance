import { Request } from '../libraries/api';

//
export const findPlaces = (input: string): Promise<IPlace[]> =>
    Request(
        {
            method: 'post',
            url: 'v1/map/find-places',
        },
        { input }
    ).then((res) => res?.data || []);

export const getPlaceDetail = (placeId: string): Promise<ILargeRecord> =>
    Request(
        {
            method: 'post',
            url: 'v1/map/get-place',
        },
        { placeId }
    ).then((res) => res?.data || []);

//
export interface IAddress {
    addressId: string;
    doorNo: string;
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    latitude: number;
    longitude: number;
}

export interface IPlace {
    description: string;
    place_id: string;
    reference: string;
    terms: {
        offset: number;
        value: string;
    }[];
    types: string[];
}
