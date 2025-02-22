export const baseURL = `${import.meta.env.VITE_ENCRYPTION}://${import.meta.env.VITE_IP}:${import.meta.env.VITE_API_PORT}${import.meta.env.VITE_API_PATH}`;
export const socketURL = `${import.meta.env.VITE_SOCKET_ENCRYPTION}://${import.meta.env.VITE_IP}:${import.meta.env.VITE_SOCKET_PORT}`;

export const getTagValues = (v: string) => {
    return [
        ...new Set(
            `${v}`
                .split(/( |;|,)/g)
                .filter((t) => !!t.replaceAll(/(\s|;|,)/g, '').trim())
        ),
    ];
};

export const docTypes = {
    photoID: `Photo ID`,
    videoID: `Video ID`,
    passport: `Passport`,
    drivingLicense: `Driving License`,
    nationalID: `National ID`,
    bankStatement: `Bank Statement`,
    mortgage: `Mortgage Certificate`,
    offerIssue: `Offer Issue Certificate`,
    other: `Other Document`,
};

export const countryCode = '+44';
