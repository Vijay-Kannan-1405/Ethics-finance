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

export const downloadFile = async (url: string) => {
    try {
        const fileName = url.split('/').slice(-1)?.[0];
        const response = await fetch(url, {
            method: 'GET',
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch file: ${response.statusText}`);
        }

        const blob = await response.blob();
        const filename =
            response.headers
                .get('Content-Disposition')
                ?.split('filename=')[1]
                ?.replace(/"/g, '') || fileName;

        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(link.href);
    } catch (error) {
        console.error('Download error:', error);
    }
};
