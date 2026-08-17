const AZURE_BASE_URL = "https://aagefanpage.blob.core.windows.net/videos";

export interface Video {
    id: number;
    title: string;
    url: string;
    date: string;
    category: string;
    duration: string;
}

export const getvideos = async (): Promise<Video[]> => {
    return [
        {
            id: 1,
            title: "Konsert Oslo 2026",
            url: `${AZURE_BASE_URL}/9892553-hd_1920_1080_24fps.mp4`,
            date: "15. august 2026",
            category: "Live",
            duration: "12:45"
        }
    ];
};
